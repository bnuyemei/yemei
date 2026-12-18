import fs from 'node:fs';
import { createRequire } from 'node:module';
import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const require = createRequire(import.meta.url);
const BANK = require('../quiz-bank.js');

// section_id|qid -> 题库条目，用于还原 dump 中被写成 "[a b c]" 的 wrong_questions.options
const QUESTION_INDEX = new Map();
Object.keys(BANK).forEach((sec) => {
  (BANK[sec].questions || []).forEach((q) => {
    QUESTION_INDEX.set(sec + '|' + q.id, q);
  });
});

const { Client } = pg;
const args = process.argv.slice(2);
const yes = args.includes('--yes');
const dumpFile = args.find((a) => !a.startsWith('--'));

if (!dumpFile) {
  console.error('用法: node scripts/import-dump.mjs <dump.sql> --yes');
  process.exit(1);
}

const conn = (process.env.DATABASE_URL || process.env.PG_CONNECTION_STRING || '').trim();
if (!conn) {
  console.error('未配置 DATABASE_URL（或 PG_CONNECTION_STRING）');
  process.exit(1);
}

function maskTarget(url) {
  try {
    const u = new URL(url);
    return u.hostname + ':' + (u.port || 5432) + u.pathname;
  } catch (e) {
    return '(连接串无法解析)';
  }
}

console.log('目标数据库: ' + maskTarget(conn));
console.log('导入文件  : ' + dumpFile);

if (!yes) {
  console.error('该操作会 TRUNCATE 并覆盖目标库 coach 下全部业务表。确认后加 --yes 重新执行。');
  process.exit(1);
}

function normalizeTimestamp(v) {
  if (typeof v !== 'string') return v;
  // 兼容 dump 里的 "2026-12-13 22:41:43.734 +0800 CST" / "+0800" 等写法，统一为 "+08:00"
  const m = /^(\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?)\s*([+-]\d{2}):?(\d{2})\s*(?:[A-Za-z]{2,5})?$/.exec(v);
  return m ? m[1] + m[2] + ':' + m[3] : v;
}

function unescapeField(field) {
  if (field === '\\N') return null;
  const s = field.replace(/\\(\\|t|n|r|b|f|v|[0-7]{1,3}|x[0-9a-fA-F]{1,2})/g, (m, e) => {
    switch (e) {
      case 't': return '\t';
      case 'n': return '\n';
      case 'r': return '\r';
      case 'b': return '\b';
      case 'f': return '\f';
      case 'v': return '\v';
      case '\\': return '\\';
      default:
        if (e[0] === 'x') return String.fromCharCode(parseInt(e.slice(1), 16));
        return String.fromCharCode(parseInt(e, 8));
    }
  });
  return normalizeTimestamp(s);
}

const IDENT = /^[A-Za-z_][\w.]*$/;

function safeIdent(name, fallback) {
  const v = (name || fallback || '').trim();
  if (!IDENT.test(v)) throw new Error('非法标识符: ' + v);
  return v;
}

function buildInsert(table, cols, rows) {
  const colSql = cols.map((c) => '"' + safeIdent(c) + '"').join(', ');
  const vals = [];
  const tuples = rows.map((row) => {
    const ph = row.map((v) => {
      vals.push(v);
      return '$' + vals.length;
    });
    return '(' + ph.join(', ') + ')';
  });
  return {
    sql: 'INSERT INTO ' + table + ' (' + colSql + ') VALUES ' + tuples.join(', '),
    vals: vals
  };
}

const SETVAL_RE = /^SELECT\s+setval\(\s*pg_get_serial_sequence\(\s*'([^']+)'\s*,\s*'([^']+)'\s*\)\s*,\s*\(\s*SELECT\s+COALESCE\(\s*MAX\(([^)]+)\)\s*,\s*0\s*\)\s+FROM\s+([^\s)]+)\s*\)\s*\)\s*;\s*$/i;

const lines = fs.readFileSync(dumpFile, 'utf8').split(/\r?\n/);
const client = new Client({ connectionString: conn });
await client.connect();

const counts = {};
let stmtCount = 0;
let aiTextCleared = 0;

