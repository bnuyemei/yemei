#!/usr/bin/env node
/**
 * 新任务脚手架（克隆式）
 *
 * 用法：
 *   node scripts/new-task.js --key=p4-3 --from=p4-2 --scene=menu-props --title="父组件向子组件传值"
 *
 * 说明：
 *   1. 克隆一个已跑通的参考任务的导学页，替换 sectionId、场景名、标题；
 *   2. 只生成结构，不编内容；效果图、剧本、题库、关卡、拓学仍需人工补；
 *   3. 执行完会打印一份「还需人工补」的清单。
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

/* 已跑通的导学页映射：sectionId → 页面名（不含扩展名） */
const GUIDE_MAP = {
    'p3-1': 'guide',
    'p3-3': 'guide-lifecycle',
    'p4-1': 'guide-component',
    'p4-2': 'guide-switch'
};

/* 已知导学页的标题，克隆时替换掉 */
const TITLES = {
    'p3-1': '计算属性 · 买苹果案例',
    'p3-3': '生命周期 · 搜索框案例',
    'p4-1': '组件注册 · 打卡器案例',
    'p4-2': '组件切换 · 运单详情案例'
};

function parseArgs(argv) {
    const out = {};
    argv.slice(2).forEach(function (a) {
        const m = /^--([^=]+)=([\s\S]*)$/.exec(a);
        if (m) out[m[1]] = m[2];
    });
    return out;
}

function fail(msg) {
    console.error('✗ ' + msg);
    process.exit(1);
}

function main() {
    const args = parseArgs(process.argv);
    const key = args.key;
    const from = args.from || 'p4-2';
    const scene = args.scene;
    const title = args.title || '（待定标题）';

    if (!key) fail('缺少 --key，例如 --key=p4-3');
    if (!/^[a-z0-9]+-[a-z0-9]+$/.test(key)) fail('--key 需要形如 p4-3');
    if (!scene) fail('缺少 --scene，例如 --scene=menu-props');

    const fromScene = GUIDE_MAP[from];
    if (!fromScene) fail('--from 只能是 ' + Object.keys(GUIDE_MAP).join(' / '));

    const srcHtml = path.join(PUBLIC, fromScene + '.html');
    const srcJs = path.join(PUBLIC, 'js', fromScene + '.js');
    if (!fs.existsSync(srcHtml) || !fs.existsSync(srcJs)) {
        fail('参考任务的导学文件不存在：' + srcHtml);
    }

    const outHtml = path.join(PUBLIC, 'guide-' + scene + '.html');
    const outJs = path.join(PUBLIC, 'js', 'guide-' + scene + '.js');
    if (!args.force && (fs.existsSync(outHtml) || fs.existsSync(outJs))) {
        fail('目标文件已存在；确认要覆盖请加 --force');
    }

    function transform(text) {
        let t = text;
        // 页面名：先替换长串，避免 guide 误伤 guide-xxx
        t = t.split('guide-' + fromScene).join('guide-' + scene);
        // PAGE_COACH key：guide-p4-2 → guide-p4-3
        t = t.split('guide-' + from).join('guide-' + key);
        // 标题
        if (TITLES[from]) t = t.split(TITLES[from]).join(title);
        // 旧案例效果图 → 新场景效果图（提示人工准备）
        t = t.split('guide-waybill-').join('guide-' + scene + '-');
        // sectionId
        t = t.split(from).join(key);
        return t;
    }

    let html = transform(fs.readFileSync(srcHtml, 'utf8'));
    let js = transform(fs.readFileSync(srcJs, 'utf8'));

    // 新页面脚本版本从 1 开始
    html = html.replace(new RegExp('guide-' + scene + '\\.js\\?v=\\d+'), 'guide-' + scene + '.js?v=1');
    // p3-1 的通用 guide.js 需要单独改名
    if (fromScene === 'guide') {
        html = html.split('js/guide.js').join('js/guide-' + scene + '.js');
    }

    fs.writeFileSync(outHtml, html, 'utf8');
    fs.writeFileSync(outJs, js, 'utf8');

    console.log('✓ 已生成：');
    console.log('  ' + path.relative(ROOT, outHtml));
    console.log('  ' + path.relative(ROOT, outJs));
    console.log('');
    console.log('还需人工补（按任务范式开工顺序）：');
    console.log('  1. 效果图：public/images/guide-' + scene + '-*.png（开场态 + 关键变化态）');
    console.log('  2. 技能学习剧本：public/js/study-data.js → STUDY_SECTIONS[\'' + key + '\']');
    console.log('  3. 测评题库：quiz-bank.js 的 \'' + key + '\'、quiz.js 的 SECTION_META / TOPIC_NAMES');
    console.log('  4. 助训关卡：levels.js 的 ' + key.toUpperCase().replace('-', '_') + '_LEVELS + public/levels/' + key + '-*.html');
    console.log('  5. 拓学案例：extend.html 加 data-section="' + key + '"，素材放 public/materials/');
    console.log('  6. 入口与总数：course.js 的 modules / moduleUrl / SECTION_LEVEL_TOTALS，server.js 的 SECTION_MODULE_COUNTS');
    console.log('  7. 悬浮球预设：quiz-coach.js 的 QUICK_QUESTIONS[\'' + key + '\']');
    console.log('  8. 跑一遍：node scripts/check-tasks.js');
    console.log('');
    console.log('moduleUrl 参考：if (taskKey === \'' + key + '\') return \'guide-' + scene + '.html?section=\' + taskKey;');
}

main();
