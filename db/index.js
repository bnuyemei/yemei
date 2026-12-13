/**
 * Supabase PostgREST 数据访问层
 * 只发 HTTP 请求，不读写本地文件系统（扣子容器只读，且多实例部署）
 * 环境变量统一使用裸名 SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY
 */
var RAW_URL = (process.env.SUPABASE_URL || '').trim();
var RAW_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

var BASE = RAW_URL.replace(/\/+$/, '');
if (BASE && !/\/rest\/v1$/i.test(BASE)) BASE = BASE + '/rest/v1';

var SERVICE_ROLE = RAW_KEY;

// 当前平台独占的 PostgreSQL schema，与 public 里的旧版表隔离
var PROFILE = (process.env.SUPABASE_SCHEMA || 'coach').trim();

function source() {
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return 'env';
    return 'none';
}

function configured() {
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
    var e = new Error('Supabase 未配置：.env 里的 SUPABASE_SERVICE_ROLE_KEY 还没填（或仍是中文占位符）');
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

// 排查用：只暴露连接信息，不暴露完整密钥
function envInfo() {
    var host = '';
    try {
        if (BASE) host = new URL(BASE).host.split('.')[0];
    } catch (e) { host = 'invalid-url'; }
    var info = {
        urlHost: host,
        keyPrefix: SERVICE_ROLE.slice(0, 9),
        keyLen: SERVICE_ROLE.length,
        keyHasSpace: /\s/.test(SERVICE_ROLE),
        keyKind: SERVICE_ROLE.indexOf('sb_secret_') === 0 ? 'new' :
                 (SERVICE_ROLE.indexOf('eyJ') === 0 ? 'jwt' : 'unknown'),
        keyRef: ''
    };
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

function storageHeaders(extra) {
    var h = { apikey: SERVICE_ROLE, Authorization: 'Bearer ' + SERVICE_ROLE };
    if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    return h;
}

async function storageFetch(path, options) {
    if (!configured()) throw notConfigured();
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

module.exports = {
    configured: configured,
    source: source,
    envInfo: envInfo,
    select: select,
    selectAll: selectAll,
    insert: insert,
    update: update,
    upsert: upsert,
    remove: remove,
    count: count,
    ping: ping,
    ensureBucket: ensureBucket,
    uploadObject: uploadObject,
    publicUrl: publicUrl
};
