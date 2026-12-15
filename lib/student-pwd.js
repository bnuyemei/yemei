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

// 密码是否仍为初始默认密码（库里为空也视为初始状态），用于强制改密判断
function isDefault(stored, stuNo) {
    var s = String(stored || '').trim();
    return !s || s === defaultPassword(stuNo);
}

module.exports = { defaultPassword: defaultPassword, match: match, isDefault: isDefault };
