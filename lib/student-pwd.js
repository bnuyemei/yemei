/**
 * 学生密码工具：scrypt 哈希存储
 * 格式：scrypt$<d|n>$<salt>$<hash>（base64url，总长 58 字符，适配 students.pwd varchar(64)）
 * 标记 d：初始密码；n：教师重置或学生修改后的正式密码
 */
const crypto = require('crypto');
const KEY_LEN = 24;
const SALT_LEN = 12;
const SCRYPT_OPTS = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

function defaultPassword(stuNo) {
    return String(stuNo || '').trim().slice(-6);
}

function isHashed(stored) {
    return String(stored || '').trim().indexOf('scrypt$') === 0;
}

function hash(plain, isDefaultFlag) {
    const pwd = String(plain || '').trim();
    const salt = crypto.randomBytes(SALT_LEN).toString('base64url');
    const flag = isDefaultFlag ? 'd' : 'n';
    return new Promise(function (resolve, reject) {
        crypto.scrypt(pwd, salt, KEY_LEN, SCRYPT_OPTS, function (err, key) {
            if (err) return reject(err);
            resolve('scrypt$' + flag + '$' + salt + '$' + key.toString('base64url'));
        });
    });
}

function verify(plain, stored) {
    const pwd = String(plain || '').trim();
    if (!pwd) return Promise.resolve(false);
    const parts = String(stored || '').trim().split('$');
    if (parts.length !== 4 || parts[0] !== 'scrypt') return Promise.resolve(false);
    const salt = parts[2];
    const expect = Buffer.from(parts[3], 'base64url');
    return new Promise(function (resolve) {
        crypto.scrypt(pwd, salt, KEY_LEN, SCRYPT_OPTS, function (err, key) {
            if (err || key.length !== expect.length) return resolve(false);
            resolve(crypto.timingSafeEqual(key, expect));
        });
    });
}

// 同步校验（教师口令等同步中间件场景使用）
function verifySync(plain, stored) {
    const pwd = String(plain || '').trim();
    if (!pwd) return false;
    const parts = String(stored || '').trim().split('$');
    if (parts.length !== 4 || parts[0] !== 'scrypt') return false;
    try {
        const expect = Buffer.from(parts[3], 'base64url');
        const key = crypto.scryptSync(pwd, parts[2], KEY_LEN, SCRYPT_OPTS);
        return key.length === expect.length && crypto.timingSafeEqual(key, expect);
    } catch (e) {
        return false;
    }
}

// 只接受哈希记录；旧的明文密码不再兼容，需教师一键重置
async function match(pwd, stored) {
    const input = String(pwd || '').trim();
    if (!input || !isHashed(stored)) return false;
    return verify(input, stored);
}

// 是否需要教师重置：未哈希（旧明文/空）或标记为初始密码 d
function isDefault(stored) {
    const s = String(stored || '').trim();
    if (!isHashed(s)) return true;
    return s.split('$')[1] === 'd';
}

module.exports = {
    defaultPassword: defaultPassword,
    hash: hash,
    verify: verify,
    verifySync: verifySync,
    match: match,
    isDefault: isDefault,
    isHashed: isHashed
};
