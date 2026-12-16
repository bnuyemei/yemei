/**
 * 数据访问层
 * 优先使用直连 PostgreSQL（DATABASE_URL），未配置时回退 Supabase PostgREST。
 * 对外暴露的方法签名保持一致：select / selectAll / insert / update / upsert / remove / count / ping
 */
var RAW_URL = (process.env.SUPABASE_URL || '').trim();
var RAW_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

var BASE = RAW_URL.replace(/\/+$/, '');
if (BASE && !/\/rest\/v1$/i.test(BASE)) BASE = BASE + '/rest/v1';

var SERVICE_ROLE = RAW_KEY;

// 当前平台独占的 PostgreSQL schema，与 public 里的旧版表隔离
var PROFILE = (process.env.SUPABASE_SCHEMA || 'coach').trim();

// 直连 PostgreSQL 连接串（例如火山云托管 PostgreSQL）
var RAW_DB_URL = (process.env.DATABASE_URL || process.env.PG_CONNECTION_STRING || '').trim();
var USE_PG = !!RAW_DB_URL;

function source() {
    if (USE_PG) return 'postgres';
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return 'env';
    return 'none';
}

function configured() {
    if (USE_PG) {
        return /^[\x21-\x7e]+$/.test(RAW_DB_URL);
    }
    if (!BASE || !SERVICE_ROLE) return false;
    // 密钥必须是可见 ASCII，否则是 .env 里还留着中文占位符
    if (!/^[\x21-\x7e]+$/.test(SERVICE_ROLE)) return false;
    return true;
}

function headers(extra) {
    var h = {
        'apikey': SERVICE_ROLE,
        'Content-Type': 'application/json',
        'Accept-Profile': PROFILE,
        'Content-Profile': PROFILE,
        'Prefer': 'return=representation'
    };
    // 新版 sb_secret_ 密钥由网关校验，不是 JWT，不能放 Authorization
    // 老版 service_role 是 JWT，必须带 Authorization
    if (SERVICE_ROLE.indexOf('eyJ') === 0) {
        h['Authorization'] = 'Bearer ' + SERVICE_ROLE;
    }
    if (extra) {
        Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    }
    return h;
}

function urlFor(table, params) {
    var u = BASE + '/' + table;
    if (params) {
        var parts = [];
        Object.keys(params).forEach(function (k) {
            var v = params[k];
            if (v === undefined || v === null || v === '') return;
            parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v)));
        });
        if (parts.length) u = u + '?' + parts.join('&');
    }
    return u;
}

function notConfigured() {
    var e = new Error('数据库未配置：请填写 .env 里的 DATABASE_URL（或 SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY）');
    e.status = 503;
    return e;
}

async function fetchJson(table, params, options) {
    if (!configured()) throw notConfigured();
    var res = await fetch(urlFor(table, params), Object.assign({ headers: headers() }, options || {}));
    if (!res.ok) {
        var txt = await res.text().catch(function () { return ''; });
        var err = new Error('Supabase ' + res.status + '：' + txt.slice(0, 300));
        err.status = res.status;
        err.body = txt;
        throw err;
    }
    var ct = res.headers.get('content-type') || '';
    if (ct.indexOf('application/json') > -1) return res.json();
    return res.text();
}

/* ==================== Supabase PostgREST 实现 ==================== */

// 查询：[{id:1, name:'张三'}]
function select(table, params) {
    var p = {};
    Object.keys(params || {}).forEach(function (k) { p[k] = params[k]; });
    if (!p.select) p.select = '*';
    return fetchJson(table, p, { method: 'GET' });
}

// 分页拉全量：绕过 Supabase 单次 1000 行的返回上限
async function selectAll(table, params, pageSize) {
    var size = pageSize || 1000;
    var out = [];
    var from = 0;
    for (;;) {
        var p = {};
        Object.keys(params || {}).forEach(function (k) { p[k] = params[k]; });
        if (!p.select) p.select = '*';
        var rows = await fetchJson(table, p, {
            method: 'GET',
            headers: headers({ 'Range': from + '-' + (from + size - 1) })
        });
        out = out.concat(rows);
        if (rows.length < size) break;
        from += size;
        if (from > 50000) break;
    }
    return out;
}

