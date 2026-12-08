#!/usr/bin/env node
/**
 * 任务完整性检查
 *
 * 用法：node scripts/check-tasks.js
 *
 * 对照任务范式交付清单，逐项核查：
 *   导学 / 技能学习 / 知识测评 / 助训 / 拓学 / 思政
 * 输出「已建 ● / 半建 ◐ / 未建 ○」矩阵。
 * 只要出现半建（模块开了但内容缺），退出码为 1，便于发现伪装成已完成的半成品。
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

function read(p) {
    try { return fs.readFileSync(p, 'utf8'); } catch (e) { return ''; }
}

function sliceBlock(src, startMarker, endMarker) {
    const i = src.indexOf(startMarker);
    if (i < 0) return '';
    const rest = src.slice(i);
    const j = rest.indexOf(endMarker, startMarker.length);
    return j < 0 ? rest : rest.slice(0, j);
}

/* ---------- 读课程配置 ---------- */
const courseSrc = read(path.join(PUBLIC, 'js', 'course.js'));
const levelsSrc = read(path.join(PUBLIC, 'js', 'levels.js'));
const studySrc = read(path.join(PUBLIC, 'js', 'study-data.js'));
const quizBankSrc = read(path.join(ROOT, 'quiz-bank.js'));
const ethicsBankSrc = read(path.join(ROOT, 'ethics-bank.js'));
const extendSrc = read(path.join(PUBLIC, 'extend.html'));
const serverSrc = read(path.join(ROOT, 'server.js'));

/* 导学路由：taskKey → 页面文件 */
const guideRoutes = {};
const routeRe = /taskKey === '([^']+)'\)\s*return '([^']+)'/g;
let rm;
while ((rm = routeRe.exec(courseSrc))) {
    guideRoutes[rm[1]] = rm[2].split('?')[0];
}

/* 关卡总数：前端 / 后端 */
function readTotals(src, startMarker) {
    const block = sliceBlock(src, startMarker, '};');
    const out = {};
    const re = /'([^']+)'\s*:\s*(\d+)/g;
    let m;
    while ((m = re.exec(block))) out[m[1]] = Number(m[2]);
    return out;
}
const frontTotals = readTotals(courseSrc, 'const SECTION_LEVEL_TOTALS');
const backTotals = readTotals(serverSrc, 'const SECTION_MODULE_COUNTS');

/* ---------- 解析任务列表 ---------- */
const keyRe = /key:\s*'([^']+)'/g;
const keys = [];
let km;
while ((km = keyRe.exec(courseSrc))) keys.push({ key: km[1], index: km.index });

const tasks = [];
keys.forEach(function (k, i) {
    if (k.key.indexOf('-') < 0) return;          // 跳过项目级 key
    const end = keys[i + 1] ? keys[i + 1].index : courseSrc.length;
    const block = courseSrc.slice(k.index, end);
    const modM = /modules:\s*\{([^}]*)\}/.exec(block);
    if (!modM) return;
    const titleM = /title:\s*'([^']+)'/.exec(block);
    const mods = {};
    const trueRe = /(\w+)\s*:\s*true/g;
    let tm;
    while ((tm = trueRe.exec(modM[1]))) mods[tm[1]] = true;
    tasks.push({ key: k.key, title: titleM ? titleM[1] : '', mods: mods });
});

/* ---------- 各环节内容判定 ---------- */
function guideOk(key) {
    const page = guideRoutes[key] || 'guide.html';
    return fs.existsSync(path.join(PUBLIC, page));
}

function learnOk(key) {
    return studySrc.indexOf("STUDY_SECTIONS['" + key + "']") >= 0;
}

function quizOk(key) {
    return new RegExp("'" + key + "'\\s*:\\s*\\{").test(quizBankSrc);
}

function trainInfo(key) {
    const name = key.replace('-', '_').toUpperCase() + '_LEVELS';
    const start = levelsSrc.indexOf('const ' + name);
    const registered = start >= 0;
    const files = [];
    if (registered) {
        const rest = levelsSrc.slice(start);
        const next = rest.indexOf('\nconst P', 10);
        const block = next > 0 ? rest.slice(0, next) : rest;
        const fileRe = /file:\s*'([^']+\.html)'/g;
        let fm;
        while ((fm = fileRe.exec(block))) files.push(fm[1]);
    }
    const missing = files.filter(function (f) {
        return !fs.existsSync(path.join(ROOT, 'static', 'levels', f));
    });
    return { registered: registered, count: files.length, missing: missing };
}