// dump 生成器把部分 jsonb 值写成了非 JSON 文本，入库前做针对性修复
function fixRow(table, cols, row, lineNo) {
  if (table === 'coach.wrong_questions') {
    const oi = cols.indexOf('options');
    const raw = row[oi];
    if (raw === null) return;
    const sec = row[cols.indexOf('section_id')];
    const qid = row[cols.indexOf('qid')];
    const stem = row[cols.indexOf('stem')];
    const q = QUESTION_INDEX.get(sec + '|' + qid);
    const expectPlain = q ? '[' + q.options.join(' ') + ']' : null;
    if (!q || q.stem !== stem || raw !== expectPlain) {
      throw new Error('wrong_questions 第 ' + lineNo + ' 行（' + sec + '/' + qid + '）无法用题库还原 options，原值：' + String(raw).slice(0, 80));
    }
    row[oi] = JSON.stringify(q.options);
    return;
  }
  if (table === 'coach.learning_reports') {
    const ai = row[cols.indexOf('ai_text')];
    if (typeof ai === 'string' && ai !== 'null' && !ai.trim().startsWith('{')) {
      // dump 里是 Go fmt 的 map[...] 文本，无法无损还原为 JSON；
      // 置为空对象后，服务端 getLearningReport 会按需重新生成 AI 文本（metrics 不受影响）
      row[cols.indexOf('ai_text')] = '{}';
      aiTextCleared++;
    }
  }
}

async function runStatement(sql) {
  const up = sql.trim().toUpperCase();
  if (up === 'BEGIN' || up === 'BEGIN;' || up === 'COMMIT' || up === 'COMMIT;') return;
  const m = SETVAL_RE.exec(sql.trim());
  if (m) {
    const seqTable = safeIdent(m[1]);
    const seqCol = safeIdent(m[2]);
    const maxCol = safeIdent(m[3]);
    const fromTable = safeIdent(m[4]);
    await client.query(
      'SELECT setval(pg_get_serial_sequence($1, $2), GREATEST(m, 1), m > 0) ' +
      'FROM (SELECT COALESCE(MAX("' + maxCol + '"), 0) AS m FROM ' + fromTable + ') t',
      [seqTable, seqCol]
    );
    stmtCount++;
    return;
  }
  await client.query(sql);
  stmtCount++;
}

try {
  await client.query('BEGIN');

  const flushBatch = async (table, cols, batch) => {
    if (!batch.length) return;
    const st = buildInsert(table, cols, batch);
    await client.query(st.sql, st.vals);
  };

  let pending = '';
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const copyHeader = /^COPY\s+([\w.]+)\s*(?:\(([^)]*)\))?\s+FROM\s+stdin;\s*$/i.exec(line);
    if (copyHeader) {
      const table = safeIdent(copyHeader[1]);
      const cols = copyHeader[2].split(',').map((c) => c.trim()).filter(Boolean);
      let batch = [];
      let total = 0;
      i++;
      while (i < lines.length && lines[i] !== '\\.') {
        const row = lines[i].split('\t').map(unescapeField);
        if (row.length !== cols.length) {
          throw new Error('COPY ' + table + ' 第 ' + (i + 1) + ' 行列数不符：期望 ' + cols.length + '，实际 ' + row.length);
        }
        fixRow(table, cols, row, i + 1);
        batch.push(row);
        total++;
        if (batch.length >= 200) {
          await flushBatch(table, cols, batch);
          batch = [];
        }
        i++;
      }
      await flushBatch(table, cols, batch);
      counts[table] = (counts[table] || 0) + total;
      console.log('  ' + table + ': ' + total + ' 行');
      i++;
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('--')) { i++; continue; }

    pending += line + '\n';
    if (trimmed.endsWith(';')) {
      await runStatement(pending);
      pending = '';
    }
    i++;
  }

  if (pending.trim()) await runStatement(pending);

  await client.query('COMMIT');
  const totalRows = Object.values(counts).reduce((a, b) => a + b, 0);
  console.log('导入完成：' + stmtCount + ' 条语句，' + totalRows + ' 行数据');
  if (aiTextCleared) {
    console.log('注意：' + aiTextCleared + ' 条 learning_reports.ai_text 在 dump 中是非 JSON 文本，已置空，将在学生下次查看报告时自动重新生成');
  }
} catch (e) {
  await client.query('ROLLBACK').catch(() => {});
  console.error('导入失败，已回滚：' + e.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