function insert(table, row) {
    return fetchJson(table, null, { method: 'POST', body: JSON.stringify(row) });
}

function update(table, row, filter) {
    var params = {};
    Object.keys(filter || {}).forEach(function (k) { params[k] = 'eq.' + filter[k]; });
    return fetchJson(table, params, { method: 'PATCH', body: JSON.stringify(row) });
}

// upsert 的冲突列必须放查询参数 on_conflict（不是请求头）
function upsert(table, row, conflictKey) {
    var params = conflictKey ? { on_conflict: conflictKey } : null;
    return fetchJson(table, params, {
        method: 'POST',
        body: JSON.stringify(row),
        headers: headers({ Prefer: 'return=representation,resolution=merge-duplicates' })
    });
}

function remove(table, filter) {
    var params = {};
    Object.keys(filter || {}).forEach(function (k) { params[k] = 'eq.' + filter[k]; });
    return fetchJson(table, params, { method: 'DELETE' });
}

// 精确计数：读 Content-Range 的 total，不受单次返回行数限制
async function count(table, params) {
    if (!configured()) throw notConfigured();
    var p = {};
    Object.keys(params || {}).forEach(function (k) { p[k] = params[k]; });
    p.select = '*';
    p.limit = 1;
    var res = await fetch(urlFor(table, p), { headers: headers({ Prefer: 'count=exact' }) });
    if (!res.ok) {
        var txt = await res.text().catch(function () { return ''; });
        var err = new Error('Supabase ' + res.status + '：' + txt.slice(0, 300));
        err.status = res.status;
        throw err;
    }
    var cr = res.headers.get('content-range') || '';
    var n = parseInt(cr.split('/')[1], 10);
    return isNaN(n) ? 0 : n;
}

function ping() {
    if (!configured()) return Promise.resolve({ ok: false, reason: 'not-configured' });
    var t0 = Date.now();
    return select('students', { select: 'id', limit: 1 })
        .then(function () { return { ok: true, ms: Date.now() - t0 }; })
        .catch(function (e) { return { ok: false, reason: e.message }; });
}

/* ==================== 直连 PostgreSQL 实现 ==================== */
var pgPool = null;

function parseTs(v) {
    if (v === null || v === undefined) return v;
    if (v instanceof Date) return v.toISOString();
    var s = String(v).trim();
    // pg 返回的 timestamptz 形如 2026-12-15 09:02:12.44+00，转成标准 ISO
    s = s.replace(' ', 'T').replace(/([+-]\d{2})$/, '$1:00');
    var d = new Date(s);
    return isNaN(d.getTime()) ? String(v) : d.toISOString();
}

function getPool() {
    if (pgPool) return pgPool;
    var pg = require('pg');
    // 与 Supabase PostgREST 的 JSON 输出保持一致的字段类型
    pg.types.setTypeParser(20, function (v) { return v === null ? null : Number(v); }); // int8 -> number
    pg.types.setTypeParser(1114, parseTs); // timestamp
    pg.types.setTypeParser(1184, parseTs); // timestamptz
    pgPool = new pg.Pool({ connectionString: RAW_DB_URL, max: 10 });
    pgPool.on('error', function (e) {
        console.error('[pg] idle client error: ' + e.message);
    });
    return pgPool;
}

var IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
function qSql(id) {
    if (!IDENT_RE.test(id)) throw new Error('非法标识符：' + id);
    return '"' + id + '"';
}
function tbl(table) {
    return qSql(PROFILE) + '.' + qSql(table);
}