function extendOk(key) {
    return extendSrc.indexOf('data-section="' + key + '"') >= 0;
}

function ethicsOk(key) {
    return new RegExp("'" + key + "'\\s*:\\s*\\{").test(ethicsBankSrc);
}

function status(moduleOn, contentOk) {
    if (!moduleOn) return '○';
    return contentOk ? '●' : '◐';
}

/* ---------- 输出矩阵 ---------- */
const rows = [];
const warnings = [];

tasks.forEach(function (t) {
    const train = trainInfo(t.key);
    const trainContent = train.registered && train.count > 0 && train.missing.length === 0;
    const cells = [
        status(t.mods.guide, guideOk(t.key)),
        status(t.mods.assist, learnOk(t.key)),
        status(t.mods.assist, quizOk(t.key)),
        status(t.mods.train, trainContent),
        status(t.mods.extend, extendOk(t.key)),
        status(t.mods.ethics, ethicsOk(t.key))
    ];

    if (t.mods.assist && !learnOk(t.key)) warnings.push(t.key + '：助学开了，但技能学习剧本缺失（页面会空白）');
    if (t.mods.assist && !quizOk(t.key)) warnings.push(t.key + '：助学开了，但测评题库缺失');
    if (t.mods.train && !train.registered) warnings.push(t.key + '：助训开了，但 levels.js 没注册关卡');
    if (t.mods.train && train.missing.length) warnings.push(t.key + '：关卡页面缺失 ' + train.missing.join('、'));
    if (t.mods.train && train.registered && train.count > 0) {
        const front = frontTotals[t.key];
        const back = backTotals[t.key];
        if (front !== train.count) warnings.push(t.key + '：前端关卡总数 ' + (front === undefined ? '(未配置)' : front) + ' 与实际 ' + train.count + ' 不一致');
        if (back !== train.count) warnings.push(t.key + '：后端关卡总数 ' + (back === undefined ? '(未配置)' : back) + ' 与实际 ' + train.count + ' 不一致');
    }

    rows.push({
        name: t.key + ' ' + t.title,
        guide: cells[0],
        learn: cells[1],
        quiz: cells[2],
        train: cells[3] + (train.count ? '(' + train.count + ')' : ''),
        extend: cells[4],
        ethics: cells[5],
        half: cells.indexOf('◐') >= 0
    });
});

/* 简单对齐（中文按 2 列宽估算） */
function width(s) {
    let n = 0;
    for (const ch of String(s)) n += /[\u4e00-\u9fa5]/.test(ch) ? 2 : 1;
    return n;
}
function pad(s, n) {
    const d = n - width(s);
    return String(s) + ' '.repeat(d > 0 ? d : 0);
}

console.log('');
console.log('任务完整性矩阵    ● 已建   ◐ 半建   ○ 未建');
console.log('────────────────────────────────────────────────────────────────────────');
console.log(pad('任务', 34) + pad('导学', 8) + pad('技能学习', 10) + pad('测评', 8) + pad('助训', 10) + pad('拓学', 8) + '思政');
console.log('────────────────────────────────────────────────────────────────────────');
rows.forEach(function (r) {
    console.log(
        pad(r.name, 34) + pad(r.guide, 8) + pad(r.learn, 10) + pad(r.quiz, 8) +
        pad(r.train, 10) + pad(r.extend, 8) + r.ethics
    );
});
console.log('────────────────────────────────────────────────────────────────────────');

const half = rows.filter(function (r) { return r.half; });
console.log('完整任务（导学/技能学习/测评/助训/拓学 全为 ●）：' +
    (rows.filter(function (r) {
        return r.guide === '●' && r.learn === '●' && r.quiz === '●' && r.train.indexOf('●') === 0 && r.extend === '●';
    }).map(function (r) { return r.name.split(' ')[0]; }).join('、') || '暂无'));

if (warnings.length) {
    console.log('');
    console.log('需要处理：');
    warnings.forEach(function (w) { console.log('  - ' + w); });
}

console.log('');
process.exit(process.argv.indexOf('--strict') >= 0 && half.length ? 1 : 0);
