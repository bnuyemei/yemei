/**
 * 学生登录密码工具：明文存储，默认密码为学号后六位
 */
function defaultPassword(stuNo) {
    return String(stuNo || '').trim().slice(-6);
}

// 明文比对；库里为空时按默认密码校验
function match(pwd, stored, stuNo) {
    var input = String(pwd || '').trim();
    if (!input) return false;
    var expect = String(stored || '').trim() || defaultPassword(stuNo);
    return input === expect;
}

module.exports = { defaultPassword: defaultPassword, match: match };