// jsonb 列：写入时把 JS 对象/数组序列化成 JSON 字符串，避免 pg 把数组变成 PG 数组字面量
var JSON_COLS = {
    audit_logs: ['target_ids', 'detail'],
    ethics_materials: ['quiz'],
    extend_attempts: ['checks', 'transfer_checks'],
    learning_reports: ['metrics', 'ai_text'],
    survey_responses: ['answers'],
    wrong_questions: ['options']
};
function prepValue(table, col, val) {
    if (val === undefined) return null;
    if (val !== null && typeof val !== 'string' && JSON_COLS[table] && JSON_COLS[table].indexOf(col) > -1) {
        return JSON.stringify(val);
    }
    return val;
}

var SPECIAL_KEYS = { select: 1, order: 1, limit: 1, offset: 1 };
var OPS = { eq: '=', neq: '<>', gt: '>', gte: '>=', lt: '<', lte: '<=' };

function buildWhere(params, startIndex) {
    var conds = [];
    var vals = [];
    var idx = startIndex || 0;
    Object.keys(params || {}).forEach(function (k) {
        if (SPECIAL_KEYS[k]) return;
        var v = params[k];
        if (v === undefined || v === null || v === '') return;
        var s = String(v);
        if (s === 'is.null') {
            conds.push(qSql(k) + ' IS NULL');
            return;
        }
        var m = /^(eq|neq|gt|gte|lt|lte)\.([\s\S]*)$/.exec(s);
        var op = '=';
        var val = s;
        if (m) {
            op = OPS[m[1]];
            val = m[2];
        }
        idx += 1;
        vals.push(val);
        conds.push(qSql(k) + ' ' + op + ' $' + idx);
    });
    return { wheres: conds.length ? ' WHERE ' + conds.join(' AND ') : '', vals: vals };
}

function selectCols(sel) {
    if (!sel || sel === '*') return '*';
    return String(sel).split(',').map(function (s) { return s.trim(); })
        .filter(function (s) { return !!s; }).map(qSql).join(', ');
}

function orderSql(order) {
    if (!order) return '';
    var parts = String(order).split(',').map(function (s) { return s.trim(); })
        .filter(function (s) { return !!s; }).map(function (p) {
            var bits = p.split('.');
            var dir = (bits[1] || 'asc').toLowerCase() === 'desc' ? 'DESC' : 'ASC';
            return qSql(bits[0]) + ' ' + dir;
        });
    return parts.length ? ' ORDER BY ' + parts.join(', ') : '';
}

function pgQuery(sql, vals) {
    if (!configured()) return Promise.reject(notConfigured());
    return getPool().query(sql, vals);
}

async function pgSelect(table, params) {
    var p = params || {};
    var where = buildWhere(p);
    var vals = where.vals.slice();
    var sql = 'SELECT ' + selectCols(p.select) + ' FROM ' + tbl(table) + where.wheres + orderSql(p.order);
    if (p.limit !== undefined && p.limit !== null && p.limit !== '') {
        vals.push(Number(p.limit));
        sql += ' LIMIT $' + vals.length;
    }
    if (p.offset !== undefined && p.offset !== null && p.offset !== '') {
        vals.push(Number(p.offset));
        sql += ' OFFSET $' + vals.length;
    }
    var r = await pgQuery(sql, vals);
    return r.rows;
}

function pgSelectAll(table, params) {
    return pgSelect(table, params);
}

async function pgInsert(table, row) {
    if (Array.isArray(row)) {
        var out = [];
        for (var i = 0; i < row.length; i++) {
            out = out.concat(await pgInsert(table, row[i]));
        }
        return out;
    }
    var cols = Object.keys(row || {}).filter(function (k) { return row[k] !== undefined; });
    if (!cols.length) {
        var r0 = await pgQuery('INSERT INTO ' + tbl(table) + ' DEFAULT VALUES RETURNING *', []);
        return r0.rows;
    }
    var vals = cols.map(function (c) { return prepValue(table, c, row[c]); });
    var ph = cols.map(function (_, i) { return '$' + (i + 1); });
    var sql = 'INSERT INTO ' + tbl(table) + ' (' + cols.map(qSql).join(', ') + ') VALUES (' + ph.join(', ') + ') RETURNING *';
    var r = await pgQuery(sql, vals);
    return r.rows;
}

