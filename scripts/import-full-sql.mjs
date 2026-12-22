import fs from 'node:fs';
import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const conn = (process.env.DATABASE_URL || process.env.PG_CONNECTION_STRING || '').trim();

if (!file || !conn) {
  console.error('用法: 设置环境变量 DATABASE_URL 为目标库连接串后执行 node scripts/import-full-sql.mjs <coach-full.sql>');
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
console.log('导入文件  : ' + file);

const sql = fs.readFileSync(file, 'utf8');
const client = new pg.Client({ connectionString: conn });
await client.connect();

try {
  const t0 = Date.now();
  await client.query(sql);
  console.log('导入完成，用时 ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
  const tables = await client.query(
    "select table_name from information_schema.tables where table_schema='coach' and table_type='BASE TABLE' order by table_name"
  );
  for (const row of tables.rows) {
    const c = await client.query('select count(*)::int as n from coach."' + row.table_name + '"');
    console.log('  ' + row.table_name.padEnd(22) + c.rows[0].n);
  }
} catch (e) {
  console.error('导入失败: ' + e.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
