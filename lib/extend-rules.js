/**
 * 拓学在线编码提交 · 服务端写法检查规则
 *
 * 覆盖 p4-4 以外的 26 个拓学任务（p4-4 由 server.js 中的 analyzeExtendP444 处理），
 * 含新增的 p5-1 ~ p5-3、p6-1 ~ p6-4、p7-1 ~ p7-3（工程沙盘 / Vue Router / axios）。
 * 不依赖 acorn：先剔除 HTML/JS 注释，再用正则 + 简单字符串/括号匹配做源码检查；
 * 代码有语法错误时不会抛异常，只把对应项判为未通过并说明原因。
 *
 * 对外接口：
 *   const extendRules = require('./lib/extend-rules');
 *   extendRules.analyze(sectionId, extendNo, code)
 *     -> [{ key, label, ok, detail }]
 */
'use strict';

/* ==================== 通用工具 ==================== */

function ok(detail) {
    return { ok: true, detail: detail };
}

function fail(detail) {
    return { ok: false, detail: detail };
}

function escRe(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** 去掉 HTML 注释（TODO 提示都写在注释里，必须先去掉，避免把提示当成学生代码） */
function stripHtmlComments(s) {
    return String(s || '').replace(/<!--[\s\S]*?-->/g, ' ');
}

/**
 * 去掉 JS 注释，保留字符串/模板字符串/正则字面量内容。
 * 只用于 <script> 内部，避免把 // TODO 里的示例写法误判成已实现。
 */
function stripJsComments(src) {
    const s = String(src || '');
    let out = '';
    let i = 0;
    let lastSig = '';
    const regexPrev = /[(,=:[!&|?{};+\-*%<>~^]/;
    while (i < s.length) {
        const ch = s[i];
        const next = s[i + 1];
        if (ch === '/' && next === '/') {
            while (i < s.length && s[i] !== '\n') i++;
            out += '\n';
            continue;
        }
        if (ch === '/' && next === '*') {
            i += 2;
            while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i++;
            i += 2;
            out += ' ';
            continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') {
            const q = ch;
            out += ch;
            i++;
            while (i < s.length) {
                const c = s[i];
                out += c;
                if (c === '\\' && i + 1 < s.length) {
                    out += s[i + 1];
                    i += 2;
                    continue;
                }
                i++;
                if (c === q) break;
            }
            lastSig = q;
            continue;
        }
        if (ch === '/' && (lastSig === '' || regexPrev.test(lastSig))) {
            out += ch;
            i++;
            let inClass = false;
            while (i < s.length) {
                const c = s[i];
                out += c;
                if (c === '\\' && i + 1 < s.length) {
                    out += s[i + 1];
                    i += 2;
                    continue;
                }
                i++;
                if (c === '[') inClass = true;
                else if (c === ']') inClass = false;
                else if (c === '/' && !inClass) break;
                else if (c === '\n') break;
            }
            lastSig = '/';
            continue;
        }
        out += ch;
        if (!/\s/.test(ch)) lastSig = ch;
        i++;
    }
    return out;
}

/** 只保留页面 HTML（去掉 style / script / 注释），用于模板结构检查 */
function htmlOnly(raw) {
    let s = stripHtmlComments(raw);
    s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
    s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    return s;
}

/** 取出所有内联 JS（跳过外链脚本与 text/plain 模板块），并去掉 JS 注释 */
function scriptsOf(raw) {
    const s = String(raw || '');
    const parts = [];
    const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = re.exec(s))) {
        const attrs = m[1] || '';
        if (/\bsrc\s*=/i.test(attrs)) continue;
        const tm = /\btype\s*=\s*["']([^"']+)["']/i.exec(attrs);
        if (tm && !/^(text\/javascript|application\/javascript|module)$/i.test(tm[1])) continue;
        parts.push(stripJsComments(m[2] || ''));
    }
    return parts.join('\n;\n');
}

/** 字符串感知的括号配对：从 startIdx 的 { / [ / ( 找到对应闭合位置 */
function findBalanced(text, startIdx) {
    const s = String(text || '');
    const open = s[startIdx];
    const close = open === '{' ? '}' : open === '[' ? ']' : open === '(' ? ')' : '';
    if (!close) return -1;
    let depth = 0;
    let quote = '';
    for (let i = startIdx; i < s.length; i++) {
        const ch = s[i];
        if (quote) {
            if (ch === '\\') { i++; continue; }
            if (ch === quote) quote = '';
            continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
        if (ch === open) depth++;
        else if (ch === close) {
            depth--;
            if (depth === 0) return i;
        }
    }
    return -1;
}

/** 按顶层逗号切分参数串（忽略字符串与括号内部的逗号） */
function splitTopLevel(str) {
    const s = String(str || '');
    const parts = [];
    let depth = 0;
    let quote = '';
    let cur = '';
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (quote) {
            cur += ch;
            if (ch === '\\' && i + 1 < s.length) { cur += s[i + 1]; i++; continue; }
            if (ch === quote) quote = '';
            continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') { quote = ch; cur += ch; continue; }
        if (ch === '(' || ch === '[' || ch === '{') depth++;
        else if (ch === ')' || ch === ']' || ch === '}') depth--;
        if (ch === ',' && depth === 0) { parts.push(cur.trim()); cur = ''; continue; }
        cur += ch;
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
}

/** 找到所有 name(...) 调用，返回顶层参数数组 */
function findCalls(js, name) {
    const s = String(js || '');
    const calls = [];
    const re = new RegExp('(^|[^A-Za-z0-9_$])' + escRe(name) + '\\s*\\(', 'g');
    let m;
    while ((m = re.exec(s))) {
        const openIdx = s.indexOf('(', m.index + m[0].length - 1);
        if (openIdx < 0) continue;
        const closeIdx = findBalanced(s, openIdx);
        if (closeIdx < 0) break;
        calls.push({ args: splitTopLevel(s.slice(openIdx + 1, closeIdx)), start: m.index });
        re.lastIndex = closeIdx + 1;
    }
    return calls;
}

/** 找到所有 obj.method(...) 调用，返回顶层参数数组 */
function findMethodCalls(js, method) {
    const s = String(js || '');
    const out = [];
    const re = new RegExp('\\.\\s*' + escRe(method) + '\\s*\\(', 'g');
    let m;
    while ((m = re.exec(s))) {
        const openIdx = s.indexOf('(', m.index + m[0].length - 1);
        if (openIdx < 0) continue;
        const closeIdx = findBalanced(s, openIdx);
        if (closeIdx < 0) break;
        out.push({ args: splitTopLevel(s.slice(openIdx + 1, closeIdx)) });
        re.lastIndex = closeIdx + 1;
    }
    return out;
}

/**
 * 取某个具名函数 / 方法 / setup 的 body。
 * 兼容：function fn(a) {}、const fn = function (a) {}、const fn = (a) => {}、
 *      setup: function () {}、setup() {}、setup: () => {}、take: function () {}
 * 返回 { param, body } 或 null
 */
function getFunction(block, name) {
    const s = String(block || '');
    const n = escRe(name);
    const patterns = [
        'function\\s+' + n + '\\s*\\(([^)]*)\\)\\s*\\{',
        '(?:const|let|var)\\s+' + n + '\\s*=\\s*function\\s*\\(([^)]*)\\)\\s*\\{',
        '(?:const|let|var)\\s+' + n + '\\s*=\\s*\\(([^)]*)\\)\\s*=>\\s*\\{',
        '(?:const|let|var)\\s+' + n + '\\s*=\\s*([A-Za-z_$][\\w$]*)\\s*=>\\s*\\{',
        '(?:^|[\\s,{])' + n + '\\s*:\\s*function\\s*\\(([^)]*)\\)\\s*\\{',
        '(?:^|[\\s,{])' + n + '\\s*:\\s*\\(([^)]*)\\)\\s*=>\\s*\\{',
        '(?:^|[\\s,{])' + n + '\\s*\\(([^)]*)\\)\\s*\\{'
    ];
    for (let i = 0; i < patterns.length; i++) {
        const m = new RegExp(patterns[i]).exec(s);
        if (!m) continue;
        const openIdx = s.indexOf('{', m.index + m[0].length - 1);
        if (openIdx < 0) continue;
        const end = findBalanced(s, openIdx);
        if (end < 0) continue;
        const params = String(m[1] || '');
        const first = params.split(',')[0].split('=')[0].trim();
        return { param: first, body: s.slice(openIdx + 1, end) };
    }
    return null;
}

/** 按锚点正则找到紧随其后的第一个 { ... } 块并返回内部代码 */
function bodyOfJs(js, anchorRe) {
    const s = String(js || '');
    if (!(anchorRe instanceof RegExp)) return null;
    const m = anchorRe.exec(s);
    if (!m) return null;
    const brace = s.indexOf('{', m.index + m[0].length - 1);
    if (brace < 0) return null;
    const end = findBalanced(s, brace);
    if (end < 0) return null;
    return s.slice(brace + 1, end);
}

/** 收集所有 return { ... } 的对象内容 */
function allReturnObjects(js) {
    const s = String(js || '');
    const list = [];
    const re = /\breturn\s*\{/g;
    let m;
    while ((m = re.exec(s))) {
        const brace = s.indexOf('{', m.index + m[0].length - 1);
        if (brace < 0) continue;
        const end = findBalanced(s, brace);
        if (end > brace) list.push(s.slice(brace + 1, end));
    }
    return list;
}

function hasPropInText(objText, name) {
    const re = new RegExp('(?:^|[,\\s{])' + escRe(name) + '\\s*(?::|,|\\}|$)');
    return re.test(String(objText || ''));
}

/** 某一层代码里的 return { ... } 是否含指定属性（兼容简写与 key: value） */
function hasPropInReturn(js, name) {
    return allReturnObjects(js).some(function (obj) {
        return hasPropInText(obj, name);
    });
}

/** 解析 watch/生命周期等传入的回调：具名函数或内联函数 */
function resolveCallback(js, arg) {
    const a = String(arg || '').trim();
    if (!a) return null;
    if (/^[A-Za-z_$][\w$]*$/.test(a)) return getFunction(js, a);
    let m = /^function\s*[A-Za-z_$]*\s*\(([^)]*)\)\s*\{/.exec(a);
    let braceIdx;
    let param = '';
    if (m) {
        param = String(m[1] || '').split(',')[0].split('=')[0].trim();
        braceIdx = a.indexOf('{', m[0].length - 1);
    } else {
        m = /^(?:async\s*)?(?:\(\s*([^)]*)\s*\)|([A-Za-z_$][\w$]*))\s*=>\s*\{/.exec(a);
        if (!m) return null;
        param = String(m[1] != null ? m[1] : m[2]).split(',')[0].split('=')[0].trim();
        braceIdx = a.indexOf('{', m[0].length - 1);
    }
    if (braceIdx < 0) return null;
    const end = findBalanced(a, braceIdx);
    if (end < 0) return null;
    return { param: param, body: a.slice(braceIdx + 1, end) };
}

/* ==================== HTML 标签解析工具 ==================== */

/** 扫描 HTML 中的开标签，尊重引号内的 >（例如 v-if="g.stock >= 10"） */
function scanTags(markup) {
    const s = String(markup || '');
    const tags = [];
    let i = 0;
    while (i < s.length) {
        const lt = s.indexOf('<', i);
        if (lt < 0) break;
        if (s[lt + 1] === '!' || s[lt + 1] === '/') { i = lt + 1; continue; }
        const m = /^<([A-Za-z][A-Za-z0-9-]*)(?=[\s/>])/.exec(s.slice(lt));
        if (!m) { i = lt + 1; continue; }
        const name = m[1].toLowerCase();
        let j = lt + m[0].length;
        let quote = '';
        while (j < s.length) {
            const c = s[j];
            if (quote) {
                if (c === quote) quote = '';
                j++;
                continue;
            }
            if (c === '"' || c === "'") { quote = c; j++; continue; }
            if (c === '>') break;
            j++;
        }
        if (j >= s.length) break;
        tags.push({ name: name, raw: s.slice(lt, j + 1), start: lt, end: j + 1 });
        i = j + 1;
    }
    return tags;
}

function tagsNamed(markup, name) {
    const target = String(name || '').toLowerCase();
    return scanTags(markup).filter(function (t) { return t.name === target; });
}

function findTag(markup, pred) {
    const tags = scanTags(markup);
    for (let i = 0; i < tags.length; i++) {
        if (pred(tags[i])) return tags[i];
    }
    return null;
}

/** 取标签上的属性值；attrRe 如 '(?::|v-bind:)src'、'v-model'、'(?:@|v-on:)click' */
function attrValue(tagRaw, attrRe) {
    const s = String(tagRaw || '');
    const re = new RegExp('(?:^|\\s)(?:' + attrRe + ')(?:\\.[A-Za-z-]+)*\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i');
    const m = re.exec(s);
    if (!m) return null;
    return m[1] != null ? m[1] : (m[2] != null ? m[2] : m[3]);
}

/** 判断标签上有没有某个布尔属性（如 v-else、#header） */
function hasAttr(tagRaw, attrRe) {
    const re = new RegExp('(?:^|\\s)(?:' + attrRe + ')(?=[\\s>=/]|$)', 'i');
    return re.test(String(tagRaw || ''));
}

/** 取 <template id="xxx"> 内部 HTML */
function templateInner(markup, id) {
    const tags = scanTags(markup);
    for (let i = 0; i < tags.length; i++) {
        const t = tags[i];
        if (t.name !== 'template') continue;
        const tid = attrValue(t.raw, 'id');
        if (tid != null && String(tid).trim() === id) {
            const close = markup.indexOf('</template>', t.end);
            if (close < 0) return null;
            return markup.slice(t.end, close);
        }
    }
    return null;
}

/** 提取某元素（如 notice-dialog）的内部 HTML */
function elementInner(markup, tagName) {
    const open = findTag(markup, function (t) { return t.name === tagName; });
    if (!open) return null;
    const close = markup.indexOf('</' + tagName + '>', open.end);
    if (close < 0) return null;
    return markup.slice(open.end, close);
}

function interpHas(html, objectName, field) {
    const o = escRe(objectName);
    const f = escRe(field);
    const re = new RegExp('\\{\\{[^}]*\\b' + o + '\\s*(?:\\.\\s*' + f + '|\\[\\s*[\'"]' + f + '[\'"]\\s*\\])[^}]*\\}\\}');
    return re.test(String(html || ''));
}

/* ==================== 各任务写法检查 ==================== */

const TASKS = {

    /* ---------- p1-1:1 插值表达式 · 校园二手集市在售看板 ---------- */
    'p1-1:1': {
        checks: [
            {
                key: 'shop_name',
                label: '模板用 {{ shopName }} 插值显示店铺名',
                run: function (ctx) {
                    const m = /\{\{\s*shopName\s*\}\}/.exec(ctx.markup);
                    return m
                        ? ok('已识别到 ' + m[0] + ' 插值，店铺名由 setup 里的 shopName 渲染')
                        : fail('模板里没有找到 {{ shopName }} 插值，请在 <h2> 里写 {{ shopName }}，不要把店铺名写死在页面里');
                }
            },
            {
                key: 'on_sale',
                label: '模板用 {{ onSale }} 插值显示在售数量',
                run: function (ctx) {
                    const m = /\{\{\s*onSale\s*\}\}/.exec(ctx.markup);
                    return m
                        ? ok('已识别到 ' + m[0] + ' 插值，在售数量会跟着 onSale 变化')
                        : fail('模板里没有找到 {{ onSale }} 插值，请在在售数量的 .num 位置写 {{ onSale }}');
                }
            },
            {
                key: 'category_count',
                label: '模板用 {{ categories.length }} 显示分类数量',
                run: function (ctx) {
                    const m = /\{\{\s*categories\s*\.\s*length\s*\}\}/.exec(ctx.markup);
                    return m
                        ? ok('已识别到 ' + m[0] + ' 插值，分类数量取的是 categories 数组的 length')
                        : fail('模板里没有找到 {{ categories.length }}，分类数量要写数组的 .length 而不是只写 categories');
                }
            },
            {
                key: 'state_ternary',
                label: '状态标签用三元表达式按 onSale 判断',
                run: function (ctx) {
                    const forward = /\{\{\s*onSale\s*>=\s*50\s*\?\s*['"]热卖中['"]\s*:\s*['"]冷清中['"]\s*\}\}/;
                    const reverse = /\{\{\s*onSale\s*<\s*50\s*\?\s*['"]冷清中['"]\s*:\s*['"]热卖中['"]\s*\}\}/;
                    const m = forward.exec(ctx.markup) || reverse.exec(ctx.markup);
                    return m
                        ? ok('已识别到三元表达式 ' + m[0] + '，状态会随 onSale 自动切换')
                        : fail('状态标签里没有找到 {{ onSale >= 50 ? \'热卖中\' : \'冷清中\' }} 这样的三元插值（引导成死文字或用 if 写法都不算）');
                }
            },
            {
                key: 'setup_data',
                label: 'setup 仍 return 出 shopName / onSale / categories',
                run: function (ctx) {
                    const miss = [];
                    if (!hasPropInReturn(ctx.js, 'shopName')) miss.push('shopName');
                    if (!hasPropInReturn(ctx.js, 'onSale')) miss.push('onSale');
                    if (!hasPropInReturn(ctx.js, 'categories')) miss.push('categories');
                    return miss.length === 0
                        ? ok('setup 的 return 中保留了 shopName、onSale、categories，模板插值能取到响应式数据')
                        : fail('setup 的 return 里缺少 ' + miss.join('、') + '，模板插值拿不到数据；不要删掉或改名原有数据');
                }
            }
        ]
    },

    /* ---------- p1-2:1 v-bind · 商品详情轮播指示条 ---------- */
    'p1-2:1': {
        checks: [
            {
                key: 'img_src',
                label: 'img 用 :src / v-bind:src 绑定 slides[current].img',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'img');
                    for (let i = 0; i < tags.length; i++) {
                        const v = attrValue(tags[i].raw, '(?::|v-bind:)src');
                        if (v && /slides\s*\[\s*current\s*\]\s*(?:\.\s*img|\[\s*['"]img['"]\s*\])/.test(v)) {
                            return ok('已识别到图片绑定 :src="' + v.trim() + '"，图片地址会跟着 current 切换');
                        }
                    }
                    return fail('img 上没有找到 :src="slides[current].img"（或 v-bind:src），注意冒号不能漏，也不能写死成 slides[0].img');
                }
            },
            {
                key: 'img_alt',
                label: 'img 用 :alt / v-bind:alt 绑定提示文字',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'img');
                    for (let i = 0; i < tags.length; i++) {
                        const v = attrValue(tags[i].raw, '(?::|v-bind:)alt');
                        if (v && /slides\s*\[\s*current\s*\]\s*(?:\.\s*alt|\[\s*['"]alt['"]\s*\])/.test(v)) {
                            return ok('已识别到 :alt="' + v.trim() + '"，提示文字会跟着当前这张图变化');
                        }
                    }
                    return fail('img 上没有找到 :alt="slides[current].alt"（或 v-bind:alt），提示文字也要用属性绑定');
                }
            },
            {
                key: 'link_href',
                label: 'a 标签用 :href / v-bind:href 绑定跳转链接',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'a');
                    for (let i = 0; i < tags.length; i++) {
                        const v = attrValue(tags[i].raw, '(?::|v-bind:)href');
                        if (v && /slides\s*\[\s*current\s*\]\s*(?:\.\s*link|\[\s*['"]link['"]\s*\])/.test(v)) {
                            return ok('已识别到 a 标签 :href="' + v.trim() + '"，跳转链接会跟着当前轮播项变化');
                        }
                    }
                    return fail('外层 a 标签没有找到 :href="slides[current].link"（或 v-bind:href），链接也要绑定而不是写死');
                }
            },
            {
                key: 'dot_active',
                label: '指示点用 :class 按 i === current 高亮',
                run: function (ctx) {
                    const tags = scanTags(ctx.markup);
                    for (let i = 0; i < tags.length; i++) {
                        const vf = attrValue(tags[i].raw, 'v-for');
                        if (!vf) continue;
                        const m = /\(\s*[A-Za-z_$][\w$]*\s*,\s*([A-Za-z_$][\w$]*)\s*\)\s*(?:in|of)\s+slides\b/.exec(vf);
                        if (!m) continue;
                        const idx = escRe(m[1]);
                        const cls = attrValue(tags[i].raw, '(?::|v-bind:)class');
                        if (cls && /\bactive\s*:/.test(cls) && new RegExp('(?:' + idx + '\\s*===?\\s*current|current\\s*===?\\s*' + idx + ')').test(cls)) {
                            return ok('已识别到指示点 :class="' + cls.trim() + '"，当前下标与 current 相等时加 active');
                        }
                    }
                    return fail('指示点上没有找到 :class="{ active: i === current }"（或 v-bind:class），要用 v-for 的下标和 current 比较，不能用赋值号 =');
                }
            }
        ]
    },

    /* ---------- p1-3:1 v-on · 分类导航条点击切换 ---------- */
    'p1-3:1': {
        checks: [
            {
                key: 'click_select',
                label: '分类按钮用 @click / v-on:click 调用 select(item)',
                run: function (ctx) {
                    const tags = scanTags(ctx.markup);
                    for (let i = 0; i < tags.length; i++) {
                        const v = attrValue(tags[i].raw, '(?:@|v-on:)click');
                        if (v && /^\s*select\s*\(\s*[A-Za-z_$][\w$]*\s*\)\s*$/.test(v)) {
                            return ok('已识别到点击绑定 ' + v.trim() + '，点击时会把当前分类名传给 select');
                        }
                    }
                    return fail('分类按钮上没有找到 @click="select(item)"（或 v-on:click），注意必须把当前分类名作为参数传进去，不能写 select() 或只写 select');
                }
            },
            {
                key: 'select_current',
                label: 'select 函数把 current.value 改成传入的分类',
                run: function (ctx) {
                    const fn = getFunction(ctx.js, 'select');
                    if (!fn || !fn.body) return fail('没有找到 select 函数，请在 setup 里写 function select(item) { ... }');
                    if (!fn.param) return fail('select 函数没有接收分类参数，应写成 function select(item)');
                    const p = escRe(fn.param);
                    const re = new RegExp('current\\s*\\.\\s*value\\s*=\\s*' + p + '\\b');
                    return re.test(fn.body)
                        ? ok('在 select(' + fn.param + ') 中识别到 current.value = ' + fn.param + '，能切换当前分类')
                        : fail('select(' + fn.param + ') 里没有把 current.value 改成 ' + fn.param + '；setup 里改 ref 要写 .value');
                }
            },
            {
                key: 'select_jump_tip',
                label: 'select 函数拼出「正在前往：xx 频道」提示',
                run: function (ctx) {
                    const fn = getFunction(ctx.js, 'select');
                    if (!fn || !fn.body) return fail('没有找到 select 函数，无法检查提示文字');
                    const body = fn.body;
                    const hasAssign = /jumpTip\s*\.\s*value\s*=/.test(body);
                    const hasText = /正在前往/.test(body) && /频道/.test(body);
                    const useParam = fn.param ? new RegExp('\\b' + escRe(fn.param) + '\\b').test(body) : false;
                    if (hasAssign && hasText && useParam) {
                        return ok('select(' + fn.param + ') 里用 jumpTip.value 拼出了「正在前往：' + fn.param + ' 频道」');
                    }
                    const miss = [];
                    if (!hasAssign) miss.push('jumpTip.value 赋值');
                    if (!hasText) miss.push('「正在前往：」和「频道」文案');
                    if (!useParam) miss.push('分类参数 ' + (fn.param || 'item'));
                    return fail('select 函数缺少 ' + miss.join('、') + '，应写成 jumpTip.value = \'正在前往：\' + item + \' 频道\'');
                }
            },
            {
                key: 'return_select',
                label: 'setup 把 select 放进 return，模板能调用',
                run: function (ctx) {
                    return hasPropInReturn(ctx.js, 'select')
                        ? ok('setup 的 return 中已包含 select，模板的 @click 能调到它')
                        : fail('setup 的 return 里没有 select，模板里 @click="select(item)" 会找不到函数；请把 select 加进 return');
                }
            }
        ]
    },

    /* ---------- p2-1:1 v-for · 订单商品清单渲染 ---------- */
    'p2-1:1': {
        checks: [
            {
                key: 'vfor_rows',
                label: '清单行用 v-for="(item, index) in orders" 渲染',
                run: function (ctx) {
                    const found = findOrderRow(ctx.markup);
                    if (!found) {
                        return fail('tbody 里没有找到按 orders 循环的行：请写 <tr v-for="(item, index) in orders" :key="item.id">...</tr>');
                    }
                    return ok('已识别到 ' + (found.tagName === 'tr' ? '<tr>' : '<template> 内的 <tr>') + ' 用 v-for="' + found.vfor + '" 遍历 orders');
                }
            },
            {
                key: 'five_cells',
                label: '每行包含 5 个 td（序号、商品、单价、数量、小计）',
                run: function (ctx) {
                    const found = findOrderRow(ctx.markup);
                    if (!found) return fail('没有找到 v-for 行，无法确认 5 个单元格；请先补全 <tr v-for="... in orders">');
                    const count = (found.rowHtml.match(/<td\b/gi) || []).length;
                    return count === 5
                        ? ok('循环行内识别到 5 个 <td>，与表头五列对应')
                        : fail('循环行内识别到 ' + count + ' 个 <td>，应有 5 个（序号、商品、单价、数量、小计）');
                }
            },
            {
                key: 'index_plus_one',
                label: '序号用插值 {{ index + 1 }} 从 1 开始',
                run: function (ctx) {
                    const found = findOrderRow(ctx.markup);
                    if (!found) return fail('没有找到 v-for 行，无法检查序号；请先补全 <tr v-for="(item, index) in orders">');
                    const idx = escRe(found.index || 'index');
                    const re = new RegExp('\\{\\{\\s*(?:' + idx + '\\s*\\+\\s*1|1\\s*\\+\\s*' + idx + ')\\s*\\}\\}');
                    const m = re.exec(found.rowHtml);
                    return m
                        ? ok('识别到序号插值 ' + m[0] + '，序号从 1 开始')
                        : fail('行内没有找到 {{ ' + (found.index || 'index') + ' + 1 }} 序号插值；第一格要写 {{ index + 1 }}');
                }
            },
            {
                key: 'key_id',
                label: 'tr 上用 :key 绑定商品 id',
                run: function (ctx) {
                    const found = findOrderRow(ctx.markup);
                    if (!found) return fail('没有找到 v-for 行，无法检查 :key');
                    const item = escRe(found.item || 'item');
                    const key = attrValue(found.trTag.raw, '(?::|v-bind:)key');
                    const re = new RegExp('^\\s*' + item + '\\s*(?:\\.\\s*id|\\[\\s*[\'"]id[\'"]\\s*\\])\\s*$');
                    return key && re.test(key)
                        ? ok('已识别到 :key="' + key.trim() + '"，每行用商品唯一 id 标识')
                        : fail('tr 上缺少 :key="' + (found.item || 'item') + '.id"（或 v-bind:key），v-for 必须配唯一的 key');
                }
            },
            {
                key: 'subtotal_expr',
                label: '小计用插值计算 单价 × 数量 并保留两位小数',
                run: function (ctx) {
                    const found = findOrderRow(ctx.markup);
                    if (!found) return fail('没有找到 v-for 行，无法检查小计');
                    const item = escRe(found.item || 'item');
                    const a = new RegExp('\\{\\{[^}]*\\b' + item + '\\s*\\.\\s*price\\s*\\*\\s*' + item + '\\s*\\.\\s*count[^}]*\\.toFixed\\s*\\(\\s*2\\s*\\)[^}]*\\}\\}');
                    const b = new RegExp('\\{\\{[^}]*\\b' + item + '\\s*\\.\\s*count\\s*\\*\\s*' + item + '\\s*\\.\\s*price[^}]*\\.toFixed\\s*\\(\\s*2\\s*\\)[^}]*\\}\\}');
                    const m = a.exec(found.rowHtml) || b.exec(found.rowHtml);
                    return m
                        ? ok('识别到小计插值 ' + m[0].trim() + '，按单价 × 数量计算并保留两位小数')
                        : fail('小计那一格没有找到 {{ (item.price * item.count).toFixed(2) }} 这样的计算插值，不要写死金额');
                }
            }
        ]
    },

    /* ---------- p2-2:1 条件渲染 · 库存状态标签三态 ---------- */
    'p2-2:1': {
        checks: [
            {
                key: 'vif_enough',
                label: 'v-if="g.stock >= 10" 显示「库存充足」',
                run: function (ctx) {
                    const t = findTag(ctx.markup, function (tag) {
                        const v = attrValue(tag.raw, 'v-if');
                        return v && /(?:g\s*\.\s*stock\s*>=\s*10|g\s*\.\s*stock\s*>\s*9|10\s*<=\s*g\s*\.\s*stock)/.test(v);
                    });
                    if (!t) return fail('没有找到 v-if="g.stock >= 10" 的标签；库存充足这一档要用 v-if 判断');
                    const text = ctx.markup.slice(t.end, t.end + 160);
                    return /库存充足/.test(text)
                        ? ok('已识别到 v-if 判断 g.stock >= 10，标签文字为「库存充足」')
                        : fail('v-if 条件写对了，但标签里没有「库存充足」文字，请补上');
                }
            },
            {
                key: 'velseif_low',
                label: 'v-else-if="g.stock > 0" 显示「仅剩少量」',
                run: function (ctx) {
                    const t = findTag(ctx.markup, function (tag) {
                        const v = attrValue(tag.raw, 'v-else-if');
                        return v && /(?:g\s*\.\s*stock\s*>\s*0|g\s*\.\s*stock\s*>=\s*1|0\s*<\s*g\s*\.\s*stock)/.test(v);
                    });
                    if (!t) return fail('没有找到 v-else-if="g.stock > 0" 的标签；仅剩少量这一档要用 v-else-if 判断');
                    const text = ctx.markup.slice(t.end, t.end + 160);
                    return /仅剩少量/.test(text)
                        ? ok('已识别到 v-else-if 判断 g.stock > 0，标签文字为「仅剩少量」')
                        : fail('v-else-if 条件写对了，但标签里没有「仅剩少量」文字，请补上');
                }
            },
            {
                key: 'velse_out',
                label: 'v-else 显示「已售罄」',
                run: function (ctx) {
                    const t = findTag(ctx.markup, function (tag) {
                        return hasAttr(tag.raw, 'v-else');
                    });
                    if (!t) return fail('没有找到 v-else 标签；剩下的情况（库存 ≤ 0）要用 v-else 显示「已售罄」');
                    const text = ctx.markup.slice(t.end, t.end + 160);
                    return /已售罄/.test(text)
                        ? ok('已识别到 v-else 分支，标签文字为「已售罄」')
                        : fail('v-else 标签里没有「已售罄」文字，请补上');
                }
            },
            {
                key: 'branches_adjacent',
                label: 'v-if / v-else-if / v-else 三个标签紧挨着',
                run: function (ctx) {
                    const a = findTag(ctx.markup, function (tag) {
                        const v = attrValue(tag.raw, 'v-if');
                        return v && /g\s*\.\s*stock\s*>=\s*10/.test(v);
                    });
                    const b = findTag(ctx.markup, function (tag) {
                        const v = attrValue(tag.raw, 'v-else-if');
                        return v && /g\s*\.\s*stock\s*>\s*0/.test(v);
                    });
                    const c = findTag(ctx.markup, function (tag) {
                        return hasAttr(tag.raw, 'v-else');
                    });
                    if (!a || !b || !c) return fail('三种状态标签没有写全，无法确认 v-if / v-else-if / v-else 是否紧挨着');
                    if (!(a.end <= b.start && b.end <= c.start)) return fail('v-if / v-else-if / v-else 的顺序不对，应按 充足 → 少量 → 售罄 从上往下排');
                    const gap1 = ctx.markup.slice(a.end, b.start);
                    const gap2 = ctx.markup.slice(b.end, c.start);
                    const re = /^[^<]*<\/[A-Za-z][\w-]*>\s*$/;
                    return re.test(gap1) && re.test(gap2)
                        ? ok('三个分支标签按 v-if → v-else-if → v-else 顺序紧挨着，中间没有夹其他元素')
                        : fail('v-if / v-else-if / v-else 三个标签之间夹了其他元素或文字，必须紧挨着写在同一个父容器里');
                }
            },
            {
                key: 'vshow_restock',
                label: '补货提示用 v-show="g.stock <= 0" 控制',
                run: function (ctx) {
                    const t = findTag(ctx.markup, function (tag) {
                        const v = attrValue(tag.raw, 'v-show');
                        return v && /(?:g\s*\.\s*stock\s*<=\s*0|0\s*>=\s*g\s*\.\s*stock|g\s*\.\s*stock\s*<\s*1|!\s*g\s*\.\s*stock\b|g\s*\.\s*stock\s*===?\s*0)/.test(v);
                    });
                    if (t) {
                        const text = ctx.markup.slice(t.end, t.end + 200);
                        if (/补货|售罄/.test(text)) {
                            return ok('已识别到补货提示用 v-show 按 g.stock <= 0 显隐');
                        }
                    }
                    const usedIf = findTag(ctx.markup, function (tag) {
                        const v = attrValue(tag.raw, 'v-if');
                        return v && /g\s*\.\s*stock\s*<=\s*0/.test(v);
                    });
                    if (usedIf) return fail('补货提示写成了 v-if；题目要求用 v-show 控制（只隐藏不销毁元素）');
                    return fail('没有找到补货提示的 v-show="g.stock <= 0"；不能漏写或写成 v-if');
                }
            }
        ]
    },

    /* ---------- p2-3:1 v-model · 商品搜索与分类筛选 ---------- */
    'p2-3:1': {
        checks: [
            {
                key: 'vmodel_keyword',
                label: '搜索框用 v-model="keyword" 双向绑定',
                run: function (ctx) {
                    const t = findTag(ctx.markup, function (tag) {
                        if (tag.name !== 'input') return false;
                        const v = attrValue(tag.raw, 'v-model');
                        return v != null && /^\s*keyword\s*$/.test(v);
                    });
                    return t
                        ? ok('已识别到搜索框 <input> 上 v-model="keyword"')
                        : fail('搜索框 <input> 上没有找到 v-model="keyword"，输入的关键词要实时写进 keyword');
                }
            },
            {
                key: 'vmodel_category',
                label: '下拉框用 v-model="category" 双向绑定',
                run: function (ctx) {
                    const t = findTag(ctx.markup, function (tag) {
                        if (tag.name !== 'select') return false;
                        const v = attrValue(tag.raw, 'v-model');
                        return v != null && /^\s*category\s*$/.test(v);
                    });
                    return t
                        ? ok('已识别到下拉框 <select> 上 v-model="category"')
                        : fail('下拉框 <select> 上没有找到 v-model="category"，选中的分类要实时写进 category');
                }
            },
            {
                key: 'filter_keyword',
                label: 'filterGoods 里按关键词放行或匹配商品名',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+filterGoods\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 filterGoods 计算属性，无法检查筛选条件');
                    const emptyPat = '(?:kw\\s*===?\\s*[\'"][\'"]|[\'"][\'"]\\s*===?\\s*kw|!\\s*kw\\b|kw\\s*\\.\\s*length\\s*===?\\s*0)';
                    const namePat = '(?:\\bitem\\s*\\.\\s*name\\s*\\.\\s*(?:indexOf\\s*\\(\\s*kw\\s*\\)\\s*(?:!==?|>=?)\\s*-?\\s*1|includes\\s*\\(\\s*kw\\s*\\)))';
                    const a = new RegExp(emptyPat + '[\\s\\S]{0,120}?\\|\\|[\\s\\S]{0,120}?' + namePat);
                    const b = new RegExp(namePat + '[\\s\\S]{0,120}?\\|\\|[\\s\\S]{0,120}?' + emptyPat);
                    return a.test(body) || b.test(body)
                        ? ok('已识别到关键词条件：kw 为空放行，或 item.name 包含 kw，用 || 连接')
                        : fail('filterGoods 里缺少关键词条件：应写成 kw === \'\' || item.name.indexOf(kw) !== -1（也可用 includes），用 || 放行空关键词');
                }
            },
            {
                key: 'filter_category',
                label: 'filterGoods 里按分类放行或匹配 item.category',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+filterGoods\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 filterGoods 计算属性，无法检查筛选条件');
                    const allPat = '(?:category\\s*\\.\\s*value\\s*===?\\s*[\'"]全部[\'"]|[\'"]全部[\'"]\\s*===?\\s*category\\s*\\.\\s*value)';
                    const catPat = '(?:item\\s*\\.\\s*category\\s*===?\\s*category\\s*\\.\\s*value|category\\s*\\.\\s*value\\s*===?\\s*item\\s*\\.\\s*category)';
                    const a = new RegExp(allPat + '[\\s\\S]{0,120}?\\|\\|[\\s\\S]{0,120}?' + catPat);
                    const b = new RegExp(catPat + '[\\s\\S]{0,120}?\\|\\|[\\s\\S]{0,120}?' + allPat);
                    return a.test(body) || b.test(body)
                        ? ok('已识别到分类条件：category.value 为「全部」放行，或等于 item.category，用 || 连接')
                        : fail('filterGoods 里缺少分类条件：应写成 category.value === \'全部\' || item.category === category.value（过滤函数里取 ref 要写 .value）');
                }
            },
            {
                key: 'filter_and',
                label: '关键词与分类两个条件用 && 同时生效',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+filterGoods\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 filterGoods 计算属性，无法检查组合条件');
                    const re = /\breturn\s+(?!true\b)[^;{}]*&&[^;{}]*/;
                    const m = re.exec(body);
                    return m
                        ? ok('已识别到 filterGoods 的 return 用 && 把关键词条件和分类条件串起来：' + m[0].trim().slice(0, 60))
                        : fail('filterGoods 的筛选回调里没有用 && 合并两个条件（不要还保留 return true），应 return matchKw && matchCat');
                }
            }
        ]
    },

    /* ---------- p3-1:1 计算属性 · 体积重计费 ---------- */
    'p3-1:1': {
        checks: [
            {
                key: 'volume_formula',
                label: 'volumeWeight 用长 × 宽 × 高 ÷ 6000 计算',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+volumeWeight\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 volumeWeight 计算属性，请保留素材里的 computed 结构');
                    const hasDims = /\blength\b/.test(body) && /\bwidth\b/.test(body) && /\bheight\b/.test(body);
                    const hasDiv = /\/\s*6000\b/.test(body);
                    const hasMul = /\*/.test(body);
                    return hasDims && hasDiv && hasMul
                        ? ok('volumeWeight 里识别到长、宽、高三个尺寸参与计算，并除以 6000')
                        : fail('volumeWeight 的公式不完整：需要读取 length / width / height 三个尺寸，相乘后再 ÷ 6000（当前' +
                            [hasDims ? '' : '缺尺寸引用', hasMul ? '' : '缺乘法', hasDiv ? '' : '缺 ÷ 6000'].filter(Boolean).join('、') + '）');
                }
            },
            {
                key: 'volume_decimal',
                label: '体积重保留 1 位小数',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+volumeWeight\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 volumeWeight 计算属性');
                    const roundOk = /Math\s*\.\s*round\s*\([\s\S]{0,160}?\*\s*10\s*\)\s*\/\s*10/.test(body);
                    const fixedOk = /\.toFixed\s*\(\s*1\s*\)/.test(body);
                    return roundOk || fixedOk
                        ? ok(roundOk ? '识别到 Math.round(... * 10) / 10，体积重保留 1 位小数' : '识别到 toFixed(1)，体积重保留 1 位小数')
                        : fail('体积重没有保留 1 位小数：可以用 Math.round(结果 * 10) / 10 或 toFixed(1) 处理');
                }
            },
            {
                key: 'volume_guard',
                label: '尺寸没填全时体积重返回 0',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+volumeWeight\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 volumeWeight 计算属性');
                    const hasIfZero = /if\s*\([^)]*?(?:<=?\s*0|===?\s*0|!\s*[A-Za-z_$])[^)]*?\)\s*\{?\s*return\s+0\b/.test(body);
                    return hasIfZero
                        ? ok('识别到尺寸为空或 ≤ 0 时提前 return 0 的兜底判断')
                        : fail('volumeWeight 缺少兜底判断：长、宽、高任意一项没填（≤ 0）时应 return 0，否则会出现 0 或 NaN 影响运费');
                }
            },
            {
                key: 'charge_max',
                label: 'chargeWeight 取实际重量与体积重中较大的一个',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+chargeWeight\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 chargeWeight 计算属性，请保留素材里的 computed 结构');
                    const useVolume = /\bvolumeWeight\s*(?:\.\s*value)?\b/.test(body);
                    const useWeight = /\bweight\b/.test(body);
                    const picks = /Math\s*\.\s*max\s*\(/.test(body)
                        || /(?:>|<|>=|<=)[\s\S]{0,120}?\?[\s\S]{0,120}?:/.test(body)
                        || /if\s*\([\s\S]{0,160}?(?:volumeWeight|w)[\s\S]{0,60}?(?:>|<)[\s\S]{0,60}?\)/.test(body);
                    const returnsVolume = /return\s+[^;{}]*volumeWeight[^;{}]*/.test(body) || /Math\s*\.\s*max\s*\([\s\S]{0,120}?volumeWeight[\s\S]{0,40}?\)/.test(body);
                    return useVolume && useWeight && picks && returnsVolume
                        ? ok('chargeWeight 里引用了 volumeWeight.value 和实际 weight，二选一取较大值')
                        : fail('chargeWeight 还没有取较大值：应判断 volumeWeight.value 是否大于实际重量，大就返回体积重，否则返回实际重量（可用 if 或 Math.max）');
                }
            },
            {
                key: 'charge_no_dup',
                label: 'chargeWeight 引用 volumeWeight，不重复抄公式',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+chargeWeight\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 chargeWeight 计算属性');
                    const dup = /6000/.test(body) || /\blength\b/.test(body) || /\bwidth\b/.test(body) || /\bheight\b/.test(body);
                    return !dup
                        ? ok('chargeWeight 没有把长×宽×高÷6000 的公式再抄一遍，计算属性之间保持链式引用')
                        : fail('chargeWeight 里又出现 6000 或长宽高计算：计算属性应直接引用 volumeWeight，不要重复抄公式');
                }
            },
            {
                key: 'postage_source',
                label: 'postage 的计费重量改为读取 chargeWeight',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+postage\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 postage 计算属性');
                    const usesCharge = /chargeWeight\s*\.\s*value/.test(body);
                    const stillWeight = /(?:^|[\s(])weight\s*\.\s*value/.test(body);
                    if (usesCharge && !stillWeight) {
                        return ok('postage 里已改为读取 chargeWeight.value 作为计费重量，运费会跟着体积重变化');
                    }
                    if (!usesCharge) return fail('postage 里还没有引用 chargeWeight.value；请把 const w = Number(weight.value) 改成读计费重量');
                    return fail('postage 里仍在读 weight.value（实际重量），请改成读 chargeWeight.value，否则体积重变大运费也不变');
                }
            }
        ]
    },

    /* ---------- p3-1:2 计算属性 · 信息智能识别 ---------- */
    'p3-1:2': {
        checks: [
            {
                key: 'sender_info',
                label: 'senderInfo 按逗号拆分 senderText 并 trim 三段',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+senderInfo\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 senderInfo 计算属性，请保留素材里的 computed 结构');
                    const miss = [];
                    if (!/\bsenderText\b/.test(body)) miss.push('数据源 senderText');
                    if (!/\.\s*split\s*\(/.test(body) || !/[,，]/.test(body)) miss.push('按逗号 split');
                    if (!/\.\s*trim\s*\(/.test(body)) miss.push('trim 去空格');
                    if (!/\bname\s*:/.test(body) || !/\bphone\s*:/.test(body) || !/\baddress\s*:/.test(body)) miss.push('name / phone / address 三个字段');
                    return miss.length === 0
                        ? ok('senderInfo 已从 senderText 按逗号拆出 name / phone / address 并逐段 trim')
                        : fail('senderInfo 还缺少：' + miss.join('、') + '；应先把英文逗号统一成中文逗号，再 split 成三段并 trim');
                }
            },
            {
                key: 'receiver_info',
                label: 'receiverInfo 按逗号拆分 receiverText 并 trim 三段',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+receiverInfo\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 receiverInfo 计算属性，请保留素材里的 computed 结构');
                    const miss = [];
                    if (!/\breceiverText\b/.test(body)) miss.push('数据源 receiverText');
                    if (!/\.\s*split\s*\(/.test(body) || !/[,，]/.test(body)) miss.push('按逗号 split');
                    if (!/\.\s*trim\s*\(/.test(body)) miss.push('trim 去空格');
                    if (!/\bname\s*:/.test(body) || !/\bphone\s*:/.test(body) || !/\baddress\s*:/.test(body)) miss.push('name / phone / address 三个字段');
                    return miss.length === 0
                        ? ok('receiverInfo 已从 receiverText 按逗号拆出 name / phone / address 并逐段 trim')
                        : fail('receiverInfo 还缺少：' + miss.join('、') + '；规则和寄件识别一致，只把数据源换成 receiverText');
                }
            },
            {
                key: 'sender_tip_ref',
                label: 'senderTip 引用 senderInfo 而不是重新拆文本',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+senderTip\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 senderTip 计算属性');
                    if (!/\bsenderInfo\s*\.\s*value\b/.test(body)) {
                        return fail('senderTip 里没有引用 senderInfo.value；提示要基于识别结果来拼，不要重新拆 senderText');
                    }
                    if (/\bsenderText\b/.test(body) || /\.\s*split\s*\(/.test(body) || /\.\s*replace\s*\(/.test(body)) {
                        return fail('senderTip 里又出现了 senderText / split / replace：只能引用 senderInfo.value，不许再拆一遍字符串');
                    }
                    return ok('senderTip 只引用了 senderInfo.value，没有重复拆字符串，体现了计算属性链式引用');
                }
            },
            {
                key: 'sender_tip_text',
                label: 'senderTip 全空返回空串，否则拼出「已识别：姓名/电话/地址」',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+senderTip\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 senderTip 计算属性');
                    const miss = [];
                    if (!/已识别/.test(body) || !/姓名/.test(body) || !/电话/.test(body) || !/地址/.test(body)) miss.push('「已识别：姓名 … / 电话 … / 地址 …」文案');
                    const fields = /\.\s*name\b/.test(body) && /\.\s*phone\b/.test(body) && /\.\s*address\b/.test(body);
                    if (!fields) miss.push('引用 name / phone / address 三个字段');
                    const emptyGuard = /return\s*['"`]\s*['"`]/.test(body);
                    if (!emptyGuard) miss.push('三段全空时 return 空字符串的判断');
                    return miss.length === 0
                        ? ok('senderTip 在 name / phone / address 全空时返回空字符串，否则拼出识别提示')
                        : fail('senderTip 还缺少：' + miss.join('、') + '；三段都为空时 return ""，否则拼提示');
                }
            },
            {
                key: 'receiver_tip_ref',
                label: 'receiverTip 引用 receiverInfo 而不是重新拆文本',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+receiverTip\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 receiverTip 计算属性');
                    if (!/\breceiverInfo\s*\.\s*value\b/.test(body)) {
                        return fail('receiverTip 里没有引用 receiverInfo.value；提示要基于识别结果来拼，不要重新拆 receiverText');
                    }
                    if (/\breceiverText\b/.test(body) || /\.\s*split\s*\(/.test(body) || /\.\s*replace\s*\(/.test(body)) {
                        return fail('receiverTip 里又出现了 receiverText / split / replace：只能引用 receiverInfo.value，不许再拆一遍字符串');
                    }
                    return ok('receiverTip 只引用了 receiverInfo.value，没有重复拆字符串');
                }
            },
            {
                key: 'receiver_tip_text',
                label: 'receiverTip 全空返回空串，否则拼出「已识别：姓名/电话/地址」',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+receiverTip\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 receiverTip 计算属性');
                    const miss = [];
                    if (!/已识别/.test(body) || !/姓名/.test(body) || !/电话/.test(body) || !/地址/.test(body)) miss.push('「已识别：姓名 … / 电话 … / 地址 …」文案');
                    const fields = /\.\s*name\b/.test(body) && /\.\s*phone\b/.test(body) && /\.\s*address\b/.test(body);
                    if (!fields) miss.push('引用 name / phone / address 三个字段');
                    const emptyGuard = /return\s*['"`]\s*['"`]/.test(body);
                    if (!emptyGuard) miss.push('三段全空时 return 空字符串的判断');
                    return miss.length === 0
                        ? ok('receiverTip 在 name / phone / address 全空时返回空字符串，否则拼出识别提示')
                        : fail('receiverTip 还缺少：' + miss.join('、') + '；规则和寄件提示一致，只把数据源换成 receiverInfo');
                }
            }
        ]
    },

    /* ---------- p3-2:1 侦听器 · 保价实时提醒 ---------- */
    'p3-2:1': {
        checks: [
            {
                key: 'watch_deep',
                label: '写 watch(insured, refreshInsure, { deep: true })',
                run: function (ctx) {
                    const calls = findCalls(ctx.js, 'watch');
                    if (!calls.length) {
                        return fail('没有找到 watch(...) 调用，请在 setup 里写 watch(insured, refreshInsure, { deep: true })');
                    }
                    for (let i = 0; i < calls.length; i++) {
                        const args = calls[i].args || [];
                        const first = String(args[0] || '').trim();
                        const firstOk = /^insured$/.test(first) || /^\(\s*\)\s*=>\s*insured$/.test(first);
                        if (!firstOk) continue;
                        const cb = String(args[1] || '').trim();
                        const deepOk = args.length >= 3 && /\bdeep\s*:\s*true\b/.test(String(args[2] || ''));
                        if (!deepOk) {
                            return fail('watch 的第一个参数写的是 insured，但缺少第三个参数 { deep: true }；客户改的是对象里的属性，不 deep 侦听不到');
                        }
                        if (!cb) return fail('watch 缺少第二个参数回调函数 refreshInsure');
                        return ok('已识别到 watch(insured, ' + cb.slice(0, 30) + ', { deep: true })，能侦听对象内部的 enabled / value 变化');
                    }
                    const firstArg = String(calls[0].args[0] || '').trim();
                    if (/insured\s*\.\s*value/.test(firstArg)) {
                        return fail('watch 的第一个参数写成了 insured.value；对象 ref 要传 insured 本身，再配 { deep: true }');
                    }
                    return fail('watch 的第一个参数应写 insured 本身（当前是 ' + (firstArg || '空') + '），回调写 refreshInsure，第三个参数写 { deep: true }');
                }
            },
            {
                key: 'fee_off',
                label: '未勾选保价时保价费归 0',
                run: function (ctx) {
                    const cb = resolveP321Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshInsure 回调函数，无法检查保价费逻辑');
                    const hasEnabled = /enabled/.test(cb.body);
                    const setZero = /insuredFee\s*\.\s*value\s*=\s*0\b/.test(cb.body)
                        || /insuredFee\s*\.\s*value\s*=[\s\S]{0,160}?:\s*0\s*(?:;|\})/.test(cb.body);
                    return hasEnabled && setZero
                        ? ok('refreshInsure 里判断了 enabled，未勾选保价时把 insuredFee.value 设为 0')
                        : fail('refreshInsure 缺少未勾选保价的分支：应判断 ' + (cb.param || 'info') + '.enabled，没勾选时 insuredFee.value = 0');
                }
            },
            {
                key: 'fee_rate',
                label: '保价费按声明价值 × 1% 且不足 1 元按 1 元收',
                run: function (ctx) {
                    const cb = resolveP321Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshInsure 回调函数，无法检查保价费计算');
                    const body = cb.body;
                    const rateOk = /\*\s*0\.01|\/\s*100/.test(body);
                    const minOk = /(?:<\s*1\b[\s\S]{0,80}?=\s*1\b|Math\s*\.\s*max\s*\(\s*1\b)/.test(body);
                    const assignOk = /insuredFee\s*\.\s*value\s*=/.test(body);
                    if (rateOk && minOk && assignOk) {
                        return ok('识别到按 * 0.01 计算保价费，并处理了不足 1 元按 1 元收');
                    }
                    const miss = [];
                    if (!rateOk) miss.push('× 0.01（1%）');
                    if (!minOk) miss.push('不足 1 元按 1 元收');
                    if (!assignOk) miss.push('写回 insuredFee.value');
                    return fail('保价费计算还缺少：' + miss.join('、') + '；勾选时按声明价值 × 0.01 计算，小于 1 元时按 1 元');
                }
            },
            {
                key: 'fee_round',
                label: '保价费保留两位小数',
                run: function (ctx) {
                    const cb = resolveP321Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshInsure 回调函数，无法检查小数处理');
                    const body = cb.body;
                    const roundOk = /Math\s*\.\s*round\s*\([\s\S]{0,120}?\*\s*100\s*\)\s*\/\s*100/.test(body);
                    const fixedOk = /\.toFixed\s*\(\s*2\s*\)/.test(body);
                    return roundOk || fixedOk
                        ? ok(roundOk ? '识别到 Math.round(... * 100) / 100，保价费保留两位小数' : '识别到 toFixed(2)，保价费保留两位小数')
                        : fail('保价费没有保留两位小数：应写 Math.round(fee * 100) / 100（或 toFixed(2)）');
                }
            },
            {
                key: 'audit_cond',
                label: '声明价值超过 5000 元时判断需客服审核',
                run: function (ctx) {
                    const cb = resolveP321Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshInsure 回调函数，无法检查审核提醒条件');
                    const condOk = /(?:\.\s*value|\bvalue)\s*>\s*5000\b|\b5000\s*</.test(cb.body);
                    return condOk
                        ? ok('refreshInsure 里识别到声明价值 > 5000 的判断')
                        : fail('refreshInsure 里没有找到声明价值 > 5000 的条件；应判断 ' + (cb.param || 'info') + '.value > 5000');
                }
            },
            {
                key: 'audit_msg',
                label: '超过 5000 写审核提醒文案，否则清空',
                run: function (ctx) {
                    const cb = resolveP321Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshInsure 回调函数，无法检查审核提醒文案');
                    const body = cb.body;
                    const msgOk = /声明价值超过\s*5000\s*元\s*[，,]\s*需客服审核/.test(body);
                    const assignOk = /auditTip\s*\.\s*value\s*=/.test(body);
                    const clearOk = /auditTip\s*\.\s*value\s*=\s*(?:""|''|``)/.test(body)
                        || /auditTip\s*\.\s*value\s*=[\s\S]{0,160}?:\s*(?:""|''|``)/.test(body);
                    if (msgOk && assignOk && clearOk) {
                        return ok('识别到 auditTip.value 写入「声明价值超过 5000 元，需客服审核」，未超过时清空');
                    }
                    const miss = [];
                    if (!msgOk) miss.push('文案「声明价值超过 5000 元，需客服审核」');
                    if (!assignOk) miss.push('auditTip.value 赋值');
                    if (!clearOk) miss.push('未超过时 auditTip.value = "" 清空');
                    return fail('审核提醒还缺少：' + miss.join('、') + '；只写 if 不写 else 提示会一直挂在面单上');
                }
            }
        ]
    },

    /* ---------- p3-2:2 侦听器 · 多源侦听与 watchEffect ---------- */
    'p3-2:2': {
        checks: [
            {
                key: 'watch_array_deep',
                label: '写 watch([weight, insured], refreshReview, { deep: true })',
                run: function (ctx) {
                    const calls = findCalls(ctx.js, 'watch');
                    if (!calls.length) {
                        return fail('没有找到 watch(...) 调用，请写 watch([weight, insured], refreshReview, { deep: true })');
                    }
                    for (let i = 0; i < calls.length; i++) {
                        const args = calls[i].args || [];
                        const first = String(args[0] || '').trim();
                        const arrOk = /^\[\s*weight\s*,\s*insured\s*\]$/.test(first) || /^\[\s*insured\s*,\s*weight\s*\]$/.test(first);
                        if (!arrOk) continue;
                        const cb = String(args[1] || '').trim();
                        const deepOk = args.length >= 3 && /\bdeep\s*:\s*true\b/.test(String(args[2] || ''));
                        if (!deepOk) {
                            return fail('watch 的第一个参数是数组，但缺少第三个参数 { deep: true }；insured 是对象，不 deep 侦听不到内部变化');
                        }
                        if (!cb) return fail('watch 缺少第二个参数回调函数 refreshReview');
                        return ok('已识别到 watch(' + first + ', ' + cb.slice(0, 30) + ', { deep: true })，一条侦听器同时盯住重量和保价两路');
                    }
                    return fail('watch 的第一个参数要写成数组 [weight, insured]（当前是 ' + (String(calls[0].args[0] || '').trim() || '空') + '），否则两路盯不上');
                }
            },
            {
                key: 'vals_usage',
                label: '回调从新值数组 vals[0] / vals[1] 取数',
                run: function (ctx) {
                    const cb = resolveP322Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshReview 回调函数，无法检查取数方式');
                    const p = cb.param || 'vals';
                    const body = cb.body;
                    const idx0 = new RegExp('\\b' + escRe(p) + '\\s*\\[\\s*0\\s*\\]').test(body);
                    const idx1 = new RegExp('\\b' + escRe(p) + '\\s*\\[\\s*1\\s*\\]').test(body);
                    const wrongProp = new RegExp('\\b' + escRe(p) + '\\s*\\.\\s*(?:weight|insured)\\b').test(body);
                    if (idx0 && idx1 && !wrongProp) {
                        return ok('回调 ' + p + ' 正确用下标 ' + p + '[0] 取新重量、' + p + '[1] 取新的 insured 对象');
                    }
                    if (wrongProp) return fail('回调里写了 ' + p + '.weight / ' + p + '.insured；新值数组只有下标，要用 ' + p + '[0] 和 ' + p + '[1]');
                    return fail('回调没有从新值数组取数：应写 const w = ' + p + '[0]（新重量）、const ins = ' + p + '[1]（新 insured 对象）');
                }
            },
            {
                key: 'review_cond',
                label: '重量 > 10 或声明价值 > 5000 用 || 合并判断',
                run: function (ctx) {
                    const cb = resolveP322Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshReview 回调函数，无法检查复核条件');
                    const body = cb.body;
                    const p = escRe(cb.param || 'vals');
                    const condA = '(?:' + p + '\\s*\\[\\s*0\\s*\\]|\\b[A-Za-z_$][\\w$]*)\\s*>\\s*10\\b';
                    const condB = '(?:\\b[A-Za-z_$][\\w$]*\\s*)?(?:\\.\\s*value\\s*>\\s*5000\\b|>\\s*5000\\b)';
                    const a = new RegExp(condA + '[\\s\\S]{0,80}?\\|\\|[\\s\\S]{0,80}?' + condB);
                    const b = new RegExp(condB + '[\\s\\S]{0,80}?\\|\\|[\\s\\S]{0,80}?' + condA);
                    const okCond = /\|\|/.test(body) && (a.test(body) || b.test(body));
                    return okCond
                        ? ok('refreshReview 里识别到「重量 > 10 || 声明价值 > 5000」的或条件（任意一路超标就复核）')
                        : fail('refreshReview 缺少复核条件：应写 w > 10 || ins.value > 5000（用 || 不是 &&，且声明价值要取 .value）');
                }
            },
            {
                key: 'review_msg',
                label: '超标写「本单需人工复核」，否则清空',
                run: function (ctx) {
                    const cb = resolveP322Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshReview 回调函数，无法检查复核提示');
                    const body = cb.body;
                    const assignOk = /reviewTip\s*\.\s*value\s*=/.test(body);
                    const msgOk = /本单需人工复核/.test(body);
                    const clearOk = /reviewTip\s*\.\s*value\s*=\s*(?:""|''|``)/.test(body)
                        || /reviewTip\s*\.\s*value\s*=[\s\S]{0,160}?:\s*(?:""|''|``)/.test(body);
                    if (assignOk && msgOk && clearOk) {
                        return ok('识别到 reviewTip.value 写入「本单需人工复核」，条件不成立时清空');
                    }
                    const miss = [];
                    if (!assignOk) miss.push('reviewTip.value 赋值');
                    if (!msgOk) miss.push('文案「本单需人工复核」');
                    if (!clearOk) miss.push('不超标时清空提示');
                    return fail('复核提示还缺少：' + miss.join('、') + '；不写清空分支提示会一直挂着');
                }
            },
            {
                key: 'fee_not_in_watch',
                label: '保价费仍由 computed 计算，不在 watch 回调里重算',
                run: function (ctx) {
                    const cb = resolveP322Callback(ctx);
                    if (!cb || !cb.body) return fail('没有找到 refreshReview 回调函数，无法确认保价费分工');
                    const recompute = /insuredFee\s*\.\s*value\s*=|0\.01/.test(cb.body);
                    const computedStill = /insuredFee\s*=\s*computed\s*\(/.test(ctx.js);
                    if (recompute) return fail('watch 回调里又去算保价费了；保价费是 computed 的活，watch 只负责写复核提示');
                    if (!computedStill) return fail('没有找到 insuredFee 的 computed 定义，保价费应继续交给 computed');
                    return ok('已确认保价费仍由 insuredFee 的 computed 负责，refreshReview 回调里只在做复核提醒');
                }
            }
        ]
    },

    /* ---------- p3-3:1 生命周期 · 寄件草稿自动保存 ---------- */
    'p3-3:1': {
        checks: [
            {
                key: 'onmounted_hook',
                label: '在 setup 里调用 onMounted 生命周期',
                run: function (ctx) {
                    const calls = findCalls(ctx.js, 'onMounted');
                    if (!calls.length) return fail('没有找到 onMounted(...) 调用；页面打开时恢复草稿要写在 onMounted 里');
                    const body = resolveMountedBody(ctx.js, 'onMounted');
                    return body != null
                        ? ok('已识别到 onMounted 生命周期钩子')
                        : fail('找到了 onMounted 但回调函数结构不完整，请写成 onMounted(function () { ... })');
                }
            },
            {
                key: 'mounted_read',
                label: 'onMounted 用 getItem 读取三个草稿键',
                run: function (ctx) {
                    const body = resolveMountedBody(ctx.js, 'onMounted');
                    if (body == null) return fail('没有找到 onMounted 回调，无法检查草稿读取');
                    const keys = ['draftName', 'draftPhone', 'draftAddress'];
                    const miss = keys.filter(function (k) {
                        return !new RegExp('getItem\\s*\\(\\s*[\'"]' + k + '[\'"]\\s*\\)').test(body);
                    });
                    if (!/localStorage/.test(body)) return fail('onMounted 里没有使用 localStorage.getItem 读取草稿');
                    return miss.length === 0
                        ? ok('onMounted 中用 localStorage.getItem 读取了 draftName / draftPhone / draftAddress 三个草稿')
                        : fail('onMounted 里缺少 getItem 读取的草稿键：' + miss.join('、'));
                }
            },
            {
                key: 'mounted_restore',
                label: 'onMounted 先判断 null 再把草稿回填到 sender',
                run: function (ctx) {
                    const body = resolveMountedBody(ctx.js, 'onMounted');
                    if (body == null) return fail('没有找到 onMounted 回调，无法检查草稿回填');
                    const fields = ['name', 'phone', 'address'];
                    const missingField = fields.filter(function (f) {
                        return !new RegExp('sender\\s*\\.\\s*value\\s*\\.\\s*' + f + '\\s*=').test(body);
                    });
                    if (missingField.length) {
                        return fail('onMounted 里还没有把草稿回填到 sender.value.' + missingField.join(' / sender.value.') + '');
                    }
                    const directNull = /sender\s*\.\s*value\s*\.\s*(?:name|phone|address)\s*=\s*localStorage\s*\.\s*getItem\s*\([^)]*\)\s*;?/.test(body);
                    const hasGuard = /if\s*\(|\?\?|(?:\|\||&&)/.test(body) || /\?/.test(body);
                    if (directNull && !/\|\||\?\?/.test(body)) {
                        return fail('onMounted 把 getItem 结果直接赋给了 sender：没草稿时是 null，要先判断（if (n) …）再填');
                    }
                    return hasGuard
                        ? ok('onMounted 里用条件判断保护了 getItem 的返回值，并把 name / phone / address 回填到 sender')
                        : fail('onMounted 回填前缺少 null 判断：getItem 没草稿时返回 null，要先判断再赋值');
                }
            },
            {
                key: 'onupdated_hook',
                label: '在 setup 里调用 onUpdated 生命周期',
                run: function (ctx) {
                    const calls = findCalls(ctx.js, 'onUpdated');
                    if (!calls.length) return fail('没有找到 onUpdated(...) 调用；表单一有变化就存草稿要写在 onUpdated 里');
                    const body = resolveMountedBody(ctx.js, 'onUpdated');
                    return body != null
                        ? ok('已识别到 onUpdated 生命周期钩子')
                        : fail('找到了 onUpdated 但回调函数结构不完整，请写成 onUpdated(function () { ... })');
                }
            },
            {
                key: 'updated_save',
                label: 'onUpdated 用 setItem 把 sender 三个字段写回草稿',
                run: function (ctx) {
                    const body = resolveMountedBody(ctx.js, 'onUpdated');
                    if (body == null) return fail('没有找到 onUpdated 回调，无法检查草稿保存');
                    if (!/localStorage/.test(body)) return fail('onUpdated 里没有使用 localStorage.setItem 保存草稿');
                    const calls = findMethodCalls(body, 'setItem');
                    const pairs = [
                        { key: 'draftName', field: 'name' },
                        { key: 'draftPhone', field: 'phone' },
                        { key: 'draftAddress', field: 'address' }
                    ];
                    const miss = [];
                    pairs.forEach(function (p) {
                        const hit = calls.some(function (c) {
                            const k = String(c.args[0] || '').trim();
                            const v = String(c.args[1] || '');
                            const keyOk = new RegExp('^[\'"]' + p.key + '[\'"]$').test(k);
                            const valOk = new RegExp('sender\\s*\\.\\s*value\\s*\\.\\s*' + p.field + '\\b').test(v);
                            return keyOk && valOk;
                        });
                        if (!hit) miss.push(p.key + ' ← sender.value.' + p.field);
                    });
                    return miss.length === 0
                        ? ok('onUpdated 里调用 localStorage.setItem 写回了 draftName / draftPhone / draftAddress 三个草稿，值来自 sender.value 对应字段')
                        : fail('onUpdated 里缺少草稿写入：' + miss.join('、') + '；应写 localStorage.setItem("键", sender.value.字段)');
                }
            }
        ]
    },

    /* ---------- p4-1:1 组件注册 · 驿站包裹寄存架 ---------- */
    'p4-1:1': {
        checks: [
            {
                key: 'tpl_status',
                label: '包裹卡模板用 {{ status }} 显示状态',
                run: function (ctx) {
                    const tpl = templateInner(ctx.markup, 'parcel-card-tpl');
                    if (tpl == null) return fail('没有找到 <template id="parcel-card-tpl"> 模板块，组件模板要写在这个 template 里');
                    if (!tpl.trim()) return fail('parcel-card-tpl 模板里还是空的，请补上包裹卡结构（含 {{ status }} 状态文字）');
                    const m = /\{\{\s*status\s*\}\}/.exec(tpl);
                    return m
                        ? ok('已识别到 <template id="parcel-card-tpl"> 内的 ' + m[0] + ' 状态插值')
                        : fail('parcel-card-tpl 模板里没有找到 {{ status }}，状态文字要在模板里用插值显示');
                }
            },
            {
                key: 'tpl_button',
                label: '模板按钮用 v-if 控制显示并用 @click 触发 take',
                run: function (ctx) {
                    const tpl = templateInner(ctx.markup, 'parcel-card-tpl');
                    if (tpl == null) return fail('没有找到 <template id="parcel-card-tpl"> 模板块');
                    const tags = scanTags(tpl);
                    for (let i = 0; i < tags.length; i++) {
                        const t = tags[i];
                        if (t.name !== 'button') continue;
                        const vif = attrValue(t.raw, 'v-if');
                        const click = attrValue(t.raw, '(?:@|v-on:)click');
                        if (vif && /status/.test(vif) && click && /\btake\b/.test(click)) {
                            return ok('已识别到按钮 v-if="' + vif.trim() + '" 与 @click="' + click.trim() + '"');
                        }
                    }
                    return fail('包裹卡模板的按钮缺少写法：按钮要写 v-if="status === \'待取\'"（按 status 控制显隐）和 @click="take"');
                }
            },
            {
                key: 'component_object',
                label: 'ParcelCard 组件对象含 template 引用与 setup 状态/函数',
                run: function (ctx) {
                    const block = bodyOfJs(ctx.js, /(?:const|let|var)\s+ParcelCard\s*=\s*/);
                    if (block == null) return fail('没有找到 const ParcelCard = { ... } 组件对象');
                    const miss = [];
                    if (!/template\s*:\s*['"]#parcel-card-tpl['"]/.test(block)) miss.push("template: '#parcel-card-tpl'");
                    const setup = getFunction(block, 'setup');
                    if (!setup || !setup.body) {
                        miss.push('setup 函数');
                    } else {
                        if (!/\bstatus\s*=\s*ref\s*\(\s*['"]待取['"]\s*\)/.test(setup.body)) miss.push("status = ref('待取')");
                        const take = getFunction(setup.body, 'take');
                        if (!take || !/status\s*\.\s*value\s*=\s*['"]已取['"]/.test(take.body || '')) miss.push("take 函数里把 status.value 改成 '已取'");
                    }
                    return miss.length === 0
                        ? ok("ParcelCard 已通过 template: '#parcel-card-tpl' 引用模板，setup 里造了 status（待取）和 take（改成已取）")
                        : fail('ParcelCard 组件对象还缺少：' + miss.join('、'));
                }
            },
            {
                key: 'setup_return',
                label: 'setup 的 return 暴露 status 和 take',
                run: function (ctx) {
                    const block = bodyOfJs(ctx.js, /(?:const|let|var)\s+ParcelCard\s*=\s*/);
                    if (block == null) return fail('没有找到 ParcelCard 组件对象');
                    const setup = getFunction(block, 'setup');
                    if (!setup || !setup.body) return fail('ParcelCard 里没有找到 setup 函数');
                    const miss = [];
                    if (!hasPropInReturn(setup.body, 'status')) miss.push('status');
                    if (!hasPropInReturn(setup.body, 'take')) miss.push('take');
                    return miss.length === 0
                        ? ok('setup 的 return 中同时暴露了 status 和 take，模板插值和按钮点击都能取到')
                        : fail('setup 的 return 里缺少 ' + miss.join('、') + '，模板里的 {{ status }} 或 @click="take" 会找不到');
                }
            },
            {
                key: 'registered',
                label: "用 app.component('parcel-card', ParcelCard) 全局注册",
                run: function (ctx) {
                    const m = /app\s*\.\s*component\s*\(\s*['"]parcel-card['"]\s*,\s*[A-Za-z_$][\w$]*\s*\)/.exec(ctx.js);
                    return m
                        ? ok('已识别到全局注册 ' + m[0].trim() + '，组件标签名使用小写连字符 parcel-card')
                        : fail("没有找到 app.component('parcel-card', ParcelCard)；只写组件对象不注册，页面上的 <parcel-card> 标签不会被识别");
                }
            },
            {
                key: 'reuse_three',
                label: '货架上复用 3 个 <parcel-card> 标签',
                run: function (ctx) {
                    const count = tagsNamed(ctx.markup, 'parcel-card').length;
                    return count >= 3
                        ? ok('页面中识别到 ' + count + ' 个 <parcel-card> 标签，一张组件复用了三次')
                        : fail('页面中只识别到 ' + count + ' 个 <parcel-card> 标签，货架上要写三行 <parcel-card></parcel-card>（每张卡各自管状态）');
                }
            }
        ]
    },

    /* ---------- p4-2:1 组件切换 · 快递柜分区监控 ---------- */
    'p4-2:1': {
        checks: [
            {
                key: 'tabs_array',
                label: 'tabs 配置三个标签的 key 与 comp（a/b/c ↔ locker-a/b/c）',
                run: function (ctx) {
                    const zones = ['a', 'b', 'c'];
                    const miss = [];
                    zones.forEach(function (z) {
                        const keyRe = new RegExp('key\\s*:\\s*[\'"]' + z + '[\'"]');
                        const compRe = new RegExp('comp\\s*:\\s*[\'"]locker-' + z + '[\'"]');
                        if (!keyRe.test(ctx.js)) miss.push("key: '" + z + "'");
                        if (!compRe.test(ctx.js)) miss.push("comp: 'locker-" + z + "'");
                    });
                    return miss.length === 0
                        ? ok('已识别到 a/b/c 三个标签配置，key 与 locker-a / locker-b / locker-c 一一对应')
                        : fail('tabs 标签配置缺少：' + miss.join('、') + '；每个标签对象要有 key、label、comp 三个字段（可直接写数组或 push 进去）');
                }
            },
            {
                key: 'default_b',
                label: "current 初值写 'b'（默认打开 B 区）",
                run: function (ctx) {
                    const m = /current\s*=\s*ref\s*\(\s*['"]b['"]\s*\)/.exec(ctx.js);
                    return m
                        ? ok("已识别到 current = ref('b')，页面一打开默认停在 B 区")
                        : fail("current 的初值不是 'b'；页面要默认打开 B 区，应写 const current = ref('b')");
                }
            },
            {
                key: 'current_comp',
                label: 'currentComp 用 computed 按 key 从 tabs 找到 comp',
                run: function (ctx) {
                    const body = bodyOfJs(ctx.js, /(?:const|let|var)\s+currentComp\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 currentComp 计算属性，请写 const currentComp = computed(function () { ... })');
                    const hasTabs = /\btabs\b/.test(body);
                    const hasKey = /\bkey\b/.test(body);
                    const hasCurrent = /\bcurrent\b/.test(body);
                    const hasComp = /\bcomp\b/.test(body);
                    const hasLoop = /(?:for\s*\(|\.\s*(?:find|filter|some|forEach)\s*\(|while\s*\()/.test(body);
                    const returnsComp = /return\s+[^;{}]*\bcomp\b/.test(body);
                    if (hasTabs && hasKey && hasCurrent && hasComp && hasLoop && returnsComp) {
                        return ok('currentComp 里通过循环/查找按 tabs[i].key === current.value 返回对应的 comp 组件名');
                    }
                    const miss = [];
                    if (!hasTabs) miss.push('遍历 tabs');
                    if (!hasKey) miss.push('按 key 比较');
                    if (!hasCurrent) miss.push('读取 current');
                    if (!hasComp) miss.push('返回对应的 comp');
                    if (!hasLoop) miss.push('for 循环或 find 查找');
                    return fail('currentComp 还不能按 key 找到组件：缺少 ' + miss.join('、') + '；找不到时记得兜底返回 locker-b');
                }
            },
            {
                key: 'keep_alive',
                label: '面板用 <keep-alive> 包住 <component :is="currentComp">',
                run: function (ctx) {
                    const tags = scanTags(ctx.markup);
                    const ka = tags.filter(function (t) { return t.name === 'keep-alive'; })[0];
                    if (!ka) {
                        return fail('面板里没有找到 <keep-alive>；切走的区会被销毁，选中的格口状态会丢失');
                    }
                    const closeIdx = ctx.markup.indexOf('</keep-alive>', ka.end);
                    if (closeIdx < 0) return fail('<keep-alive> 没有正确闭合');
                    const between = ctx.markup.slice(ka.end, closeIdx);
                    const innerTags = scanTags(between);
                    const comp = innerTags.filter(function (t) { return t.name === 'component'; })[0];
                    if (!comp) return fail('<keep-alive> 里没有放 <component :is="currentComp"></component> 动态组件');
                    const isVal = attrValue(comp.raw, '(?::|v-bind:)is');
                    if (!isVal || !/^\s*currentComp\s*$/.test(isVal)) {
                        return fail('<component> 的 :is 应绑定 currentComp（当前是 ' + (isVal || '未绑定') + '）');
                    }
                    return ok('已识别到 <keep-alive> 包住 <component :is="currentComp">，切走的区会保留选中状态');
                }
            },
            {
                key: 'locker_setup',
                label: 'A / B / C 三个区都写了 picked / pick / cells 的 setup',
                run: function (ctx) {
                    const zones = ['A', 'B', 'C'];
                    const problems = [];
                    zones.forEach(function (z) {
                        const block = bodyOfJs(ctx.js, new RegExp('(?:const|let|var)\\s+Locker' + z + '\\s*=\\s*'));
                        if (block == null) { problems.push('Locker' + z + ' 组件对象不存在'); return; }
                        const setup = getFunction(block, 'setup');
                        if (!setup || !setup.body || !setup.body.trim()) { problems.push(z + ' 区 setup 为空'); return; }
                        const body = setup.body;
                        const miss = [];
                        if (!/\bpicked\s*=\s*ref\s*\([\s\S]{0,20}?\)/.test(body)) miss.push('picked ref');
                        const pick = getFunction(body, 'pick');
                        if (!pick || !pick.param || !new RegExp('picked\\s*\\.\\s*value\\s*=\\s*' + escRe(pick.param) + '\\b').test(pick.body || '')) {
                            miss.push('pick 函数把 picked.value 改成传入格口号');
                        }
                        if (!hasPropInReturn(body, 'picked')) miss.push('return picked');
                        if (!hasPropInReturn(body, 'pick')) miss.push('return pick');
                        if (!hasPropInReturn(body, 'cells')) miss.push('return cells');
                        if (miss.length) problems.push(z + ' 区缺 ' + miss.join(' / '));
                    });
                    return problems.length === 0
                        ? ok('LockerA / LockerB / LockerC 三个区的 setup 都造好了 picked、pick、cells 并 return 出去')
                        : fail('三个区的 setup 还不完整：' + problems.join('；'));
                }
            },
            {
                key: 'locker_cells',
                label: '三个区的格口编号分别用 A- / B- / C- 开头',
                run: function (ctx) {
                    const zones = ['A', 'B', 'C'];
                    const problems = [];
                    zones.forEach(function (z) {
                        const block = bodyOfJs(ctx.js, new RegExp('(?:const|let|var)\\s+Locker' + z + '\\s*=\\s*'));
                        if (block == null) { problems.push('Locker' + z + ' 组件对象不存在'); return; }
                        const allLiteral = [1, 2, 3, 4, 5, 6].every(function (n) {
                            return new RegExp('[\'"]' + z + '-0' + n + '[\'"]').test(block);
                        });
                        const generated = new RegExp('[\'"`]' + z + '-0').test(block) && /cells\s*\.\s*push|cells\s*=|Array\s*\.\s*from|\.map\s*\(/.test(block);
                        if (!allLiteral && !generated) {
                            problems.push(z + ' 区缺少 ' + z + '-01 ~ ' + z + '-06 格口编号');
                        }
                    });
                    return problems.length === 0
                        ? ok('A / B / C 三个区的 cells 分别使用了 A-01~A-06、B-01~B-06、C-01~C-06 各自的区号')
                        : fail('格口编号不对：' + problems.join('；'));
                }
            }
        ]
    },

    /* ---------- p4-3:1 父向子传值 · 驿站取件码看板 ---------- */
    'p4-3:1': {
        checks: [
            {
                key: 'props_pkg',
                label: "PickupCard 声明 props: ['pkg']",
                run: function (ctx) {
                    const block = bodyOfJs(ctx.js, /(?:const|let|var)\s+PickupCard\s*=\s*/);
                    if (block == null) return fail('没有找到 PickupCard 组件对象');
                    const arr = /props\s*:\s*\[([^\]]*)\]/.exec(block);
                    const obj = /props\s*:\s*\{([\s\S]{0,240}?)\}/.exec(block);
                    const okArr = arr && /['"]pkg['"]/.test(arr[1]);
                    const okObj = obj && /\bpkg\b/.test(obj[1]);
                    return okArr || okObj
                        ? ok("PickupCard 已声明 props 接收 pkg（'pkg' 入口已打开）")
                        : fail("PickupCard 里没有声明 props: ['pkg']；卡片自己不造数据，要由父组件通过 pkg 递进来");
                }
            },
            {
                key: 'tpl_code',
                label: '卡片模板用 {{ pkg.code }} 显示取件码',
                run: function (ctx) {
                    const tpl = templateInner(ctx.markup, 'pickup-card-tpl');
                    if (tpl == null) return fail('没有找到 <template id="pickup-card-tpl"> 模板块');
                    return interpHas(tpl, 'pkg', 'code')
                        ? ok('模板里识别到 {{ pkg.code }} 插值显示取件码')
                        : fail('卡片模板里没有找到 {{ pkg.code }}，取件码这一行要显示 pkg.code');
                }
            },
            {
                key: 'tpl_receiver_shelf',
                label: '卡片模板用 pkg.receiver / pkg.shelf 显示收件人和货架号',
                run: function (ctx) {
                    const tpl = templateInner(ctx.markup, 'pickup-card-tpl');
                    if (tpl == null) return fail('没有找到 <template id="pickup-card-tpl"> 模板块');
                    const miss = [];
                    if (!interpHas(tpl, 'pkg', 'receiver')) miss.push('{{ pkg.receiver }}');
                    if (!interpHas(tpl, 'pkg', 'shelf')) miss.push('{{ pkg.shelf }}');
                    return miss.length === 0
                        ? ok('模板里识别到 {{ pkg.receiver }} 和 {{ pkg.shelf }} 两行插值')
                        : fail('卡片模板里缺少 ' + miss.join('、') + '；四行内容都要从 pkg 字段取');
                }
            },
            {
                key: 'tpl_status',
                label: '卡片模板用 {{ pkg.status }} 显示取件状态',
                run: function (ctx) {
                    const tpl = templateInner(ctx.markup, 'pickup-card-tpl');
                    if (tpl == null) return fail('没有找到 <template id="pickup-card-tpl"> 模板块');
                    return interpHas(tpl, 'pkg', 'status')
                        ? ok('模板里识别到 {{ pkg.status }} 插值显示取件状态')
                        : fail('卡片模板里没有找到 {{ pkg.status }} 插值；状态不能只用于 :class，还要把文字显示出来');
                }
            },
            {
                key: 'parent_vfor_pkg',
                label: '父组件用 v-for 遍历 packages 并把当前项传给 :pkg',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'pickup-card');
                    if (!tags.length) return fail('父组件里没有找到 <pickup-card> 标签；要用一行标签循环 packages 三条数据');
                    for (let i = 0; i < tags.length; i++) {
                        const vf = attrValue(tags[i].raw, 'v-for');
                        if (!vf) continue;
                        const m = /^\(?\s*([A-Za-z_$][\w$]*)\s*(?:,\s*[A-Za-z_$][\w$]*\s*)?\)?\s+(?:in|of)\s+packages\s*$/.exec(vf.trim());
                        if (!m) continue;
                        const pkgVal = attrValue(tags[i].raw, '(?::|v-bind:)pkg');
                        if (pkgVal != null && new RegExp('^\\s*' + escRe(m[1]) + '\\s*$').test(pkgVal)) {
                            return ok('已识别到 <pickup-card v-for="' + vf.trim() + '" :pkg="' + pkgVal.trim() + '">，每条数据分别递给 pkg');
                        }
                        return fail('<pickup-card> 的 :pkg 应绑定当前循环项 ' + m[1] + '（当前是 ' + (pkgVal == null ? '未绑定' : pkgVal) + '），不能传整个 packages');
                    }
                    return fail('父组件没有用 v-for="item in packages" 循环渲染 <pickup-card>');
                }
            },
            {
                key: 'parent_key',
                label: '循环标签用 :key 绑定取件码',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'pickup-card');
                    if (!tags.length) return fail('父组件里没有找到 <pickup-card> 标签，无法检查 :key');
                    for (let i = 0; i < tags.length; i++) {
                        const key = attrValue(tags[i].raw, '(?::|v-bind:)key');
                        if (key && /^\s*[A-Za-z_$][\w$]*\s*\.\s*code\s*$/.test(key)) {
                            return ok('已识别到 :key="' + key.trim() + '"，循环标签用取件码保证唯一');
                        }
                    }
                    return fail('循环的 <pickup-card> 上缺少 :key="item.code"（或 v-bind:key），v-for 必须绑定唯一取件码');
                }
            }
        ]
    },

    /* ---------- p4-5:1 双向通信 · 驿站投递备注卡 ---------- */
    'p4-5:1': {
        checks: [
            {
                key: 'emits_decl',
                label: "RemarkInput 声明 emits: ['update:modelValue']",
                run: function (ctx) {
                    const block = bodyOfJs(ctx.js, /(?:const|let|var)\s+RemarkInput\s*=\s*/);
                    if (block == null) return fail('没有找到 RemarkInput 组件对象');
                    const arr = /emits\s*:\s*\[([^\]]*)\]/.exec(block);
                    const obj = /emits\s*:\s*\{([\s\S]{0,240}?)\}/.exec(block);
                    const okArr = arr && /['"]update:modelValue['"]/.test(arr[1]);
                    const okObj = obj && /['"]?update:modelValue['"]?\s*:/.test(obj[1]);
                    return okArr || okObj
                        ? ok("RemarkInput 已通过 emits 声明 update:modelValue 事件")
                        : fail("RemarkInput 里没有声明 emits: ['update:modelValue']；父子双向通信要先登记这个事件名");
                }
            },
            {
                key: 'emit_call',
                label: "输入时用 context.emit('update:modelValue', event.target.value) 回传",
                run: function (ctx) {
                    const block = bodyOfJs(ctx.js, /(?:const|let|var)\s+RemarkInput\s*=\s*/);
                    if (block == null) return fail('没有找到 RemarkInput 组件对象');
                    const calls = findMethodCalls(block, 'emit');
                    if (!calls.length) return fail("RemarkInput 里没有找到 emit 调用；应在 onInput 里写 context.emit('update:modelValue', event.target.value)");
                    for (let i = 0; i < calls.length; i++) {
                        const a0 = String(calls[i].args[0] || '').trim();
                        const a1 = String(calls[i].args[1] || '').trim();
                        if (!/^['"]update:modelValue['"]$/.test(a0)) continue;
                        if (!a1) return fail("emit('update:modelValue', ...) 缺少第二个参数，要把输入框的新值带上");
                        const direct = /\btarget\s*\.\s*value\b/.test(a1);
                        const viaVar = /^[A-Za-z_$][\w$]*$/.test(a1) && new RegExp('(?:const|let|var)\\s+' + escRe(a1) + '\\s*=[^;\\n]*target\\s*\\.\\s*value').test(block);
                        if (direct || viaVar) {
                            return ok("已识别到 emit('update:modelValue', " + a1 + ")，输入的新值会通过 update:modelValue 回传父组件");
                        }
                        return fail("emit 的第二个参数应是 event.target.value（输入框里的新值），当前是 " + a1.slice(0, 40));
                    }
                    return fail("没有找到 emit('update:modelValue', ...) 调用；事件名必须一字不差写成 update:modelValue");
                }
            },
            {
                key: 'input_value',
                label: '子组件输入框用 :value="modelValue" 显示已有备注',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'input');
                    for (let i = 0; i < tags.length; i++) {
                        const v = attrValue(tags[i].raw, '(?::|v-bind:)value');
                        if (v != null && /\bmodelValue\b/.test(v)) {
                            return ok('已识别到输入框 :value="' + v.trim() + '"，父组件传下来的已有备注能显示进输入框');
                        }
                    }
                    return fail('输入框上没有找到 :value="modelValue"（或 v-bind:value）；只写 @input 不回显，第一件原有的备注显示不出来');
                }
            },
            {
                key: 'input_event',
                label: '输入框用 @input / v-on:input 绑定输入事件',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'input');
                    for (let i = 0; i < tags.length; i++) {
                        const v = attrValue(tags[i].raw, '(?:@|v-on:)input');
                        if (v && (/\bonInput\b/.test(v) || /=>/.test(v))) {
                            return ok('已识别到输入框 @input="' + v.trim() + '"，输入时会调用处理函数回传新值');
                        }
                    }
                    return fail('输入框上没有找到 @input="onInput"（或 v-on:input），输入新内容时不会触发 emit 回传');
                }
            },
            {
                key: 'parent_vmodel',
                label: '每张卡里用 <remark-input v-model="item.remark"> 双向绑定',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'remark-input');
                    if (!tags.length) return fail('页面里没有找到 <remark-input> 组件标签；每张卡里都要放一个并绑定 v-model');
                    let loopVar = '';
                    const host = findTag(ctx.markup, function (t) {
                        const vf = attrValue(t.raw, 'v-for');
                        const m = vf && /^\(?\s*([A-Za-z_$][\w$]*)\s*(?:,\s*\w+\s*)?\)?\s+(?:in|of)\s+packages\s*$/.exec(vf.trim());
                        if (m) { loopVar = m[1]; return true; }
                        return false;
                    });
                    for (let i = 0; i < tags.length; i++) {
                        const v = attrValue(tags[i].raw, 'v-model');
                        if (v == null) continue;
                        const m = /^\s*([A-Za-z_$][\w$]*)\s*\.\s*remark\s*$/.exec(v);
                        if (!m) {
                            return fail('remark-input 的 v-model 绑成了「' + v.trim() + '」；不能绑到共享变量，要绑当前这一条的 .remark');
                        }
                        if (loopVar && m[1] !== loopVar) {
                            return fail('remark-input 的 v-model 绑到了 ' + m[1] + '.remark，但外层循环变量是 ' + loopVar + '；每个卡片要绑定当前项 ' + loopVar + '.remark');
                        }
                        return ok('已识别到 <remark-input v-model="' + v.trim() + '">，每张卡各自双向绑定自己的备注');
                    }
                    return fail('找到了 <remark-input> 但没写 v-model；应写 <remark-input v-model="item.remark"></remark-input>');
                }
            },
            {
                key: 'props_model',
                label: "RemarkInput 用 props 接收 modelValue",
                run: function (ctx) {
                    const block = bodyOfJs(ctx.js, /(?:const|let|var)\s+RemarkInput\s*=\s*/);
                    if (block == null) return fail('没有找到 RemarkInput 组件对象');
                    const arr = /props\s*:\s*\[([^\]]*)\]/.exec(block);
                    const obj = /props\s*:\s*\{([\s\S]{0,240}?)\}/.exec(block);
                    const okArr = arr && /['"]modelValue['"]/.test(arr[1]);
                    const okObj = obj && /\bmodelValue\b/.test(obj[1]);
                    return okArr || okObj
                        ? ok('RemarkInput 的 props 里声明了 modelValue，接收父组件 v-model 传下来的值')
                        : fail("RemarkInput 的 props 里缺少 modelValue；组件 v-model 默认约定 props 叫 modelValue");
                }
            }
        ]
    },

    /* ---------- p4-6:1 组件插槽 · 课程通知弹窗 ---------- */
    'p4-6:1': {
        checks: [
            {
                key: 'slot_header',
                label: '弹窗外壳头部留出 <slot name="header">通知</slot>',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'slot');
                    for (let i = 0; i < tags.length; i++) {
                        const nm = attrValue(tags[i].raw, 'name');
                        if (nm == null || nm.trim() !== 'header') continue;
                        const close = ctx.markup.indexOf('</slot>', tags[i].end);
                        const inner = close < 0 ? '' : ctx.markup.slice(tags[i].end, close);
                        if (/通知/.test(inner)) return ok('已识别到头部具名插槽 <slot name="header">通知</slot>，默认内容为「通知」');
                        return fail('头部插槽写了 name="header"，但缺少默认内容「通知」；应写 <slot name="header">通知</slot>');
                    }
                    return fail('弹窗外壳头部没有找到 <slot name="header">，外壳要在这里留出头部空位');
                }
            },
            {
                key: 'slot_default',
                label: '弹窗外壳中间留出默认插槽 <slot>暂无内容</slot>',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'slot');
                    for (let i = 0; i < tags.length; i++) {
                        const nm = attrValue(tags[i].raw, 'name');
                        if (nm != null) continue;
                        const close = ctx.markup.indexOf('</slot>', tags[i].end);
                        const inner = close < 0 ? '' : ctx.markup.slice(tags[i].end, close);
                        if (/暂无内容/.test(inner)) return ok('已识别到默认插槽 <slot>暂无内容</slot>，中间正文会进入这里');
                        return fail('默认插槽里缺少默认内容「暂无内容」；应写 <slot>暂无内容</slot>');
                    }
                    return fail('弹窗外壳中间没有找到不带 name 的默认插槽 <slot>；正文要放进默认插槽');
                }
            },
            {
                key: 'slot_footer',
                label: '弹窗外壳底部留出 <slot name="footer">暂无操作</slot>',
                run: function (ctx) {
                    const tags = tagsNamed(ctx.markup, 'slot');
                    for (let i = 0; i < tags.length; i++) {
                        const nm = attrValue(tags[i].raw, 'name');
                        if (nm == null || nm.trim() !== 'footer') continue;
                        const close = ctx.markup.indexOf('</slot>', tags[i].end);
                        const inner = close < 0 ? '' : ctx.markup.slice(tags[i].end, close);
                        if (/暂无操作/.test(inner)) return ok('已识别到底部具名插槽 <slot name="footer">暂无操作</slot>，默认内容为「暂无操作」');
                        return fail('底部插槽写了 name="footer"，但缺少默认内容「暂无操作」；应写 <slot name="footer">暂无操作</slot>');
                    }
                    return fail('弹窗外壳底部没有找到 <slot name="footer">，外壳要在这里留出底部按钮空位');
                }
            },
            {
                key: 'parent_header',
                label: '父组件用 <template #header> 填标题和「未读」标记',
                run: function (ctx) {
                    const inner = elementInner(ctx.markup, 'notice-dialog');
                    if (inner == null) return fail('没有找到 <notice-dialog> 组件标签');
                    const tags = scanTags(inner);
                    for (let i = 0; i < tags.length; i++) {
                        const t = tags[i];
                        if (t.name !== 'template') continue;
                        if (!hasAttr(t.raw, '#header|v-slot:header')) continue;
                        const close = inner.indexOf('</template>', t.end);
                        const content = close < 0 ? '' : inner.slice(t.end, close);
                        const hasTitle = /学习提醒/.test(content);
                        const hasBadge = /未读/.test(content);
                        if (hasTitle && hasBadge) {
                            return ok('已识别到父组件 <template #header>，其中包含「学习提醒」标题和「未读」标记');
                        }
                        return fail('父组件 #header 插槽内容不完整：缺少' + (!hasTitle ? '「学习提醒」标题' : '') + (!hasTitle && !hasBadge ? '和' : '') + (!hasBadge ? '「未读」标记' : ''));
                    }
                    return fail('父组件没有用 <template #header> 往头部具名插槽里填标题和未读标记');
                }
            },
            {
                key: 'parent_default',
                label: '父组件把通知正文直接写在 <notice-dialog> 标签中间',
                run: function (ctx) {
                    const inner = elementInner(ctx.markup, 'notice-dialog');
                    if (inner == null) return fail('没有找到 <notice-dialog> 组件标签');
                    const remaining = inner.replace(/<template\b[^>]*(?:#header|#footer|v-slot:header|v-slot:footer)[^>]*>[\s\S]*?<\/template>/gi, '');
                    const compact = remaining.replace(/\s+/g, '');
                    const hasContent = compact.length > 0 && (/<p\b/i.test(remaining) || /截止|练习|通知|学习/.test(remaining));
                    return hasContent
                        ? ok('已识别到直接写在 <notice-dialog> 标签中间的通知正文，会进入默认插槽')
                        : fail('默认插槽里没有内容：通知正文和截止时间要直接写在 <notice-dialog> ... </notice-dialog> 标签中间（不能只放 #header / #footer）');
                }
            },
            {
                key: 'parent_footer',
                label: '父组件用 <template #footer> 放两个按钮并绑定 later / go',
                run: function (ctx) {
                    const inner = elementInner(ctx.markup, 'notice-dialog');
                    if (inner == null) return fail('没有找到 <notice-dialog> 组件标签');
                    const tags = scanTags(inner);
                    for (let i = 0; i < tags.length; i++) {
                        const t = tags[i];
                        if (t.name !== 'template') continue;
                        if (!hasAttr(t.raw, '#footer|v-slot:footer')) continue;
                        const close = inner.indexOf('</template>', t.end);
                        const content = close < 0 ? '' : inner.slice(t.end, close);
                        const btns = scanTags(content).filter(function (x) { return x.name === 'button'; });
                        const clickLater = btns.some(function (b) {
                            const v = attrValue(b.raw, '(?:@|v-on:)click');
                            return v && /\blater\b/.test(v);
                        });
                        const clickGo = btns.some(function (b) {
                            const v = attrValue(b.raw, '(?:@|v-on:)click');
                            return v && /\bgo\b/.test(v);
                        });
                        const textLater = /稍后再说/.test(content);
                        const textGo = /去完成/.test(content);
                        if (btns.length >= 2 && clickLater && clickGo && textLater && textGo) {
                            return ok('已识别到父组件 <template #footer>，两个按钮分别 @click="later" 和 @click="go"');
                        }
                        const miss = [];
                        if (!btns.length) miss.push('按钮');
                        if (!clickLater) miss.push('@click="later"（稍后再说）');
                        if (!clickGo) miss.push('@click="go"（去完成）');
                        if (!textLater || !textGo) miss.push('「稍后再说」「去完成」按钮文字');
                        return fail('父组件 #footer 插槽内容不完整：缺少 ' + miss.join('、'));
                    }
                    return fail('父组件没有用 <template #footer> 往底部具名插槽里放操作按钮');
                }
            }
        ]
    },

    /* ---------- p5-1:1 Node 活动报名数据接口（工程沙盘） ---------- */
    'p5-1:1': {
        checks: [
            {
                key: 'cjs_export',
                label: 'utils/response.js 用 CommonJS module.exports 导出 jsonResponse',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'utils/response.js')) {
                        return fail('没有找到 utils/response.js 的 data-file 脚本块，无法确认 module.exports 导出');
                    }
                    const resp = dataFileText(inf, 'utils/response.js', fallback);
                    if (!/module\s*\.\s*exports\s*=/.test(resp)) {
                        return fail('utils/response.js 里没有 module.exports 导出；TODO_A 要写 module.exports = { jsonResponse };');
                    }
                    const okExport = /module\s*\.\s*exports\s*=\s*\{[^}]*\bjsonResponse\b[^}]*\}/.test(resp)
                        || /module\s*\.\s*exports\s*=\s*jsonResponse\b/.test(resp)
                        || /exports\s*\.\s*jsonResponse\s*=/.test(resp);
                    return okExport
                        ? ok('已识别到 CommonJS 导出：module.exports 暴露了 jsonResponse，server.js 可以 require 到')
                        : fail('有 module.exports，但导出的对象里没有 jsonResponse；应写成 module.exports = { jsonResponse };');
                }
            },
            {
                key: 'require_response',
                label: 'server.js 用 require 引入 ./utils/response 的 jsonResponse',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'server.js')) {
                        return fail('没有找到 server.js 的 data-file 脚本块，无法确认 require 引入');
                    }
                    const srv = dataFileText(inf, 'server.js', fallback);
                    const modRe = /require\s*\(\s*['"]\.\/utils\/response(?:\.js)?['"]\s*\)/;
                    if (!modRe.test(srv)) {
                        return fail('server.js 里没有 require("./utils/response")；TODO_B 要写 const { jsonResponse } = require("./utils/response");');
                    }
                    let okImport = /\{[^}]*\bjsonResponse\b[^}]*\}\s*=\s*require\s*\(\s*['"]\.\/utils\/response(?:\.js)?['"]\s*\)/.test(srv)
                        || /require\s*\(\s*['"]\.\/utils\/response(?:\.js)?['"]\s*\)\s*\.\s*jsonResponse\b/.test(srv);
                    let importWay = '解构写法';
                    if (!okImport) {
                        const vm = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*require\s*\(\s*['"]\.\/utils\/response(?:\.js)?['"]\s*\)/.exec(srv);
                        if (vm) {
                            const v = escRe(vm[1]);
                            okImport = new RegExp('\\{[^}]*\\bjsonResponse\\b[^}]*\\}\\s*=\\s*' + v + '\\b').test(srv)
                                || new RegExp('\\b' + v + '\\s*\\.\\s*jsonResponse\\b').test(srv);
                            importWay = '先接住模块再取 jsonResponse';
                        }
                    }
                    return okImport
                        ? ok('已识别到 require("./utils/response") 并取到 jsonResponse（' + importWay + '）')
                        : fail('require 了 ./utils/response，但没有取出 jsonResponse；应写 const { jsonResponse } = require("./utils/response");');
                }
            },
            {
                key: 'fs_read_json',
                label: 'server.js 用 fs.readFileSync 读取 ./data/activities.json（utf8）',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'server.js')) {
                        return fail('没有找到 server.js 的 data-file 脚本块，无法确认文件读取');
                    }
                    const srv = dataFileText(inf, 'server.js', fallback);
                    const calls = findMethodCalls(srv, 'readFileSync');
                    for (let i = 0; i < calls.length; i++) {
                        const a0 = String(calls[i].args[0] || '').trim();
                        if (!/^['"](?:\.\/)?data\/activities\.json['"]$/.test(a0)) continue;
                        const rest = calls[i].args.slice(1).join(',');
                        if (/\butf-?8\b/i.test(rest)) {
                            return ok('已识别到 fs.readFileSync("./data/activities.json", "utf8") 读取活动数据文件');
                        }
                        return fail('fs.readFileSync 读取了 activities.json，但缺少 utf8 编码参数；应写成 fs.readFileSync("./data/activities.json", "utf8")');
                    }
                    return fail('server.js 里没有用 fs.readFileSync 读取 ./data/activities.json；TODO_C 要先读出 JSON 文本');
                }
            },
            {
                key: 'json_parse',
                label: '用 JSON.parse 把读到的文本解析成 activities 数组',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'server.js')) {
                        return fail('没有找到 server.js 的 data-file 脚本块，无法确认 JSON 解析');
                    }
                    const srv = dataFileText(inf, 'server.js', fallback);
                    if (!/JSON\s*\.\s*parse\s*\(/.test(srv)) {
                        return fail('server.js 里没有 JSON.parse；readFileSync 读出的是字符串，要 JSON.parse 才能得到活动数组');
                    }
                    return /\bactivities\s*=\s*JSON\s*\.\s*parse\s*\(/.test(srv)
                        ? ok('已识别到 activities = JSON.parse(...)，把 JSON 文本解析成活动数组')
                        : fail('用到了 JSON.parse，但没有把解析结果赋给 activities；应写 const activities = JSON.parse(raw);');
                }
            },
            {
                key: 'json_content_type',
                label: 'jsonResponse 设置响应头 Content-Type: application/json',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'utils/response.js')) {
                        return fail('没有找到 utils/response.js 的 data-file 脚本块，无法确认 JSON 响应头');
                    }
                    const resp = dataFileText(inf, 'utils/response.js', fallback);
                    const m = /(?:["']?Content-Type["']?\s*:\s*["'][^"']*application\/json|setHeader\s*\(\s*["']Content-Type["']\s*,\s*["'][^"']*application\/json)/i.exec(resp);
                    return m
                        ? ok('已识别到 JSON 响应头：' + m[0].replace(/\s+/g, ' ').slice(0, 80))
                        : fail('utils/response.js 的 jsonResponse 没有设置 Content-Type: application/json；TODO_D 要用 res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" })');
                }
            },
            {
                key: 'json_stringify_end',
                label: 'jsonResponse 用 res.end(JSON.stringify(data)) 返回 JSON 字符串',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'utils/response.js')) {
                        return fail('没有找到 utils/response.js 的 data-file 脚本块，无法确认响应体写法');
                    }
                    const resp = dataFileText(inf, 'utils/response.js', fallback);
                    return /res\s*\.\s*end\s*\(\s*JSON\s*\.\s*stringify\s*\(/.test(resp)
                        ? ok('已识别到 res.end(JSON.stringify(data))，把数据转成 JSON 字符串返回')
                        : fail('jsonResponse 里没有 res.end(JSON.stringify(data))；响应体要 JSON.stringify 后结束响应');
                }
            }
        ]
    },

    /* ---------- p5-2:1 Vue CLI 活动报名页面（工程沙盘） ---------- */
    'p5-2:1': {
        checks: [
            {
                key: 'cli_scripts',
                label: 'package.json 的 scripts.serve / scripts.build 指向 vue-cli-service',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, true);
                    const hasPkg = !inf.found || dataFileHas(inf, 'package.json');
                    const pkgText = inf.found ? (inf.files['package.json'] || '') : '';
                    const allText = allDataFileText(inf, fallback);
                    return checkPackageScripts(pkgText, allText, {
                        serve: 'vue-cli-service serve',
                        build: 'vue-cli-service build'
                    }, hasPkg);
                }
            },
            {
                key: 'main_import_app',
                label: "src/main.js 用 import App from './App.vue' 导入根组件",
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'src/main.js')) {
                        return fail('没有找到 src/main.js 的 data-file 脚本块');
                    }
                    const main = dataFileText(inf, 'src/main.js', fallback);
                    const m = /import\s+([A-Za-z_$][\w$]*)\s+from\s+['"](?:\.\/|@\/)?App(?:\.vue)?['"]/.exec(main);
                    return m
                        ? ok('src/main.js 已用 import ' + m[1] + ' from "./App.vue" 导入根组件')
                        : fail('src/main.js 里没有 import App from "./App.vue"；TODO_C 要先导入根组件 App');
                }
            },
            {
                key: 'main_mount_app',
                label: "src/main.js 用 createApp(App).mount('#app') 挂载应用",
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'src/main.js')) {
                        return fail('没有找到 src/main.js 的 data-file 脚本块');
                    }
                    const main = dataFileText(inf, 'src/main.js', fallback);
                    const importM = /import\s+([A-Za-z_$][\w$]*)\s+from\s+['"](?:\.\/|@\/)?App(?:\.vue)?['"]/.exec(main);
                    const createM = /createApp\s*\(\s*([A-Za-z_$][\w$]*)\s*\)/.exec(main);
                    const mountOk = /\.\s*mount\s*\(\s*['"]#app['"]\s*\)/.test(main);
                    const miss = [];
                    if (!createM) miss.push('createApp(App) 调用');
                    if (!mountOk) miss.push('mount("#app")');
                    if (createM && importM && createM[1] !== importM[1]) {
                        miss.push('createApp 的组件 ' + createM[1] + ' 要与 import 的 ' + importM[1] + ' 一致');
                    }
                    return miss.length === 0
                        ? ok('已识别到 createApp(' + createM[1] + ').mount("#app")，应用挂载到 #app')
                        : fail('src/main.js 入口挂载缺少：' + miss.join('、') + '；应写 createApp(App).mount("#app");');
                }
            },
            {
                key: 'sfc_structure',
                label: 'src/App.vue 是单文件组件（含 <template> 模板段，可附 script / style）',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, true);
                    if (inf.found && !dataFileHas(inf, 'src/App.vue')) {
                        return fail('没有找到 src/App.vue 的 data-file 块');
                    }
                    const app = dataFileText(inf, 'src/App.vue', fallback);
                    if (!app.trim()) return fail('没有找到 src/App.vue 的单文件组件内容');
                    const tm = /<template\b[^>]*>([\s\S]*?)<\/template>/i.exec(app);
                    if (!tm) return fail('src/App.vue 里没有 <template> 模板段，单文件组件必须有模板');
                    if (!tm[1].trim()) return fail('src/App.vue 的 <template> 模板段是空的');
                    const hasScript = /<script\b[^>]*>[\s\S]*?<\/script>/i.test(app);
                    const hasStyle = /<style\b[^>]*>[\s\S]*?<\/style>/i.test(app);
                    if (hasScript && hasStyle) {
                        return ok('src/App.vue 是标准单文件组件结构：含 template / script / style 三段');
                    }
                    return ok('src/App.vue 含 <template> 模板段（沙盘由 data/activities.json 注入 activities，script / style 可继续补在真实工程里）');
                }
            },
            {
                key: 'template_title_interp',
                label: 'App.vue 模板用 {{ item.title }} 插值显示活动名',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, true);
                    if (inf.found && !dataFileHas(inf, 'src/App.vue')) {
                        return fail('没有找到 src/App.vue 的 data-file 块');
                    }
                    const app = dataFileText(inf, 'src/App.vue', fallback);
                    const m = /\{\{\s*[A-Za-z_$][\w$]*\s*\.\s*title\s*\}\}/.exec(app);
                    return m
                        ? ok('App.vue 模板里已识别到活动名插值：' + m[0])
                        : fail('App.vue 模板里没有找到活动名插值；TODO_D 要在 .act-name 里写 {{ item.title }}');
                }
            }
        ]
    },

    /* ---------- p5-3:1 Vite 迁移与构建（工程沙盘） ---------- */
    'p5-3:1': {
        checks: [
            {
                key: 'vite_scripts',
                label: 'package.json 的 scripts.dev=vite、scripts.build=vite build',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, true);
                    const hasPkg = !inf.found || dataFileHas(inf, 'package.json');
                    const pkgText = inf.found ? (inf.files['package.json'] || '') : '';
                    const allText = allDataFileText(inf, fallback);
                    return checkPackageScripts(pkgText, allText, {
                        dev: 'vite',
                        build: 'vite build'
                    }, hasPkg);
                }
            },
            {
                key: 'vite_config_plugin',
                label: 'vite.config.js 用 defineConfig 并启用 @vitejs/plugin-vue 的 vue() 插件',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'vite.config.js')) {
                        return fail('没有找到 vite.config.js 的 data-file 脚本块');
                    }
                    const code = dataFileText(inf, 'vite.config.js', fallback);
                    const miss = [];
                    if (!/\bdefineConfig\s*\(/.test(code)) miss.push('用 defineConfig({ ... }) 包裹配置');
                    if (!/\bexport\s+default\b/.test(code)) miss.push('用 export default 导出配置');
                    if (!/['"]@vitejs\/plugin-vue['"]/.test(code)) miss.push("import vue from '@vitejs/plugin-vue'");
                    if (!/\bplugins\s*:\s*\[[^\]]*\bvue\s*\(\s*\)/.test(code)) miss.push('plugins: [vue()] 启用 Vue 插件');
                    return miss.length === 0
                        ? ok('已识别到 vite.config.js 用 defineConfig 导出配置，并在 plugins 里调用 vue() 启用 Vue 插件')
                        : fail('vite.config.js 还缺少：' + miss.join('、'));
                }
            },
            {
                key: 'env_vite_prefix',
                label: '.env 用 VITE_ 前缀定义 VITE_APP_TITLE',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, true);
                    if (inf.found && !dataFileHas(inf, '.env')) {
                        return fail('没有找到 .env 的 data-file 块');
                    }
                    const envCode = dataFileText(inf, '.env', fallback);
                    const m = /^\s*VITE_APP_TITLE\s*=\s*(.*?)\s*$/m.exec(envCode);
                    if (m && m[1] && !/TODO/i.test(m[1])) {
                        return ok('.env 里已定义 VITE_ 前缀变量：VITE_APP_TITLE=' + m[1].slice(0, 30));
                    }
                    if (/^\s*VITE_APP_TITLE\s*=/m.test(envCode)) {
                        return fail('.env 里 VITE_APP_TITLE 还没有填值（不能是 TODO 占位）；应写 VITE_APP_TITLE=拾光校园 · 活动报名');
                    }
                    const vars = envCode.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=/gm) || [];
                    if (vars.length && !vars.some(function (v) { return /^\s*VITE_/.test(v); })) {
                        return fail('.env 里定义的变量没有 VITE_ 前缀（' + vars[0].trim() + '），只有 VITE_ 开头的变量才会暴露给浏览器；应写 VITE_APP_TITLE=拾光校园 · 活动报名');
                    }
                    return fail('.env 里没有找到 VITE_APP_TITLE 配置；TODO_C 要补一行 VITE_APP_TITLE=拾光校园 · 活动报名');
                }
            },
            {
                key: 'env_import_meta',
                label: 'src/main.js 用 import.meta.env.VITE_APP_TITLE 读取环境变量',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    if (inf.found && !dataFileHas(inf, 'src/main.js')) {
                        return fail('没有找到 src/main.js 的 data-file 脚本块');
                    }
                    const main = dataFileText(inf, 'src/main.js', fallback);
                    if (!/import\s*\.\s*meta\s*\.\s*env\s*(?:\.\s*VITE_APP_TITLE\b|\[\s*['"]VITE_APP_TITLE['"]\s*\])/.test(main)) {
                        return fail('src/main.js 里没有用 import.meta.env.VITE_APP_TITLE 读取环境变量；TODO_D 要写 const appTitle = import.meta.env.VITE_APP_TITLE;');
                    }
                    return ok('已识别到 src/main.js 通过 import.meta.env.VITE_APP_TITLE 读取环境变量');
                }
            },
            {
                key: 'no_process_env',
                label: '不使用 process.env 读取环境变量',
                run: function (ctx) {
                    const inf = dataFilesOf(ctx.raw);
                    const fallback = sandboxFallback(ctx.raw, false);
                    const all = allDataFileText(inf, fallback);
                    if (/process\s*\.\s*env\b/.test(all)) {
                        return fail('代码里还在使用 process.env；Vite 只把 import.meta.env 注入浏览器代码，应改用 import.meta.env.VITE_APP_TITLE');
                    }
                    return ok('没有使用 process.env，环境变量读取走 import.meta.env');
                }
            }
        ]
    },

    /* ---------- p6-1:1 Vue Router 首页跳转菜单 ---------- */
    'p6-1:1': {
        checks: [
            {
                key: 'create_router',
                label: '用 createRouter 创建路由并配置 history（createWebHashHistory / createMemoryHistory）',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const miss = [];
                    if (!/createRouter\s*\(/.test(js)) miss.push('createRouter({ history, routes })');
                    if (!/create(?:WebHash|Web|Memory)History\s*\(/.test(js)) miss.push('history: createWebHashHistory() 或 createMemoryHistory()');
                    return miss.length === 0
                        ? ok('已识别到 createRouter({ history, routes })，history 创建函数使用正确')
                        : fail('路由创建缺少：' + miss.join('、'));
                }
            },
            {
                key: 'routes_home_menu',
                label: "routes 里配置 '/' → Home 与 '/menu' → Menu 两条路由",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const objs = routeObjectsOf(js);
                    const miss = [];
                    const home = objs.find(function (o) { return routeField(o, 'path') === '/'; });
                    if (!home) {
                        miss.push("{ path: '/', name: 'home', component: Home }");
                    } else {
                        const c = routeComponent(home);
                        if (!c || !/home/i.test(c)) miss.push("'/' 路由的 component 应为 Home（现在是 " + (c || '未写') + '）');
                    }
                    const menu = objs.find(function (o) { return routeField(o, 'path') === '/menu'; });
                    if (!menu) {
                        miss.push("{ path: '/menu', name: 'menu', component: Menu }");
                    } else {
                        const c = routeComponent(menu);
                        if (!c || !/menu/i.test(c)) miss.push("'/menu' 路由的 component 应为 Menu（现在是 " + (c || '未写') + '）');
                    }
                    return miss.length === 0
                        ? ok("已识别到 routes 两条路由：'/' 用 Home、'/menu' 用 Menu")
                        : fail('routes 里还缺少配置：' + miss.join('、'));
                }
            },
            {
                key: 'app_use_router',
                label: '在 app.mount 之前用 app.use(router) 安装路由',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const useM = /\.\s*use\s*\(\s*router\s*\)/.exec(js);
                    if (!useM) return fail('没有找到 app.use(router)；只创建路由不安装，router-link / router-view 都不会生效');
                    const mountM = /\.\s*mount\s*\(/.exec(js);
                    if (mountM && useM.index > mountM.index) {
                        return fail('app.use(router) 写在了 mount 之后；必须先 app.use(router) 再 app.mount("#app")');
                    }
                    return ok('已识别到 .use(router)，并在挂载应用之前安装路由');
                }
            },
            {
                key: 'router_link_menu',
                label: '导航里用 <router-link to="/menu"> 做跳转入口',
                run: function (ctx) {
                    const links = tagsNamed(ctx.markup, 'router-link').concat(tagsNamed(ctx.markup, 'routerlink'));
                    for (let i = 0; i < links.length; i++) {
                        const to = attrValue(links[i].raw, 'to');
                        const bind = attrValue(links[i].raw, '(?::|v-bind:)to');
                        if ((to && String(to).trim() === '/menu') || (bind && /\/menu\b/.test(bind))) {
                            return ok('已识别到 <router-link to="/menu"> 跳转入口');
                        }
                    }
                    return fail('模板里没有 <router-link to="/menu">；TODO_C 要在 nav-tabs 里补上「去点餐」的 router-link');
                }
            },
            {
                key: 'router_view',
                label: '页面里有 <router-view> 路由出口',
                run: function (ctx) {
                    const views = tagsNamed(ctx.markup, 'router-view').concat(tagsNamed(ctx.markup, 'routerview'));
                    if (!views.length) {
                        return fail('模板里没有 <router-view>；TODO_D 要在 page-body 里放路由出口，匹配到的页面组件才显示出来');
                    }
                    return ok('已识别到 <router-view> 路由出口（共 ' + views.length + ' 处）');
                }
            }
        ]
    },

    /* ---------- p6-2:1 Vue Router 动态路由桌号 ---------- */
    'p6-2:1': {
        checks: [
            {
                key: 'dynamic_route_path',
                label: "路由 path 含动态参数 '/menu/:tableNo'",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const objs = routeObjectsOf(js);
                    const dyn = objs.find(function (o) { return routeField(o, 'path') === '/menu/:tableNo'; });
                    if (dyn) return ok("已识别到动态路由 path: '/menu/:tableNo'，:tableNo 占位不同桌号");
                    const paths = objs.map(function (o) { return routeField(o, 'path'); }).filter(Boolean);
                    return fail("routes 里没有 path: '/menu/:tableNo' 的动态路由"
                        + (paths.length ? '（现有 path：' + paths.join('、') + '）' : '')
                        + '；动态段要用 :tableNo 占位');
                }
            },
            {
                key: 'dynamic_route_named',
                label: "动态路由同时配置 name: 'menu' 与 component: Menu",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const objs = routeObjectsOf(js);
                    const dyn = objs.find(function (o) { return routeField(o, 'path') === '/menu/:tableNo'; });
                    if (!dyn) return fail("没有找到 '/menu/:tableNo' 路由，无法确认它的 name 与 component");
                    const name = routeField(dyn, 'name');
                    const comp = routeComponent(dyn);
                    const miss = [];
                    if (name !== 'menu') miss.push("name: 'menu'");
                    if (!comp || !/menu/i.test(comp)) miss.push('component: Menu');
                    return miss.length === 0
                        ? ok("动态路由已配置 name: 'menu' 与 component: Menu，router.push({ name: 'menu', ... }) 才能匹配")
                        : fail('动态路由还缺少：' + miss.join('、'));
                }
            },
            {
                key: 'push_table_params',
                label: "跳转时用 router.push({ name: 'menu', params: { tableNo } }) 或 '/menu/8' 传桌号",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const pushes = findMethodCalls(js, 'push');
                    for (let i = 0; i < pushes.length; i++) {
                        const arg = String(pushes[i].args[0] || '').trim();
                        const isNamed = /\bname\s*:\s*['"]menu['"]/.test(arg) && /\bparams\s*:\s*\{[^{}]*\btableNo\b/.test(arg);
                        const isStrPath = /^['"`]\/menu\/(?:\d+|\$\{[^}]+\})/.test(arg)
                            || /^['"]\/menu\/['"]\s*\+/.test(arg);
                        const isObjPath = /\bpath\s*:\s*(?:['"`]\/menu\/(?:\d+|\$\{[^}]+\})|['"]\/menu\/['"]\s*\+)/.test(arg);
                        if (isNamed || isStrPath || isObjPath) {
                            return ok('已识别到跳转传桌号：' + arg.replace(/\s+/g, ' ').slice(0, 70));
                        }
                    }
                    return fail("没有找到带桌号的跳转；TODO_B 要写 router.push({ name: 'menu', params: { tableNo: tableNo } })（或 router.push('/menu/8')）");
                }
            },
            {
                key: 'use_route_table_no',
                label: '菜单页用 useRoute() 读取 route.params.tableNo',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    if (!/useRoute\s*\(\s*\)/.test(js)) {
                        return fail('组件里没有调用 useRoute()；菜单页要用 const route = useRoute() 拿到当前路由');
                    }
                    const vars = [];
                    const re = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*useRoute\s*\(\s*\)/g;
                    let m;
                    while ((m = re.exec(js))) vars.push(m[1]);
                    let hit = false;
                    vars.forEach(function (v) {
                        const r = escRe(v);
                        if (new RegExp('\\b' + r + '\\s*\\.\\s*params\\s*(?:\\.\\s*tableNo\\b|\\[\\s*[\'"]tableNo[\'"]\\s*\\])').test(js)) hit = true;
                        if (new RegExp('\\{[^}]*\\btableNo\\b[^}]*\\}\\s*=\\s*' + r + '\\s*\\.\\s*params\\b').test(js)) hit = true;
                    });
                    if (!hit && /useRoute\s*\(\s*\)\s*\.\s*params\s*\.\s*tableNo\b/.test(js)) hit = true;
                    if (!hit && /\{[^}]*\bparams\b[^}]*\}\s*=\s*useRoute\s*\(\s*\)/.test(js) && /\bparams\s*\.\s*tableNo\b/.test(js)) hit = true;
                    return hit
                        ? ok('已识别到用 useRoute() 取得路由后读取 route.params.tableNo 作为当前桌号')
                        : fail('没有从 route.params.tableNo 读取桌号；TODO_C 要写 const tableNo = computed(function () { return route.params.tableNo; });');
                }
            },
            {
                key: 'template_table_title',
                label: '菜单页模板用 {{ tableNo }} 插值显示桌号',
                run: function (ctx) {
                    return tableNoTemplateCheck(ctx);
                }
            }
        ]
    },

    /* ---------- p6-3:1 Vue Router query 分类切换 ---------- */
    'p6-3:1': {
        checks: [
            {
                key: 'push_category_query',
                label: "分类按钮用 router.push({ path: '/menu', query: { category: item } }) 写入 query",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const pushes = findMethodCalls(js, 'push');
                    for (let i = 0; i < pushes.length; i++) {
                        const arg = String(pushes[i].args[0] || '').trim();
                        const isObj = /\bquery\s*:\s*\{[^{}]*\bcategory\b/.test(arg)
                            && /\b(?:path|name)\s*:\s*['"](?:\/menu|menu)['"]/.test(arg);
                        const isStr = /\/menu\?[^'"`\s]*category=/.test(arg) || (/\bcategory=/.test(arg) && /\/menu/.test(arg));
                        if (isObj || isStr) {
                            return ok('已识别到带 category query 的跳转：' + arg.replace(/\s+/g, ' ').slice(0, 70));
                        }
                    }
                    return fail("没有找到带 category query 的跳转；TODO_A 要写 router.push({ path: '/menu', query: { category: item } });");
                }
            },
            {
                key: 'read_query_category',
                label: '读取 route.query.category 作为当前分类',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    if (!/useRoute\s*\(\s*\)/.test(js)) return fail('没有调用 useRoute()，拿不到 route.query');
                    if (!/\bquery\s*(?:\.\s*category|\[\s*['"]category['"]\s*\])/.test(js)) {
                        return fail("没有读取 route.query.category；TODO_B 要在 category 的 computed 里写 return route.query.category || '全部';");
                    }
                    return ok('已识别到读取 route.query.category 作为当前分类');
                }
            },
            {
                key: 'filter_all_branch',
                label: "filteredDishes 里分类为「全部」时返回全部 dishes",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const body = bodyOfJs(js, /(?:const|let|var)\s+filteredDishes\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 filteredDishes 的 computed；TODO_C 要在 filteredDishes 里按分类过滤菜品');
                    if (!/['"`]全部['"`]/.test(body)) {
                        return fail("filteredDishes 里没有判断分类是否为「全部」；应对「全部」直接 return dishes");
                    }
                    if (!/\breturn\s+dishes\b(?!\s*\.)/.test(body)) {
                        return fail("filteredDishes 在「全部」分支没有 return dishes（返回全部菜品）");
                    }
                    return ok("filteredDishes 已处理「全部」分类分支，直接返回全部 dishes");
                }
            },
            {
                key: 'filter_category_match',
                label: 'filteredDishes 按 dish.category === category.value 过滤',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const body = bodyOfJs(js, /(?:const|let|var)\s+filteredDishes\s*=\s*computed\s*\(/);
                    if (body == null) return fail('没有找到 filteredDishes 的 computed，无法检查过滤逻辑');
                    if (!/\.\s*filter\s*\(/.test(body)) {
                        return fail('filteredDishes 里没有用 filter 按分类过滤菜品；应写 dishes.filter(function (dish) { return dish.category === category.value; })');
                    }
                    const eq = /\.\s*category\s*===?\s*[A-Za-z_$][\w$]*/.test(body)
                        || /[A-Za-z_$][\w$]*(?:\s*\.\s*value)?\s*===?\s*[A-Za-z_$][\w$]*\s*\.\s*category\b/.test(body);
                    if (!eq) return fail('filter 回调里缺少 dish.category === category.value 的相等判断');
                    return ok('已识别到 dishes.filter(...) 里用 dish.category === category.value 按分类过滤');
                }
            },
            {
                key: 'template_filtered_source',
                label: '模板 v-for 的数据源改用 filteredDishes',
                run: function (ctx) {
                    const tags = scanTags(ctx.markup);
                    let current = '';
                    for (let i = 0; i < tags.length; i++) {
                        const vf = attrValue(tags[i].raw, 'v-for');
                        if (!vf) continue;
                        if (/\b(?:in|of)\s+filteredDishes\b/.test(vf)) {
                            return ok('模板 v-for 已改用 filteredDishes 作为渲染数据源（' + vf.trim() + '）');
                        }
                        if (/\b(?:in|of)\s+dishes\b/.test(vf)) current = vf.trim();
                    }
                    return fail('模板列表仍然没有用 filteredDishes 渲染'
                        + (current ? '（现在是 v-for="' + current + '"）' : '')
                        + '；TODO_D 要把 v-for 里的 dishes 换成 filteredDishes');
                }
            }
        ]
    },

    /* ---------- p6-4:1 Vue Router 路由守卫扫码拦截 ---------- */
    'p6-4:1': {
        checks: [
            {
                key: 'route_meta_scan',
                label: '菜单路由配置 meta: { requiresScan: true }',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const objs = routeObjectsOf(js);
                    const menuRoutes = objs.filter(function (o) {
                        const p = routeField(o, 'path');
                        return p === '/menu/:tableNo' || /^\/menu\b/.test(p) || routeField(o, 'name') === 'menu';
                    });
                    if (menuRoutes.length) {
                        const hit = menuRoutes.some(function (o) {
                            return /\bmeta\s*:\s*\{[^}]*\brequiresScan\s*:\s*true\b/.test(o);
                        });
                        if (hit) return ok('菜单路由已配置 meta: { requiresScan: true }，守卫可以据此判断是否需要扫码');
                        return fail('找到了菜单路由，但没有 meta: { requiresScan: true }；TODO_A 要在 component: Menu 后面补逗号和 meta');
                    }
                    if (/\bmeta\s*:\s*\{[^}]*\brequiresScan\s*:\s*true\b/.test(js)) {
                        return ok('已识别到 meta: { requiresScan: true } 配置');
                    }
                    return fail('没有找到 meta: { requiresScan: true } 的路由配置；TODO_A 要给菜单路由补上 meta');
                }
            },
            {
                key: 'guard_before_each',
                label: '用 router.beforeEach((to, from, next) => ...) 注册全局前置守卫',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const guards = beforeGuardList(js);
                    if (!guards.length) {
                        return fail('没有找到 router.beforeEach(...) 全局前置守卫；TODO_B 要在 createRouter 之后注册守卫');
                    }
                    const valid = guards.filter(function (g) { return g.body && g.body.trim() && g.params.length >= 2; });
                    if (!valid.length) {
                        return fail('找到了 beforeEach，但回调结构不完整；要写成 router.beforeEach(function (to, from, next) { ... })');
                    }
                    const names = valid[0].params.map(function (p) { return String(p).split('=')[0].trim(); }).filter(Boolean);
                    return ok('已识别到全局前置守卫 router.beforeEach(' + names.join(', ') + ')，回调会参与路由跳转拦截');
                }
            },
            {
                key: 'guard_scan_check',
                label: '守卫里判断 to.meta.requiresScan 与扫码标记（readScan() / localStorage）',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const guards = beforeGuardList(js);
                    if (!guards.length) return fail('还没有 beforeEach 守卫，无法检查扫码判断');
                    const hasReq = guards.some(function (g) {
                        return /\b[A-Za-z_$][\w$]*\s*\.\s*meta\s*(?:\.\s*requiresScan|\[\s*['"]requiresScan['"]\s*\])/.test(g.body || '');
                    });
                    const hasMark = guards.some(function (g) {
                        return /(?:readScan\s*\(\s*\)|localStorage\s*\.\s*getItem\s*\()/.test(g.body || '');
                    });
                    const miss = [];
                    if (!hasReq) miss.push('to.meta.requiresScan 判断');
                    if (!hasMark) miss.push('localStorage 扫码标记判断（readScan() 或 localStorage.getItem）');
                    return miss.length === 0
                        ? ok('守卫里已同时判断 to.meta.requiresScan 与扫码标记，只有目标要求扫码且未扫码时才拦截')
                        : fail('守卫里还缺少：' + miss.join('、'));
                }
            },
            {
                key: 'guard_redirect_scan',
                label: "未扫码时 next('/scan') 拦截，已扫码时 next() 放行",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const guards = beforeGuardList(js);
                    if (!guards.length) return fail('还没有 beforeEach 守卫，无法检查拦截去向');
                    const hasRedirect = guards.some(function (g) {
                        const b = g.body || '';
                        return /next\s*\(\s*['"]\/scan['"]\s*\)/.test(b) || /next\s*\(\s*\{\s*path\s*:\s*['"]\/scan['"]/.test(b);
                    });
                    const hasPass = guards.some(function (g) { return /next\s*\(\s*\)/.test(g.body || ''); });
                    const miss = [];
                    if (!hasRedirect) miss.push("未扫码时 next('/scan') 改道到扫码页");
                    if (!hasPass) miss.push('已扫码时 next() 放行');
                    return miss.length === 0
                        ? ok("守卫里同时有 next('/scan') 拦截与 next() 放行两支")
                        : fail('守卫还缺少：' + miss.join('、'));
                }
            },
            {
                key: 'scan_confirm_write_jump',
                label: "扫码页 confirmScan 写入 localStorage 扫码标记并 router.push('/menu/8')",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'confirmScan');
                    if (!fn || fn.body == null) return fail('没有找到 confirmScan 函数体，无法检查扫码写入与跳转');
                    const body = fn.body;
                    const writeRe = /writeScan\s*\(\s*[^)]*\)|localStorage\s*\.\s*setItem\s*\(\s*['"][^'"]+['"]\s*,/;
                    const jumpRe = /(?:push|replace)\s*\(\s*(?:['"`]\/menu\/(?:8|\$\{[^}]+\})['"`]|\{\s*path\s*:\s*['"]\/menu\/8['"])/;
                    const wm = writeRe.exec(body);
                    const jm = jumpRe.exec(body);
                    const miss = [];
                    if (!wm) miss.push("写入 localStorage 扫码标记（writeScan('8') 或 localStorage.setItem('scan_table', '8')）");
                    if (!jm) miss.push("router.push('/menu/8') 跳转菜单页");
                    if (miss.length) return fail('confirmScan 里还缺少：' + miss.join('、'));
                    if (wm.index > jm.index) {
                        return fail("confirmScan 里先 router.push 再写扫码标记，顺序反了：要先 writeScan('8') 再跳转，守卫才读得到标记");
                    }
                    return ok("confirmScan 已先写入扫码标记，再 router.push('/menu/8') 进入菜单页");
                }
            },
            {
                key: 'template_table_title_guard',
                label: '菜单页模板用 {{ tableNo }} 插值显示桌号',
                run: function (ctx) {
                    return tableNoTemplateCheck(ctx);
                }
            }
        ]
    },

    /* ---------- p7-1:1 axios 拉取菜单 ---------- */
    'p7-1:1': {
        checks: [
            {
                key: 'axios_get_menu',
                label: "loadMenu 里用 axios.get('/api/menu') 发请求",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadMenu');
                    if (!fn || fn.body == null) return fail('没有找到 loadMenu 函数，无法检查是否用 axios.get 发请求');
                    const m = /axios\s*\.\s*get\s*\(\s*['"]\/api\/menu['"]\s*\)/.exec(fn.body);
                    return m
                        ? ok('已识别到 ' + m[0] + ' 请求菜单接口')
                        : fail("loadMenu 里没有 axios.get('/api/menu')；TODO_B 要用 axios.get 发起请求");
                }
            },
            {
                key: 'load_dishes_data',
                label: 'then 里把 res.data.dishes 赋给 dishes.value',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadMenu');
                    if (!fn || fn.body == null) return fail('没有找到 loadMenu 函数，无法检查数据赋值');
                    const m = /dishes\s*\.\s*value\s*=\s*[A-Za-z_$][\w$]*\s*(?:\.\s*data\s*)?\.\s*dishes\b/.exec(fn.body);
                    return m
                        ? ok('已识别到 ' + m[0].replace(/\s+/g, ' ') + '，把接口返回的菜品列表交给 dishes')
                        : fail('loadMenu 里没有把 res.data.dishes 赋给 dishes.value；TODO_C 要在 .then 里写 dishes.value = res.data.dishes;');
                }
            },
            {
                key: 'mounted_load_menu',
                label: 'setup 里用 onMounted(loadMenu) 在挂载后自动加载',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const calls = findCalls(js, 'onMounted');
                    if (!calls.length) return fail('没有找到 onMounted(...) 调用；TODO_A 要在 setup 里写 onMounted(loadMenu);');
                    for (let i = 0; i < calls.length; i++) {
                        const arg = String(calls[i].args[0] || '').trim();
                        if (/^loadMenu\s*\(\s*\)$/.test(arg)) {
                            return fail('onMounted(loadMenu()) 会在挂载时立刻调用并传入返回值；应写 onMounted(loadMenu)（不加括号）');
                        }
                        if (/\bloadMenu\b/.test(arg)) {
                            return ok('已识别到 onMounted(' + arg.replace(/\s+/g, ' ').slice(0, 50) + ')，页面挂载后会自动加载菜单');
                        }
                    }
                    return fail('onMounted 里没有调用 loadMenu 加载菜单；应写 onMounted(loadMenu);');
                }
            },
            {
                key: 'catch_error_tip',
                label: 'catch 里设置错误提示（errorMsg / tip）',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadMenu');
                    if (!fn || fn.body == null) return fail('没有找到 loadMenu 函数，无法检查 catch 错误提示');
                    const catches = catchBodiesOf(fn.body);
                    if (!catches.length) return fail('loadMenu 里没有 .catch(...) 处理失败；TODO_D 要在 .catch 里设置错误提示');
                    const hit = catches.some(function (b) {
                        return /(?:errorMsg|error|err|tip|tipText|msg|message|errMsg)\s*(?:\.\s*value)?\s*=\s*['"`][^'"`]+['"`]/.test(b);
                    });
                    return hit
                        ? ok('catch 分支里已设置错误提示文案，接口失败时页面会提示用户')
                        : fail('catch 里没有设置错误提示；TODO_D 要写 errorMsg.value = "菜单加载失败，请稍后重试";');
                }
            }
        ]
    },

    /* ---------- p7-2:1 axios 拦截器 ---------- */
    'p7-2:1': {
        checks: [
            {
                key: 'axios_create_instance',
                label: '用 axios.create({ baseURL, timeout }) 创建实例',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    if (!/axios\s*\.\s*create\s*\(/.test(js)) {
                        return fail('没有找到 axios.create(...)；TODO_A 要创建带 baseURL、timeout 的 axios 实例');
                    }
                    const calls = findMethodCalls(js, 'create');
                    for (let i = 0; i < calls.length; i++) {
                        const arg = String(calls[i].args[0] || '');
                        const hasBase = /\bbaseURL\s*:\s*['"`][^'"`]+['"`]/.test(arg);
                        const hasTimeout = /\btimeout\s*:\s*\d+/.test(arg);
                        if (hasBase && hasTimeout) {
                            return ok('已识别到 axios.create({ baseURL, timeout }) 实例配置');
                        }
                    }
                    const first = calls.length ? String(calls[0].args[0] || '').replace(/\s+/g, ' ').slice(0, 60) : '';
                    return fail('axios.create(...) 里还缺少 baseURL 或 timeout'
                        + (first ? '（现在传入的是 ' + first + '）' : '')
                        + "；应写 axios.create({ baseURL: '/api', timeout: 5000 })");
                }
            },
            {
                key: 'request_auth_header',
                label: '请求拦截器里给 config.headers.Authorization 加 Bearer 令牌',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const list = interceptorCallbacksOf(js, 'request');
                    if (!list.length) {
                        return fail('没有找到请求拦截器 api.interceptors.request.use(...)；TODO_B 要在请求拦截器里加 Authorization 头');
                    }
                    const hit = list.some(function (it) {
                        const b = it.okBody || '';
                        return /Authorization\s*(?:=|:)/.test(b) && /Bearer/.test(b) && /headers/.test(b);
                    });
                    return hit
                        ? ok('已识别到请求拦截器在 headers 上设置 Authorization: Bearer 令牌')
                        : fail("请求拦截器里没有设置 Authorization 头；TODO_B 要写 config.headers.Authorization = 'Bearer ' + token.value;");
                }
            },
            {
                key: 'request_return_config',
                label: '请求拦截器改完配置后 return config',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const list = interceptorCallbacksOf(js, 'request');
                    if (!list.length) return fail('没有找到请求拦截器 api.interceptors.request.use(...)');
                    const hit = list.some(function (it) {
                        const name = it.okParam || 'config';
                        return new RegExp('return\\s+' + escRe(name) + '\\b').test(it.okBody || '')
                            || /return\s+config\b/.test(it.okBody || '');
                    });
                    return hit
                        ? ok('请求拦截器回调里 return config，修改后的配置会继续用于发请求')
                        : fail('请求拦截器里没有 return config；漏了它请求会带着 undefined 配置发出去');
                }
            },
            {
                key: 'response_return_data',
                label: '响应拦截器成功回调里 return response.data',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const list = interceptorCallbacksOf(js, 'response');
                    if (!list.length) {
                        return fail('没有找到响应拦截器 api.interceptors.response.use(...)；TODO_C 要在响应拦截器里剥壳返回 data');
                    }
                    const hit = list.some(function (it) {
                        return /return\s+[A-Za-z_$][\w$]*\s*\.\s*data\b/.test(it.okBody || '');
                    });
                    return hit
                        ? ok('响应拦截器成功回调里 return response.data，业务代码可以直接拿数据')
                        : fail('响应拦截器成功回调里没有 return response.data；页面 then 里拿到的还是 axios 响应对象');
                }
            },
            {
                key: 'response_error_tip',
                label: '错误回调按状态码（401 / 500）统一设置提示',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const list = interceptorCallbacksOf(js, 'response');
                    if (!list.length) {
                        return fail('没有找到响应拦截器 api.interceptors.response.use(...)；TODO_D 要在错误回调里按状态码给提示');
                    }
                    let firstMiss = null;
                    let matched = false;
                    list.forEach(function (it) {
                        const b = it.errBody || '';
                        const miss = [];
                        if (!/\bstatus\b/.test(b) || !/\bresponse\b/.test(b)) miss.push('error.response.status 状态码读取');
                        if (!/\b401\b/.test(b)) miss.push('401 分支提示（登录已过期，请重新扫码）');
                        if (!/\b500\b/.test(b)) miss.push('500 分支提示（服务器开小差了，请稍后再试）');
                        if (!/[A-Za-z_$][\w$]*(?:\s*\.\s*value)?\s*=\s*['"`][^'"`]+['"`]/.test(b)) miss.push('按状态码设置提示文案（如 tip.value = "..."）');
                        if (!miss.length) matched = true;
                        else if (!firstMiss) firstMiss = miss;
                    });
                    return matched
                        ? ok('错误回调里按 error.response.status 区分 401 / 500 并设置了统一提示文案')
                        : fail('错误回调里还缺少：' + (firstMiss ? firstMiss.join('、') : '按状态码设置提示'));
                }
            },
            {
                key: 'response_error_reject',
                label: '错误回调 return Promise.reject(error) 把错误继续抛出',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const list = interceptorCallbacksOf(js, 'response');
                    if (!list.length) return fail('没有找到响应拦截器 api.interceptors.response.use(...)');
                    const hit = list.some(function (it) {
                        return /return\s+Promise\s*\.\s*reject\s*\(\s*[A-Za-z_$][\w$]*\s*\)/.test(it.errBody || '');
                    });
                    return hit
                        ? ok('错误回调里 return Promise.reject(error)，错误会继续抛给页面 catch')
                        : fail('错误回调里没有 return Promise.reject(error)；页面 catch 会接不到错误');
                }
            }
        ]
    },

    /* ---------- p7-3:1 axios 订单轮询 ---------- */
    'p7-3:1': {
        checks: [
            {
                key: 'order_post_submit',
                label: "submitOrder 里用 axios.post('/api/orders', payload) 提交订单",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'submitOrder');
                    if (!fn || fn.body == null) return fail('没有找到 submitOrder 函数，无法检查下单请求');
                    const m = /axios\s*\.\s*post\s*\(\s*['"]\/api\/orders['"]\s*,\s*[^)]+\)/.exec(fn.body);
                    return m
                        ? ok('已识别到 ' + m[0].replace(/\s+/g, ' ').slice(0, 60) + ' 提交订单')
                        : fail("submitOrder 里没有 axios.post('/api/orders', payload)；TODO_A 要用 POST 提交订单");
                }
            },
            {
                key: 'order_id_start_poll',
                label: '下单成功后保存 res.data.orderId 并调用 startPolling()',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'submitOrder');
                    if (!fn || fn.body == null) return fail('没有找到 submitOrder 函数');
                    const miss = [];
                    if (!/orderId\s*\.\s*value\s*=\s*[A-Za-z_$][\w$]*\s*(?:\??\.\s*data\s*)?\??\.\s*orderId\b/.test(fn.body)) {
                        miss.push('orderId.value = res.data.orderId 保存订单号');
                    }
                    if (!/startPolling\s*\(\s*\)/.test(fn.body)) miss.push('调用 startPolling() 开始轮询');
                    return miss.length === 0
                        ? ok('submitOrder 的 then 回调里已保存 res.data.orderId 并调用 startPolling() 开始轮询')
                        : fail('submitOrder 里还缺少：' + miss.join('、'));
                }
            },
            {
                key: 'poll_set_interval',
                label: 'startPolling 里用 setInterval/setTimeout 定时轮询 GET /api/orders/{orderId}',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'startPolling');
                    if (!fn || fn.body == null) return fail('没有找到 startPolling 函数，无法检查轮询定时器');
                    const miss = [];
                    if (!/\b(?:setInterval|setTimeout)\s*\(/.test(fn.body)) miss.push('setInterval(...) 定时器');
                    if (!/\.\s*get\s*\([^)]*\/api\/orders\//.test(fn.body)) miss.push('轮询里 GET /api/orders/{orderId} 查询状态');
                    return miss.length === 0
                        ? ok('已识别到 startPolling 里用 setInterval 定时请求 /api/orders/{orderId} 轮询订单状态')
                        : fail('startPolling 里还缺少：' + miss.join('、'));
                }
            },
            {
                key: 'poll_stop_served',
                label: "状态为「已出餐」时停止轮询（stopPolling / clearInterval）",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'startPolling');
                    if (!fn || fn.body == null) return fail('没有找到 startPolling 函数');
                    const miss = [];
                    if (!/(?:===?|!==?)\s*['"]已出餐['"]|['"]已出餐['"]\s*(?:===?|!==?)/.test(fn.body)) {
                        miss.push("判断查询结果状态是否为「已出餐」");
                    }
                    if (!/(?:stopPolling|clearInterval|clearTimeout)\s*\(/.test(fn.body)) {
                        miss.push('停止轮询（stopPolling() 或 clearInterval(pollTimer)）');
                    }
                    return miss.length === 0
                        ? ok("轮询回调里判断到状态为「已出餐」时会调用停止逻辑，定时器不会一直跑")
                        : fail('startPolling 里还缺少：' + miss.join('、'));
                }
            },
            {
                key: 'unmount_clear_poll',
                label: 'onUnmounted 里清理定时器',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const calls = findCalls(js, 'onUnmounted');
                    if (!calls.length) return fail('没有找到 onUnmounted(...) 调用；TODO_D 要在组件卸载时清理定时器');
                    for (let i = 0; i < calls.length; i++) {
                        const cb = resolveCallback(js, calls[i].args[0]);
                        const b = cb && cb.body != null ? cb.body : '';
                        if (/(?:stopPolling|clearInterval|clearTimeout)\s*\(/.test(b)) {
                            return ok('onUnmounted 回调里调用了停止轮询/清理定时器，离开页面后不会继续请求');
                        }
                    }
                    return fail('onUnmounted 回调里没有清理定时器；应调用 stopPolling() 或 clearInterval(pollTimer)');
                }
            }
        ]
    },

    /* ---------- p7-4:1 axios 并发请求菜单与桌台 ---------- */
    'p7-4:1': {
        checks: [
            {
                key: 'promise_all_concurrent',
                label: 'loadAll 里用 Promise.all([...]) 并发发起两个请求',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadAll');
                    if (!fn || fn.body == null) return fail('没有找到 loadAll 函数，无法检查并发请求');
                    const m = /Promise\s*\.\s*all\s*\(/.exec(fn.body);
                    return m
                        ? ok('已识别到 Promise.all(...)，两个请求会并发发出、等全部返回后再处理')
                        : fail('loadAll 里没有 Promise.all(...)；TODO_A 要用 Promise.all([axios.get("/api/menu"), axios.get("/api/table/8")]) 并发请求');
                }
            },
            {
                key: 'axios_get_menu',
                label: "用 axios.get('/api/menu') 请求菜单接口",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadAll');
                    if (!fn || fn.body == null) return fail('没有找到 loadAll 函数，无法检查菜单请求');
                    const m = /axios\s*\.\s*get\s*\(\s*(['"`])\/api\/menu\1\s*\)/.exec(fn.body);
                    return m
                        ? ok('已识别到 ' + m[0].replace(/\s+/g, ' ') + ' 请求菜单接口')
                        : fail("loadAll 里没有 axios.get('/api/menu')；TODO_A 要并发请求菜单接口");
                }
            },
            {
                key: 'axios_get_table',
                label: "用 axios.get('/api/table/8') 请求桌台接口",
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadAll');
                    if (!fn || fn.body == null) return fail('没有找到 loadAll 函数，无法检查桌台请求');
                    const re = /axios\s*\.\s*get\s*\(\s*(?:['"`]\/api\/table\/8['"`]|['"`]\/api\/table\/['"`]\s*\+\s*(?:['"`]?8['"`]?)|`\/api\/table\/\$\{\s*8\s*\}`)\s*\)/;
                    const m = re.exec(fn.body);
                    return m
                        ? ok('已识别到 ' + m[0].replace(/\s+/g, ' ') + ' 请求桌台接口')
                        : fail("loadAll 里没有 axios.get('/api/table/8')；TODO_A 要并发请求 8 号桌的桌台信息");
                }
            },
            {
                key: 'then_read_data',
                label: 'then 里读取 menuRes.data.dishes 与 tableRes.data 并分别赋值',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadAll');
                    if (!fn || fn.body == null) return fail('没有找到 loadAll 函数，无法检查数据赋值');
                    let text = fn.body;
                    const thenCalls = findMethodCalls(fn.body, 'then');
                    thenCalls.forEach(function (c) {
                        const arg = String(c.args[0] || '');
                        if (!arg) return;
                        const cb = resolveCallback(js, arg);
                        text += '\n' + (cb && cb.body != null ? cb.body : arg);
                    });
                    const miss = [];
                    if (!/dishes\s*\.\s*value\s*=\s*[A-Za-z_$][\w$]*(?:\s*\[\s*\d+\s*\])?\s*(?:\?\.|\.)\s*data\s*(?:\?\.|\.)\s*dishes\b/.test(text)) {
                        miss.push('dishes.value = menuRes.data.dishes 读取菜单菜品列表');
                    }
                    if (!/tableInfo\s*\.\s*value\s*=\s*[A-Za-z_$][\w$]*(?:\s*\[\s*\d+\s*\])?\s*(?:\?\.|\.)\s*data\b(?!\s*(?:\?\.|\.)\s*dishes)/.test(text)) {
                        miss.push('tableInfo.value = tableRes.data 读取桌台信息');
                    }
                    return miss.length === 0
                        ? ok('then 回调里已从 menuRes.data.dishes 取菜单、从 tableRes.data 取桌台信息并分别赋给 dishes 和 tableInfo')
                        : fail('then 回调里还缺少：' + miss.join('、') + '；TODO_B / TODO_C 分别读取两份响应的 data');
                }
            },
            {
                key: 'catch_error_tip',
                label: 'catch 里设置统一错误提示（errorMsg）',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadAll');
                    if (!fn || fn.body == null) return fail('没有找到 loadAll 函数，无法检查 catch 错误提示');
                    const catches = catchBodiesOf(fn.body);
                    const catchCalls = findMethodCalls(fn.body, 'catch');
                    catchCalls.forEach(function (c) {
                        const arg = String(c.args[0] || '');
                        if (!arg) return;
                        const cb = resolveCallback(js, arg);
                        if (cb && cb.body != null) catches.push(cb.body);
                    });
                    if (!catches.length) return fail('loadAll 里没有 .catch(...) / catch 处理失败；TODO_D 要在 catch 里设置统一错误提示');
                    const hit = catches.some(function (b) {
                        return /(?:errorMsg|error|err|tip|tipText|msg|message|errMsg)\s*(?:\.\s*value)?\s*=\s*['"`][^'"`]+['"`]/.test(b);
                    });
                    return hit
                        ? ok('catch 分支里已设置错误提示文案，任一接口失败时页面会统一提示')
                        : fail('catch 里没有设置错误提示；TODO_D 要写 errorMsg.value = "桌台信息加载失败，请稍后重试";');
                }
            },
            {
                key: 'finally_loading_off',
                label: 'finally 里关闭 loading（loading.value = false）',
                run: function (ctx) {
                    const js = taskJsOf(ctx);
                    const fn = getFunction(js, 'loadAll');
                    if (!fn || fn.body == null) return fail('没有找到 loadAll 函数，无法检查 finally 关闭 loading');
                    const bodies = [];
                    const finCalls = findMethodCalls(fn.body, 'finally');
                    finCalls.forEach(function (c) {
                        const arg = String(c.args[0] || '');
                        if (!arg) return;
                        const cb = resolveCallback(js, arg);
                        bodies.push(cb && cb.body != null ? cb.body : arg);
                    });
                    const re = /\bfinally\s*\{/g;
                    let m;
                    while ((m = re.exec(fn.body))) {
                        const brace = fn.body.indexOf('{', m.index + m[0].length - 1);
                        if (brace < 0) continue;
                        const end = findBalanced(fn.body, brace);
                        if (end > brace) bodies.push(fn.body.slice(brace + 1, end));
                    }
                    if (!bodies.length) return fail('loadAll 里没有 .finally(...) 或 try/finally；TODO_D 要在 finally 里关闭 loading，成功失败都收尾');
                    const hit = bodies.some(function (b) {
                        return /loading\s*\.\s*value\s*=\s*false\b/.test(b);
                    });
                    return hit
                        ? ok('finally 分支里已把 loading.value 置回 false，成功或失败都会关闭加载状态')
                        : fail('finally 里没有 loading.value = false；TODO_D 要把 loading.value = false; 写在 finally 回调里');
                }
            }
        ]
    }
};

/* ==================== 任务内部用到的组合辅助 ==================== */

/** p2-1：找到 tbody 里按 orders 循环的那一行（支持 tr 直接 v-for 或 template 包 tr） */
function findOrderRow(markup) {
    const tags = scanTags(markup);
    for (let i = 0; i < tags.length; i++) {
        const t = tags[i];
        if (t.name !== 'tr') continue;
        const vf = attrValue(t.raw, 'v-for');
        if (!vf) continue;
        const m = /^\(?\s*([A-Za-z_$][\w$]*)\s*,\s*([A-Za-z_$][\w$]*)\s*\)?\s+(?:in|of)\s+orders\s*$/.exec(vf.trim());
        if (!m) continue;
        const close = markup.indexOf('</tr>', t.end);
        const rowHtml = close < 0 ? markup.slice(t.start) : markup.slice(t.start, close + 5);
        return { tagName: 'tr', trTag: t, vfor: vf.trim(), item: m[1], index: m[2], rowHtml: rowHtml };
    }
    // 兼容 <template v-for="(item, index) in orders"> 内包一行 <tr>
    for (let i = 0; i < tags.length; i++) {
        const t = tags[i];
        if (t.name !== 'template') continue;
        const vf = attrValue(t.raw, 'v-for');
        if (!vf) continue;
        const m = /^\(?\s*([A-Za-z_$][\w$]*)\s*,\s*([A-Za-z_$][\w$]*)\s*\)?\s+(?:in|of)\s+orders\s*$/.exec(vf.trim());
        if (!m) continue;
        const close = markup.indexOf('</template>', t.end);
        const inner = close < 0 ? markup.slice(t.end) : markup.slice(t.end, close);
        const tr = findTag(inner, function (x) { return x.name === 'tr'; });
        if (!tr) continue;
        const trClose = inner.indexOf('</tr>', tr.end);
        const rowHtml = trClose < 0 ? inner.slice(tr.start) : inner.slice(tr.start, trClose + 5);
        const trTag = { raw: tr.raw };
        return { tagName: 'template', trTag: trTag, vfor: vf.trim(), item: m[1], index: m[2], rowHtml: rowHtml };
    }
    return null;
}

/** p3-2:1：取 refreshInsure 回调（watch 里具名/内联都支持，没写 watch 时回退找函数定义） */
function resolveP321Callback(ctx) {
    const calls = findCalls(ctx.js, 'watch');
    for (let i = 0; i < calls.length; i++) {
        const first = String(calls[i].args[0] || '').trim();
        if (!/^(?:insured|\(\s*\)\s*=>\s*insured)$/.test(first)) continue;
        const cb = resolveCallback(ctx.js, calls[i].args[1]);
        if (cb) return cb;
    }
    return getFunction(ctx.js, 'refreshInsure');
}

/** p3-2:2：取 refreshReview 回调（watch 数组源优先，没写 watch 时回退找函数定义） */
function resolveP322Callback(ctx) {
    const calls = findCalls(ctx.js, 'watch');
    for (let i = 0; i < calls.length; i++) {
        const first = String(calls[i].args[0] || '').trim();
        if (!/^\[\s*(?:weight\s*,\s*insured|insured\s*,\s*weight)\s*\]$/.test(first)) continue;
        const cb = resolveCallback(ctx.js, calls[i].args[1]);
        if (cb) return cb;
    }
    return getFunction(ctx.js, 'refreshReview');
}

/** p3-3：取 onMounted / onUpdated 的回调 body */
function resolveMountedBody(js, name) {
    const calls = findCalls(js, name);
    for (let i = 0; i < calls.length; i++) {
        const cb = resolveCallback(js, calls[i].args[0]);
        if (cb && cb.body != null) return cb.body;
    }
    return null;
}

/* ==================== 工程沙盘 / Vue Router / axios 辅助 ==================== */

/** 找出页面里所有带 data-file 的 script 块（p5-1 ~ p5-3 工程沙盘） */
function dataFilesOf(raw) {
    const s = stripHtmlComments(String(raw || ''));
    const files = {};
    let found = false;
    const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = re.exec(s))) {
        const attrs = m[1] || '';
        const dm = /\bdata-file\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(attrs);
        if (!dm) continue;
        found = true;
        files[dm[1] != null ? dm[1] : dm[2]] = m[2] || '';
    }
    return { found: found, files: files };
}

/** 按文件名清洗 data-file 内容：JSON 原样、.vue 去 HTML 注释、.env 去 # 注释、JS 去 JS 注释 */
function cleanDataFile(name, content) {
    const text = String(content == null ? '' : content);
    if (/\.json$/i.test(name)) return text;
    if (/\.vue$/i.test(name)) return stripHtmlComments(text);
    if (/(^|\/)\.env$/i.test(name)) {
        return text.split(/\r?\n/).filter(function (line) {
            return !/^\s*#/.test(line);
        }).join('\n');
    }
    return stripJsComments(text);
}

function dataFileHas(inf, name) {
    return !!(inf && inf.found && Object.prototype.hasOwnProperty.call(inf.files, name));
}

function dataFileText(inf, name, fallback) {
    if (!inf || !inf.found) return String(fallback == null ? '' : fallback);
    if (!Object.prototype.hasOwnProperty.call(inf.files, name)) return '';
    return cleanDataFile(name, inf.files[name]);
}

function allDataFileText(inf, fallback) {
    if (!inf || !inf.found) return String(fallback == null ? '' : fallback);
    return Object.keys(inf.files).filter(function (name) {
        return !/\.json$/i.test(name);
    }).map(function (name) {
        return cleanDataFile(name, inf.files[name]);
    }).join('\n');
}

/** 无 data-file 沙盘时的兜底源码：纯代码去 JS 注释，HTML 页面只去 HTML 注释 */
function sandboxFallback(raw, htmlMode) {
    const noHtml = stripHtmlComments(String(raw || ''));
    if (htmlMode) return noHtml;
    if (/<(?:!doctype|html|head|body|style|script|template)\b/i.test(noHtml)) return noHtml;
    return stripJsComments(noHtml);
}

/** p5-2 / p5-3：检查 package.json 的 scripts 是否等于期望命令（支持 JSON 解析与正则兜底） */
function checkPackageScripts(pkgText, allText, expected, hasPkgBlock) {
    if (hasPkgBlock === false) return fail('没有找到 package.json 的 data-file 脚本块');
    const missing = [];
    if (pkgText && String(pkgText).trim()) {
        let pkg = null;
        try {
            pkg = JSON.parse(String(pkgText));
        } catch (e) {
            return fail('package.json 不是合法 JSON：' + String(e && e.message || e).slice(0, 80));
        }
        const scripts = pkg && typeof pkg === 'object' ? pkg.scripts : null;
        if (!scripts || typeof scripts !== 'object') return fail('package.json 里没有 scripts 对象');
        Object.keys(expected).forEach(function (k) {
            const actual = String(scripts[k] == null ? '' : scripts[k]).trim();
            if (actual !== expected[k]) {
                missing.push('scripts.' + k + ' 应写成 "' + expected[k] + '"'
                    + (actual ? '（现在是 "' + actual.slice(0, 28) + '"）' : '（缺失）'));
            }
        });
    } else {
        const sm = /["']scripts["']\s*:\s*\{([\s\S]*?)\}/.exec(String(allText || ''));
        if (!sm) return fail('没有找到 package.json 的 scripts 配置');
        const block = sm[1];
        Object.keys(expected).forEach(function (k) {
            const re = new RegExp('["\']' + escRe(k) + '["\']\\s*:\\s*["\']([^"\']*)["\']');
            const m = re.exec(block);
            const actual = m ? String(m[1]).trim() : '';
            if (actual !== expected[k]) {
                missing.push('scripts.' + k + ' 应写成 "' + expected[k] + '"'
                    + (actual ? '（现在是 "' + actual.slice(0, 28) + '"）' : '（缺失）'));
            }
        });
    }
    if (missing.length) return fail(missing.join('；'));
    return ok('package.json 的 scripts 已正确配置：' + Object.keys(expected).map(function (k) {
        return k + ' → ' + expected[k];
    }).join('、'));
}

/** 取检查用 JS：有内联 script 用 ctx.js；纯代码提交（没有 script 标签）时把 raw 当 JS */
function taskJsOf(ctx) {
    if (ctx && ctx.js && String(ctx.js).trim()) return ctx.js;
    const raw = String(ctx && ctx.raw || '');
    if (!/<script\b/i.test(raw)) return stripJsComments(stripHtmlComments(raw));
    return '';
}

/** 找到 routes 数组里的路由对象文本列表 */
function routeObjectsOf(js) {
    const s = String(js || '');
    const anchors = [
        /(?:const|let|var)\s+routes\s*=\s*\[/,
        /\broutes\s*:\s*\[/,
        /\broutes\s*=\s*\[/
    ];
    let inner = null;
    for (let a = 0; a < anchors.length; a++) {
        const m = anchors[a].exec(s);
        if (!m) continue;
        const open = s.indexOf('[', m.index + m[0].length - 1);
        if (open < 0) continue;
        const close = findBalanced(s, open);
        if (close > open) { inner = s.slice(open + 1, close); break; }
    }
    if (inner == null) return [];
    const list = [];
    let i = 0;
    while (i < inner.length) {
        const ch = inner[i];
        if (ch === '"' || ch === "'" || ch === '`') {
            const q = ch;
            i++;
            while (i < inner.length) {
                if (inner[i] === '\\') { i += 2; continue; }
                if (inner[i] === q) { i++; break; }
                i++;
            }
            continue;
        }
        if (ch === '{') {
            const end = findBalanced(inner, i);
            if (end < 0) break;
            list.push(inner.slice(i + 1, end));
            i = end + 1;
            continue;
        }
        if (ch === '[') {
            const end = findBalanced(inner, i);
            if (end > i) { i = end + 1; continue; }
        }
        i++;
    }
    return list;
}

function routeField(objText, field) {
    const re = new RegExp('\\b' + escRe(field) + '\\s*:\\s*[\'"]([^\'"]*)[\'"]');
    const m = re.exec(String(objText || ''));
    return m ? m[1] : '';
}

function routeComponent(objText) {
    const m = /\bcomponent\s*:\s*([A-Za-z_$][\w$]*)/.exec(String(objText || ''));
    return m ? m[1] : '';
}

/** 取回调函数的参数名列表（支持 function () {}、() => {}、x => {}） */
function callbackParamList(rawArg) {
    const a = String(rawArg || '').trim();
    let m = /^function\s*[A-Za-z_$]*\s*\(([^)]*)\)/.exec(a);
    if (m) return splitTopLevel(m[1]);
    m = /^(?:async\s*)?\(\s*([^)]*)\s*\)\s*=>/.exec(a);
    if (m) return splitTopLevel(m[1]);
    m = /^(?:async\s+)?([A-Za-z_$][\w$]*)\s*=>/.exec(a);
    if (m) return [m[1]];
    return [];
}

/** 收集所有 router.beforeEach(回调) 的参数与函数体 */
function beforeGuardList(js) {
    const s = String(js || '');
    const calls = findMethodCalls(s, 'beforeEach');
    const out = [];
    calls.forEach(function (c) {
        const arg = String(c.args[0] || '');
        const cb = resolveCallback(s, arg);
        out.push({
            raw: arg,
            params: callbackParamList(arg),
            body: cb && cb.body != null ? cb.body : ''
        });
    });
    return out;
}

/** 收集 .catch(cb) 与 try / catch (e) { ... } 两种写法的 catch 函数体 */
function catchBodiesOf(text) {
    const s = String(text || '');
    const out = [];
    const calls = findMethodCalls(s, 'catch');
    calls.forEach(function (c) {
        const arg = String(c.args[0] || '');
        const cb = resolveCallback(s, arg);
        if (cb && cb.body != null) out.push(cb.body);
        else if (arg) out.push(arg);
    });
    const re = /\bcatch\s*(?:\(\s*[A-Za-z_$][\w$]*\s*\))?\s*\{/g;
    let m;
    while ((m = re.exec(s))) {
        const brace = s.indexOf('{', m.index + m[0].length - 1);
        if (brace < 0) continue;
        const end = findBalanced(s, brace);
        if (end > brace) out.push(s.slice(brace + 1, end));
    }
    return out;
}

/** 解析拦截器回调参数（兼容块体箭头函数与表达式体箭头函数，如 resp => resp.data） */
function interceptorCallbackInfo(js, arg) {
    const s = String(js || '');
    const a = String(arg || '').trim();
    if (!a) return { param: '', body: '' };
    const cb = resolveCallback(s, a);
    if (cb && cb.body != null) return { param: cb.param || '', body: cb.body };
    let m = /^(?:async\s+)?(?:\(\s*([^)]*)\s*\)|([A-Za-z_$][\w$]*))\s*=>\s*([\s\S]+)$/.exec(a);
    if (m) {
        const param = String(m[1] != null ? m[1] : m[2]).split(',')[0].split('=')[0].trim();
        const expr = String(m[3] || '').trim();
        if (expr && expr[0] !== '{') return { param: param, body: 'return ' + expr + ';' };
    }
    if (/^[A-Za-z_$][\w$]*$/.test(a)) {
        const defRe = new RegExp('(?:const|let|var)\\s+' + escRe(a)
            + '\\s*=\\s*(?:async\\s+)?(?:\\(\\s*([^)]*)\\s*\\)|([A-Za-z_$][\\w$]*))\\s*=>\\s*([^;{\\n][^;\\n]*)');
        const dm = defRe.exec(s);
        if (dm) {
            const param = String(dm[1] != null ? dm[1] : dm[2]).split(',')[0].split('=')[0].trim();
            return { param: param, body: 'return ' + String(dm[3] || '').trim() + ';' };
        }
    }
    return { param: cb && cb.param ? cb.param : '', body: cb && cb.body != null ? cb.body : '' };
}

/** 收集 axios 拦截器回调：kind 为 'request' 或 'response' */
function interceptorCallbacksOf(js, kind) {
    const s = String(js || '');
    const out = [];
    const re = new RegExp('\\.\\s*interceptors\\s*\\.\\s*' + escRe(kind) + '\\s*\\.\\s*use\\s*\\(', 'g');
    let m;
    while ((m = re.exec(s))) {
        const open = s.indexOf('(', m.index + m[0].length - 1);
        if (open < 0) continue;
        const close = findBalanced(s, open);
        if (close < 0) break;
        const args = splitTopLevel(s.slice(open + 1, close));
        const okCb = interceptorCallbackInfo(s, args[0]);
        const errCb = args.length > 1 ? interceptorCallbackInfo(s, args[1]) : { param: '', body: '' };
        out.push({
            okParam: okCb.param || '',
            okBody: okCb.body || '',
            errBody: errCb.body || ''
        });
        re.lastIndex = close + 1;
    }
    return out;
}

/** 按 class 取第一个匹配元素内部 HTML */
function elementInnerByClass(markup, cls) {
    const s = String(markup || '');
    const tags = scanTags(s);
    for (let i = 0; i < tags.length; i++) {
        const t = tags[i];
        const c = attrValue(t.raw, 'class');
        if (!c) continue;
        const classes = String(c).split(/\s+/);
        if (classes.indexOf(cls) === -1) continue;
        const closeTag = '</' + t.name + '>';
        const close = s.indexOf(closeTag, t.end);
        return close < 0 ? s.slice(t.end) : s.slice(t.end, close);
    }
    return null;
}

/** p6-2 / p6-4：菜单页 .menu-title 用插值显示桌号 */
function tableNoTemplateCheck(ctx) {
    const markup = String(ctx && ctx.markup || '');
    const inner = elementInnerByClass(markup, 'menu-title');
    if (inner != null) {
        const m = /\{\{[^}]+\}\}/.exec(inner);
        if (m) {
            if (/\btableNo\b/i.test(m[0]) || /桌/.test(inner)) {
                return ok('菜单页标题里已识别到桌号插值：' + m[0].trim());
            }
            return fail('菜单页标题的插值「' + m[0].trim() + '」没有显示桌号；应写 {{ tableNo }} 号桌 · 点餐');
        }
        return fail('菜单页 .menu-title 里还没有插值；TODO 要在其中写 {{ tableNo }} 号桌 · 点餐');
    }
    const tpl = templateInner(markup, 'menu-tpl');
    if (tpl != null) {
        const m = /\{\{[^}]*\btableNo\b[^}]*\}\}/.exec(tpl);
        if (m) return ok('菜单页模板里已识别到桌号插值：' + m[0].trim());
        return fail('菜单页模板里没有找到桌号插值，应在 .menu-title 里写 {{ tableNo }} 号桌 · 点餐');
    }
    return fail('没有找到菜单页模板（.menu-title 或 <template id="menu-tpl">），无法确认是否显示桌号');
}

/* ==================== 对外接口 ==================== */

/**
 * 对拓学提交代码做写法检查。
 * @param {string} sectionId 如 'p3-1'
 * @param {number|string} extendNo 如 1 或 2
 * @param {string} code 学生提交的完整页面 HTML（含内联 JS）
 * @returns {Array<{key:string,label:string,ok:boolean,detail:string}>}
 */
function analyze(sectionId, extendNo, code) {
    const sid = String(sectionId == null ? '' : sectionId).trim();
    const no = String(extendNo == null ? 1 : extendNo).trim();
    const task = TASKS[sid + ':' + no];
    if (!task || !Array.isArray(task.checks)) return [];

    const raw = String(code == null ? '' : code);
    if (raw.trim().length < 60) {
        return task.checks.map(function (c) {
            return {
                key: c.key,
                label: c.label,
                ok: false,
                detail: '提交的代码为空或内容过短，请先把完整页面代码补全后再提交'
            };
        });
    }

    let ctx = null;
    try {
        ctx = { raw: raw, markup: htmlOnly(raw), js: scriptsOf(raw) };
    } catch (e) {
        const msg = String(e && e.message || e).slice(0, 100);
        ctx = { raw: raw, markup: stripHtmlComments(raw), js: '' };
        return task.checks.map(function (c) {
            return {
                key: c.key,
                label: c.label,
                ok: false,
                detail: '源码解析出错，无法完成写法检查：' + msg
            };
        });
    }

    return task.checks.map(function (c) {
        try {
            const r = c.run(ctx) || { ok: false, detail: '没有取得检查结果' };
            return {
                key: c.key,
                label: c.label,
                ok: !!r.ok,
                detail: String(r.detail || '')
            };
        } catch (e) {
            const msg = String(e && e.message || e).slice(0, 100);
            return {
                key: c.key,
                label: c.label,
                ok: false,
                detail: '检查时遇到无法识别的代码结构：' + msg + '，请检查语法是否正确'
            };
        }
    });
}

module.exports = { analyze };