async function pgUpdate(table, row, filter) {
    var cols = Object.keys(row || {}).filter(function (k) { return row[k] !== undefined; });
    if (!cols.length) return [];
    var vals = cols.map(function (c) { return prepValue(table, c, row[c]); });
    var sets = cols.map(function (c, i) { return qSql(c) + ' = $' + (i + 1); });
    var where = buildWhere(filter, vals.length);
    var sql = 'UPDATE ' + tbl(table) + ' SET ' + sets.join(', ') + where.wheres + ' RETURNING *';
    var r = await pgQuery(sql, vals.concat(where.vals));
    return r.rows;
}

async function pgUpsert(table, row, conflictKey) {
    var cols = Object.keys(row || {}).filter(function (k) { return row[k] !== undefined; });
    var vals = cols.map(function (c) { return prepValue(table, c, row[c]); });
    var ph = cols.map(function (_, i) { return '$' + (i + 1); });
    var conflictCols = String(conflictKey || '').split(',').map(function (s) { return s.trim(); })
        .filter(function (s) { return !!s; });
    var sql = 'INSERT INTO ' + tbl(table) + ' (' + cols.map(qSql).join(', ') + ') VALUES (' + ph.join(', ') + ')';
    if (conflictCols.length) {
        var updates = cols.filter(function (c) { return conflictCols.indexOf(c) < 0; })
            .map(function (c) { return qSql(c) + ' = EXCLUDED.' + qSql(c); });
        sql += ' ON CONFLICT (' + conflictCols.map(qSql).join(', ') + ') ' +
            (updates.length ? 'DO UPDATE SET ' + updates.join(', ') : 'DO NOTHING');
    }
    sql += ' RETURNING *';
    var r = await pgQuery(sql, vals);
    return r.rows;
}

async function pgRemove(table, filter) {
    var where = buildWhere(filter);
    var r = await pgQuery('DELETE FROM ' + tbl(table) + where.wheres + ' RETURNING *', where.vals);
    return r.rows;
}

async function pgCount(table, params) {
    var p = {};
    Object.keys(params || {}).forEach(function (k) { p[k] = params[k]; });
    var where = buildWhere(p);
    var r = await pgQuery('SELECT count(*)::int AS cnt FROM ' + tbl(table) + where.wheres, where.vals);
    return Number(r.rows[0].cnt) || 0;
}

async function pgPing() {
    if (!configured()) return { ok: false, reason: 'not-configured' };
    var t0 = Date.now();
    try {
        await pgQuery('SELECT 1 FROM ' + tbl('students') + ' LIMIT 1', []);
        return { ok: true, ms: Date.now() - t0 };
    } catch (e) {
        return { ok: false, reason: e.message };
    }
}

// 排查用：只暴露连接信息，不暴露完整密钥
function envInfo() {
    var info = {
        mode: USE_PG ? 'postgres' : 'rest',
        schema: PROFILE,
        urlHost: '',
        keyPrefix: SERVICE_ROLE.slice(0, 9),
        keyLen: SERVICE_ROLE.length,
        keyHasSpace: /\s/.test(SERVICE_ROLE),
        keyKind: SERVICE_ROLE.indexOf('sb_secret_') === 0 ? 'new' :
                 (SERVICE_ROLE.indexOf('eyJ') === 0 ? 'jwt' : 'unknown'),
        keyRef: ''
    };
    if (USE_PG) {
        try {
            info.urlHost = new URL(RAW_DB_URL).host;
        } catch (e) { info.urlHost = 'invalid-url'; }
        return info;
    }
    try {
        if (BASE) info.urlHost = new URL(BASE).host.split('.')[0];
    } catch (e) { info.urlHost = 'invalid-url'; }
    if (info.keyKind === 'jwt') {
        try {
            info.keyRef = JSON.parse(Buffer.from(SERVICE_ROLE.split('.')[1], 'base64').toString()).ref || '';
        } catch (e) { info.keyRef = 'decode-failed'; }
    }
    return info;
}

