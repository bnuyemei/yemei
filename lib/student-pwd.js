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

/* 常见弱口令（小写比较） */
const WEAK_PASSWORDS = [
    '123456', '1234567', '12345678', '123456789', '1234567890',
    '11111111', '88888888', '00000000', '66666666',
    'password', 'password1', 'password123', 'qwerty', 'qwerty123',
    'abc123', 'abcd1234', 'abcdefgh', '1q2w3e4r', '1qaz2wsx',
    'iloveyou', 'admin123', 'welcome', 'a123456', 'a12345678',
    'student', 'teacher'
];

/* 4 位及以上连续顺序/倒序字符（数字或字母） */
const SEQ4 = (function () {
    const s = '0123456789abcdefghijklmnopqrstuvwxyz';
    const set = {};
    for (let i = 0; i + 4 <= s.length; i++) {
        const seg = s.slice(i, i + 4);
        set[seg] = 1;
        set[seg.split('').reverse().join('')] = 1;
    }
    return set;
})();

/**
 * 学生密码强度校验（实用中等强度）
 * 8~20 位，必须同时包含字母和数字；禁止纯数字/纯字母、学号或学号后 6 位、
 * 常见弱口令、连续重复字符（如 aaa）和 4 位以上顺序字符（如 1234 / abcd）。
 * 返回 { ok: true } 或 { ok: false, message }
 */
function checkStrength(plain, stuNo) {
    const pwd = String(plain || '').trim();
    if (pwd.length < 8 || pwd.length > 20) {
        return { ok: false, message: '新密码长度需为 8~20 位' };
    }
    if (!/[A-Za-z]/.test(pwd) || !/[0-9]/.test(pwd)) {
        return { ok: false, message: '新密码必须同时包含字母和数字' };
    }
    const low = pwd.toLowerCase();
    const no = String(stuNo || '').trim().toLowerCase();
    if (no) {
        const tail = no.slice(-6);
        if (low === no || low.indexOf(no) > -1 || (tail.length >= 6 && low.indexOf(tail) > -1)) {
            return { ok: false, message: '新密码不能包含学号或学号后六位' };
        }
    }
    if (WEAK_PASSWORDS.indexOf(low) > -1) {
        return { ok: false, message: '新密码太常见，请换一个' };
    }
    if (/(.)\1\1/.test(low)) {
        return { ok: false, message: '新密码不能包含连续重复的字符' };
    }
    for (let i = 0; i + 4 <= low.length; i++) {
        if (SEQ4[low.slice(i, i + 4)]) {
            return { ok: false, message: '新密码不能包含连续顺序的字符' };
        }
    }
    return { ok: true };
}

// 是否需要教师重置：未哈希（旧明文/空）或标记为初始密码 d
function isDefault(stored) {
    const s = String(stored || '').trim();
    if (!isHashed(s)) return true;
    return s.split('$')[1] === 'd';
}

/* ==================== 教师查看明文用：可逆加密（AES-256-GCM） ====================
 * 仅教师端接口解密查看；存储格式：enc$<iv>$<tag>$<ciphertext>（base64url）
 * 密钥来源：STUDENT_PWD_KEY，未配置时退回到现有服务器密钥（教师口令哈希 / Supabase service key），
 * 保证同一套 .env 下加密与解密一致。 */
const ENC_ALGO = 'aes-256-gcm';

function encKey() {
    const secret = String(process.env.STUDENT_PWD_KEY || '').trim() ||
        String(process.env.TEACHER_PWD_HASH || '').trim() ||
        String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!secret) return null;
    return crypto.createHash('sha256').update('student-pwd-enc:' + secret).digest();
}

function encryptPlain(plain) {
    const key = encKey();
    const pwd = String(plain || '').trim();
    if (!key || !pwd) return '';
    try {
        const iv = crypto.randomBytes(12);
        const cipher = crypto.createCipheriv(ENC_ALGO, key, iv);
        const enc = Buffer.concat([cipher.update(pwd, 'utf8'), cipher.final()]);
        const tag = cipher.getAuthTag();
        return 'enc$' + iv.toString('base64url') + '$' + tag.toString('base64url') + '$' + enc.toString('base64url');
    } catch (e) {
        return '';
    }
}

function decryptPlain(stored) {
    const key = encKey();
    const s = String(stored || '').trim();
    if (!key || !s) return '';
    const parts = s.split('$');
    if (parts.length !== 4 || parts[0] !== 'enc') return '';
    try {
        const decipher = crypto.createDecipheriv(ENC_ALGO, key, Buffer.from(parts[1], 'base64url'));
        decipher.setAuthTag(Buffer.from(parts[2], 'base64url'));
        const out = Buffer.concat([decipher.update(Buffer.from(parts[3], 'base64url')), decipher.final()]);
        return out.toString('utf8');
    } catch (e) {
        return '';
    }
}

module.exports = {
    defaultPassword: defaultPassword,
    hash: hash,
    verify: verify,
    verifySync: verifySync,
    match: match,
    isDefault: isDefault,
    isHashed: isHashed,
    checkStrength: checkStrength,
    encryptPlain: encryptPlain,
    decryptPlain: decryptPlain
};