/* ---------- Supabase Storage（素材图片/视频，不落本地磁盘） ---------- */
var STORAGE_ROOT = (function () {
    var base = RAW_URL.replace(/\/+$/, '').replace(/\/rest\/v1$/i, '');
    return base ? base + '/storage/v1' : '';
})();

function storageConfigured() {
    return !!(STORAGE_ROOT && SERVICE_ROLE && /^[\x21-\x7e]+$/.test(SERVICE_ROLE));
}

function storageHeaders(extra) {
    var h = { apikey: SERVICE_ROLE, Authorization: 'Bearer ' + SERVICE_ROLE };
    if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    return h;
}

async function storageFetch(path, options) {
    if (!storageConfigured()) throw notConfigured();
    var opts = options || {};
    var res = await fetch(STORAGE_ROOT + path, {
        method: opts.method || 'GET',
        headers: storageHeaders(opts.headers),
        body: opts.body
    });
    // 新版 sb_secret_ 密钥有时不接受 Bearer，退回到只用 apikey 再试一次
    if (res.status === 401) {
        res = await fetch(STORAGE_ROOT + path, {
            method: opts.method || 'GET',
            headers: storageHeaders(opts.retryHeaders),
            body: opts.body
        });
    }
    if (!res.ok) {
        var txt = await res.text().catch(function () { return ''; });
        var err = new Error('Storage ' + res.status + '：' + txt.slice(0, 300));
        err.status = res.status;
        err.body = txt;
        throw err;
    }
    var ct = res.headers.get('content-type') || '';
    return ct.indexOf('application/json') > -1 ? res.json() : res.text();
}

// 桶不存在时自动创建（公开读，便于学生端直接加载图片/视频）
async function ensureBucket(bucket) {
    try {
        await storageFetch('/bucket/' + encodeURIComponent(bucket));
        return;
    } catch (e) {
        // Storage 对不存在的桶返回 400 NoSuchBucket（部分版本是 404）
        if (e.status !== 404 && e.status !== 400) throw e;
    }
    await storageFetch('/bucket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        retryHeaders: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: bucket, name: bucket, public: true })
    });
}

async function uploadObject(bucket, objectPath, buffer, contentType) {
    await storageFetch('/object/' + encodeURIComponent(bucket) + '/' + objectPath, {
        method: 'POST',
        headers: { 'Content-Type': contentType, 'x-upsert': 'true' },
        retryHeaders: { 'Content-Type': contentType, 'x-upsert': 'true' },
        body: buffer
    });
}

function publicUrl(bucket, objectPath) {
    var root = STORAGE_ROOT.replace(/\/storage\/v1$/, '');
    return root + '/storage/v1/object/public/' + bucket + '/' + objectPath;
}

var impl = USE_PG ? {
    select: pgSelect,
    selectAll: pgSelectAll,
    insert: pgInsert,
    update: pgUpdate,
    upsert: pgUpsert,
    remove: pgRemove,
    count: pgCount,
    ping: pgPing
} : {
    select: select,
    selectAll: selectAll,
    insert: insert,
    update: update,
    upsert: upsert,
    remove: remove,
    count: count,
    ping: ping
};

module.exports = {
    configured: configured,
    source: source,
    envInfo: envInfo,
    select: impl.select,
    selectAll: impl.selectAll,
    insert: impl.insert,
    update: impl.update,
    upsert: impl.upsert,
    remove: impl.remove,
    count: impl.count,
    ping: impl.ping,
    ensureBucket: ensureBucket,
    uploadObject: uploadObject,
    publicUrl: publicUrl
};
