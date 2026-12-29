/* ==================== 导学场景配置 · 项目一 / 项目二 ====================
 * 6 个小节共用 guide-basic.html：每个小节一份场景配置，
 * 包含讲解段落（acts）、代码卡（codeLines + holes）、预览构造（buildPreview）与探针判分（judge）。
 */
window.GUIDE_BASIC = window.GUIDE_BASIC || {};

function gbStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA;display:flex;justify-content:center;padding:12px 10px;color:#3F4A4A}',
        '#app{width:100%;max-width:360px;display:flex;flex-direction:column;gap:10px}',
        '.card{background:#fff;border:1px solid #DFEDE8;border-radius:10px;padding:12px 14px}',
        '.title{font-size:17px;font-weight:800;text-align:center;color:#2F4A45}',
        '.shop{font-size:20px;font-weight:800;text-align:center;color:#2F4A45}',
        '.line{font-size:13px;padding:5px 0}',
        '.line b{font-size:16px;color:#3E8F83;margin:0 2px}',
        '.tag-line{font-size:13px;padding-top:6px}',
        '.tag{display:inline-block;padding:2px 10px;border-radius:999px;background:#E4F4EF;color:#2F8F6F;font-weight:700}',
        '.btn{padding:8px 14px;border:none;border-radius:8px;background:#3E8F83;color:#fff;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}',
        '.banner{background:#fff;border:1px solid #DFEDE8;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:8px}',
        '.banner-img{width:100%;height:96px;border-radius:8px;object-fit:cover;background:#EAF7F3;display:block}',
        '.banner-link{font-size:12.5px;color:#3E8F83;font-weight:700;text-decoration:none}',
        '.dots{display:flex;gap:8px;justify-content:center}',
        '.dot{width:10px;height:10px;border-radius:50%;background:#C8E3DA;cursor:pointer}',
        '.dot.active{background:#3E8F83;transform:scale(1.2)}',
        '.cats{display:flex;gap:8px;flex-wrap:wrap}',
        '.cat-btn{padding:7px 14px;border:none;border-radius:8px;background:#EEF3F1;color:#5C716C;font:inherit;font-size:12.5px;cursor:pointer}',
        '.cat-btn.active{background:#3E8F83;color:#fff;font-weight:700}',
        '.tip{font-size:12px;color:#8A9E99}',
        '.goods{list-style:none;display:flex;flex-direction:column;gap:8px}',
        '.good{background:#fff;border:1px solid #DFEDE8;border-radius:9px;padding:9px 12px;display:flex;align-items:center;gap:8px;font-size:13px}',
        '.good .no{width:20px;color:#93A8A3;font-size:12px}',
        '.good .name{flex:1;font-weight:700}',
        '.good .price{color:#E8574F;font-weight:700}',
        '.good .cat{font-size:11px;color:#93A8A3;background:#F1F6F4;border-radius:999px;padding:1px 8px}',
        '.states{display:flex;gap:6px;margin-top:6px}',
        '.state{font-size:11.5px;font-weight:700;border-radius:999px;padding:2px 10px}',
        '.state.ok{background:#E4F4EF;color:#2F8F6F}',
        '.state.warn{background:#FFF4E3;color:#B7791F}',
        '.state.bad{background:#FDEDEB;color:#C0504A}',
        '.bar{display:flex;gap:8px}',
        '.bar input,.bar select{flex:1;padding:8px 10px;border:1px solid #CFE3DD;border-radius:8px;font:inherit;font-size:12.5px;background:#fff;outline:none}',
        '.empty{text-align:center;font-size:12px;color:#93A8A3;padding:8px 0}',
        /* 项目五 ~ 项目七：终端模拟、路由视图、请求状态等 */
        '.term{background:#20302E;color:#D8F3EB;border-radius:10px;padding:10px 12px;font-family:Consolas,monospace;font-size:11px;line-height:1.55;white-space:pre-wrap;word-break:break-word}',
        '.term .cmd{color:#8FE3CF}',
        '.term .ok{color:#7FE3B4}',
        '.term .err{color:#FF9B8E}',
        '.term .dim{color:#8FA7A0}',
        '.mock{background:#fff;border:1px solid #DFEDE8;border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}',
        '.mock-head{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;font-weight:700;color:#2F4A45}',
        '.mock-head .tag{font-size:10.5px;font-weight:700;color:#2F8F6F;background:#E4F4EF;border-radius:999px;padding:2px 8px;white-space:nowrap}',
        '.url-bar{font-family:Consolas,monospace;font-size:10.5px;color:#5C716C;background:#EAF7F3;border-radius:6px;padding:3px 8px;word-break:break-all}',
        '.nav-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
        '.nav-row a{font-size:12.5px;color:#3E8F83;font-weight:700;text-decoration:none;padding:3px 10px;border-radius:999px;background:#E4F4EF;cursor:pointer}',
        '.nav-row a.router-link-active{background:#3E8F83;color:#fff}',
        '.mock-err{font-size:11px;color:#C0504A;background:#FDEDEB;border-radius:6px;padding:4px 8px;line-height:1.5}',
        '.mock-err:empty{display:none}',
        '.view-title{font-size:15px;font-weight:800;color:#2F4A45}',
        '.sub{font-size:11.5px;color:#8A9E99}',
        '.dishes{list-style:none;display:flex;flex-direction:column;gap:6px}',
        '.dish{background:#fff;border:1px solid #DFEDE8;border-radius:8px;padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px}',
        '.dish .price{color:#E8574F;font-weight:700;white-space:nowrap}',
        '.ghost-btn{padding:6px 12px;border:1px solid #3E8F83;border-radius:8px;background:#fff;color:#3E8F83;font:inherit;font-size:12px;font-weight:700;cursor:pointer}',
        '.status-line{font-size:12.5px;font-weight:700;color:#2F4A45}',
        '.order-status{color:#3E8F83}',
        '.toast{background:#FDEDEB;color:#C0504A;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;min-height:30px;display:flex;align-items:center}',
        '.toast.ok{background:#E4F4EF;color:#2F8F6F}',
        '.kv{font-size:11.5px;color:#6B807B}',
        '.url-tag{font-size:10.5px;color:#93A8A3}'
    ].join('|').replace(/\|/g, '\n');
}

/* libs: 可选第 4 个参数，按需追加本地静态库（router -> vue-router.global.js，axios -> axios.min.js） */
function gbPage(body, js, probe, libs) {
    const libTags = [];
    const list = libs || [];
    for (let i = 0; i < list.length; i++) {
        if (list[i] === 'router') libTags.push('<script src="vue-router.global.js"><\/script>');
        else if (list[i] === 'axios') libTags.push('<script src="axios.min.js"><\/script>');
    }
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<style>' + gbStyle() + '</style></head><body>',
        '<div id="app">' + body + '</div>',
        '<script src="vue.global.js"><\/script>'
    ].concat(libTags).concat([
        '<script>',
        'window.onerror = function (m) { window.parent.postMessage({ type: "gb-result", ok: false, error: String(m) }, "*"); return false; };',
        'window.addEventListener("unhandledrejection", function (ev) { var r = ev && ev.reason; window.parent.postMessage({ type: "gb-result", ok: false, error: String(r && r.message ? r.message : r) }, "*"); });',
        /* Vue 3 的 createApp 没有全局 Vue.config，这里包一层给每个应用实例挂 errorHandler */
        '(function () { try { var raw = Vue.createApp; Vue.createApp = function () { var app = raw.apply(Vue, arguments); try { app.config.errorHandler = function (e) { window.parent.postMessage({ type: "gb-result", ok: false, error: String(e && e.message ? e.message : e) }, "*"); }; } catch (err) {} return app; }; } catch (e) {} })();',
        js,
        '<\/script>',
        '<script>',
        'setTimeout(function () {',
        '  function send(data) { window.parent.postMessage({ type: "gb-result", ok: true, data: data }, "*"); }',
        '  try { ' + probe + ' } catch (e) { window.parent.postMessage({ type: "gb-result", ok: false, error: String(e) }, "*"); }',
        '}, 360);',
        '<\/script>',
        '</body></html>'
    ]).join('\n');
}

/* ---------- 项目五 ~ 项目七共用的小工具 ---------- */
function gbTrim(v) { return String(v == null ? '' : v).trim(); }
function gbSquash(v) { return gbTrim(v).replace(/\s+/g, ' '); }
function gbTight(v) { return gbTrim(v).replace(/\s+/g, ''); }
function gbUnquote(v) {
    const s = gbTrim(v);
    if (s.length >= 2 && ((s.charAt(0) === '"' && s.charAt(s.length - 1) === '"') || (s.charAt(0) === "'" && s.charAt(s.length - 1) === "'"))) {
        return s.slice(1, -1);
    }
    return s;
}
function gbJsLit(v) {
    return JSON.stringify(String(v == null ? '' : v)).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
function gbAttr(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function gbPickTo(s) {
    const t = gbTrim(s);
    const m = /:?to\s*=\s*(?:"([^"]*)"|'([^']*)')/.exec(t);
    if (m) return gbUnquote(m[1] !== undefined ? m[1] : m[2]);
    const m2 = /:?to\s*=\s*([^\s>]+)/.exec(t);
    if (m2) return gbUnquote(m2[1]);
    return '';
}

/* ==================== p1-1 插值表达式 · 首页在售看板 ==================== */
window.GUIDE_BASIC['p1-1'] = {
    title: '插值表达式 · 首页在售看板',
    subtitle: '先体会：页面上的数字写死，改一次要乱跑好几处',
    codeTitle: 'index.html · 淘学集市首页',
    chatPlaceholder: '有疑问随时问，例如：为什么不用写 .value？',
    coachHint: '这一页用「淘学集市」首页看板，认识双大括号插值表达式：把 setup 里的数据放到页面上，还能写三元表达式。',
    coachGreeting: '我是小智老师。这一页先看首页看板：店铺名、在售数量写死在标签里，数据变了页面不动。跟着步骤把空填上，再用「运行预览」看真实结果。',
    chips: [
        { q: '导学、助学、助训是什么关系？', a: '导学先看懂（这一页）：看效果图、动手填空体会写法；助学的技能学习里小智逐行写代码；助训才需要你独立闯关。' },
        { q: '双大括号 {{ }} 里能写什么？', a: '可以写变量名，也可以写表达式：算术运算、字符串拼接、三元判断。不能写 if、for、赋值这类语句。' },
        { q: '为什么模板里不写 .value？', a: 'setup 里 return 出去的数据，Vue 在模板里会自动拆开，直接写名字就能拿到值；script 里取值才需要 .value。' },
        { q: '四个空分别怎么填？', a: "空①样板是 {{ shopName }}；空②写 {{ onSale }}；空③写 {{ categories.length }}；空④用三元表达式 {{ onSale >= 100 ? '热卖中' : '补货中' }}。" }
    ],
    codeLines: [
        '<div id="app" class="page">',
        '  <h1 class="shop">[[0]]</h1>',
        '  <div class="card">',
        '    <p class="line">在售商品：<b class="on-sale">[[1]]</b> 件</p>',
        '    <p class="line">商品分类：<b class="cats">[[2]]</b> 个</p>',
        '    <p class="tag-line">状态：<span class="tag">[[3]]</span></p>',
        '  </div>',
        '  <button class="btn" @click="onSale = onSale + 1">补货一件</button>',
        '</div>',
        '',
        '<!-- setup 里的数据（已经写好，直接用） -->',
        "const shopName = ref('淘学集市');",
        'const onSale = ref(128);',
        "const categories = ref(['数码', '图书', '运动', '美妆', '家居', '食品']);"
    ],
    holes: [
        { def: '{{ shopName }}', placeholder: '照抄空①样板：显示店铺名', width: '140px', tip: '用双大括号把 shopName 包起来，像样板那样写。' },
        { placeholder: '显示在售数量', width: '140px', tip: '在售数量在数据 onSale 里，用双大括号包住它。' },
        { placeholder: '显示分类个数', width: '150px', tip: 'categories 是数组，数组的 .length 就是有几项。' },
        { placeholder: '按数量显示热卖中/补货中', width: '230px', tip: "用三元表达式：onSale >= 100 ? '热卖中' : '补货中'，外面别忘了双大括号。" }
    ],
    buildPreview: function (holes) {
        const body = '<h1 class="shop">' + holes[0] + '</h1>' +
            '<div class="card">' +
            '<p class="line">在售商品：<b class="on-sale">' + holes[1] + '</b> 件</p>' +
            '<p class="line">商品分类：<b class="cats">' + holes[2] + '</b> 个</p>' +
            '<p class="tag-line">状态：<span class="tag">' + holes[3] + '</span></p>' +
            '</div>' +
            '<button class="btn" @click="onSale = onSale + 1">补货一件</button>';
        const js = [
            'const { createApp, ref } = Vue;',
            'createApp({',
            '  setup: function () {',
            "    const shopName = ref('淘学集市');",
            '    const onSale = ref(128);',
            "    const categories = ref(['数码', '图书', '运动', '美妆', '家居', '食品']);",
            '    return { shopName, onSale, categories };',
            '  }',
            '}).mount("#app");'
        ].join('\n');
        const probe = [
            'var g = function (s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; };',
            'var first = { shop: g(".shop"), onSale: g(".on-sale"), cats: g(".cats"), tag: g(".tag") };',
            'var btn = document.querySelector(".btn"); if (btn) btn.click();',
            'setTimeout(function () {',
            '  var after = document.querySelector(".on-sale");',
            '  send({ shop: first.shop, onSale: first.onSale, cats: first.cats, tag: first.tag, after: after ? after.textContent.trim() : "" });',
            '}, 180);'
        ].join('\n');
        return gbPage(body, js, probe);
    },
    judge: function (data) {
        const lines = [];
        let ok = true;
        if (String(data.shop).indexOf('淘学集市') === -1) {
            ok = false;
            lines.push('店铺名没有显示「淘学集市」：检查空①是不是写了双大括号包住 shopName。');
        }
        if (String(data.onSale).indexOf('128') === -1) {
            ok = false;
            lines.push('在售商品数量没有显示 128：空②应该写 {{ onSale }}。');
        }
        if (String(data.cats).indexOf('6') === -1) {
            ok = false;
            lines.push('商品分类个数没有显示 6：空③可以用 {{ categories.length }} 数出数组有几项。');
        }
        if (String(data.tag).indexOf('热卖中') === -1) {
            ok = false;
            lines.push("状态标签没有显示「热卖中」：空④用三元表达式 onSale >= 100 ? '热卖中' : '补货中'，外面加双大括号。");
        }
        if (ok && String(data.after).indexOf('129') === -1) {
            ok = false;
            lines.push('初始数字对了，但点「补货一件」后没有变成 129：检查空②是不是真的绑定了 onSale，写死数字不会跟着变。');
        }
        if (ok) {
            lines.push('✓ 通过：淘学集市 / 128 / 6 / 热卖中，点补货后变成 129 —— 页面上的内容都跟着数据走。');
        }
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！你刚才做对了一件事：把 setup 里的数据用 **双大括号** 放进页面。',
        '模板里直接写名字（不用 .value）；双大括号里可以写表达式，比如运算、拼接、三元判断；但不能写 if / for / 赋值语句。',
        '接下来去助学看一遍规范写法，然后到助训自己闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p1-1-before.svg',
            caption: '这是今天导学要做的「淘学集市」首页：店铺名、在售件数、分类个数都写死在标签里。',
            paragraphs: [
                ['先看效果图：页面上的数字是写死的，数据改了页面不会自己变。', '右边代码里的 setup 已经准备好了 `shopName`、`onSale`、`categories`，只是还没放进页面。'],
                ['小智要带你把它变成「数据一改，页面自动变」。先看瞄一眼右边的代码卡，空①已经给了样板。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p1-1-after.svg',
            caption: '目标效果：店铺名、在售 128 件、6 个分类全部从数据里来，状态标签也会自动判断。',
            paragraphs: [
                ['空①的样板是 `{{ shopName }}`：两颗大括号把数据包起来，Vue 就把它的值显示在页面上，这叫**插值表达式**。', '注意模板里直接用名字，不写 `.value`——这是 Vue 帮你在模板里自动拆开了。'],
                ['照着样板把空②补上（数据叫 `onSale`），把空③也补上（分类数组是 `categories`，用 `.length` 拿个数）。', '填好先别急，后面的空④也填完再一起点「运行预览」。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p1-1-after.svg',
            caption: '再看一眼最下面的状态标签：在售数量达到 100 就显示「热卖中」，否则显示「补货中」。',
            paragraphs: [
                ['双大括号里不只能放一个变量，还能写**表达式**：算术运算、字符串拼接、三元判断都可以。', "比如 `{{ onSale >= 100 ? '热卖中' : '补货中' }}`，onSale 一变，标签就自动换。"],
                ['空④就交给你：用三元表达式根据 `onSale` 判断显示「热卖中」还是「补货中」。', '四个空都填好后点右边「运行预览」，小智会按真实运行结果告诉你哪一格还需要调，还会帮你点一下「补货一件」验证是不是真绑定。']
            ]
        }
    ]
};

/* ==================== p1-2 v-bind · 首页轮播与商品图 ==================== */
window.GUIDE_BASIC['p1-2'] = {
    title: 'v-bind · 首页轮播与商品图',
    subtitle: '先体会：图片地址和链接写死，换一张图要改标签',
    codeTitle: 'index.html · 首页轮播',
    chatPlaceholder: '有疑问随时问，例如：为什么属性前面要加冒号？',
    coachHint: '这一页用首页轮播图认识 v-bind：给属性绑定数据（:src / :alt / :href），以及用对象语法动态绑定 class。',
    coachGreeting: '我是小智老师。这一页我们做首页轮播：图片地址、说明文字、跳转链接都要跟着当前轮播走。先看效果图，再把属性用冒号绑定到数据上。',
    chips: [
        { q: 'v-bind 是干嘛的？', a: '把标签属性（src、href、class、style 等）绑定到数据上：数据变了，属性跟着变。完整写法 v-bind:src，简写就是 :src。' },
        { q: '加冒号和不加冒号有什么区别？', a: 'src="banner.img" 传给浏览器的是字符串 banner.img；:src="banner.img" 才是在读数据 banner.img 的值。' },
        { q: ':class 的对象语法怎么理解？', a: ' :class="{ active: i === current }" 的意思是：条件为真就加上 active 这个类，为假就不加。' },
        { q: '四个空分别怎么填？', a: ":src=\"slides[current].img\"；:alt=\"slides[current].alt\"；:href=\"slides[current].link\"；:class=\"{ active: i === current }\"。" }
    ],
    codeLines: [
        '<div id="app">',
        '  <div class="banner">',
        '    <img class="banner-img" [[0]] alt="[[1]]">',
        '    <a class="banner-link" [[2]]>查看活动 →</a>',
        '  </div>',
        '  <div class="dots">',
        '    <span v-for="(s, i) in slides" :key="i" class="dot" [[3]] @click="current = i"></span>',
        '  </div>',
        '  <button class="btn" @click="next">下一张</button>',
        '</div>',
        '',
        '<!-- setup 里的数据（已经写好） -->',
        "const slides = ref([{ img: '/images/shop-banner-1.svg', alt: '开学季轮播图', link: '#banner-1' }, ...]);",
        'const current = ref(0);',
        'function next() { current.value = (current.value + 1) % slides.value.length; }'
    ],
    holes: [
        { def: ':src="slides[current].img"', placeholder: '绑定当前轮播图地址', width: '220px', tip: '空①样板：属性前面加冒号，值里写 slides[current].img（不要加双大括号）。' },
        { placeholder: '绑定图片说明文字', width: '210px', tip: '空②用 :alt="slides[current].alt" 绑定说明文字。' },
        { placeholder: '绑定跳转链接', width: '190px', tip: '空③用 :href="slides[current].link" 绑定链接。' },
        { placeholder: '当前指示点高亮', width: '220px', tip: '空④用 :class="{ active: i === current }"，条件为真时加 active 类。' }
    ],
    buildPreview: function (holes) {
        const body = '<div class="banner">' +
            '<img class="banner-img" ' + holes[0] + ' alt="' + holes[1] + '">' +
            '<a class="banner-link" ' + holes[2] + '>查看活动 →</a>' +
            '</div>' +
            '<div class="dots"><span v-for="(s, i) in slides" :key="i" class="dot" ' + holes[3] + ' @click="current = i"></span></div>' +
            '<button class="btn" @click="next">下一张</button>';
        const js = [
            'const { createApp, ref } = Vue;',
            'createApp({',
            '  setup: function () {',
            '    const slides = ref([',
            "      { img: '/images/shop-banner-1.svg', alt: '开学季轮播图', link: '#banner-1' },",
            "      { img: '/images/shop-banner-2.svg', alt: '限时秒杀轮播图', link: '#banner-2' }",
            '    ]);',
            '    const current = ref(0);',
            '    function next() { current.value = (current.value + 1) % slides.value.length; }',
            '    return { slides, current, next };',
            '  }',
            '}).mount("#app");'
        ].join('\n');
        const probe = [
            'var img = document.querySelector(".banner-img");',
            'var link = document.querySelector(".banner-link");',
            'var dots = document.querySelectorAll(".dot");',
            'var act = -1; for (var i = 0; i < dots.length; i++) { if (dots[i].classList.contains("active")) act = i; }',
            'var first = { src: img ? img.getAttribute("src") : "", alt: img ? img.getAttribute("alt") : "", href: link ? link.getAttribute("href") : "", act: act };',
            'var btn = document.querySelector(".btn"); if (btn) btn.click();',
            'setTimeout(function () {',
            '  var img2 = document.querySelector(".banner-img");',
            '  var dots2 = document.querySelectorAll(".dot");',
            '  var act2 = -1; for (var j = 0; j < dots2.length; j++) { if (dots2[j].classList.contains("active")) act2 = j; }',
            '  send({ src: first.src, alt: first.alt, href: first.href, act: first.act, src2: img2 ? img2.getAttribute("src") : "", alt2: img2 ? img2.getAttribute("alt") : "", act2: act2 });',
            '}, 180);'
        ].join('\n');
        return gbPage(body, js, probe);
    },
    judge: function (data) {
        const lines = [];
        let ok = true;
        if (String(data.src).indexOf('shop-banner-1') === -1) {
            ok = false;
            lines.push('图片没显示出来：检查空①是不是写成了 :src="slides[current].img"（冒号不能少，也不要加双大括号）。');
        }
        if (String(data.alt).indexOf('开学季') === -1) {
            ok = false;
            lines.push('图片说明文字不对：空②应该用 :alt="slides[current].alt" 绑定。');
        }
        if (String(data.href).indexOf('banner-1') === -1) {
            ok = false;
            lines.push('链接地址不对：空③应该用 :href="slides[current].link" 绑定，冒号不能少。');
        }
        if (data.act !== 0) {
            ok = false;
            lines.push('第 1 个指示点没有高亮：空④用 :class="{ active: i === current }"，一开始 current 是 0，所以第 1 个点要亮。');
        }
        if (ok && String(data.src2).indexOf('shop-banner-2') === -1) {
            ok = false;
            lines.push('点「下一张」后图片没换：说明空①不是绑定数据。检查是不是漏了冒号或者把 src 写死了。');
        }
        if (ok && data.act2 !== 1) {
            ok = false;
            lines.push('点「下一张」后高亮没跟着换到第 2 个点：检查空④的对象语法和条件 i === current 是否写对。');
        }
        if (ok) lines.push('✓ 通过：图片、说明、链接都跟着当前轮播走，指示点高亮也跟着切换。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！记住：**属性前面加冒号 `:` 就是 v-bind**，表示后面是 JS 表达式，要读数据。',
        '`src="abc"` 传的是字符串，`:src="banner.img"` 才是把数据传过去；`:class="{ active: 条件 }"` 按条件加类名。',
        '去助学把写法再走一遍，然后到助训自己闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p1-2-before.svg',
            caption: '这是首页轮播的效果图：图片地址、说明文字、跳转链接现在都写死在标签里。',
            paragraphs: [
                ['写死会带来两个麻烦：换一张图要改 `src`，换一个链接要改 `href`，轮播切换时页面根本不会跟着变。', '右边的 setup 里已经准备好了 `slides` 数组和 `current`，表示当前是第几张。'],
                ['我们要做的，是把这些**属性**和**数据**连起来。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p1-2-after.svg',
            caption: '目标效果：图片、说明文字、跳转链接都跟着当前轮播走，点「下一张」都能自动切换。',
            paragraphs: [
                ['空①的样板是 `:src="slides[current].img"`：属性前多了一个冒号，意思变成「这个属性的值从数据里取」。', '完整写法是 `v-bind:src`，冒号 `:` 就是它的简写。'],
                ['照着空①，把空②的说明文字和空③的链接也绑上。记住：属性里不要写双大括号，`:` 后面直接写表达式。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p1-2-after.svg',
            caption: '再看下面两个圆点：当前是哪一张，对应的圆点就要变成深色高亮。',
            paragraphs: [
                ['空④用 `:class` 的对象语法：`:class="{ active: i === current }"`，条件为真就加上 `active` 类，为假就不加。', '这里 `i` 是 v-for 的当前下标，`current` 是当前轮播的下标，两者相等时那个点就亮。'],
                ['四个空填完点「运行预览」：小智会检查图片、说明、链接有没有绑对，还会真的点一下「下一张」看是不是跟着切换。']
            ]
        }
    ]
};

/* ==================== p1-3 v-on 事件绑定 · 首页分类跳转 ==================== */
window.GUIDE_BASIC['p1-3'] = {
    title: 'v-on 事件绑定 · 首页分类跳转',
    subtitle: '先体会：按钮点了没反应，因为没绑定点击事件',
    codeTitle: 'index.html · 分类导航',
    chatPlaceholder: '有疑问随时问，例如：@click 和 v-on:click 有什么区别？',
    coachHint: '这一页用首页分类导航认识事件绑定：@click 调用 setup 里的函数，并把当前分类作为参数传进去。',
    coachGreeting: '我是小智老师。这一页的按钮现在点不动——因为还没告诉 Vue「点了以后做什么」。我们给它绑上点击事件，点哪个分类就切到哪个分类。',
    chips: [
        { q: '@click 是什么？', a: '是 v-on:click 的简写，意思是「监听点击事件」。等号后面写点击后要做的事：可以直接写一句赋值，也可以调用 setup 里的函数。' },
        { q: '为什么函数要写在 setup 里并 return？', a: '模板只能看见 setup 里 return 出去的名字。写了函数不 return，模板里的 @click="select(item)" 就找不到它。' },
        { q: '为什么函数里改数据要写 .value？', a: 'current 是 ref，在 script（setup 里）要改它的值必须写 current.value = ...；模板里用的时候 Vue 会自动拆开，不用写。' },
        { q: '两个空分别怎么填？', a: "空①按钮上写 @click=\"select(item)\"；空②函数里写 current.value = item;" }
    ],
    codeLines: [
        '<div id="app">',
        '  <div class="cats">',
        '    <button v-for="item in categories" :key="item" class="cat-btn" :class="{ active: current === item }" [[0]]>{{ item }}</button>',
        '  </div>',
        '  <div class="card">',
        '    <p class="line">当前分类：<b class="cur">{{ current }}</b></p>',
        "    <p class=\"line tip\">{{ jumpTip || '还没点分类' }}</p>",
        '  </div>',
        '</div>',
        '',
        '<script>',
        'function select(item) {',
        '  [[1]]',
        "  jumpTip.value = '正在前往：' + item + ' 频道';",
        '}',
        '</script>'
    ],
    holes: [
        { placeholder: '@click="select(item)"', width: '200px', tip: '空①：给分类按钮绑定点击事件，点击时调用 select(item)，把当前分类传进去。' },
        { def: '', placeholder: 'current.value = item;', width: '230px', tip: '空②：在 select 里把当前分类更新成 item（script 里 ref 要写 .value）。' }
    ],
    buildPreview: function (holes) {
        const body = '<div class="cats">' +
            '<button v-for="item in categories" :key="item" class="cat-btn" :class="{ active: current === item }" ' + holes[0] + '>{{ item }}</button>' +
            '</div>' +
            '<div class="card">' +
            '<p class="line">当前分类：<b class="cur">{{ current }}</b></p>' +
            "<p class=\"line tip\">{{ jumpTip || '还没点分类' }}</p>" +
            '</div>';
        const js = [
            'const { createApp, ref } = Vue;',
            'createApp({',
            '  setup: function () {',
            "    const categories = ref(['推荐', '数码', '图书', '运动']);",
            "    const current = ref('推荐');",
            "    const jumpTip = ref('');",
            '    function select(item) {',
            '      ' + holes[1],
            "      jumpTip.value = '正在前往：' + item + ' 频道';",
            '    }',
            '    return { categories, current, jumpTip, select };',
            '  }',
            '}).mount("#app");'
        ].join('\n');
        const probe = [
            'function activeText() {',
            '  var bs = document.querySelectorAll(".cat-btn");',
            '  for (var i = 0; i < bs.length; i++) { if (bs[i].classList.contains("active")) return bs[i].textContent.trim(); }',
            '  return "";',
            '}',
            'var before = activeText();',
            'var bs = document.querySelectorAll(".cat-btn"); var target = null;',
            'for (var j = 0; j < bs.length; j++) { if (bs[j].textContent.trim() === "数码") target = bs[j]; }',
            'if (target) target.click();',
            'setTimeout(function () {',
            '  var cur = document.querySelector(".cur"); var tip = document.querySelector(".tip");',
            '  send({ before: before, after: activeText(), cur: cur ? cur.textContent.trim() : "", tip: tip ? tip.textContent.trim() : "" });',
            '}, 180);'
        ].join('\n');
        return gbPage(body, js, probe);
    },
    judge: function (data) {
        const lines = [];
        let ok = true;
        if (data.before !== '推荐') {
            ok = false;
            lines.push('一开始应该高亮「推荐」：检查模板里的 current 初值是不是被改坏了。');
        }
        if (data.after !== '数码') {
            ok = false;
            lines.push('小智帮你在预览里点了「数码」，但高亮没切过去：检查空①按钮上的 @click 有没有调用 select(item)，以及空②有没有把 current.value 改成 item。');
        }
        if (String(data.cur).indexOf('数码') === -1) {
            ok = false;
            lines.push('点「数码」后，当前分类没有变成「数码」：空②应该写 current.value = item;（.value 不能漏）。');
        }
        if (String(data.tip).indexOf('正在前往：数码') === -1) {
            ok = false;
            lines.push('跳转提示没有出现「正在前往：数码 频道」：说明 select 函数没有真正执行，回头查空①的 @click 和空②的写法。');
        }
        if (ok) lines.push('✓ 通过：点「数码」后，高亮切到数码、当前分类和跳转提示都跟着变。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！事件绑定三件事：**用 @click 监听点击、调用 setup 里 return 出来的函数、函数里改数据页面自动更新**。',
        '记住：模板里不写 `.value`，script 里改 ref 必须写 `.value`；函数写了不 return，模板找不到。',
        '去助学看完整写法，再去助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p1-3-before.svg',
            caption: '这是今天导学要做的分类导航：四个分类按钮摆在那里，但点了没反应。',
            paragraphs: [
                ['为什么没反应？因为按钮只写了样式和文字，还没告诉 Vue「点了以后要执行什么」。', '右边 setup 里已经有 `categories`、`current`（当前分类）和 `jumpTip`（跳转提示）。'],
                ['接下来用 **@click** 把按钮和函数连起来。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p1-3-after.svg',
            caption: '目标效果：点「数码」，按钮变深色高亮，当前分类和「正在前往：数码 频道」同时更新。',
            paragraphs: [
                ['`@click` 是 `v-on:click` 的简写，意思是「点击时做这件事」。等号后面可以写一句赋值，也可以调用函数。', '这里我们调用函数并带上参数：空①写 `@click="select(item)"`，`item` 就是当前这个按钮的分类名。'],
                ['注意：括号里写 `item`，点击时会把当前分类名称作为参数传给 `select`。如果不写括号，传过去的是事件对象，不是分类名。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p1-3-after.svg',
            caption: '再看函数里面：把当前分类改成传进来的那个，再拼出跳转提示。',
            paragraphs: [
                ['空②写在 `select(item)` 里：`current.value = item;`。别忘了 script 里改 ref 要写 `.value`。', '下一行 `jumpTip.value = ...` 已经写好了，它用的是同一个 `item`。'],
                ['两个空填完点「运行预览」：小智会真的点一下「数码」按钮，看高亮、当前分类、跳转提示三处是不是一起变了。']
            ]
        }
    ]
};

/* ==================== p2-1 v-for · 商品列表渲染 ==================== */
window.GUIDE_BASIC['p2-1'] = {
    title: 'v-for · 商品列表渲染',
    subtitle: '先体会：一条条手写商品，加一件就要再抄一段',
    codeTitle: 'index.html · 商品列表',
    chatPlaceholder: '有疑问随时问，例如：:key 是干嘛的？',
    coachHint: '这一页用淘学集市商品列表认识 v-for：把数组里的每一条数据自动生成一段标签，并配上下标和 :key。',
    coachGreeting: '我是小智老师。商品列表现在是一条条手写的，上架一件就要复制一段标签。这一页我们让列表跟着数组自动生成，先看效果图，再填三个空。',
    chips: [
        { q: 'v-for 是用来做什么的？', a: '按数组里的每一项重复生成一段标签。数组有几项就生成几段，数组加一项页面自动多一段。' },
        { q: 'item 和 index 是什么？', a: 'v-for="(item, index) in goods" 里，item 是当前这一项数据，index 是它的下标（从 0 开始）。' },
        { q: ':key 为什么要写？', a: '给每一项一个不会重复的身份证，Vue 更新列表时能认准谁是谁，避免复用错乱。一般用数据里唯一的 id。' },
        { q: '三个空分别怎么填？', a: '空① li 上写 v-for="(item, index) in goods" :key="item.id"；空②写 {{ index + 1 }}；空③写 {{ item.name }}。' }
    ],
    codeLines: [
        '<div id="app">',
        '  <h1 class="title">商品列表</h1>',
        '  <ul class="goods">',
        '    <li class="good" [[0]]>',
        '      <span class="no">[[1]]</span>',
        '      <span class="name">[[2]]</span>',
        '      <span class="price">¥{{ item.price }}</span>',
        '    </li>',
        '  </ul>',
        '  <button class="btn" @click="addGood">上架新商品</button>',
        '</div>',
        '',
        '<!-- setup 里的数据（已经写好） -->',
        "const goods = ref([{ id: 1, name: '无线鼠标', price: 59 }, ...]);",
        "function addGood() { goods.value.push({ id: 4, name: '充电宝', price: 79 }); }"
    ],
    holes: [
        { def: 'v-for="(item, index) in goods" :key="item.id"', placeholder: '让 li 按 goods 循环生成', width: '320px', tip: '空①写在 li 的属性位置：v-for="(item, index) in goods" :key="item.id"。' },
        { placeholder: '显示序号', width: '140px', tip: '空②用双大括号显示 index + 1（下标从 0 开始，显示编号要从 1 开始）。' },
        { placeholder: '显示商品名', width: '140px', tip: '空③用双大括号取 item.name。' }
    ],
    buildPreview: function (holes) {
        const body = '<h1 class="title">商品列表</h1>' +
            '<ul class="goods">' +
            '<li class="good" ' + holes[0] + '>' +
            '<span class="no">' + holes[1] + '</span>' +
            '<span class="name">' + holes[2] + '</span>' +
            '<span class="price">¥{{ item.price }}</span>' +
            '</li>' +
            '</ul>' +
            '<button class="btn" @click="addGood">上架新商品</button>';
        const js = [
            'const { createApp, ref } = Vue;',
            'createApp({',
            '  setup: function () {',
            '    const goods = ref([',
            "      { id: 1, name: '无线鼠标', price: 59 },",
            "      { id: 2, name: '机械键盘', price: 199 },",
            "      { id: 3, name: '蓝牙耳机', price: 99 }",
            '    ]);',
            '    function addGood() {',
            "      goods.value.push({ id: 4, name: '充电宝', price: 79 });",
            '    }',
            '    return { goods, addGood };',
            '  }',
            '}).mount("#app");'
        ].join('\n');
        const probe = [
            'function listInfo() {',
            '  var ns = document.querySelectorAll(".good");',
            '  var arr = [];',
            '  for (var i = 0; i < ns.length; i++) { arr.push(ns[i].textContent.trim()); }',
            '  return arr;',
            '}',
            'var first = listInfo();',
            'var btn = document.querySelector(".btn"); if (btn) btn.click();',
            'setTimeout(function () { send({ first: first, after: listInfo() }); }, 180);'
        ].join('\n');
        return gbPage(body, js, probe);
    },
    judge: function (data) {
        const lines = [];
        let ok = true;
        const first = data.first || [];
        const after = data.after || [];
        if (first.length !== 3) {
            ok = false;
            lines.push('初始应该渲染出 3 件商品，现在有 ' + first.length + ' 件：检查空①的 v-for 有没有写成 v-for="(item, index) in goods"，以及是不是漏了 :key。');
        }
        if (first.length && (first.join('').indexOf('无线鼠标') === -1 || first.join('').indexOf('机械键盘') === -1)) {
            ok = false;
            lines.push('商品名字没显示出来：检查空③是不是写了 {{ item.name }}（item 是 v-for 里起的那一项变量名）。');
        }
        if (first.length && (first[0].indexOf('1') === -1 || first[1].indexOf('2') === -1)) {
            ok = false;
            lines.push('序号不对：空②用 {{ index + 1 }}，这样第一项显示 1、第二项显示 2。');
        }
        if (ok && after.length !== 4) {
            ok = false;
            lines.push('点「上架新商品」后列表没有变成 4 件：说明列表不是由 goods 数组循环出来的，检查空①是不是绑对了 goods。');
        }
        if (ok && after.join('').indexOf('充电宝') === -1) {
            ok = false;
            lines.push('新上架的「充电宝」没出现在列表里：检查空①的 v-for 是否遍历 goods，且 :key 用的是唯一的 item.id。');
        }
        if (ok) lines.push('✓ 通过：3 件商品按数组自动生成，序号从 1 到 3，上架新商品后自动多出第 4 件。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！**v-for 让一段标签跟着数组重复**：数组有几项就生成几段，加一项页面自动多一段。',
        '取下标写 `(item, index) in goods`，`:key` 给每一项一个唯一身份（通常用 id）。',
        '去助学看看完整写法，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p2-1-before.svg',
            caption: '这是今天导学要做的商品列表：现在每件商品都是单独手写的一行标签。',
            paragraphs: [
                ['上架第 3 件商品，就得再复制一整段标签；上架 20 件，就要复制 20 段，改一个样式要改 20 处。', '右边的 setup 里已经有一个 `goods` 数组，数据都在里面。'],
                ['我们要让页面上的每一行，都由数组里的每一项自动生成。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p2-1-after.svg',
            caption: '目标效果：goods 数组里的每一项，自动变成页面上一行商品。',
            paragraphs: [
                ['空①写在 `<li class="good">` 的属性位置：`v-for="(item, index) in goods" :key="item.id"`。', '`item` 是当前这一项数据，`index` 是它的下标（从 0 开始）；`:key` 用不会重复的 `item.id`。'],
                ['有了 `v-for`，下面就能直接用 `item.name`、`item.price` 取当前项的数据。空②填序号 `{{ index + 1 }}`，空③填商品名 `{{ item.name }}`。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p2-1-after.svg',
            caption: '看最后：点「上架新商品」，列表会自动多出第 4 件，不需要手写新标签。',
            paragraphs: [
                ['代码里 `addGood` 会往 `goods` 数组里 push 一件「充电宝」。只要 v-for 绑的是 `goods`，数组一变列表就自动多一行。', '如果列表不动，说明你在标签上写死了内容，或者 v-for 没绑到数组上。'],
                ['三个空填完点「运行预览」：小智会检查初始 3 行是否都出来、序号对不对，再帮你点一次「上架新商品」，看第 4 件会不会自动出现。']
            ]
        }
    ]
};

/* ==================== p2-2 v-if / v-else · 商品在售状态 ==================== */
window.GUIDE_BASIC['p2-2'] = {
    title: 'v-if / v-else · 商品在售状态',
    subtitle: '先体会：售罄了还显示「在售」，状态需要按条件显示',
    codeTitle: 'index.html · 商品库存',
    chatPlaceholder: '有疑问随时问，例如：v-if 和 v-else 为什么要挨着写？',
    coachHint: '这一页用商品库存认识条件渲染：库存充足 / 仅剩少量 / 已售罄三种状态，用 v-if、v-else-if、v-else 按条件显示。',
    coachGreeting: '我是小智老师。这一页的商品不管有没有货，状态都一个样，肯定不行。我们要按库存条件显示不同的状态标签，先看效果图。',
    chips: [
        { q: 'v-if 和 v-else 是什么？', a: '按条件决定显不显示：条件为真显示 v-if 那一块，否则显示 v-else 那一块。两块必须紧挨着写，中间不能夹别的元素。' },
        { q: '三个条件怎么写？', a: 'v-if 判断库存 > 10 显示库存充足，v-else-if 判断库存 > 0 显示仅剩少量，v-else 兜底显示已售罄。按顺序判断，只命中一个。' },
        { q: 'v-if 和 v-show 有什么区别？', a: 'v-if 条件为假时元素直接不渲染；v-show 元素还在页面里，只是 display: none 隐藏起来。' },
        { q: '三个空分别怎么填？', a: '空①写 v-if="item.stock > 10"；空②写 v-else-if="item.stock > 0"；空③写 v-else。' }
    ],
    codeLines: [
        '<div id="app">',
        '  <h1 class="title">商品库存</h1>',
        '  <div class="card" v-for="item in goods" :key="item.id">',
        '    <p class="line">{{ item.name }}（库存 {{ item.stock }}）</p>',
        '    <p class="states">',
        '      <span class="state ok" [[0]]>库存充足</span>',
        '      <span class="state warn" [[1]]>仅剩少量</span>',
        '      <span class="state bad" [[2]]>已售罄</span>',
        '    </p>',
        '  </div>',
        '  <button class="btn" @click="lowerMouse">把鼠标卖到只剩 2 件</button>',
        '</div>',
        '',
        '<!-- setup 里的数据（已经写好） -->',
        "const goods = ref([{ id: 1, name: '无线鼠标', stock: 12 }, { id: 2, name: '机械键盘', stock: 3 }, { id: 3, name: '蓝牙耳机', stock: 0 }]);"
    ],
    holes: [
        { def: 'v-if="item.stock > 10"', placeholder: '库存大于 10 显示库存充足', width: '220px', tip: '空①样板：v-if="item.stock > 10"，库存大于 10 才显示这一块。' },
        { placeholder: '库存 1~10 显示仅剩少量', width: '230px', tip: '空②用 v-else-if="item.stock > 0"，放在 v-if 和 v-else 中间。' },
        { placeholder: '其余情况显示已售罄', width: '120px', tip: '空③用 v-else 兜底，不加条件，必须紧挨着前面的 v-else-if。' }
    ],
    buildPreview: function (holes) {
        const body = '<h1 class="title">商品库存</h1>' +
            '<div class="card" v-for="item in goods" :key="item.id">' +
            '<p class="line">{{ item.name }}（库存 {{ item.stock }}）</p>' +
            '<p class="states">' +
            '<span class="state ok" ' + holes[0] + '>库存充足</span>' +
            '<span class="state warn" ' + holes[1] + '>仅剩少量</span>' +
            '<span class="state bad" ' + holes[2] + '>已售罄</span>' +
            '</p>' +
            '</div>' +
            '<button class="btn" @click="lowerMouse">把鼠标卖到只剩 2 件</button>';
        const js = [
            'const { createApp, ref } = Vue;',
            'createApp({',
            '  setup: function () {',
            '    const goods = ref([',
            "      { id: 1, name: '无线鼠标', stock: 12 },",
            "      { id: 2, name: '机械键盘', stock: 3 },",
            "      { id: 3, name: '蓝牙耳机', stock: 0 }",
            '    ]);',
            '    function lowerMouse() { goods.value[0].stock = 2; }',
            '    return { goods, lowerMouse };',
            '  }',
            '}).mount("#app");'
        ].join('\n');
        const probe = [
            'function states() {',
            '  var ns = document.querySelectorAll(".state");',
            '  var arr = [];',
            '  for (var i = 0; i < ns.length; i++) { arr.push(ns[i].textContent.trim()); }',
            '  return arr;',
            '}',
            'var first = states();',
            'var btn = document.querySelector(".btn"); if (btn) btn.click();',
            'setTimeout(function () { send({ first: first, after: states() }); }, 180);'
        ].join('\n');
        return gbPage(body, js, probe);
    },
    judge: function (data) {
        const lines = [];
        let ok = true;
        const first = data.first || [];
        const after = data.after || [];
        if (first.length !== 3) {
            ok = false;
            lines.push('每个商品应该只显示一个状态标签，一共 3 个，现在有 ' + first.length + ' 个：检查 v-if / v-else-if / v-else 是不是紧挨着写在三个 span 上。');
        }
        if (first.length && first[0] !== '库存充足') {
            ok = false;
            lines.push('库存 12 应该显示「库存充足」：检查空①是否是 v-if="item.stock > 10"。');
        }
        if (first.length && first[1] !== '仅剩少量') {
            ok = false;
            lines.push('库存 3 应该显示「仅剩少量」：检查空②是否是 v-else-if="item.stock > 0"。');
        }
        if (first.length && first[2] !== '已售罄') {
            ok = false;
            lines.push('库存 0 应该显示「已售罄」：检查空③是不是 v-else，并且紧跟在 v-else-if 后面。');
        }
        if (ok && after.length && after[0] !== '仅剩少量') {
            ok = false;
            lines.push('点「把鼠标卖到只剩 2 件」后，第一张卡应该从「库存充足」变成「仅剩少量」：检查条件是不是写成了死数字，没有判断 item.stock。');
        }
        if (ok) lines.push('✓ 通过：12 件→库存充足、3 件→仅剩少量、0 件→已售罄，库存变化后状态自动切换。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！按条件显示不同内容用 **v-if / v-else-if / v-else**，它们必须紧挨着写，按顺序判断，只命中一个。',
        '如果只是想让元素藏起来、不销毁，可以用 v-show；新内容后面助学还会对比。',
        '去助学看看完整写法，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p2-2-before.svg',
            caption: '这是今天导学要做的商品库存：三个商品，有的货多、有的只剩几件、有的已经卖光。',
            paragraphs: [
                ['如果所有商品状态都写死成一个样，库存为 0 还显示「在售」就会闹笑话。', '右边的 setup 里已经准备好了三个商品的库存：12、3、0。'],
                ['我们要让状态标签按库存自动选一个显示出来。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p2-2-after.svg',
            caption: '目标效果：库存 12 显示「库存充足」，库存 3 显示「仅剩少量」，库存 0 显示「已售罄」。',
            paragraphs: [
                ['空①样板 `v-if="item.stock > 10"`：条件为真，这个 span 才渲染出来。', '空②用 `v-else-if="item.stock > 0"`，空③用 `v-else` 兜底。'],
                ['注意：v-if、v-else-if、v-else 必须**紧挨着写**在相邻的兄弟标签上，中间不能夹别的元素，否则后面几个条件会失效。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p2-2-after.svg',
            caption: '再看动态效果：库存从 12 改成 2，第一张卡的状态会从「库存充足」自动变成「仅剩少量」。',
            paragraphs: [
                ['条件里用的是 `item.stock`，库存数据一变，Vue 会重新判断条件，自动换掉显示的那一块。', '如果直接把数字写死，库存变了页面当然不会跟着变。'],
                ['三个空填完点「运行预览」：小智会检查三张卡的状态对不对，还会帮你点一次「把鼠标卖到只剩 2 件」，看第一张卡会不会自动换标签。']
            ]
        }
    ]
};

/* ==================== p2-3 v-model · 搜索与分类筛选 ==================== */
window.GUIDE_BASIC['p2-3'] = {
    title: 'v-model · 搜索与分类筛选',
    subtitle: '先体会：输入框里打字，列表纹丝不动',
    codeTitle: 'index.html · 商品搜索',
    chatPlaceholder: '有疑问随时问，例如：v-model 和 :value 有什么区别？',
    coachHint: '这一页用商品搜索认识 v-model：输入框、下拉框和脚本数据双向同步，再让列表按关键词和分类筛选。',
    coachGreeting: '我是小智老师。搜索框现在只能看不能用——输入框和下拉框还没和数据连起来。这一页我们用 v-model 把它们连上，列表就会跟着筛选。',
    chips: [
        { q: 'v-model 做了什么？', a: '一件事管两头：用户在输入框里打字，脚本里的变量自动更新；脚本里改变量，输入框里的内容也会跟着变。这就是双向绑定。' },
        { q: '为什么筛选列表用函数而不是计算属性？', a: '计算属性是下一章的内容。现在先用 setup 里的普通函数返回筛选后的数组，v-for 调用它也能正常筛选；学过计算属性后再升级。' },
        { q: '下拉框也能用 v-model 吗？', a: '可以。select 上写 v-model="category"，选中的 option 的 value 会同步到 category 变量里。' },
        { q: '三个空分别怎么填？', a: '空①搜索框写 v-model="keyword"；空②下拉框写 v-model="category"；空③列表 li 写 v-for="item in filterGoods()" :key="item.id"。' }
    ],
    codeLines: [
        '<div id="app">',
        '  <h1 class="title">商品搜索</h1>',
        '  <div class="bar">',
        '    <input class="search" [[0]] placeholder="输入关键词搜索">',
        '    <select class="cate" [[1]]>',
        '      <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>',
        '    </select>',
        '  </div>',
        '  <ul class="goods">',
        '    <li class="good" [[2]]>',
        '      <span class="gname">{{ item.name }}</span>',
        '      <span class="cat">{{ item.cat }}</span>',
        '    </li>',
        '  </ul>',
        '  <p class="empty" v-if="filterGoods().length === 0">没有找到商品</p>',
        '</div>',
        '',
        '<!-- setup 里的数据（已经写好） -->',
        "const keyword = ref('');",
        "const category = ref('全部');",
        "const goods = ref([{ id: 1, name: '苹果', cat: '水果' }, ...]);",
        'function filterGoods() { /* 按关键词和分类过滤后返回数组 */ }'
    ],
    holes: [
        { def: 'v-model="keyword"', placeholder: '把搜索框内容同步到 keyword', width: '200px', tip: '空①样板：v-model="keyword"，用户打字时 keyword 自动更新。' },
        { placeholder: '把下拉框选中项同步到 category', width: '210px', tip: '空②：下拉框用 v-model="category"。' },
        { placeholder: '列表按筛选结果循环生成', width: '300px', tip: '空③：v-for="item in filterGoods()" :key="item.id"，注意函数名后面有一对括号。' }
    ],
    buildPreview: function (holes) {
        const body = '<h1 class="title">商品搜索</h1>' +
            '<div class="bar">' +
            '<input class="search" ' + holes[0] + ' placeholder="输入关键词搜索">' +
            '<select class="cate" ' + holes[1] + '>' +
            '<option v-for="c in categories" :key="c" :value="c">{{ c }}</option>' +
            '</select>' +
            '</div>' +
            '<ul class="goods">' +
            '<li class="good" ' + holes[2] + '>' +
            '<span class="gname">{{ item.name }}</span>' +
            '<span class="cat">{{ item.cat }}</span>' +
            '</li>' +
            '</ul>' +
            '<p class="empty" v-if="filterGoods().length === 0">没有找到商品</p>';
        const js = [
            'const { createApp, ref } = Vue;',
            'createApp({',
            '  setup: function () {',
            "    const keyword = ref('');",
            "    const category = ref('全部');",
            "    const categories = ref(['全部', '水果', '图书', '文具']);",
            '    const goods = ref([',
            "      { id: 1, name: '苹果', cat: '水果' },",
            "      { id: 2, name: '香蕉', cat: '水果' },",
            "      { id: 3, name: '数学练习册', cat: '图书' },",
            "      { id: 4, name: '中性笔', cat: '文具' }",
            '    ]);',
            '    function filterGoods() {',
            '      const out = [];',
            '      for (let i = 0; i < goods.value.length; i++) {',
            '        const item = goods.value[i];',
            "        const okKey = keyword.value === '' || item.name.indexOf(keyword.value) !== -1;",
            "        const okCat = category.value === '全部' || item.cat === category.value;",
            '        if (okKey && okCat) { out.push(item); }',
            '      }',
            '      return out;',
            '    }',
            '    return { keyword, category, categories, goods, filterGoods };',
            '  }',
            '}).mount("#app");'
        ].join('\n');
        const probe = [
            'function info() {',
            '  var ns = document.querySelectorAll(".good .gname");',
            '  var arr = [];',
            '  for (var i = 0; i < ns.length; i++) { arr.push(ns[i].textContent.trim()); }',
            '  return arr;',
            '}',
            'var first = info();',
            'var inp = document.querySelector(".search");',
            'inp.value = "苹果"; inp.dispatchEvent(new Event("input"));',
            'setTimeout(function () {',
            '  var afterKey = info();',
            '  inp.value = ""; inp.dispatchEvent(new Event("input"));',
            '  var sel = document.querySelector(".cate"); sel.value = "图书"; sel.dispatchEvent(new Event("change"));',
            '  setTimeout(function () {',
            '    var afterCat = info();',
            '    send({ first: first, afterKey: afterKey, afterCat: afterCat });',
            '  }, 180);',
            '}, 180);'
        ].join('\n');
        return gbPage(body, js, probe);
    },
    judge: function (data) {
        const lines = [];
        let ok = true;
        const first = data.first || [];
        const afterKey = data.afterKey || [];
        const afterCat = data.afterCat || [];
        if (first.length !== 4) {
            ok = false;
            lines.push('初始应该显示 4 件商品，现在有 ' + first.length + ' 件：检查空③是不是写了 v-for="item in filterGoods()" :key="item.id"。');
        }
        if (ok && (afterKey.length !== 1 || afterKey[0] !== '苹果')) {
            ok = false;
            lines.push('在搜索框输入「苹果」后应该只剩苹果 1 项：检查空①是不是写了 v-model="keyword"，以及空③有没有真的调用 filterGoods()。');
        }
        if (ok && (afterCat.length !== 1 || afterCat[0] !== '数学练习册')) {
            ok = false;
            lines.push('清空搜索、分类选「图书」后应该只剩「数学练习册」：检查空②下拉框是否写了 v-model="category"。');
        }
        if (ok) lines.push('✓ 通过：输入关键词只剩苹果，切到图书只剩数学练习册——输入框、下拉框和列表已经联动起来。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！**v-model 把表单控件和脚本数据连成双向**：输入框 / 下拉框一变，变量跟着变；变量一变，控件也跟着显示。',
        '列表按条件筛选，现阶段用 setup 里的函数 `filterGoods()` 返回新数组，`v-for` 调用它就能渲染筛选结果。',
        '去助学看完整写法，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p2-3-before.svg',
            caption: '这是今天导学要做的商品搜索：输入框和下拉框摆好了，但输入内容列表完全不动。',
            paragraphs: [
                ['现在输入框、下拉框只是「摆设」：用户在页面里输入，脚本里的数据根本不知道。', '右边的 setup 已经准备好 `keyword`、`category`、`goods` 和一个筛选函数 `filterGoods()`。'],
                ['第一件事：用 **v-model** 把控件和变量连起来。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p2-3-after.svg',
            caption: '目标效果：输入「苹果」只剩苹果，切到「图书」只剩数学练习册，没匹配的显示「没有找到商品」。',
            paragraphs: [
                ['空①样板 `v-model="keyword"`：搜索框里打的字会自动同步到 `keyword`。', '空②下拉框同理，写 `v-model="category"`，选中的分类会自动存进 `category`。'],
                ['v-model 是双向的：你在窗口里改输入，变量跟着变；变量改了，输入框里显示的字也变。这一点和普通 `:value` 不一样。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p2-3-after.svg',
            caption: '最后一步：列表不再写死，而是交给 filterGoods() 按关键词 + 分类筛出结果再循环。',
            paragraphs: [
                ['空③写 `v-for="item in filterGoods()" :key="item.id"`：函数每返回一个新数组，v-for 就按它渲染。', '因为模板里用到了 `keyword`、`category`，它们一变函数结果就会重算，列表自动跟着更新。'],
                ['三个空填完点「运行预览」：小智会模拟在搜索框输入「苹果」、再把分类切到「图书」，按真实筛选结果告诉你哪一格还需要改。']
            ]
        }
    ]
};

/* ==================== p5-1 Node 数据接口 · 活动报名接口 ==================== */
window.GUIDE_BASIC['p5-1'] = {
    title: 'Node 数据接口 · 活动报名接口',
    subtitle: '先体会：报名数据放在本地文件里，浏览器页面读不到',
    codeTitle: 'server.js · 拾光校园活动报名接口',
    chatPlaceholder: '有疑问随时问，例如：require 和 import 有什么区别？',
    coachHint: '这一页用「拾光校园」活动报名数据接口认识 Node：用 module.exports 导出、require 导入，读 JSON 文件并通过本地接口返回 JSON。',
    coachGreeting: '我是小智老师。这一页先看「拾光校园」活动报名页的麻烦：报名数据明明存在本地文件里，页面却读不到。跟着步骤把后台接口搭起来，运行预览看终端输出和接口响应。',
    chips: [
        { q: 'Node 是什么？和浏览器里的 JS 有什么区别？', a: 'Node 是让 JS 脱离浏览器、直接在电脑上运行的环境。浏览器里的 JS 能操作页面 DOM；Node 能读写文件（fs）、开本地服务（http），但没有页面 DOM。' },
        { q: 'module.exports 和 require 怎么配合？', a: "module.exports 把文件里的函数/数据导出，别的文件用 require('./signups.js') 导入，它们是一对 CommonJS 的导出与导入写法。" },
        { q: '为什么接口要设置 Content-Type？', a: '告诉浏览器「我返回的是 JSON 字符串」，要写 Content-Type: application/json；字段名写错，浏览器和前端代码可能把响应当成普通文本。' },
        { q: '四个空分别怎么填？', a: "空① module.exports；空② require；空③ Content-Type；空④ JSON.stringify(readSignups())。" }
    ],
    codeLines: [
        '// data/signups.js · 报名数据模块（读取 data/signups.json）',
        "const fs = require('fs');",
        'function readSignups() {',
        "  const raw = fs.readFileSync('./data/signups.json', 'utf-8');",
        '  return JSON.parse(raw);',
        '}',
        '[[0]] = { readSignups };            // 空① 把 readSignups 导出给别的文件用',
        '',
        '// server.js · 本地接口',
        "const http = require('http');",
        "const { readSignups } = [[1]]('./signups.js');   // 空② 导入报名数据模块",
        'const server = http.createServer((req, res) => {',
        "  res.writeHead(200, { '[[2]]': 'application/json; charset=utf-8' });  // 空③ 响应头字段名",
        '  res.end([[3]]);                  // 空④ 把报名数组转成 JSON 文本返回',
        '});',
        "server.listen(3000, () => console.log('拾光校园 · 报名接口已启动：http://localhost:3000'));"
    ],
    holes: [
        { def: 'module.exports', placeholder: '导出报名模块', width: '170px', tip: '空①样板：CommonJS 里导出用 module.exports，后面已经跟着 = { readSignups }。' },
        { placeholder: '导入报名模块的方法', width: '120px', tip: "空②：CommonJS 导入用 require，后面括号里已经写好了 './signups.js'。" },
        { placeholder: '响应头字段名', width: '160px', tip: "空③：告诉浏览器返回的是 JSON，字段名写 Content-Type（不要带引号，代码里已有一对引号）。" },
        { placeholder: '把报名数组转成 JSON 字符串', width: '270px', tip: '空④：res.end 只能发字符串，先 JSON.stringify(readSignups()) 转成 JSON 文本。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const expOk = gbTight(h[0]) === 'module.exports';
        const reqOk = gbTight(h[1]) === 'require';
        const ctRaw = gbTrim(h[2]);
        const ctOk = ctRaw.toLowerCase() === 'content-type';
        const bodyRaw = gbTrim(h[3]);
        const bodyOk = /^JSON\.stringify\(\s*readSignups\(\)\s*\)$/.test(gbSquash(bodyRaw));

        let term = '';
        term += '<div class="cmd">$ node server.js</div>';
        if (!expOk) {
            if (/export\s+default|export\s*\{/.test(h[0])) {
                term += '<div class="err">SyntaxError: Unexpected token \'export\'（CommonJS 模块里要写 module.exports）</div>';
            } else if (gbTight(h[0]) === 'exports') {
                term += '<div class="err">TypeError: Cannot set properties of undefined (setting \'readSignups\')（这里要写完整的 module.exports）</div>';
            } else {
                term += '<div class="err">ReferenceError: 报名模块没有正确导出（检查空①）</div>';
            }
            term += '<div class="dim">→ 服务没有启动起来</div>';
        } else if (!reqOk) {
            if (/import/.test(h[1])) {
                term += '<div class="err">SyntaxError: Cannot use import statement outside a module（CommonJS 用 require）</div>';
            } else {
                term += '<div class="err">TypeError: ' + gbAttr(h[1] || '（空）') + ' is not a function（导入模块要用 require）</div>';
            }
            term += '<div class="dim">→ 服务没有启动起来</div>';
        } else {
            term += '<div class="ok">拾光校园 · 报名接口已启动：http://localhost:3000</div>';
            term += '<div class="cmd">$ curl -i http://localhost:3000/api/signups</div>';
            term += '<div class="dim">HTTP/1.1 200 OK</div>';
            if (ctOk) {
                term += '<div>Content-Type: application/json; charset=utf-8</div>';
            } else {
                term += '<div class="err">Content-Type: 未设置（你写的是 ' + gbAttr(ctRaw || '（空）') + '）</div>';
            }
            if (bodyOk) {
                term += '<div>{ "list": [ { "name": "林小满", ... }, { "name": "陈知夏", ... } ] }</div>';
            } else if (/JSON\.stringify/.test(bodyRaw) && !/readSignups\s*\(/.test(bodyRaw)) {
                term += '<div class="err">响应体：undefined（JSON.stringify(readSignups) 少了括号，拿到的是函数本身）</div>';
            } else if (/JSON\.stringify/.test(bodyRaw)) {
                term += '<div class="err">响应体：[object Object] 或空（检查空④的括号和参数）</div>';
            } else {
                term += '<div class="err">TypeError [ERR_INVALID_ARG_TYPE]: The "chunk" argument must be of type string...（res.end 不能直接发对象）</div>';
            }
        }

        const pass = expOk && reqOk && ctOk && bodyOk;
        let page = '';
        if (pass) {
            page = '<div class="kv">共 <b class="signup-count">2</b> 条报名记录</div>' +
                '<div class="dish signup-item"><span>林小满 · 校园读书节</span><span class="price">已签到</span></div>' +
                '<div class="dish signup-item"><span>陈知夏 · 迎新志愿行</span><span class="price">待签到</span></div>';
        } else {
            page = '<div class="empty">报名数据加载失败：接口没有返回可用的 JSON 报名数组</div>';
        }
        const statusText = !expOk || !reqOk ? '服务未启动' : (ctOk && bodyOk ? '200 OK · application/json' : '接口返回异常');
        const body = '<div class="term">' + term + '</div>' +
            '<div class="mock">' +
            '<div class="mock-head"><span>拾光校园 · 活动报名页</span><span class="tag api-status">' + statusText + '</span></div>' +
            page +
            '</div>';
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  var term = document.querySelector(".term");',
            '  var items = document.querySelectorAll(".signup-item");',
            '  var names = []; for (var i = 0; i < items.length; i++) { names.push(items[i].textContent.trim()); }',
            '  send({ term: term ? term.textContent : "", status: txt(".api-status"), count: txt(".signup-count"), names: names });',
            '})();'
        ].join('\n');
        return gbPage(body, '/* 项目五预览：终端与接口响应为模拟结果，probe 读取 DOM 上报 */', probe);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const t0 = gbTight(h[0]);
        if (t0 !== 'module.exports') {
            ok = false;
            if (/^export/.test(t0)) {
                lines.push('空①写成了 ES Module 的 export 写法：CommonJS 模块里导出用 module.exports（样板已给，直接照抄）。');
            } else if (t0 === 'exports') {
                lines.push('空①只写了 exports：整行是 `[[0]] = { readSignups }`，要写完整的 module.exports。');
            } else {
                lines.push('空①导出不对：这里要写 module.exports，后面已经有 = { readSignups }。');
            }
        }
        const t1 = gbTight(h[1]);
        if (t1 !== 'require') {
            ok = false;
            if (/import|from/.test(t1)) {
                lines.push('空②写成了 import：CommonJS 模块导入用 require，后面括号里已经写好了 ./signups.js。');
            } else {
                lines.push('空②导入模块要用 require，对照上面 data/signups.js 里读文件的 require(\'fs\') 写法。');
            }
        }
        const ctRaw = gbTrim(h[2]);
        if (ctRaw.toLowerCase() !== 'content-type') {
            ok = false;
            if (/^['"].*['"]$/.test(ctRaw)) {
                lines.push('空③多写了引号：代码里该位置外层已经有一对引号了，只要填 Content-Type。');
            } else if (ctRaw === '') {
                lines.push('空③还没填：响应头字段名要写 Content-Type。');
            } else {
                lines.push('空③响应头字段名写错了（你填的是 ' + ctRaw + '）：标准字段名是 Content-Type，大小写不敏感。');
            }
        }
        const t3 = gbSquash(h[3]);
        const bodyOk = /^JSON\.stringify\(\s*readSignups\(\)\s*\)$/.test(t3);
        if (!bodyOk) {
            ok = false;
            if (!/JSON\.stringify/.test(t3)) {
                lines.push('空④没有把数组转成字符串：res.end 不能直接发对象，要写 JSON.stringify(readSignups())。');
            } else if (!/readSignups\s*\(/.test(t3)) {
                lines.push('空④的 readSignups 少了括号：JSON.stringify(readSignups()) 才会把返回的数组转成 JSON 文本。');
            } else {
                lines.push('空④写法不太对：应该是 JSON.stringify(readSignups())。');
            }
        }
        if (ok) {
            const count = String(d.count || '');
            const names = (d.names || []).join(' ');
            if (count !== '2' || names.indexOf('林小满') === -1) {
                ok = false;
                lines.push('空位看着没错，但预览里报名页没拿到 2 条数据：检查终端输出和接口状态（当前状态：' + (d.status || '空') + '）。');
            } else if (String(d.status).indexOf('application/json') === -1) {
                ok = false;
                lines.push('报名列表出来了，但接口状态提示不是 application/json：检查空③的响应头是否真的生效。');
            }
        } else if (String(d.term || '').indexOf('SyntaxError') !== -1 && t0 === 'module.exports' && t1 === 'require') {
            lines.push('终端里出现了语法错误，但你填的空①空②是对的：重点检查空③、空④的写法。');
        }
        if (ok) lines.push('✓ 通过：module.exports 导出 → require 导入 → 读到 signups.json → 设置 Content-Type 并返回 JSON，页面拿到 2 条报名记录。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！Node 让 JS 可以在电脑上读文件、开接口：**CommonJS 用 module.exports 导出，用 require 导入**。',
        '接口返回 JSON 要设置 `Content-Type: application/json`，对象要先 `JSON.stringify(...)` 转成字符串再 `res.end`。',
        '去助学把 Node 接口的完整写法走一遍，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p5-1-before.svg',
            caption: '这是「拾光校园」活动报名页：报名数据在本地 signups.json 里，页面现在只能显示「暂无报名数据」。',
            paragraphs: [
                ['先看效果图：报名表存在电脑里的文件里，但浏览器里的页面没有读写文件的权限，直接打开页面拿不到数据。', '要把这份数据变成页面能用的接口，需要在后台把文件读出来，再通过一个地址返回给页面。'],
                ['右边代码卡里已经写好了读文件的 `readSignups()`，等会儿我们让一个能直接在电脑上运行 JS 的环境把它跑起来。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p5-1-after.svg',
            caption: '目标效果：终端启动服务后，访问 /api/signups 拿到报名 JSON，报名页显示 2 条记录。',
            paragraphs: [
                ['空①的样板 `module.exports = { readSignups }`：一个文件里的函数要让别的文件用，要先**导出**。在 **Node** 的 CommonJS 模块里，导出写 `module.exports`；别的文件用 `require` 把它**导入**进来。', 'Node 和浏览器的 JS 语法一样，区别是它多了读写文件（`fs`）、开本地服务（`http`）这些能力，所以能读到 `signups.json`。'],
                ['空②写 `require`，把同目录的 `signups.js` 导进来；这两个空填好，`node server.js` 就能把接口跑起来。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p5-1-after.svg',
            caption: '再看接口响应：响应头说明返回的是 JSON，响应体是转成字符串的报名数组，页面就能渲染出报名列表。',
            paragraphs: [
                ['空③填 `Content-Type`：`res.writeHead` 的第二个参数是响应头，告诉浏览器「这次返回的是 `application/json`」；字段名写错，浏览器就不按 JSON 解析。', '空④填 `JSON.stringify(readSignups())`：`res.end` 只能发字符串，数组要先转成 JSON 文本。'],
                ['四个空填好后点「运行预览」：预览会模拟 `node server.js` 和 `curl /api/signups`，按真实终端输出和接口响应告诉你哪一格还需要改。']
            ]
        }
    ]
};

/* ==================== p5-2 Vue CLI 工程 · 活动报名页面 ==================== */
window.GUIDE_BASIC['p5-2'] = {
    title: 'Vue CLI 工程 · 活动报名页面',
    subtitle: '先体会：一个页面一个 HTML，越写越乱',
    codeTitle: 'package.json / main.js / App.vue · 活动报名工程',
    chatPlaceholder: '有疑问随时问，例如：单文件组件和写在 HTML 里有什么区别？',
    coachHint: '这一页用「拾光校园」活动报名工程认识 Vue CLI 与单文件组件：npm run serve 启动、main.js 挂载、App.vue 的 template / script / style 三段。',
    coachGreeting: '我是小智老师。这一页的报名页以前是一堆手写 HTML 堆在一起，越写越乱。我们先看效果图，再把它搬进一个规范的工程里：用命令行启动、用 .vue 文件写页面。',
    chips: [
        { q: 'npm run serve 和 npm run build 有什么区别？', a: 'serve 启动本地开发服务器（带热更新，改代码页面自动刷新），用来边写边看；build 把项目打包成 dist 静态文件，用来上线部署。' },
        { q: '单文件组件（SFC）是什么？', a: '一个 .vue 文件里同时写 <template> 结构、<script> 逻辑、<style> 样式，三段各管一件事，比把 HTML / JS / CSS 全堆在一个页面里清楚得多。' },
        { q: 'main.js 里的 createApp(App).mount("#app") 做了什么？', a: 'createApp(App) 用根组件 App 创建应用实例，.mount("#app") 把它挂到 index.html 的 <div id="app"> 上，页面才真正渲染出来。' },
        { q: '四个空分别怎么填？', a: "空① serve；空② './App.vue'；空③ createApp(App).mount('#app')；空④ {{ activityName }}。" }
    ],
    codeLines: [
        '// package.json · 工程命令',
        '"scripts": {',
        '  "[[0]]": "vue-cli-service serve",     // 空① 本地开发预览命令',
        '  "build": "vue-cli-service build"',
        '}',
        '',
        '// src/main.js · 入口文件',
        "import { createApp } from 'vue'",
        'import App from [[1]]                  // 空② 导入同目录的单文件组件',
        '[[2]]                                  // 空③ 创建应用并挂载到 #app',
        '',
        '<!-- src/App.vue · 单文件组件：template + script + style 三段 -->',
        '<template>',
        '  <div class="page">',
        '    <h1>[[3]]</h1>                     <!-- 空④ 显示 data 里的 activityName -->',
        '    <p class="sub">本周活动：校园读书节</p>',
        '  </div>',
        '</template>',
        '<script>',
        "export default { data() { return { activityName: '拾光校园 · 活动报名' } } }",
        '</script>',
        '<style scoped>',
        'h1 { color: #3E8F83; }',
        '</style>'
    ],
    holes: [
        { def: 'serve', placeholder: '本地开发预览命令', width: '120px', tip: '空①样板：开发预览用 npm run serve，只填键名 serve（不要带引号）。' },
        { placeholder: '导入 App.vue 的路径', width: '180px', tip: "空②：import App from './App.vue'，路径是字符串，要带引号。" },
        { placeholder: '创建应用并挂载到 #app', width: '300px', tip: "空③：Vue 3 写法 createApp(App).mount('#app')，选择器 #app 的 # 不能少。" },
        { placeholder: '显示活动名称', width: '200px', tip: '空④：用双大括号 {{ activityName }} 把 data 里的值显示到模板。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const sKey = gbTight(h[0]);
        const scriptOk = sKey === 'serve';
        const scriptBuild = sKey === 'build';
        const impRaw = gbTrim(h[1]);
        const impQuoted = /^['"].*['"]$/.test(impRaw);
        const impVal = gbUnquote(impRaw);
        const impOk = impQuoted && (impVal === './App.vue' || impVal === './App');
        const mountTight = gbTight(h[2]);
        const mountOk = /^createApp\(App\)\.mount\(['"]#app['"]\)$/.test(mountTight);
        const tplRaw = gbTrim(h[3]);
        const tplOk = /^\{\{\s*activityName\s*\}\}$/.test(tplRaw);

        let term = '';
        term += '<div class="cmd">$ npm run ' + gbAttr(h[0] || '（空）') + '</div>';
        let mockState = '';
        let page = '';
        if (scriptOk) {
            term += '<div class="ok"> INFO  Starting development server...</div>';
            term += '<div class="ok"> DONE  Compiled successfully in 1280ms</div>';
            term += '<div>  App running at:</div>';
            term += '<div>  - Local:   http://localhost:8080/</div>';
        } else if (scriptBuild) {
            term += '<div class="ok"> DONE  Build complete. The dist directory is ready to be served.</div>';
            term += '<div class="dim">→ 这是打包命令，没有启动本地开发服务器</div>';
            mockState = '已打包，未启动';
            page = '<div class="empty">npm run build 只负责打包成 dist，浏览器这里打不开实时开发预览；本地预览请用 npm run serve。</div>';
        } else {
            term += '<div class="err">npm ERR! Missing script: "' + gbAttr(h[0] || '') + '"</div>';
            term += '<div class="dim">→ 工程没有启动起来</div>';
            mockState = '命令不存在';
            page = '<div class="empty">scripts 里没有这个命令，工程没有启动。</div>';
        }

        if (scriptOk) {
            if (!impOk) {
                mockState = '编译失败';
                let detail = '';
                if (!impQuoted) detail = "Module not found: Error: Can't resolve '" + impRaw + "'（import 的路径是字符串，要加引号）";
                else detail = "Module not found: Error: Can't resolve '" + impVal + "'（App.vue 在同目录，路径写 './App.vue'）";
                page = '<div class="empty">Failed to compile.</div><div class="mock-err">' + gbAttr(detail) + '</div>';
            } else if (!mountOk) {
                mockState = '运行出错';
                let detail = '';
                if (/^app\.mount/.test(mountTight)) detail = 'ReferenceError: app is not defined（还没用 createApp(App) 创建应用实例）';
                else if (/mount\(\s*['"]?app['"]?\s*\)/.test(mountTight)) detail = 'Failed to mount app: mount target selector "app" returned null.（选择器少了 #）';
                else if (/new\s*Vue/.test(mountTight)) detail = 'TypeError: createApp 才是 Vue 3 的入口，new Vue 是 Vue 2 写法';
                else detail = 'src/main.js 运行出错：应用没有挂载成功（检查空③写法）';
                page = '<div class="empty">页面空白：应用没有挂载成功</div><div class="mock-err">' + gbAttr(detail) + '</div>';
            } else {
                let title = '拾光校园 · 活动报名';
                if (!tplOk) {
                    if (/^\{\{/.test(tplRaw)) title = '';
                    else title = tplRaw;
                }
                mockState = 'http://localhost:8080';
                page = '<h1 class="page-title" style="color:#3E8F83;font-size:19px;font-weight:800">' + gbAttr(title) + '</h1>' +
                    '<p class="sub page-sub">本周活动：校园读书节</p>' +
                    (tplOk ? '' : '<div class="mock-err">标题显示不对：检查空④是不是 {{ activityName }}</div>');
            }
        }

        const body = '<div class="term">' + term + '</div>' +
            '<div class="mock">' +
            '<div class="mock-head"><span>浏览器预览 · 活动报名页</span><span class="tag mock-state">' + gbAttr(mockState) + '</span></div>' +
            page +
            '</div>';
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  var term = document.querySelector(".term");',
            '  send({ term: term ? term.textContent : "", state: txt(".mock-state"), title: txt(".page-title"), sub: txt(".page-sub") });',
            '})();'
        ].join('\n');
        return gbPage(body, '/* 项目五预览：终端与浏览器页面为模拟结果，probe 读取 DOM 上报 */', probe);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const sKey = gbTight(h[0]);
        if (sKey !== 'serve') {
            ok = false;
            if (sKey === 'build') {
                lines.push('空①填的是 build：build 是打包上线用的；本地开发预览要写 serve（对应 vue-cli-service serve），命令才是 npm run serve。');
            } else if (/^['"].*['"]$/.test(gbTrim(h[0]))) {
                lines.push('空①不要带引号：代码里键名位置已经有一对引号了，只填 serve。');
            } else {
                lines.push('空①命令名不对（你填的是 ' + (h[0] || '空') + '）：package.json 里的 scripts 键名要写 serve。');
            }
        }
        const impRaw = gbTrim(h[1]);
        const impQuoted = /^['"].*['"]$/.test(impRaw);
        const impVal = gbUnquote(impRaw);
        if (!impQuoted || (impVal !== './App.vue' && impVal !== './App')) {
            ok = false;
            if (!impQuoted) {
                lines.push("空② import 的路径是字符串，要加引号：'./App.vue'。");
            } else if (impVal === 'App.vue' || impVal === 'App') {
                lines.push("空②路径少了相对路径前缀：App.vue 和 main.js 都在 src 目录，要写 './App.vue'。");
            } else {
                lines.push("空②导入路径不对（你填的是 " + impVal + "）：同目录的 App.vue 要写成 './App.vue'。");
            }
        }
        const mountTight = gbTight(h[2]);
        if (!/^createApp\(App\)\.mount\(['"]#app['"]\)$/.test(mountTight)) {
            ok = false;
            if (/^app\.mount/.test(mountTight)) {
                lines.push('空③还没创建应用实例：要先 createApp(App)，再 .mount(\'#app\')。');
            } else if (/mount\(\s*['"]?app['"]?\s*\)/.test(mountTight)) {
                lines.push("空③挂载选择器不对：index.html 里的容器是 id=\"app\"，选择器要写 '#app'，# 不能少。");
            } else if (/new\s*Vue/.test(mountTight)) {
                lines.push('空③用了 new Vue 的写法：Vue 3 的入口是 createApp(App).mount(\'#app\')。');
            } else {
                lines.push("空③写法不对：应该是 createApp(App).mount('#app')。");
            }
        }
        const tplRaw = gbTrim(h[3]);
        if (!/^\{\{\s*activityName\s*\}\}$/.test(tplRaw)) {
            ok = false;
            if (!/\{\{/.test(tplRaw)) {
                lines.push('空④没有用双大括号：只写变量名会原样显示文字，要用 {{ activityName }} 插值。');
            } else if (!/activityName/.test(tplRaw)) {
                lines.push('空④变量名不对：App.vue 的 data 里叫 activityName，用 {{ activityName }} 显示。');
            } else {
                lines.push('空④双大括号写法不完整：应该是 {{ activityName }}（两边各两个大括号）。');
            }
        }
        if (ok) {
            if (String(d.title).indexOf('拾光校园 · 活动报名') === -1) {
                ok = false;
                lines.push('空位看着没错，但页面标题没渲染出来（当前标题：' + (d.title || '空') + '）：检查 main.js 是否真的挂载成功，预览状态 ' + (d.state || '') + '。');
            } else if (String(d.state).indexOf('localhost:8080') === -1) {
                ok = false;
                lines.push('页面出来了，但开发服务器状态不对：确认 scripts 里 serve 命令对应 vue-cli-service serve（npm run serve）。');
            }
        } else if (String(d.term || '').indexOf('DONE  Compiled successfully') !== -1 && sKey === 'serve' && impQuoted && impVal.indexOf('App.vue') !== -1) {
            lines.push('终端编译是成功的，问题出在具体那几个空：按上面提示改完再点「运行预览」。');
        }
        if (ok) lines.push('✓ 通过：npm run serve 编译成功，main.js 导入 App.vue 并挂载到 #app，单文件组件里 data 的 activityName 正确显示在页面上。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！工程三件事：**scripts 里配命令（npm run serve / build）、main.js 用 createApp(App).mount(\'#app\') 挂载、页面写成 .vue 单文件组件**。',
        '单文件组件把 `<template>` 结构、`<script>` 逻辑、`<style>` 样式放在同一个文件里；模板里用双大括号显示 data 里的值。',
        '去助学看 Vue CLI 工程的完整结构，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p5-2-before.svg',
            caption: '这是以前的活动报名页：一个 HTML 里直接引 vue.global.js，模板、脚本、样式全堆在一起。',
            paragraphs: [
                ['先看效果图：页面能跑，但结构、逻辑、样式都挤在一个 HTML 里；再做「签到页」「我的报名」又得复制一份，改一个公共样式要翻好几个文件。', '而且没有本地开发服务器，改完只能手动刷新，页面多了也没法统一打包上线。'],
                ['右边代码卡是搬进工程后的样子：用命令行创建项目，入口 `main.js` 负责挂载，页面写成 `.vue` 单文件。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p5-2-after.svg',
            caption: '目标效果：终端运行开发命令，脚手架启动本地服务并编译成功，浏览器打开 8080 就能看到活动报名页。',
            paragraphs: [
                ['空①的样板 `serve` 写在 package.json 的 scripts 里，对应 `vue-cli-service serve`：以后敲 `npm run serve` 就启动带热更新的本地开发服务器。', '另一个 `build` 对应打包上线，别混用。'],
                ['空②在 `main.js` 里把同目录的 `App.vue` 导入进来：`import App from \'./App.vue\'`，路径是字符串，要带引号。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p5-2-after.svg',
            caption: '再看 App.vue：template 写页面结构、script 写数据、style 写样式，三段在同一个文件里。',
            paragraphs: [
                ['空③用 `createApp(App).mount(\'#app\')` 创建应用并挂到 index.html 的 `#app` 上；空④用双大括号把 script 里的 `activityName` 插到 `<h1>` 里。', '模板、数据、样式都在一个 `.vue` 文件里，这就是**单文件组件**。'],
                ['四个空填完点「运行预览」：预览会按你填的命令和代码模拟终端日志与页面结果，哪个空有问题就按反馈改。']
            ]
        }
    ]
};

/* ==================== p5-3 Vite 工程迁移 · 活动报名构建 ==================== */
window.GUIDE_BASIC['p5-3'] = {
    title: 'Vite 工程迁移 · 活动报名构建',
    subtitle: '先体会：老脚手架启动慢、配置重，改一行等半天',
    codeTitle: 'package.json / vite.config.js / App.vue · Vite 迁移',
    chatPlaceholder: '有疑问随时问，例如：为什么 process.env 读不到自定义变量？',
    coachHint: '这一页把活动报名工程迁移到 Vite：认识 defineConfig、@vitejs/plugin-vue、dev / build 脚本，以及 import.meta.env.VITE_ 环境变量。',
    coachGreeting: '我是小智老师。这一页我们把活动报名工程换一套更快的构建方式：先看启动和打包的速度对比，再把配置和环境变量填上，运行预览看终端输出和页面标题。',
    chips: [
        { q: 'Vite 比 Vue CLI 快在哪里？', a: '开发时 Vite 不先打包整个项目，而是按浏览器请求按需编译，冷启动通常几百毫秒；Vue CLI 基于 webpack，要先打包再启动，项目越大越慢。' },
        { q: 'vite.config.js 里的 defineConfig 和 vue() 插件各做什么？', a: 'defineConfig 提供配置类型提示和更安全的默认值；@vitejs/plugin-vue 插件让 Vite 认识 .vue 单文件组件，不写它 .vue 文件会解析失败。' },
        { q: '为什么 import.meta.env.VITE_APP_TITLE 有值，process.env.VITE_APP_TITLE 是 undefined？', a: 'Vite 只把 .env 里以 VITE_ 开头的变量通过 import.meta.env 暴露给浏览器代码；process.env 是 Node 里的对象，浏览器端代码读不到。' },
        { q: '四个空分别怎么填？', a: "空① dev；空② defineConfig；空③ [vue()]；空④ import.meta.env.VITE_APP_TITLE。" }
    ],
    codeLines: [
        '// package.json · 迁移到 Vite 后的命令',
        '"scripts": {',
        '  "[[0]]": "vite",                    // 空① 本地开发预览命令',
        '  "build": "vite build"',
        '}',
        '',
        '// vite.config.js',
        "import { defineConfig } from 'vite'",
        "import vue from '@vitejs/plugin-vue'",
        'export default [[1]]({                 // 空② 包裹配置对象',
        '  plugins: [[2]]                       // 空③ 让 Vite 认识 .vue 文件',
        '})',
        '',
        '// src/App.vue · 读取 .env 里的 VITE_APP_TITLE=拾光校园活动报名',
        'const title = [[3]]                    // 空④ 浏览器端读取自定义环境变量',
        '// 对照：process.env.VITE_APP_TITLE 在浏览器里是 undefined'
    ],
    holes: [
        { def: 'dev', placeholder: '本地开发预览命令', width: '110px', tip: '空①样板：Vite 的开发服务器命令名是 dev，对应脚本 "vite"（不要带引号）。' },
        { placeholder: '包裹配置对象的函数', width: '180px', tip: '空②：从 vite 导入的 defineConfig，用它包住配置对象：export default defineConfig({...})。' },
        { placeholder: '让 Vite 支持 .vue 的插件', width: '150px', tip: '空③：plugins 是一个数组，里面写 vue()，即 [vue()]。' },
        { placeholder: '读取 VITE_ 开头的环境变量', width: '300px', tip: '空④：Vite 浏览器端用 import.meta.env.VITE_APP_TITLE 读，前缀 VITE_ 不能省，也不能写 process.env。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const sKey = gbTight(h[0]);
        const devOk = sKey === 'dev';
        const buildCmd = sKey === 'build';
        const cfgTight = gbTight(h[1]);
        const cfgOk = cfgTight === 'defineConfig';
        const plugRaw = gbTrim(h[2]);
        const plugOk = gbTight(plugRaw) === '[vue()]';
        const envRaw = gbTrim(h[3]);
        const envTight = gbTight(envRaw);
        const envOk = envTight === 'import.meta.env.VITE_APP_TITLE';

        let term = '';
        term += '<div class="cmd">$ npm run ' + gbAttr(h[0] || '（空）') + '</div>';
        let mockState = '';
        let page = '';
        if (devOk) {
            if (!cfgOk) {
                term += '<div class="err">failed to load config from vite.config.js</div>';
                term += '<div class="err">TypeError: ' + gbAttr(h[1] || '（空）') + ' is not a function（空② 要用 defineConfig 包住配置对象）</div>';
                mockState = '配置加载失败';
                page = '<div class="empty">vite.config.js 加载失败，开发服务器没有启动。</div>';
            } else if (!plugOk) {
                term += '<div class="ok">VITE v5.4.21  ready in 312 ms</div>';
                term += '<div class="cmd">$ open http://localhost:5173/src/App.vue</div>';
                term += '<div class="err">✘ [ERROR] No loader is configured for ".vue" files: src/App.vue（空③ plugins 要配 [vue()]）</div>';
                mockState = '.vue 解析失败';
                page = '<div class="empty">页面打不开：Vite 不认识 .vue 文件，检查 plugins 里的 vue() 插件。</div>';
            } else {
                term += '<div class="ok">VITE v5.4.21  ready in 312 ms</div>';
                term += '<div>  ➜  Local:   http://localhost:5173/</div>';
                term += '<div class="dim">  ➜  press h + enter to show help</div>';
                let title = '';
                if (envOk) title = '拾光校园活动报名';
                else if (/^process\.env\./.test(envTight)) title = 'undefined';
                else if (/^import\.meta\.env\./.test(envTight)) title = 'undefined';
                else if (/^['"]/.test(envRaw)) title = gbUnquote(envRaw);
                else title = gbTrim(envRaw) ? 'undefined' : '';
                mockState = 'http://localhost:5173';
                page = '<h1 class="env-title" style="color:#3E8F83;font-size:19px;font-weight:800">' + gbAttr(title) + '</h1>' +
                    '<p class="sub">Vite 构建 · 环境变量 VITE_APP_TITLE</p>' +
                    (envOk ? '' : '<div class="mock-err">页面标题不是「拾光校园活动报名」：空④要用 import.meta.env.VITE_APP_TITLE</div>');
            }
        } else if (buildCmd) {
            term += '<div class="ok">vite v5.4.21 building for production...</div>';
            term += '<div class="ok">✓ 12 modules transformed.</div>';
            term += '<div>dist/index.html                  0.46 kB</div>';
            term += '<div>dist/assets/index-4f2a.js       62.13 kB</div>';
            term += '<div class="ok">✓ built in 1.2s</div>';
            term += '<div class="dim">→ 构建完成，dist/ 可直接部署；本地预览请用 npm run dev</div>';
            mockState = '构建完成';
            page = '<div class="empty">已完成打包构建，产物在 dist/；要在浏览器里实时预览请运行 npm run dev。</div>';
        } else {
            term += '<div class="err">npm ERR! Missing script: "' + gbAttr(h[0] || '') + '"</div>';
            term += '<div class="dim">→ 开发服务器没有启动</div>';
            mockState = '命令不存在';
            page = '<div class="empty">scripts 里没有这个命令，开发服务器没有启动。</div>';
        }

        const body = '<div class="term">' + term + '</div>' +
            '<div class="mock">' +
            '<div class="mock-head"><span>浏览器预览 · 活动报名页</span><span class="tag mock-state">' + gbAttr(mockState) + '</span></div>' +
            page +
            '</div>';
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  var term = document.querySelector(".term");',
            '  send({ term: term ? term.textContent : "", state: txt(".mock-state"), title: txt(".env-title") });',
            '})();'
        ].join('\n');
        return gbPage(body, '/* 项目五预览：Vite 终端与页面为模拟结果，probe 读取 DOM 上报 */', probe);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const sKey = gbTight(h[0]);
        if (sKey !== 'dev') {
            ok = false;
            if (sKey === 'build') {
                lines.push('空①填的是 build：build 是打包构建用的；本地开发预览要写 dev（对应 "vite"），命令才是 npm run dev。');
            } else if (/^['"].*['"]$/.test(gbTrim(h[0]))) {
                lines.push('空①不要带引号：代码里键名位置已经有一对引号了，只填 dev。');
            } else {
                lines.push('空①命令名不对（你填的是 ' + (h[0] || '空') + '）：Vite 的开发预览命令键名写 dev。');
            }
        }
        if (gbTight(h[1]) !== 'defineConfig') {
            ok = false;
            if (gbTight(h[1]) === '') lines.push('空②还没填：要写 defineConfig，把配置对象包起来。');
            else if (/['"]/.test(gbTrim(h[1]))) lines.push('空②不要加引号：defineConfig 是从 vite 导入的函数名，直接写。');
            else lines.push('空②不对（你填的是 ' + gbTrim(h[1]) + '）：vite.config.js 里用 defineConfig({...}) 包裹配置对象。');
        }
        const plugRaw = gbTrim(h[2]);
        const plugTight = gbTight(plugRaw);
        if (plugTight !== '[vue()]') {
            ok = false;
            if (!/[\[\]]/.test(plugTight)) {
                lines.push('空③ plugins 的值要写成数组：插件放数组里，写 [vue()]。');
            } else if (/vue\s*$/.test(plugTight) || !/vue\s*\(/.test(plugTight)) {
                lines.push('空③ vue 后面少了括号：导入的 vue 是插件函数，要调用一次写成 vue()。');
            } else if (/Vue\.use|new\s+Vue/.test(plugRaw)) {
                lines.push('空③写成了 Vue 2 的插件写法：Vite 里在 plugins 数组里放 vue()，即 [vue()]。');
            } else {
                lines.push('空③插件写法不对：plugins 是数组，里面放 vue()，写成 [vue()]。');
            }
        }
        const envRaw = gbTrim(h[3]);
        const envTight = gbTight(envRaw);
        if (envTight !== 'import.meta.env.VITE_APP_TITLE') {
            ok = false;
            if (/^process\.env/.test(envTight)) {
                lines.push('空④用了 process.env：浏览器端读不到 Node 的 process.env，Vite 里要用 import.meta.env.VITE_APP_TITLE。');
            } else if (/^import\.meta\.env\./.test(envTight) && !/VITE_APP_TITLE/.test(envTight)) {
                lines.push('空④变量名不对：.env 里配的是 VITE_APP_TITLE，要写 import.meta.env.VITE_APP_TITLE（VITE_ 前缀不能少）。');
            } else if (/^['"].*['"]$/.test(envRaw)) {
                lines.push('空④不要加引号：加了引号变成普通字符串，要写表达式 import.meta.env.VITE_APP_TITLE。');
            } else {
                lines.push('空④写法不对：Vite 浏览器端读取自定义环境变量用 import.meta.env.VITE_APP_TITLE。');
            }
        }
        if (ok) {
            if (String(d.title).indexOf('拾光校园活动报名') === -1) {
                ok = false;
                lines.push('空位看着没错，但页面标题没读到（当前标题：' + (d.title || '空') + '）：检查预览终端信息与空④的读取写法。');
            } else if (String(d.state).indexOf('localhost:5173') === -1) {
                ok = false;
                lines.push('页面标题对了，但开发服务器状态不对：确认 dev 脚本对应 "vite"，日志里应出现 VITE ready 和 5173 端口。');
            }
        } else if (String(d.term || '').indexOf('No loader is configured') !== -1 && sKey === 'dev') {
            lines.push('终端提示 .vue 文件解析失败：重点检查空③ plugins 里的 vue() 插件。');
        }
        if (ok) lines.push('✓ 通过：npm run dev 312ms 启动成功，defineConfig + plugins:[vue()] 配置生效，页面通过 import.meta.env.VITE_APP_TITLE 读到「拾光校园活动报名」。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！迁移到 Vite 关键三点：**dev / build 脚本对应 vite 和 vite build；vite.config.js 用 defineConfig 包住配置，plugins 里放 vue() 让 Vite 认识 .vue；浏览器端环境变量用 import.meta.env.VITE_ 读取**。',
        '`process.env` 是 Node 的，浏览器代码里读不到；`.env` 里的变量要以 `VITE_` 开头才会暴露给页面。',
        '去助学把 Vite 配置走一遍，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p5-3-before.svg',
            caption: '这是迁移前的活动报名工程：老脚手架启动要等十几秒，改一行代码热更新也慢，配置项一大堆。',
            paragraphs: [
                ['先看效果图：以前每次改完都要等构建工具重新打包整个项目，项目越大启动越慢；环境变量和构建配置也分散在各个文件里。', '这一页我们要把同一个活动报名工程换到更快的构建工具上，启动和构建都会快很多。'],
                ['右边代码卡是迁移后的配置：package.json 的命令、vite.config.js、以及页面里读取环境变量的地方。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p5-3-after.svg',
            caption: '目标效果：npm run dev 312ms 就绪，开发服务器在 5173 端口，页面能正常打开。',
            paragraphs: [
                ['空①的样板 `dev` 对应脚本 `"vite"`：Vite 用 `npm run dev` 启动开发服务器（`build` 对应 `vite build` 打包）。', '空②和空③都在 `vite.config.js`：`export default defineConfig({ plugins: [vue()] })`——defineConfig 包住配置，`plugins` 数组里放 `vue()` 插件，Vite 才认识 `.vue` 文件。'],
                ['配置项写错时，启动日志会直接报 `.vue` 解析失败或配置加载错误，点「运行预览」就能在终端里看到。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p5-3-after.svg',
            caption: '再看页面标题：.env 里配置的 VITE_APP_TITLE 通过 import.meta.env 读到，页面正确显示活动名称。',
            paragraphs: [
                ['空④填 `import.meta.env.VITE_APP_TITLE`：**Vite** 只把 `.env` 里以 `VITE_` 开头的变量通过 `import.meta.env` 给浏览器代码用。', '如果把 `import.meta.env` 换成 Node 里的 `process.env`，浏览器端会得到 `undefined`；漏掉 `VITE_` 前缀或在 .env 里没加前缀也一样读不到。'],
                ['四个空填好后点「运行预览」：预览会模拟 Vite 开发服务器和构建日志，并显示页面标题是否读到了环境变量。']
            ]
        }
    ]
};

/* ==================== p6-1 路由跳转 · 首页到点餐菜单 ==================== */
window.GUIDE_BASIC['p6-1'] = {
    title: '路由跳转 · 首页到点餐菜单',
    subtitle: '先体会：两个页面靠 v-if 藏来藏去，地址栏从来不变',
    codeTitle: 'src/router.js / main.js / App.vue · 首页与菜单路由',
    chatPlaceholder: '有疑问随时问，例如：router-link 和普通 a 标签有什么区别？',
    coachHint: '这一页用智慧食堂首页到菜单认识 Vue Router：createRouter 配置路由表、app.use(router) 注册、router-link 跳转、router-view 显示当前页面。',
    coachGreeting: '我是小智老师。这一页让智慧食堂首页的「去点餐」真正切到菜单页，地址栏也跟着变。先看效果图，再配四个空，运行预览后我会真的点「去点餐」看页面能不能切换。',
    chips: [
        { q: 'router-link 和普通 a 标签有什么区别？', a: 'router-link 是路由专用链接，用 to 属性写目标地址（如 to="/menu"），点击时由路由切换视图、不刷新整个页面；普通 a 标签写普通链接会整页跳转。' },
        { q: 'router-view 放在哪里？', a: 'router-view 是路由出口：当前地址匹配到哪个路由，就在这个位置渲染对应的组件。没有它，路由切了页面也没地方显示。' },
        { q: 'app.use(router) 能不能少？', a: '不能。createRouter 只是创建了路由实例，还要 app.use(router) 把路由安装到应用上，router-link、router-view 才能用。' },
        { q: '四个空分别怎么填？', a: "空① const router = createRouter({ history: createWebHashHistory(), routes })；空② app.use(router)；空③ to=\"/menu\"；空④ <router-view></router-view>。" }
    ],
    codeLines: [
        '// src/router.js · 路由配置',
        "import { createRouter, createWebHashHistory } from 'vue-router'",
        "import Home from './views/Home.vue'",
        "import Menu from './views/Menu.vue'",
        'const routes = [',
        "  { path: '/', name: 'home', component: Home },",
        "  { path: '/menu', name: 'menu', component: Menu }",
        ']',
        '[[0]]                               // 空① 创建路由实例（history + routes）',
        'export default router',
        '',
        '// src/main.js · 入口',
        "import { createApp } from 'vue'",
        "import App from './App.vue'",
        "import router from './router'",
        'const app = createApp(App)',
        '[[1]]                               // 空② 把路由安装到应用',
        "app.mount('#app')",
        '',
        '<!-- src/App.vue · 导航与路由出口 -->',
        '<nav>',
        '  <router-link to="/">首页</router-link>',
        '  <router-link [[2]]>去点餐</router-link>   <!-- 空③ 指向菜单页地址 -->',
        '</nav>',
        '[[3]]                               <!-- 空④ 路由出口 -->'
    ],
    holes: [
        { def: 'const router = createRouter({ history: createWebHashHistory(), routes })', placeholder: '创建路由实例', width: '330px', tip: '空①样板：const router = createRouter({ history: createWebHashHistory(), routes })，history 决定地址栏形式，routes 是上面配好的路由表。' },
        { placeholder: '把 router 安装到 app', width: '170px', tip: '空②：app.use(router)，安装后 router-link / router-view 才生效。' },
        { placeholder: '指向菜单页的 to 属性', width: '120px', tip: '空③：router-link 用 to 指定地址，写 to="/menu"，和路由表里 path: \'/menu\' 对应。' },
        { placeholder: '路由出口标签', width: '240px', tip: '空④：写 <router-view></router-view>，首页和菜单组件会渲染在这里。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const h0 = h[0];
        const cfgOk = /createRouter/.test(h0) && /routes/.test(h0);
        const histOk = /(createWebHashHistory|createWebHistory|createMemoryHistory)/.test(h0);
        const useOk = /app\.use\(\s*router\s*\)/.test(h[1]);
        const menuTo = gbPickTo(h[2]);
        const viewOk = /<router-view\s*\/?>/.test(gbTrim(h[3]));
        const linkAttr = menuTo ? ' to="' + gbAttr(menuTo) + '"' : '';
        const body = '<div class="mock">' +
            '<div class="mock-head"><span>智慧食堂 · 首页到点餐</span><span class="tag">Vue Router</span></div>' +
            '<div class="url-bar">http://localhost:5173/#<span class="route-path">/</span></div>' +
            '<div class="nav-row">' +
            '<router-link class="nav-home" to="/">首页</router-link>' +
            '<router-link class="nav-menu"' + linkAttr + '>去点餐</router-link>' +
            '</div>' +
            '<div class="mock-err"></div>' +
            (viewOk ? '<router-view></router-view>' : '<div class="empty">（这里缺少路由出口：router-view）</div>') +
            '</div>';
        const js = [
            'var AppVue = window.Vue;',
            'var VueRouter = window.VueRouter;',
            'var CFG_OK = ' + (cfgOk ? 'true' : 'false') + ';',
            'var HIST_OK = ' + (histOk ? 'true' : 'false') + ';',
            'var USE_OK = ' + (useOk ? 'true' : 'false') + ';',
            "var HomeComp = { template: '<div class=\"card view-home\"><h1 class=\"view-title\">智慧食堂</h1><p class=\"sub\">扫码点餐 · 每天现做</p><p class=\"tip\">点上方「去点餐」进入今日菜单</p></div>' };",
            "var MenuComp = { template: '<div class=\"card view-menu\"><h1 class=\"view-title\">今日菜单</h1><div class=\"dish\"><span>番茄牛腩饭</span><span class=\"price\">¥18</span></div><div class=\"dish\"><span>香煎鸡排饭</span><span class=\"price\">¥16</span></div><div class=\"dish\"><span>菌菇时蔬汤</span><span class=\"price\">¥6</span></div></div>' };",
            'var router = null;',
            'if (CFG_OK && HIST_OK) {',
            '  try { router = VueRouter.createRouter({ history: VueRouter.createMemoryHistory(), routes: [ { path: "/", name: "home", component: HomeComp }, { path: "/menu", name: "menu", component: MenuComp } ] }); } catch (e) { router = null; }',
            '}',
            'var app = AppVue.createApp({});',
            'if (router && USE_OK) { app.use(router); }',
            'app.mount("#app");',
            'function setErr(t) { var el = document.querySelector(".mock-err"); if (el) el.textContent = t; }',
            'if (!CFG_OK || !HIST_OK) setErr("路由实例没有创建成功：检查空①是否包含 createRouter、history 和 routes");',
            'else if (!USE_OK) setErr("路由实例建好了，但没有用 app.use(router) 安装到应用上");',
            'if (router) {',
            '  router.afterEach(function (to) { var el = document.querySelector(".route-path"); if (el) el.textContent = to.fullPath; });',
            '  router.isReady().then(function () { var el = document.querySelector(".route-path"); if (el) el.textContent = router.currentRoute.value.fullPath; }).catch(function () {});',
            '}'
        ].join('\n');
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  var first = txt(".view-title");',
            '  var firstPath = txt(".route-path");',
            '  var menu = document.querySelector(".nav-menu");',
            '  var home = document.querySelector(".nav-home");',
            '  if (menu) menu.click();',
            '  setTimeout(function () {',
            '    var afterMenu = txt(".view-title");',
            '    var afterPath = txt(".route-path");',
            '    var home2 = document.querySelector(".nav-home");',
            '    if (home2) home2.click();',
            '    setTimeout(function () {',
            '      send({ first: first, firstPath: firstPath, afterMenu: afterMenu, afterPath: afterPath, backHome: txt(".view-title"), backPath: txt(".route-path"), hasMenu: !!menu, hasHome: !!home, err: txt(".mock-err") });',
            '    }, 180);',
            '  }, 180);',
            '})();'
        ].join('\n');
        return gbPage(body, js, probe, ['router']);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const h0 = h[0];
        if (!/createRouter/.test(h0)) {
            ok = false;
            lines.push('空①没有创建路由实例：样板是 const router = createRouter({ history: createWebHashHistory(), routes })。');
        } else if (!/routes/.test(h0)) {
            ok = false;
            lines.push('空①缺少 routes：要把上面配好的路由表传给 createRouter 的 routes 选项。');
        } else if (!/(createWebHashHistory|createWebHistory|createMemoryHistory)/.test(h0)) {
            ok = false;
            lines.push('空①缺少 history 选项：createRouter 必须配 history，比如 createWebHashHistory()。');
        }
        if (!/app\.use\(\s*router\s*\)/.test(h[1])) {
            ok = false;
            if (/app\.use/.test(h[1])) {
                lines.push('空② app.use(...) 里要传 router：app.use(router)，把路由安装到应用上。');
            } else {
                lines.push('空②没有安装路由：要写 app.use(router)，否则 router-link 和 router-view 都不生效。');
            }
        }
        const menuTo = gbPickTo(h[2]);
        if (menuTo !== '/menu') {
            ok = false;
            if (/href/.test(h[2])) {
                lines.push('空③写成了 href：router-link 用 to 属性写目标地址，写 to="/menu"。');
            } else if (menuTo === '/') {
                lines.push("空③指向了首页 '/'：去点餐要指向菜单页，写 to=\"/menu\"。");
            } else if (menuTo === '') {
                lines.push('空③没有写 to 属性：router-link 要用 to="/menu" 指定目标地址。');
            } else {
                lines.push('空③地址不对（你写的是 ' + menuTo + '）：路由表里菜单页的 path 是 /menu，写 to="/menu"。');
            }
        }
        if (!/<router-view\s*\/?>/.test(gbTrim(h[3]))) {
            ok = false;
            if (/router-view/.test(h[3]) && !/</.test(h[3])) {
                lines.push('空④少了标签尖括号：要写完整的 <router-view></router-view>。');
            } else {
                lines.push('空④没有放路由出口：写 <router-view></router-view>，路由匹配到的页面才会显示。');
            }
        }
        if (ok) {
            if (!d.hasMenu) {
                ok = false;
                lines.push('预览里没找到「去点餐」链接：路由没有安装成功（检查空② app.use(router)）。');
            } else if (String(d.first).indexOf('智慧食堂') === -1) {
                ok = false;
                lines.push('初始地址 / 应该显示首页「智慧食堂」，现在显示的是「' + (d.first || '空') + '」：检查空①的 createRouter 配置与空④的 router-view。');
            } else if (String(d.afterMenu).indexOf('今日菜单') === -1) {
                ok = false;
                lines.push('点了「去点餐」没有切到今日菜单（当前路径 ' + (d.afterPath || '/') + '）：检查空③的 to 是否指向 /menu，空②是否安装了路由。');
            } else if (String(d.afterPath).indexOf('/menu') === -1) {
                ok = false;
                lines.push('菜单显示出来了，但地址没有变成 /menu：确认 router-link 的 to="/menu" 和路由表里的 path 都对上。');
            } else if (String(d.backHome).indexOf('智慧食堂') === -1) {
                ok = false;
                lines.push('点「首页」后没有切回智慧食堂（当前路径 ' + (d.backPath || '') + '）：检查首页 router-link 的 to="/" 和路由表里的首页路由。');
            }
        }
        if (ok) lines.push('✓ 通过：点「去点餐」地址变成 /menu 并显示今日菜单，点「首页」又能回到智慧食堂——路由切换成功。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！路由四件套：**createRouter 配路由表、app.use(router) 安装、router-link 跳转、router-view 显示当前页面**。',
        '`createWebHashHistory()` 的地址会带 `#/`，真实项目很常用；预览里用了 `createMemoryHistory()` 方便在沙盒里跑，位置一样。',
        '去助学看完整路由配置，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p6-1-before.svg',
            caption: '这是现在的智慧食堂首页：首页和菜单写在一个模板里，靠 v-if / v-show 藏来藏去，地址栏一直不变。',
            paragraphs: [
                ['先看效果图：点「去点餐」只是把首页那块藏起来、菜单那块显示出来。地址栏从头到尾都是同一个，刷新页面永远回到首页，也没法把「菜单页」的链接发给同学。', '右边的路由配置里已经把两个页面 Home 和 Menu 准备好了，还差把它们和地址对应起来。'],
                ['接下来我们给首页和菜单配上各自的地址，让点击链接时真正切换页面。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p6-1-after.svg',
            caption: '目标效果：点「去点餐」，地址栏变成 /menu，下方自动显示今日菜单；点「首页」又切回来。',
            paragraphs: [
                ['空①的样板 `const router = createRouter({ history: createWebHashHistory(), routes })`：`createRouter` 创建路由实例，`history` 决定地址栏形式（真实项目常用 hash 路由，地址带 `#/`），`routes` 是上面配好的地址与组件对应表。', '预览为了能在沙盒里运行，换成了 `createMemoryHistory()`，写法位置一样。'],
                ['空②写 `app.use(router)` 把路由装到应用上；空③给「去点餐」的 `router-link` 写 `to="/menu"`，地址和路由表里的 `path: \'/menu\'` 对上。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p6-1-after.svg',
            caption: '最后看 router-view：它是路由出口，地址匹配到哪个组件，就在这个位置显示哪个组件的页面。',
            paragraphs: [
                ['空④写 `<router-view></router-view>`。没有它，路由地址变了页面也没地方渲染。', '四个空填好后点「运行预览」：预览会真实运行路由，先读首页，再点击「去点餐」检查是否切到今日菜单，最后点回首页看能不能回来。']
            ]
        }
    ]
};

/* ==================== p6-2 动态路由 · 按桌号进入菜单 ==================== */
window.GUIDE_BASIC['p6-2'] = {
    title: '动态路由 · 按桌号进入菜单',
    subtitle: '先体会：每张桌配一条路由，30 张桌要抄 30 遍',
    codeTitle: 'src/router.js / Home.vue / Menu.vue · 动态桌号',
    chatPlaceholder: '有疑问随时问，例如：params 和 query 有什么区别？',
    coachHint: '这一页用智慧食堂按桌号点餐认识动态路由：path 里用 :tableNo 占位，router.push 用 name + params 传桌号，菜单页用 useRoute().params.tableNo 取出。',
    coachGreeting: '我是小智老师。这一页让「8 号桌」「12 号桌」共用同一个菜单页：不同桌号看到的是同一套菜单，只是桌号不同。先看效果图，再填三个空，运行预览后我会分别点 8 号桌和 12 号桌看桌号有没有跟着变。',
    chips: [
        { q: '动态路由里的 :tableNo 是什么？', a: '是路径参数占位符。path 写 /menu/:tableNo，就表示 /menu/8、/menu/12 都能匹配到同一个 Menu 组件，冒号后面这个名字就是参数名。' },
        { q: 'router.push({ name, params }) 为什么用 name？', a: '用命名路由 name 跳转时，params 里的 tableNo 会自动填到 path 的 :tableNo 位置；键名和占位符名字一致，参数才不会丢。' },
        { q: 'Menu 里怎么拿到桌号？', a: '在 setup 里 const route = useRoute()，然后 route.params.tableNo 就是地址里带的桌号。注意 useRoute 是函数，要加括号调用。' },
        { q: '三个空分别怎么填？', a: "空① path: '/menu/:tableNo'；空② { name: 'menu', params: { tableNo: tableNo } }；空③ route.params.tableNo。" }
    ],
    codeLines: [
        '// src/router.js · 菜单路由用 :tableNo 占位',
        'const routes = [',
        "  { path: '/', name: 'home', component: Home },",
        "  { [[0]], name: 'menu', component: Menu }   // 空① 带桌号占位符的菜单路由",
        ']',
        '',
        '// src/views/Home.vue · 选桌号后跳转',
        'function goMenu(tableNo) {',
        '  router.push([[1]])                         // 空② 用命名路由 + params 带桌号',
        '}',
        '',
        '// src/views/Menu.vue · 取出当前桌号',
        "import { useRoute } from 'vue-router'",
        'const route = useRoute()',
        'const tableNo = [[2]]                        // 空③ 从路由参数里读桌号'
    ],
    holes: [
        { def: "path: '/menu/:tableNo'", placeholder: '带桌号占位符的菜单路由', width: '240px', tip: "空①样板：path: '/menu/:tableNo'，冒号后面的 tableNo 就是参数名，路径值要带引号。" },
        { placeholder: '跳转到菜单并带上 tableNo', width: '300px', tip: "空②：{ name: 'menu', params: { tableNo: tableNo } }，用命名路由 + params 传桌号。" },
        { placeholder: '从路由参数里取出桌号', width: '210px', tip: '空③：route.params.tableNo（route 已经用 useRoute() 取好了）。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const body = '<div class="mock">' +
            '<div class="mock-head"><span>智慧食堂 · 选桌点餐</span><span class="tag">动态路由</span></div>' +
            '<div class="url-bar">http://localhost:5173/#<span class="route-path">/</span></div>' +
            '<div class="mock-err"></div>' +
            '<router-view></router-view>' +
            '</div>';
        const js = [
            'var AppVue = window.Vue;',
            'var VueRouter = window.VueRouter;',
            'var H0 = ' + gbJsLit(h[0]) + ';',
            'var H1 = ' + gbJsLit(h[1]) + ';',
            'var H2 = ' + gbJsLit(h[2]) + ';',
            'var errQueue = [];',
            'function noteErr(t) { if (!t) return; if (errQueue.indexOf(t) === -1) errQueue.push(t); var el = document.querySelector(".mock-err"); if (el) el.textContent = errQueue.join("；"); }',
            'var router = null;',
            'function goMenu(tableNo) {',
            '  if (!router) { noteErr("路由没有创建成功"); return; }',
            '  var arg = null;',
            '  try {',
            '    var build = new Function("tableNo", "return (" + H1 + ");");',
            '    arg = build(tableNo);',
            '  } catch (e) {',
            '    noteErr("空② router.push 的参数写法有误：" + (e && e.message ? e.message : e));',
            '    return;',
            '  }',
            '  if (arg === null || arg === undefined) { noteErr("空② router.push 没有拿到有效的跳转参数"); return; }',
            '  try {',
            '    var ret = router.push(arg);',
            '    if (ret && ret.catch) ret.catch(function (err) { noteErr("跳转失败：" + (err && err.message ? err.message : err)); });',
            '  } catch (e) {',
            '    noteErr("跳转失败：" + (e && e.message ? e.message : e));',
            '  }',
            '}',
            "var HomeComp = {",
            "  template: '<div class=\"card view-home\"><h1 class=\"view-title\">智慧食堂</h1><p class=\"sub\">请选择桌号开始点餐</p><div class=\"bar\"><button class=\"btn table-btn\" data-table=\"8\" @click=\"goMenu(8)\">8 号桌点餐</button><button class=\"btn ghost-btn table-btn\" data-table=\"12\" @click=\"goMenu(12)\">12 号桌点餐</button></div></div>',",
            '  setup: function () { return { goMenu: goMenu }; }',
            '};',
            'var MenuComp = {',
            "  template: '<div class=\"card view-menu\"><h1 class=\"view-title\">{{ tableLabel }} 号桌 · 今日菜单</h1><p class=\"tip\">桌号来自地址里的动态参数</p><div class=\"dish\"><span>番茄牛腩饭</span><span class=\"price\">¥18</span></div><div class=\"dish\"><span>菌菇时蔬汤</span><span class=\"price\">¥6</span></div><router-link class=\"back-home ghost-btn\" to=\"/\">重新选桌</router-link></div>',",
            '  setup: function () {',
            '    var route = VueRouter.useRoute();',
            '    var tableNo;',
            '    try {',
            '      var reader = new Function("route", "useRoute", "useRouter", "return (" + H2 + ");");',
            '      tableNo = reader(route, VueRouter.useRoute, VueRouter.useRouter);',
            '    } catch (e) {',
            '      tableNo = undefined;',
            '      noteErr("空③读取桌号的写法有误：" + (e && e.message ? e.message : e));',
            '    }',
            "    var tableLabel = (tableNo === undefined || tableNo === null || tableNo === '') ? 'undefined' : String(tableNo);",
            '    return { tableLabel: tableLabel };',
            '  }',
            '};',
            'var menuOpt = null;',
            'try {',
            '  var makeOpt = new Function("Menu", "return ({ " + H0 + ", name: \'menu\', component: Menu });");',
            '  menuOpt = makeOpt(MenuComp);',
            '} catch (e) { menuOpt = null; }',
            'if (!menuOpt || typeof menuOpt !== "object" || !menuOpt.path) menuOpt = { path: "/__menu__", name: "menu", component: MenuComp };',
            'router = VueRouter.createRouter({ history: VueRouter.createMemoryHistory(), routes: [ { path: "/", name: "home", component: HomeComp }, menuOpt ] });',
            'var app = AppVue.createApp({});',
            'app.use(router);',
            'app.mount("#app");',
            'router.afterEach(function (to) {',
            '  var el = document.querySelector(".route-path"); if (el) el.textContent = to.fullPath;',
            '  var me = document.querySelector(".mock-err"); if (me && errQueue.length) me.textContent = errQueue.join("；");',
            '});',
            'router.isReady().then(function () { var el = document.querySelector(".route-path"); if (el) el.textContent = router.currentRoute.value.fullPath; }).catch(function () {});',
            'setTimeout(function () { var me = document.querySelector(".mock-err"); if (me && errQueue.length) me.textContent = errQueue.join("；"); }, 40);'
        ].join('\n');
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  var first = txt(".view-title");',
            '  var b8 = document.querySelector(".table-btn[data-table=\\"8\\"]");',
            '  if (b8) b8.click();',
            '  setTimeout(function () {',
            '    var t8 = txt(".view-title"); var p8 = txt(".route-path");',
            '    var back = document.querySelector(".back-home"); if (back) back.click();',
            '    setTimeout(function () {',
            '      var b12 = document.querySelector(".table-btn[data-table=\\"12\\"]"); if (b12) b12.click();',
            '      setTimeout(function () {',
            '        send({ first: first, has8: !!b8, t8: t8, p8: p8, t12: txt(".view-title"), p12: txt(".route-path"), err: txt(".mock-err") });',
            '      }, 200);',
            '    }, 200);',
            '  }, 200);',
            '})();'
        ].join('\n');
        return gbPage(body, js, probe, ['router']);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const h0 = h[0];
        if (!/path\s*:/.test(h0)) {
            ok = false;
            lines.push("空①要写完整属性：path: '/menu/:tableNo'（包含 path: 和引号），因为这一行是 { [[0]], name: 'menu', component: Menu }。");
        } else if (!/:/.test(h0)) {
            ok = false;
            lines.push("空①路径里缺少参数占位符：写 path: '/menu/:tableNo'，这样 /menu/8、/menu/12 都能匹配同一个组件。");
        } else {
            const pm = /:([A-Za-z0-9_]+)/.exec(h0);
            if (!pm || pm[1] !== 'tableNo') {
                ok = false;
                lines.push('空①占位参数名不对（写的是 ' + (pm ? ':' + pm[1] : '空') + '）：要和跳转 params 里的 tableNo 一致，写 :tableNo。');
            } else if (!/path\s*:\s*['"]\/menu\/:tableNo['"]/.test(h0)) {
                ok = false;
                lines.push("空①路径写法不对：要写 path: '/menu/:tableNo'，值要加引号。");
            }
        }
        const h1 = h[1];
        if (!/params/.test(h1)) {
            ok = false;
            if (/query/.test(h1)) lines.push("空②用成了 query：桌号是路径的一部分，要用 params：{ name: 'menu', params: { tableNo: tableNo } }。");
            else lines.push("空②没有传 params：要写 { name: 'menu', params: { tableNo: tableNo } }。");
        } else if (!/name\s*:\s*['"]menu['"]/.test(h1)) {
            ok = false;
            lines.push("空②跳转目标不对：路由表里菜单页的 name 是 'menu'，要写 { name: 'menu', params: { tableNo: tableNo } }。");
        } else if (/tableNo\s*:\s*\d+/.test(h1)) {
            ok = false;
            lines.push('空②把桌号写死了：params 里要传变量 tableNo（tableNo: tableNo），否则点哪一桌都显示同一个号。');
        } else if (!/tableNo/.test(h1)) {
            ok = false;
            lines.push("空② params 里缺少 tableNo：要写 params: { tableNo: tableNo }。");
        }
        const t2 = gbTight(h[2]);
        if (!/^(route|useRoute\(\))\.params\.tableNo$/.test(t2)) {
            ok = false;
            if (/query/.test(t2)) lines.push('空③用 route.query 取不到桌号：桌号在路径参数里，要写 route.params.tableNo。');
            else if (/useRoute$/.test(t2)) lines.push('空③ useRoute 是函数，要加括号调用：const route = useRoute()（这行代码已经写好了），这里直接写 route.params.tableNo。');
            else if (/tableNo/.test(t2)) lines.push('空③取参数的写法不对：route 已经在上一行取好，这里写 route.params.tableNo。');
            else lines.push('空③还没取桌号：写 route.params.tableNo，从路由参数里读出桌号。');
        }
        if (ok) {
            const err = String(d.err || '');
            if (!d.has8) {
                ok = false;
                lines.push('预览里首页没有渲染出桌号按钮：检查空①路由是否创建成功（预览错误：' + (err || '无') + '）。');
            } else if (String(d.first).indexOf('智慧食堂') === -1) {
                ok = false;
                lines.push('初始首页没有显示「智慧食堂」（当前：' + (d.first || '空') + '）：检查路由配置是否正常。');
            } else if (String(d.t8).indexOf('undefined') !== -1 || String(d.t12).indexOf('undefined') !== -1) {
                ok = false;
                lines.push('菜单页显示的桌号是 undefined：空③要写 route.params.tableNo，并确认空① path 里的参数名和空② params 的键名都是 tableNo。');
            } else if (String(d.t8).indexOf('8') === -1) {
                ok = false;
                lines.push('点「8 号桌点餐」后没有显示 8 号桌（当前标题：' + (d.t8 || '空') + '）：看看预览错误提示：' + (err || '没有跳转'));
            } else if (String(d.t12).indexOf('12') === -1) {
                ok = false;
                lines.push('点「12 号桌点餐」后没有显示 12 号桌（当前标题：' + (d.t12 || '空') + '）：检查空② params 是否传了变量 tableNo，而不是写死 8。');
            } else if (String(d.p8).indexOf('/menu/8') === -1 || String(d.p12).indexOf('/menu/12') === -1) {
                ok = false;
                lines.push('桌号显示对了，但地址不是 /menu/8、/menu/12（当前：' + (d.p8 || '') + '、' + (d.p12 || '') + '）：检查空① path 是否写成 /menu/:tableNo。');
            }
        }
        if (ok) lines.push('✓ 通过：同一个路由 /menu/:tableNo，点 8 号桌地址变 /menu/8、标题显示「8 号桌」，点 12 号桌变成 /menu/12、「12 号桌」——动态参数跟着地址变化。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！动态路由三件事：**path 里用 `:参数名` 占位、router.push 用 `name + params` 传值、页面里用 `useRoute().params.参数名` 取出来**。',
        '参数名要三处一致：path 的 `:tableNo`、params 的 `tableNo`、读取的 `route.params.tableNo`。',
        '去助学把动态路由配置走一遍，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p6-2-before.svg',
            caption: '这是按桌号点餐的旧做法：每张桌都单独配一条 /menu/8、/menu/12……路由，30 张桌就要抄 30 条。',
            paragraphs: [
                ['先看效果图：首页有「8 号桌」「12 号桌」，如果每张桌都配一条独立路由、复制一份菜单组件，桌号一多就很难维护。', '其实不同桌号看到的是同一个菜单页，只是要把桌号带进去。'],
                ['前面学过的路由配置里，两个页面共用同一个 Menu 组件，接下来让地址里能带上任意桌号。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p6-2-after.svg',
            caption: '目标效果：地址栏变成 /menu/8 或 /menu/12，同一个菜单页标题自动显示「8 号桌」「12 号桌」。',
            paragraphs: [
                ['空①的样板 `path: \'/menu/:tableNo\'`：冒号开头的 `:tableNo` 叫**动态路由参数**，它像占位符，8、12 都能匹配到同一个 Menu 组件。', '空②按命名路由跳转：`router.push({ name: \'menu\', params: { tableNo: tableNo } })`，params 里的 tableNo 会填进路径占位符。'],
                ['注意 path 里的参数名和 params 的键名必须一致，都是 tableNo。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p6-2-after.svg',
            caption: '再看菜单页：用 useRoute() 拿到当前路由，再从 params 里读桌号，标题就跟着地址变化。',
            paragraphs: [
                ['空③写 `route.params.tableNo`：`const route = useRoute()` 已经在上面写好，`route.params` 里就是地址传过来的桌号。', '三个空填完后点「运行预览」：小智会先点 8 号桌、返回再点 12 号桌，检查地址和标题是否分别变成 /menu/8、8 号桌和 /menu/12、12 号桌。']
            ]
        }
    ]
};

/* ==================== p6-3 query 参数 · 切换菜品分类 ==================== */
window.GUIDE_BASIC['p6-3'] = {
    title: 'query 参数 · 切换菜品分类',
    subtitle: '先体会：切了分类地址栏没变，刷新又回到全部',
    codeTitle: 'src/views/Menu.vue · 分类写进 query',
    chatPlaceholder: '有疑问随时问，例如：params 和 query 有什么区别？',
    coachHint: '这一页用智慧食堂菜单分类认识 query 参数：router.push({ path, query }) 把分类写进地址，route.query.category 读回来，列表按分类筛选。',
    coachGreeting: '我是小智老师。这一页让菜单分类跟着地址栏走：切到「热菜」地址里带 ?category=热菜，刷新或分享链接都能停在同一个分类。先看效果图，再填三个空，运行预览会依次点「热菜」「汤品」看地址和菜品有没有一起变。',
    chips: [
        { q: 'query 参数和动态路由参数有什么区别？', a: 'query 写在 ? 后面，如 /menu?category=热菜，可选、键值成对，适合记录筛选/分页状态；params 是路径的一部分，如 /menu/:tableNo，必须匹配路径。' },
        { q: 'router.push({ path, query }) 会做什么？', a: "跳到 path 指定的页面，并把 query 对象拼到地址 ? 后面，例如 { path: '/menu', query: { category: '热菜' } } 会跳到 /menu?category=热菜。" },
        { q: 'route.query.category 拿不到值时怎么办？', a: "直接访问 /menu 时没有 ?category=，route.query.category 是 undefined，所以代码里用 || '全部' 给一个默认分类。" },
        { q: '三个空分别怎么填？', a: "空① { path: '/menu', query: { category: c } }；空② route.query.category；空③ d.cat === category.value。" }
    ],
    codeLines: [
        '<!-- src/views/Menu.vue · 分类按钮（模板） -->',
        '<div class="cats">',
        '  <button v-for="c in categories" :key="c" :class="{ active: category === c }"',
        '          @click="switchCategory(c)">{{ c }}</button>',
        '</div>',
        '<ul class="dishes">',
        '  <li v-for="d in filterDishes()" :key="d.id">{{ d.name }} · {{ d.cat }}</li>',
        '</ul>',
        '',
        '// src/views/Menu.vue · 脚本',
        "import { ref, computed } from 'vue'",
        "import { useRoute, useRouter } from 'vue-router'",
        'const route = useRoute()',
        'const router = useRouter()',
        "const categories = ref(['全部', '热菜', '汤品', '主食'])",
        'const dishes = ref([',
        "  { id: 1, name: '番茄牛腩饭', cat: '热菜' }, { id: 2, name: '香煎鸡排饭', cat: '热菜' },",
        "  { id: 3, name: '菌菇时蔬汤', cat: '汤品' }, { id: 4, name: '扬州炒饭', cat: '主食' }",
        '])',
        '',
        '// 空① 切换分类：把分类写进地址栏的 query',
        'function switchCategory(c) {',
        '  router.push([[0]])',
        '}',
        '',
        '// 空② 当前分类：从地址的 ?category= 里读，没带就用 全部',
        'const category = computed(() => [[1]] || \'全部\')',
        '',
        '// 空③ 按当前分类筛选菜品',
        'function filterDishes() {',
        "  if (category.value === '全部') return dishes.value",
        '  return dishes.value.filter(d => [[2]])',
        '}'
    ],
    holes: [
        { def: "{ path: '/menu', query: { category: c } }", placeholder: '跳转到菜单并带上 category', width: '320px', tip: "空①样板：{ path: '/menu', query: { category: c } }，用 query 把分类拼到地址 ? 后面。" },
        { placeholder: '从地址 query 读当前分类', width: '200px', tip: "空②：route.query.category，没带参数时后面的 || '全部' 会兜底。" },
        { placeholder: '按分类筛选的条件', width: '190px', tip: '空③：d.cat === category.value，注意 script 里 computed 要用 .value。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const body = '<div class="mock">' +
            '<div class="mock-head"><span>智慧食堂 · 分类点餐</span><span class="tag">query 参数</span></div>' +
            '<div class="url-bar">http://localhost:5173/#<span class="route-path">/</span></div>' +
            '<div class="nav-row">' +
            '<router-link class="nav-home" to="/">首页</router-link>' +
            '<router-link class="nav-menu" to="/menu">去点餐</router-link>' +
            '</div>' +
            '<div class="mock-err"></div>' +
            '<router-view></router-view>' +
            '</div>';
        const js = [
            'var AppVue = window.Vue;',
            'var VueRouter = window.VueRouter;',
            'var H0 = ' + gbJsLit(h[0]) + ';',
            'var H1 = ' + gbJsLit(h[1]) + ';',
            'var H2 = ' + gbJsLit(h[2]) + ';',
            'var errQueue = [];',
            'function noteErr(t) { if (!t) return; if (errQueue.indexOf(t) === -1) errQueue.push(t); var el = document.querySelector(".mock-err"); if (el) el.textContent = errQueue.join("；"); }',
            'function flushErr() { var el = document.querySelector(".mock-err"); if (el && errQueue.length) el.textContent = errQueue.join("；"); }',
            "var HomeComp = { template: '<div class=\"card view-home\"><h1 class=\"view-title\">智慧食堂</h1><p class=\"sub\">点上方「去点餐」进入菜单</p></div>' };",
            'var MenuComp = {',
            "  template: '<div class=\"card view-menu\"><h1 class=\"view-title\">今日菜单</h1><div class=\"cats\"><button v-for=\"c in categories\" :key=\"c\" class=\"cat-btn\" :class=\"{ active: category === c }\" @click=\"switchCategory(c)\">{{ c }}</button></div><ul class=\"dishes\"><li class=\"dish\" v-for=\"d in filterDishes()\" :key=\"d.id\"><span>{{ d.name }}</span><span class=\"tip\">{{ d.cat }}</span></li></ul><p class=\"empty\" v-if=\"filterDishes().length === 0\">这个分类暂时没有菜</p></div>',",
            '  setup: function () {',
            '    var route = VueRouter.useRoute();',
            '    var router = VueRouter.useRouter();',
            "    var categories = AppVue.ref(['全部', '热菜', '汤品', '主食']);",
            '    var dishes = AppVue.ref([',
            "      { id: 1, name: '番茄牛腩饭', cat: '热菜' },",
            "      { id: 2, name: '香煎鸡排饭', cat: '热菜' },",
            "      { id: 3, name: '菌菇时蔬汤', cat: '汤品' },",
            "      { id: 4, name: '扬州炒饭', cat: '主食' }",
            '    ]);',
            '    var category = AppVue.computed(function () {',
            '      try {',
            '        var reader = new Function("route", "useRoute", "useRouter", "return (" + H1 + ");");',
            '        var v = reader(route, VueRouter.useRoute, VueRouter.useRouter);',
            "        return (v === undefined || v === null || v === '') ? '全部' : v;",
            '      } catch (e) {',
            '        noteErr("空②读取分类的写法有误：" + (e && e.message ? e.message : e));',
            "        return '全部';",
            '      }',
            '    });',
            '    function switchCategory(c) {',
            '      var arg = null;',
            '      try {',
            '        var build = new Function("c", "return (" + H0 + ");");',
            '        arg = build(c);',
            '      } catch (e) {',
            '        noteErr("空① router.push 的参数写法有误：" + (e && e.message ? e.message : e));',
            '        return;',
            '      }',
            '      if (arg === null || arg === undefined) { noteErr("空① router.push 没有拿到跳转参数"); return; }',
            '      try {',
            '        var ret = router.push(arg);',
            '        if (ret && ret.catch) ret.catch(function (err) { noteErr("跳转失败：" + (err && err.message ? err.message : err)); });',
            '      } catch (e) {',
            '        noteErr("跳转失败：" + (e && e.message ? e.message : e));',
            '      }',
            '    }',
            '    function filterDishes() {',
            "      if (category.value === '全部') return dishes.value;",
            '      return dishes.value.filter(function (d) {',
            '        try {',
            '          var f = new Function("d", "category", "return (" + H2 + ");");',
            '          return !!f(d, category);',
            '        } catch (e) {',
            '          noteErr("空③筛选条件写法有误：" + (e && e.message ? e.message : e));',
            '          return false;',
            '        }',
            '      });',
            '    }',
            '    return { categories: categories, dishes: dishes, category: category, switchCategory: switchCategory, filterDishes: filterDishes };',
            '  }',
            '};',
            'var router = VueRouter.createRouter({ history: VueRouter.createMemoryHistory(), routes: [ { path: "/", name: "home", component: HomeComp }, { path: "/menu", name: "menu", component: MenuComp } ] });',
            'var app = AppVue.createApp({});',
            'app.use(router);',
            'app.mount("#app");',
            'router.afterEach(function (to) { var el = document.querySelector(".route-path"); if (el) el.textContent = to.fullPath; flushErr(); });',
            'router.isReady().then(function () { var el = document.querySelector(".route-path"); if (el) el.textContent = router.currentRoute.value.fullPath; flushErr(); }).catch(function () {});',
            'setTimeout(flushErr, 60);'
        ].join('\n');
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  function list() { var ns = document.querySelectorAll(".view-menu .dish"); var a = []; for (var i = 0; i < ns.length; i++) { a.push(ns[i].textContent.replace(/\\s+/g, " ").trim()); } return a; }',
            '  function activeCat() { var ns = document.querySelectorAll(".view-menu .cat-btn.active"); return ns.length ? ns[0].textContent.trim() : ""; }',
            '  var go = document.querySelector(".nav-menu"); if (go) go.click();',
            '  setTimeout(function () {',
            '    var init = list(); var initPath = txt(".route-path");',
            '    var btns = document.querySelectorAll(".view-menu .cat-btn");',
            '    for (var i = 0; i < btns.length; i++) { if (btns[i].textContent.trim() === "热菜") btns[i].click(); }',
            '    setTimeout(function () {',
            '      var hotPath = txt(".route-path"); var hotActive = activeCat(); var hotList = list();',
            '      var bs = document.querySelectorAll(".view-menu .cat-btn");',
            '      for (var j = 0; j < bs.length; j++) { if (bs[j].textContent.trim() === "汤品") bs[j].click(); }',
            '      setTimeout(function () {',
            '        send({ init: init, initPath: initPath, hotPath: hotPath, hotActive: hotActive, hotList: hotList, soupPath: txt(".route-path"), soupActive: activeCat(), soupList: list(), err: txt(".mock-err") });',
            '      }, 200);',
            '    }, 200);',
            '  }, 220);',
            '})();'
        ].join('\n');
        return gbPage(body, js, probe, ['router']);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const h0 = h[0];
        if (!/query/.test(h0)) {
            ok = false;
            if (/params/.test(h0)) lines.push("空①用成了 params：分类是筛选条件，要放进 query：{ path: '/menu', query: { category: c } }。");
            else lines.push("空①要把分类写进 query：{ path: '/menu', query: { category: c } }。");
        } else if (!/path\s*:/.test(h0)) {
            ok = false;
            lines.push("空① router.push 里要指定 path: '/menu'，不然跳不到菜单页。");
        } else if (!/category/.test(h0)) {
            ok = false;
            lines.push("空① query 里要带分类字段 category：query: { category: c }。");
        } else if (!/\/menu/.test(h0)) {
            ok = false;
            lines.push("空① path 不对：菜单页地址是 /menu，写 path: '/menu'。");
        }
        const t1 = gbTight(h[1]);
        if (t1 !== 'route.query.category') {
            ok = false;
            if (/params/.test(t1)) lines.push('空②用 route.params 取不到：query 参数要写 route.query.category。');
            else if (/\.value/.test(t1)) lines.push('空② route 不是 ref，不需要 .value：直接写 route.query.category。');
            else if (/route\.query/.test(t1)) lines.push('空② query 字段名不对：地址里参数名是 category，写 route.query.category。');
            else lines.push('空②要从地址的 query 里读分类：route.query.category。');
        }
        const t2 = gbTight(h[2]);
        if (!/d\.cat/.test(t2) || !/category\.value/.test(t2)) {
            ok = false;
            if (/category(?!\.value)/.test(t2) || /category\s*$/.test(t2)) {
                lines.push('空③在 script 里取值少了 .value：category 是 computed，要写 d.cat === category.value。');
            } else if (!/category/.test(t2)) {
                lines.push('空③筛选条件没有用到当前分类：写 d.cat === category.value。');
            } else if (!/d\.cat/.test(t2)) {
                lines.push('空③菜品分类字段是 cat：写 d.cat === category.value。');
            } else {
                lines.push('空③筛选条件写法不对：写 d.cat === category.value。');
            }
        }
        if (ok) {
            const init = d.init || [];
            const hotList = d.hotList || [];
            const soupList = d.soupList || [];
            const hotPath = decodeURIComponent(String(d.hotPath || ''));
            const soupPath = decodeURIComponent(String(d.soupPath || ''));
            if (init.length !== 4) {
                ok = false;
                lines.push('进入菜单后初始应该显示 4 道菜，现在有 ' + init.length + ' 道：检查空③筛选条件是不是把全部菜品也滤掉了。');
            } else if (hotPath.indexOf('category=热菜') === -1) {
                ok = false;
                lines.push('点「热菜」后地址没有变成 ?category=热菜（当前地址：' + (hotPath || '/') + '）：检查空① router.push({ path: \'/menu\', query: { category: c } })。');
            } else if (String(d.hotActive) !== '热菜') {
                ok = false;
                lines.push('地址已经带上 category=热菜，但「热菜」按钮没有高亮：检查空②是不是从 route.query.category 读分类。');
            } else if (hotList.length === 4) {
                ok = false;
                lines.push('地址带上 category=热菜 了，但列表还是 4 道菜没有筛选：检查空③ filter 条件是否真正用到 d.cat 和 category.value。');
            } else if (hotList.length === 0) {
                ok = false;
                lines.push('点「热菜」后一道菜都没了：空③筛选条件写错了，注意 script 里 computed 要用 category.value，字段是 d.cat。');
            } else if (hotList.length !== 2 || hotList.join(' ').indexOf('番茄牛腩饭') === -1 || hotList.join(' ').indexOf('香煎鸡排饭') === -1) {
                ok = false;
                lines.push('热菜分类应该只剩「番茄牛腩饭」和「香煎鸡排饭」2 道，现在筛出来的是：' + hotList.join('、') + '。检查空③条件。');
            } else if (soupPath.indexOf('category=汤品') === -1 || String(d.soupActive) !== '汤品') {
                ok = false;
                lines.push('点「汤品」后地址或高亮没有跟着变（当前地址：' + (soupPath || '/') + '）：检查空①和空②是否都跟着参数 c 变化，而不是写死「热菜」。');
            } else if (soupList.length !== 1 || soupList.join(' ').indexOf('菌菇时蔬汤') === -1) {
                ok = false;
                lines.push('汤品分类应该只剩「菌菇时蔬汤」1 道，现在筛出来的是：' + (soupList.join('、') || '空') + '。检查空③条件。');
            }
        }
        if (ok) lines.push('✓ 通过：点「热菜」地址变 /menu?category=热菜、高亮热菜、只剩 2 道热菜；点「汤品」地址变 ?category=汤品、只剩 1 道汤——分类完全由地址 query 驱动。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！**query 参数写在地址 ? 后面，用 router.push({ path, query }) 写进去、用 route.query.xxx 读出来**，刷新和分享链接都能保留。',
        '条件筛选时注意：script 里 `computed` 的值要写 `.value`，模板里才自动拆开。',
        '去助学把 query 参数用法走一遍，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p6-3-before.svg',
            caption: '这是菜单页现在的样子：点「热菜」只是页面上变了，地址栏还是 /menu，刷新后分类又回到「全部」。',
            paragraphs: [
                ['先看效果图：现在分类只存在页面里的一个变量中。刷新页面变量会重置成「全部」，把链接发给同学，对方打开也永远看到全部菜品。', '如果把选中的分类写进地址栏，刷新和分享都能保留这次选择。'],
                ['我们已经学过用路由跳转页面，这次要把「分类」也一起带在地址上。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p6-3-after.svg',
            caption: '目标效果：点「热菜」，地址变成 /menu?category=热菜，刷新后仍然停在热菜，只显示两道热菜。',
            paragraphs: [
                ['空①的样板 `{ path: \'/menu\', query: { category: c } }`：router.push 里用 `query` 对象把分类拼到地址 `?` 后面，形成 `/menu?category=热菜`。', 'query 适合放这种可选的筛选条件，它不会影响匹配哪个路由组件。'],
                ['空②在页面里把地址上的分类读回来：`route.query.category`，没带参数时是 undefined，后面的 `|| \'全部\'` 会兜底。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p6-3-after.svg',
            caption: '最后看筛选：按钮高亮和菜品列表都跟着 category 走，热菜只剩两道，汤品只剩一道。',
            paragraphs: [
                ['空③写 `d.cat === category.value`：过滤出分类等于当前分类的菜；注意 script 里 `category` 是 computed，取值要写 `.value`。', '三个空填完点「运行预览」：小智会点「去点餐」进入菜单，再依次点「热菜」「汤品」，检查地址栏、高亮按钮和菜品列表是不是一起变。']
            ]
        }
    ]
};

/* ==================== p6-4 路由守卫 · 拦截未扫码访问 ==================== */
window.GUIDE_BASIC['p6-4'] = {
    title: '路由守卫 · 拦截未扫码访问',
    subtitle: '先体会：没扫码也能直接打开菜单地址',
    codeTitle: 'src/router.js / Scan.vue · 扫码拦截',
    chatPlaceholder: '有疑问随时问，例如：next() 和 next("/scan") 有什么区别？',
    coachHint: '这一页用智慧食堂扫码点餐认识全局前置守卫：router.beforeEach 在每次跳转前检查 meta 标记和扫码记录，未扫码就 next(\'/scan\') 拦到扫码页。',
    coachGreeting: '我是小智老师。这一页给菜单页加一道门：没扫码就直接打开菜单地址，会被拦到扫码页，扫码后才能进去。先看效果图，再填四个空，运行预览会先试着直接进菜单，再模拟一次扫码。',
    chips: [
        { q: '路由守卫 beforeEach 在什么时候执行？', a: '每次路由跳转前都会执行，参数是 (to, from, next)：to 是准备去的路由，from 是当前路由，next 决定放行还是改道。' },
        { q: 'next() 和 next("/scan") 区别？', a: 'next() 放行这次跳转；next("/scan") 取消原目标并跳到扫码页；next(false) 直接中断导航。' },
        { q: 'meta 和 localStorage 在守卫里各做什么？', a: '路由 meta.requiresScan 标记哪些页面需要先扫码（如菜单页），localStorage 里的 tableNo 记录用户是否真的扫过码，两个条件一起判断。' },
        { q: '四个空分别怎么填？', a: "空① beforeEach；空② to.meta.requiresScan；空③ '/scan'；空④ requiresScan。" }
    ],
    codeLines: [
        '// src/router.js · 全局前置守卫（每次跳转前先执行）',
        'router.[[0]]((to, from, next) => {               // 空① 注册全局前置守卫',
        "  if ([[1]] && !localStorage.getItem('tableNo')) {  // 空② 目标页面需要扫码吗",
        '    next([[2]])                                  // 空③ 还没扫码，转去扫码页',
        '  } else {',
        '    next()                                       // 已扫码或不需要扫码，直接放行',
        '  }',
        '})',
        '',
        '// src/router.js · 路由表里给菜单页加上标记',
        "{ path: '/menu/:tableNo', name: 'menu', component: Menu, meta: { [[3]]: true } }  // 空④ 标记字段名",
        '',
        '// src/views/Scan.vue · 扫码页（模拟扫码成功）',
        "localStorage.setItem('tableNo', '8')",
        "router.push('/menu/8')"
    ],
    holes: [
        { def: 'beforeEach', placeholder: '注册全局前置守卫的方法名', width: '160px', tip: '空①样板：beforeEach，router.beforeEach((to, from, next) => {...}) 在每次跳转前执行。' },
        { placeholder: '判断目标页面是否需要扫码', width: '230px', tip: '空②：to.meta.requiresScan，读取目标路由在路由表里配的 meta 标记。' },
        { placeholder: '没扫码时跳转的地址', width: '140px', tip: "空③：只填跳转地址 '/scan'，代码里已经写好了 next(...)。" },
        { placeholder: '路由 meta 里的标记名', width: '180px', tip: '空④：meta 里写 requiresScan: true，和守卫里的 to.meta.requiresScan 对应（代码里已有 : true，只填名字）。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const mk = /^\s*['"]?([A-Za-z_$][\w$]*)/.exec(gbTrim(h[3]));
        const metaKey = mk ? mk[1] : '';
        const body = '<div class="mock">' +
            '<div class="mock-head"><span>智慧食堂 · 扫码点餐</span><span class="tag">路由守卫</span></div>' +
            '<div class="url-bar">http://localhost:5173/#<span class="route-path">/</span></div>' +
            '<div class="mock-err"></div>' +
            '<router-view></router-view>' +
            '</div>';
        const js = [
            'var AppVue = window.Vue;',
            'var VueRouter = window.VueRouter;',
            'var HOOK = ' + gbJsLit(gbTight(h[0])) + ';',
            'var COND = ' + gbJsLit(h[1]) + ';',
            'var NEXT_ARG = ' + gbJsLit(h[2]) + ';',
            'var META_KEY = ' + gbJsLit(metaKey) + ';',
            'var errQueue = [];',
            'function noteErr(t) { if (!t) return; if (errQueue.indexOf(t) === -1) errQueue.push(t); var el = document.querySelector(".mock-err"); if (el) el.textContent = errQueue.join("；"); }',
            'function flushErr() { var el = document.querySelector(".mock-err"); if (el && errQueue.length) el.textContent = errQueue.join("；"); }',
            'var storage = (function () {',
            '  try { var s = window.localStorage; s.getItem("__gb_probe"); return s; }',
            '  catch (e) {',
            '    var mem = {};',
            '    return {',
            '      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },',
            '      setItem: function (k, v) { mem[k] = String(v); },',
            '      removeItem: function (k) { delete mem[k]; }',
            '    };',
            '  }',
            '})();',
            'window.__gbStorage = storage;',
            'var router = null;',
            "var HomeComp = { template: '<div class=\"card view-home\"><h1 class=\"view-title\">智慧食堂</h1><p class=\"sub\">扫码点餐首页</p><div class=\"nav-row\"><router-link class=\"nav-menu\" to=\"/menu/8\">直接去 8 号桌菜单</router-link></div></div>' };",
            'var ScanComp = {',
            "  template: '<div class=\"card view-scan\"><h1 class=\"view-title\">扫码页</h1><p class=\"sub\">请扫描桌角二维码确认桌号</p><div class=\"nav-row\"><button class=\"btn scan-btn\" @click=\"doScan\">模拟扫码：8 号桌</button></div></div>',",
            '  setup: function () {',
            '    function doScan() {',
            '      storage.setItem("tableNo", "8");',
            '      try { var p = router.push("/menu/8"); if (p && p.catch) p.catch(function () {}); } catch (e) {}',
            '    }',
            '    return { doScan: doScan };',
            '  }',
            '};',
            'var MenuComp = {',
            "  template: '<div class=\"card view-menu\"><h1 class=\"view-title\">{{ tableNo }} 号桌 · 今日菜单</h1><p class=\"sub\">已扫码，可以开始点餐</p><div class=\"dish\"><span>番茄牛腩饭</span><span class=\"price\">¥18</span></div></div>',",
            '  setup: function () { var route = VueRouter.useRoute(); return { tableNo: route.params.tableNo }; }',
            '};',
            'var metaObj = {};',
            'if (META_KEY) { try { metaObj[META_KEY] = true; } catch (e) {} }',
            'router = VueRouter.createRouter({ history: VueRouter.createMemoryHistory(), routes: [',
            '  { path: "/", name: "home", component: HomeComp },',
            '  { path: "/scan", name: "scan", component: ScanComp },',
            '  { path: "/menu/:tableNo", name: "menu", component: MenuComp, meta: metaObj }',
            '] });',
            'var hookFn = router[HOOK];',
            'if (typeof hookFn !== "function") {',
            '  noteErr("router." + HOOK + " 不是守卫方法：全局前置守卫要注册在 router.beforeEach");',
            '} else if (HOOK === "afterEach") {',
            '  router.afterEach(function () {});',
            '  noteErr("afterEach 是后置钩子：跳转已经放行了，拦不住未扫码访问，要改用 beforeEach");',
            '} else if (HOOK === "beforeEach" || HOOK === "beforeResolve") {',
            '  if (HOOK !== "beforeEach") noteErr("beforeResolve 虽然也能拦，但全局前置守卫的规范写法是 beforeEach");',
            '  router[HOOK](function (to, from, next) {',
            '    var need = false;',
            '    try {',
            '      var f = new Function("to", "from", "return (" + COND + ");");',
            '      need = !!f(to, from) && !storage.getItem("tableNo");',
            '    } catch (e) {',
            '      noteErr("空②守卫条件写法有误：" + (e && e.message ? e.message : e));',
            '      need = false;',
            '    }',
            '    if (need) {',
            '      var target = null;',
            '      try {',
            '        var g = new Function("return (" + NEXT_ARG + ");");',
            '        target = g();',
            '      } catch (e) { target = null; }',
            '      if (target === null || target === undefined || target === false) {',
            '        noteErr("空③跳转目标无效：代码是 next([[2]])，空里只填地址 \'/scan\'");',
            '        next();',
            '      } else {',
            '        next(target);',
            '      }',
            '    } else {',
            '      next();',
            '    }',
            '  });',
            '}',
            'var app = AppVue.createApp({});',
            'app.use(router);',
            'app.mount("#app");',
            'router.afterEach(function (to) { var el = document.querySelector(".route-path"); if (el) el.textContent = to.fullPath; flushErr(); });',
            'router.isReady().then(function () { var el = document.querySelector(".route-path"); if (el) el.textContent = router.currentRoute.value.fullPath; flushErr(); }).catch(function () {});',
            'setTimeout(flushErr, 60);'
        ].join('\n');
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  var first = txt(".view-title");',
            '  var firstPath = txt(".route-path");',
            '  var go = document.querySelector(".nav-menu");',
            '  if (go) go.click();',
            '  setTimeout(function () {',
            '    var blockedTitle = txt(".view-title");',
            '    var blockedPath = txt(".route-path");',
            '    var scanBtn = document.querySelector(".scan-btn");',
            '    if (scanBtn) scanBtn.click();',
            '    setTimeout(function () {',
            '      var st = ""; try { st = window.__gbStorage ? (window.__gbStorage.getItem("tableNo") || "") : ""; } catch (e) {}',
            '      send({ first: first, firstPath: firstPath, hasMenu: !!go, blockedTitle: blockedTitle, blockedPath: blockedPath, hasScan: !!scanBtn, scannedTitle: txt(".view-title"), scannedPath: txt(".route-path"), ls: st, err: txt(".mock-err") });',
            '    }, 240);',
            '  }, 240);',
            '})();'
        ].join('\n');
        return gbPage(body, js, probe, ['router']);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const hook = gbTight(h[0]);
        if (hook !== 'beforeEach') {
            ok = false;
            if (hook === 'afterEach') {
                lines.push('空①写成了 afterEach：后置钩子在跳转完成后才执行，拦不住访问；全局前置守卫要写 beforeEach。');
            } else if (hook === 'beforeResolve') {
                lines.push('空①写成了 beforeResolve：它虽然也能拦，但全局前置守卫的规范写法是 beforeEach。');
            } else if (hook === '') {
                lines.push('空①还没填：注册全局前置守卫用 router.beforeEach。');
            } else {
                lines.push('空①方法名不对（你填的是 ' + (h[0] || '空') + '）：router.beforeEach((to, from, next) => {...}) 才是全局前置守卫。');
            }
        }
        const t1 = gbTight(h[1]);
        if (t1 !== 'to.meta.requiresScan') {
            ok = false;
            if (/params/.test(t1)) lines.push('空②用 to.params 取不到标记：标记配在路由的 meta 里，要写 to.meta.requiresScan。');
            else if (/from\.meta/.test(t1)) lines.push('空②写成了 from.meta：要判断的是准备去的目标页面，用 to.meta.requiresScan。');
            else if (/requiresScan/.test(t1)) lines.push('空②写法不太对：直接写 to.meta.requiresScan（to 是守卫的第一个参数）。');
            else lines.push('空②要判断目标页面是否需要扫码：读取路由 meta 标记，写 to.meta.requiresScan。');
        }
        const nextRaw = gbTrim(h[2]);
        const nextTight = gbTight(nextRaw);
        if (nextTight.indexOf('next(') !== -1) {
            ok = false;
            lines.push("空③只填跳转地址 '/scan'：代码里已经写好了 next([[2]])，再写 next(...) 就变成 next(next(...)) 了。");
        } else if (!(/^['"]\/scan['"]$/.test(nextRaw) || /^\{\s*path\s*:\s*['"]\/scan['"]\s*\}$/.test(nextRaw) || /^\{\s*name\s*:\s*['"]scan['"]\s*\}$/.test(nextRaw))) {
            ok = false;
            lines.push("空③跳转地址不对（你填的是 " + (nextRaw || '空') + "）：扫码页的地址是 /scan，写 '/scan'（或 { path: '/scan' }）。");
        }
        const t3 = gbTight(h[3]);
        if (t3 !== 'requiresScan') {
            ok = false;
            if (/:true/.test(t3)) lines.push('空④只填标记名字 requiresScan：代码里已经写了 : true，重复写会变成语法错误。');
            else if (/["']/.test(h[3])) lines.push('空④不要加引号：meta 对象的键名直接写 requiresScan。');
            else lines.push('空④标记名不对（你填的是 ' + (h[3] || '空') + '）：要写 requiresScan，和守卫里 to.meta.requiresScan 对应。');
        }
        if (ok) {
            const bTitle = String(d.blockedTitle || '');
            const bPath = String(d.blockedPath || '');
            const sTitle = String(d.scannedTitle || '');
            const sPath = String(d.scannedPath || '');
            if (!d.hasMenu) {
                ok = false;
                lines.push('预览里首页没有渲染出菜单入口：检查路由配置与守卫注册是否正常（' + (d.err || '无错误信息') + '）。');
            } else if (bPath !== '/scan' || bTitle.indexOf('扫码页') === -1) {
                ok = false;
                if (bTitle.indexOf('今日菜单') !== -1 || bPath.indexOf('/menu') !== -1) {
                    lines.push('没扫码却直接进了菜单（当前页面：' + (bTitle || '空') + '）：守卫没有拦住。' + (d.err ? '预览提示：' + d.err : '重点检查空② to.meta.requiresScan 与空④ meta 标记名 requiresScan 是否对应。'));
                } else {
                    lines.push('未扫码访问 /menu/8 没有被转到扫码页（当前页面：' + (bTitle || '空') + '，路径 ' + (bPath || '') + '）：检查空① beforeEach 和空③ next(\'/scan\')。');
                }
            } else if (sTitle.indexOf('8 号桌') === -1 || sPath.indexOf('/menu/8') === -1) {
                ok = false;
                lines.push('扫码后没有进入 8 号桌菜单（当前页面：' + (sTitle || '空') + '，路径 ' + (sPath || '') + '）：检查空②守卫条件里 localStorage 已有 tableNo 时应放行，以及空④标记是否生效。');
            } else if (String(d.ls) !== '8') {
                ok = false;
                lines.push('扫码页没有写入桌号记录（localStorage.tableNo）：检查守卫拦截和扫码页写入是否配合正常。');
            }
        }
        if (ok) lines.push("✓ 通过：未扫码访问 /menu/8 被 beforeEach 拦到 /scan 扫码页；模拟扫码写入 tableNo=8 后再进 /menu/8 成功显示 8 号桌菜单——守卫只在需要时拦截。");
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！**全局前置守卫 `router.beforeEach((to, from, next) => {...})` 会在每次跳转前执行**：用 `to.meta.requiresScan` 判断页面是否需要扫码，没扫码就 `next(\'/scan\')` 改道，否则 `next()` 放行。',
        '路由表里用 `meta: { requiresScan: true }` 标记页面；扫码状态放在 `localStorage` 里，两个条件一起判断。',
        '去助学把路由守卫完整写法走一遍，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p6-4-before.svg',
            caption: '这是现在的菜单页：没扫桌角码，直接在地址栏输入 /menu/8 也能进来点餐。',
            paragraphs: [
                ['先看效果图：菜单页只要知道地址就能打开，没扫码的人也能下单，后厨不知道菜该送到哪一桌。', '我们希望在每次跳转前先检查一下：这个页面要不要扫码？用户扫过码没有？'],
                ['前面已经学会了路由配置和跳转，这次在跳转发生前加一道检查。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p6-4-after.svg',
            caption: '目标效果：未扫码访问 /menu/8 被拦到 /scan 扫码页；模拟扫码写入桌号后再进菜单才放行。',
            paragraphs: [
                ['空①的样板 `beforeEach` 是全局前置守卫：`router.beforeEach((to, from, next) => {...})`，每次跳转前都会执行。`to` 是准备去的页面，`next` 决定放行还是改道。', '空②写 `to.meta.requiresScan`：读取目标页面在路由表里配的标记，只有需要扫码的页面才拦。'],
                ["空③写 `next('/scan')`：注意 `next()` 已经写在代码里，空里只填跳转地址 `'/scan'`，表示不放行原页面、转去扫码页。"]
            ]
        },
        {
            step: 3,
            image: 'images/guide-p6-4-after.svg',
            caption: '再看路由表：给菜单页配上 meta: { requiresScan: true }，守卫读到的 to.meta.requiresScan 才是 true。',
            paragraphs: [
                ["空④写 `requiresScan`（代码里已经有 `: true`）。守卫里的判断用的是 `localStorage.getItem('tableNo')`：扫码页扫码成功后写入桌号，守卫发现已经有记录就 `next()` 放行。", '四个空填完后点「运行预览」：小智会先尝试直接进 /menu/8 看有没有被拦到 /scan，再点一下模拟扫码，看能不能顺利进入 8 号桌菜单。']
            ]
        }
    ]
};

/* ==================== p7-1 axios 请求菜单 · 加载与渲染 ==================== */
window.GUIDE_BASIC['p7-1'] = {
    title: 'axios 请求菜单 · 加载与渲染',
    subtitle: '先体会：每个接口都手写 fetch，加载和报错各写一遍',
    codeTitle: 'src/views/Menu.vue · axios 拉取菜单',
    chatPlaceholder: '有疑问随时问，例如：res.data 里到底是什么？',
    coachHint: '这一页用智慧食堂菜单接口认识 axios：axios.get 发请求、await 等结果、res.data 取数据渲染、onMounted 里调用，并用 loading / error 控制页面状态。',
    coachGreeting: '我是小智老师。这一页菜单不再写死在页面里，而是从接口拉回来。先看效果图，再填四个空，运行预览会看到「加载中 → 菜品列表」的真实过程。',
    chips: [
        { q: 'axios 和 fetch 有什么区别？', a: 'axios 返回的响应里已经帮你把 JSON 解析好放在 res.data，非 2xx 状态会自动进 catch；fetch 需要自己判断 res.ok、再 res.json()，每个接口都要重复写。' },
        { q: 'res.data 是什么？', a: 'axios 把服务器返回的响应体放在 res.data 里（已经解析成 JS 对象/数组），模板要用的菜单数组就是它。' },
        { q: '为什么要在 onMounted 里调用 loadMenu？', a: 'onMounted 是组件挂载完成后的钩子，在这里调用 loadMenu 会只在组件挂载后请求一次；写 onMounted(loadMenu) 不要加括号，加了会在 setup 阶段立刻执行。' },
        { q: '四个空分别怎么填？', a: "空① axios.get('/api/menu')；空② res.data；空③ onMounted(loadMenu)；空④ loading。" }
    ],
    codeLines: [
        '// src/views/Menu.vue · 脚本',
        "import { ref, onMounted } from 'vue'",
        "import axios from 'axios'",
        '',
        'const dishes = ref([])',
        'const loading = ref(false)',
        "const error = ref('')",
        '',
        'async function loadMenu() {',
        '  loading.value = true',
        "  error.value = ''",
        '  try {',
        '    const res = await [[0]]        // 空① 请求菜单接口',
        '    dishes.value = [[1]]           // 空② 把接口返回的菜单数组交给 dishes',
        '  } catch (e) {',
        "    error.value = '菜单加载失败，请稍后重试'",
        '  } finally {',
        '    loading.value = false',
        '  }',
        '}',
        '',
        '[[2]]                              // 空③ 组件挂载后自动调用 loadMenu',
        '',
        '<!-- src/views/Menu.vue · 模板 -->',
        '<div v-if="[[3]]" class="tip loading">菜单加载中…</div>   <!-- 空④ 加载状态条件 -->',
        '<div v-else-if="error" class="empty">{{ error }}</div>',
        '<ul v-else class="dishes">',
        '  <li v-for="d in dishes" :key="d.id" class="dish">{{ d.name }} ¥{{ d.price }}</li>',
        '</ul>'
    ],
    holes: [
        { def: "axios.get('/api/menu')", placeholder: '用 axios 请求菜单接口', width: '240px', tip: "空①样板：axios.get('/api/menu')，接口地址是 /api/menu。" },
        { placeholder: '把返回的菜单数组交给 dishes', width: '140px', tip: '空②：res.data 就是接口返回的菜单数组。' },
        { placeholder: '组件挂载完成后调用', width: '220px', tip: '空③：onMounted(loadMenu)，注意 loadMenu 后面不要加括号。' },
        { placeholder: '加载中状态变量', width: '120px', tip: '空④：v-if="loading"，加载时显示提示，拿到数据后 loading 变 false 就隐藏。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const condExpr = gbTight(h[3]).replace(/[<>&"]/g, '') || 'false';
        const body = '<div class="mock">' +
            '<div class="mock-head"><span>智慧食堂 · 今日菜单</span><button class="btn reload-btn" @click="loadMenu">重新加载</button></div>' +
            '<div class="mock-err"></div>' +
            '<div v-if="' + condExpr + '" class="tip loading">菜单加载中…</div>' +
            '<div v-else-if="error" class="empty">{{ error }}</div>' +
            '<ul v-else class="dishes">' +
            '<li class="dish" v-for="d in dishes" :key="d.id"><span>{{ d.name }}</span><span class="price">¥{{ d.price }}</span></li>' +
            '</ul>' +
            '</div>';
        const js = [
            'var H = [' + gbJsLit(h[0]) + ', ' + gbJsLit(h[1]) + ', ' + gbJsLit(h[2]) + ', ' + gbJsLit(h[3]) + '];',
            'var errMsg = "";',
            'function mark(t) { if (!t) return; if (!errMsg) errMsg = t; var el = document.querySelector(".mock-err"); if (el) el.textContent = errMsg; }',
            'axios.defaults.adapter = function (config) {',
            '  return new Promise(function (resolve, reject) {',
            '    setTimeout(function () {',
            '      if (config.url === "/api/menu") {',
            '        resolve({ data: [',
            "          { id: 1, name: '番茄牛腩饭', price: 18 },",
            "          { id: 2, name: '香煎鸡排饭', price: 16 },",
            "          { id: 3, name: '菌菇时蔬汤', price: 6 },",
            "          { id: 4, name: '扬州炒饭', price: 12 }",
            '        ], status: 200, statusText: "OK", headers: {}, config: config, request: {} });',
            '      } else {',
            '        var err = new Error("Request failed with status code 404");',
            '        err.config = config;',
            '        err.response = { status: 404, data: { message: "接口不存在" }, headers: {}, config: config };',
            '        reject(err);',
            '      }',
            '    }, 600);',
            '  });',
            '};',
            'var createApp = Vue.createApp; var ref = Vue.ref; var onMounted = Vue.onMounted;',
            'createApp({',
            '  setup: function () {',
            '    var dishes = ref([]);',
            '    var loading = ref(false);',
            '    var error = ref("");',
            '    function loadMenu() {',
            '      loading.value = true;',
            '      error.value = "";',
            '      var req;',
            '      try {',
            '        var build = new Function("axios", "return (" + H[0] + ");");',
            '        req = Promise.resolve(build(axios));',
            '      } catch (e) {',
            '        loading.value = false;',
            '        error.value = "菜单加载失败，请稍后重试";',
            '        mark("空①写法有误：" + (e && e.message ? e.message : e));',
            '        return Promise.resolve();',
            '      }',
            '      return req.then(function (res) {',
            '        if (res && typeof res === "object" && !("data" in res)) {',
            '          mark("空①返回的不是 axios 响应对象：要用 axios.get(\'/api/menu\')");',
            '        }',
            '        var list;',
            '        try {',
            '          var read = new Function("res", "return (" + H[1] + ");");',
            '          list = read(res);',
            '        } catch (e) {',
            '          list = undefined;',
            '          mark("空②写法有误：" + (e && e.message ? e.message : e));',
            '        }',
            '        if (Array.isArray(list)) {',
            '          dishes.value = list;',
            '        } else {',
            '          dishes.value = [];',
            '          error.value = "接口数据格式不对：菜单数组没有拿到";',
            '          mark("空②拿到的不是菜单数组（res.data 才是接口返回的菜单数组）");',
            '        }',
            '      }).catch(function (e) {',
            '        dishes.value = [];',
            '        error.value = "菜单加载失败，请稍后重试";',
            '        if (!errMsg) mark("接口请求失败：" + (e && e.response && e.response.status ? "HTTP " + e.response.status : "接口地址或写法不对"));',
            '      }).then(function () {',
            '        loading.value = false;',
            '      });',
            '    }',
            '    var mountRaw = H[2];',
            '    var mountTight = mountRaw.replace(/\\s+/g, "");',
            '    if (/onMounted\\s*\\(/.test(mountRaw)) {',
            '      try {',
            '        if (mountTight === "onMounted(loadMenu())") {',
            '          loadMenu();',
            '        } else if (mountTight === "onMounted(loadMenu)" || /loadMenu/.test(mountRaw)) {',
            '          new Function("onMounted", "loadMenu", mountRaw)(onMounted, loadMenu);',
            '        } else {',
            '          mark("空③ onMounted 里要调用 loadMenu");',
            '        }',
            '      } catch (e) {',
            '        mark("空③挂载写法有误：" + (e && e.message ? e.message : e));',
            '      }',
            '    } else {',
            '      mark("空③没有调用 onMounted，组件挂载后不会自动加载菜单");',
            '    }',
            '    return { dishes: dishes, loading: loading, error: error, loadMenu: loadMenu };',
            '  }',
            '}).mount("#app");'
        ].join('\n');
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  function list() { var ns = document.querySelectorAll(".dish"); var a = []; for (var i = 0; i < ns.length; i++) { a.push(ns[i].textContent.replace(/\\s+/g, " ").trim()); } return a; }',
            '  var startLoading = !!document.querySelector(".tip.loading");',
            '  setTimeout(function () {',
            '    var first = list();',
            '    var errText = txt(".empty");',
            '    var btn = document.querySelector(".reload-btn");',
            '    if (btn) btn.click();',
            '    setTimeout(function () {',
            '      var loadingOnReload = !!document.querySelector(".tip.loading");',
            '      setTimeout(function () {',
            '        send({ startLoading: startLoading, first: first, errText: errText, reloadDishes: list(), loadingOnReload: loadingOnReload, err: txt(".mock-err") });',
            '      }, 700);',
            '    }, 40);',
            '  }, 700);',
            '})();'
        ].join('\n');
        return gbPage(body, js, probe, ['axios']);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const t0 = gbTight(h[0]);
        if (!/^axios\.get\(['"]\/api\/menu['"]\)$/.test(t0)) {
            ok = false;
            if (/fetch/.test(t0)) {
                lines.push("空①用的是 fetch：这一页请用 axios 发请求，写 axios.get('/api/menu')。");
            } else if (!/axios\.get/.test(t0)) {
                lines.push("空①没有用 axios.get 发请求：写 axios.get('/api/menu')。");
            } else if (!/\/api\/menu/.test(t0)) {
                lines.push("空①接口地址不对：菜单接口地址是 /api/menu，写 axios.get('/api/menu')。");
            } else if (/axios\.get\([^)'"]+\)/.test(t0)) {
                lines.push("空①地址要作为字符串参数传进去并带引号：axios.get('/api/menu')。");
            } else {
                lines.push("空①写法不太对：应该是 axios.get('/api/menu')。");
            }
        }
        const t1 = gbTight(h[1]);
        if (t1 !== 'res.data') {
            ok = false;
            if (t1 === 'res') lines.push('空②写成了 res：res 是整个响应对象，接口返回的菜单数组在 res.data 里。');
            else if (/^res\.data\./.test(t1)) lines.push('空②多取了一层：res.data 本身就是菜单数组，不需要再往下一层取。');
            else lines.push('空②数据取错了：axios 把响应体放在 res.data，这里写 res.data。');
        }
        const mt = gbTight(h[2]);
        if (!/onMounted/.test(mt)) {
            ok = false;
            if (/mounted/i.test(mt)) lines.push('空③钩子名不对：Vue 3 组合式 API 里是 onMounted(loadMenu)。');
            else lines.push('空③没有用 onMounted：组件挂载后自动加载要写 onMounted(loadMenu)。');
        } else if (/^onMounted\(loadMenu\(\)\)$/.test(mt)) {
            ok = false;
            lines.push('空③写成了 onMounted(loadMenu())：多了一对括号会在 setup 阶段立刻执行；改成 onMounted(loadMenu)，把函数本身交给钩子。');
        } else if (!/loadMenu/.test(mt)) {
            ok = false;
            lines.push('空③ onMounted 里要调用 loadMenu：写 onMounted(loadMenu)。');
        }
        const t3 = gbTight(h[3]);
        if (t3 !== 'loading') {
            ok = false;
            if (/loading\.value/.test(t3)) lines.push('空④在模板里不用写 .value：模板会自动拆开 ref，写 v-if="loading" 就好（空里只填 loading）。');
            else if (/error/.test(t3)) lines.push('空④条件写成了 error：加载中的提示应该由 loading 控制，空里填 loading。');
            else lines.push('空④加载条件的变量名不对：上面定义的是 loading，空里填 loading。');
        }
        if (ok) {
            const first = d.first || [];
            const reload = d.reloadDishes || [];
            if (!d.startLoading) {
                ok = false;
                lines.push('预览一开始没有出现「菜单加载中…」：检查空④ v-if="loading" 是否生效，以及空③ onMounted(loadMenu) 是否让请求在挂载后立刻开始。');
            } else if (first.length !== 4) {
                ok = false;
                const et = String(d.errText || '');
                const er = String(d.err || '');
                if (et.indexOf('加载失败') !== -1 || er.indexOf('请求失败') !== -1) {
                    lines.push('菜单加载失败了（预览提示：' + (er || et) + '）：检查空①的接口地址是不是 /api/menu。');
                } else if (et.indexOf('数据格式') !== -1) {
                    lines.push('接口返回了但没拿到菜单数组：空②要写 res.data。');
                } else {
                    lines.push('只显示了 ' + first.length + ' 道菜（应该是 4 道）：检查空①请求和空② res.data 的取值。');
                }
            } else if (!d.loadingOnReload) {
                ok = false;
                lines.push('点「重新加载」后没有先回到「菜单加载中…」状态：loadMenu 开头要有 loading.value = true，模板里空④写 loading。');
            } else if (reload.length !== 4) {
                ok = false;
                lines.push('点「重新加载」后菜品没有重新渲染出 4 道：检查 loadMenu 里的请求和数据赋值是否完整。');
            }
        }
        if (ok) lines.push("✓ 通过：组件挂载后自动 axios.get('/api/menu')，请求期间显示「菜单加载中…」，拿到 res.data 后渲染 4 道菜；点「重新加载」也能再次走完加载 → 列表。");
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！用 axios 拿数据记住四步：**axios.get 发请求 → await 等结果 → res.data 取数据 → 渲染到页面**。',
        '`onMounted(loadMenu)` 让组件挂载后自动加载一次（别写成 `loadMenu()`）；`loading` 和 `error` 两个变量控制加载中和失败时的页面提示。',
        '去助学看 axios 的更多用法，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p7-1-before.svg',
            caption: '这是以前的菜单页：用原生 fetch 写了一遍又一遍，加载中提示和失败提示经常漏写，页面要么空白要么一直卡着。',
            paragraphs: [
                ['先看效果图：菜单数据在后台接口里，页面刚打开时还没拿到，要看得到「加载中」提示；请求失败时也要给一句能看懂的提示，而不是空白。', '以前每个接口都用原生 fetch，要自己转 JSON、自己判断状态码、自己写报错，写好几遍。'],
                ['这一页我们请一个更省事的请求工具来帮忙，先把菜单拉回来渲染到页面上。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p7-1-after.svg',
            caption: '目标效果：打开页面先显示「菜单加载中…」，接口返回后渲染 4 道菜；请求失败会显示「菜单加载失败，请稍后重试」。',
            paragraphs: [
                ["空①的样板 `axios.get('/api/menu')`：**axios** 发出 GET 请求并返回 Promise，用 `await` 等它回来；接口地址就是 `/api/menu`。", '空②写 `res.data`：axios 已经把响应的 JSON 解析好放在 `res.data`，这里就是菜单数组，直接交给 `dishes`。'],
                ['空③写 `onMounted(loadMenu)`：组件挂载完成后自动调用一次；注意只传函数名，不要写 `loadMenu()`，否则还没挂载就执行了。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p7-1-after.svg',
            caption: '再看模板里的三种状态：加载中显示提示、失败显示错误文案、成功显示菜品列表——它们由 loading 和 error 两个变量控制。',
            paragraphs: [
                ['空④写 `loading`：`v-if="loading"` 在请求期间显示「菜单加载中…」；请求结束的 `finally` 把 `loading.value` 改回 false，列表就显示出来。', 'catch 里给 `error` 赋了失败文案，模板的 `v-else-if="error"` 就会显示出来。'],
                ['四个空填完后点「运行预览」：预览里接口会先「转圈」一下再返回菜单，小智会检查加载提示、菜品列表和重新加载是否都正常。']
            ]
        }
    ]
};

/* ==================== p7-2 axios 拦截器 · 统一请求与错误提示 ==================== */
window.GUIDE_BASIC['p7-2'] = {
    title: 'axios 拦截器 · 统一请求与错误提示',
    subtitle: '先体会：每个请求都手写 token，报错提示各写各的',
    codeTitle: 'src/api/request.js · 请求实例与拦截器',
    chatPlaceholder: '有疑问随时问，例如：为什么响应拦截器要 return response.data？',
    coachHint: '这一页用智慧食堂统一请求封装认识 axios 实例与拦截器：axios.create 配 baseURL/timeout，请求拦截器统一加 token，响应拦截器统一解包数据和提示错误。',
    coachGreeting: '我是小智老师。这一页我们把点餐系统的请求收拢到一处：统一带 token、统一取数据、统一弹错误提示。先看效果图，再填四个空，运行预览会依次模拟成功、401 和 500 三种情况。',
    chips: [
        { q: 'axios.create 做了什么？', a: "创建一个带默认配置的 axios 实例，比如 baseURL: '/api' 让后面写 request.get('/menu') 自动拼成 /api/menu，timeout 统一设置超时时间；之后所有接口都用这个实例发请求。" },
        { q: '请求拦截器里 return config 有什么用？', a: '请求拦截器会在每个请求发出前执行，拿到配置对象 config；改完 headers 后必须 return config，请求才会带着改好的配置继续发出去。' },
        { q: '响应拦截器为什么返回 response.data？', a: 'axios 原始响应是 { data, status, headers, config }，业务里通常只关心 data。响应拦截器里 return response.data，后面每个接口拿到的就直接是数据，不用再写 res.data。' },
        { q: '四个空分别怎么填？', a: "空① { baseURL: '/api', timeout: 5000 }；空② config.headers.Authorization = 'Bearer ' + token；空③ return response.data；空④ showTip(msg)。" }
    ],
    codeLines: [
        '// src/api/request.js · 统一请求实例',
        "import axios from 'axios'",
        "import { showTip } from '@/utils/tip'    // 统一顶部提示函数（已写好）",
        '',
        'const request = axios.create([[0]])      // 空① 实例默认配置',
        '',
        'request.interceptors.request.use(function (config) {',
        "  const token = localStorage.getItem('token') || 'demo-token'",
        '  [[1]]                                  // 空② 给请求头带上 token',
        '  return config                          // 改完要返回 config',
        '})',
        '',
        'request.interceptors.response.use(',
        '  function (response) {',
        '    [[2]]                                // 空③ 只把数据返回给业务',
        '  },',
        '  function (error) {',
        '    const msg = error.response && error.response.status === 401',
        "      ? '登录已过期，请重新登录' : '网络开小差了，请稍后再试'",
        '    [[3]]                                // 空④ 统一弹出错误提示',
        '    return Promise.reject(error)',
        '  }',
        ')',
        'export default request',
        '',
        '// src/api/menu.js · 业务接口（使用实例）',
        "export function getMenu() { return request.get('/menu') }   // 实际请求 /api/menu"
    ],
    holes: [
        { def: "{ baseURL: '/api', timeout: 5000 }", placeholder: '实例的 baseURL 与 timeout', width: '300px', tip: "空①样板：{ baseURL: '/api', timeout: 5000 }，之后 request.get('/menu') 会自动拼成 /api/menu。" },
        { placeholder: '给 config 加 Authorization 请求头', width: '320px', tip: "空②：config.headers.Authorization = 'Bearer ' + token，后面已经有 return config 了。" },
        { placeholder: '返回响应里的数据', width: '220px', tip: '空③：return response.data，业务代码拿到的就直接是数据，不用再写 res.data。' },
        { placeholder: '调用统一提示函数', width: '140px', tip: '空④：showTip(msg)，把 401 / 其他错误对应的 msg 传给统一提示函数。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const body = '<div class="mock">' +
            '<div class="mock-head"><span>智慧食堂 · 统一请求</span><span class="tag">axios 拦截器</span></div>' +
            '<div class="bar">' +
            '<button class="btn btn-ok">加载菜单</button>' +
            '<button class="btn ghost-btn btn-401">模拟 401</button>' +
            '<button class="btn ghost-btn btn-500">模拟 500</button>' +
            '</div>' +
            '<div class="toast">（暂无提示）</div>' +
            '<div class="kv">请求头：<span class="auth-badge">尚未请求</span></div>' +
            '<div class="status-line">状态：<span class="state-text">等待操作</span></div>' +
            '<div class="mock-err"></div>' +
            '<ul class="list dishes"></ul>' +
            '</div>';
        const js = [
            '(function () {',
            '  var H = [' + gbJsLit(h[0]) + ', ' + gbJsLit(h[1]) + ', ' + gbJsLit(h[2]) + ', ' + gbJsLit(h[3]) + '];',
            '  var toast = document.querySelector(".toast");',
            '  var authBadge = document.querySelector(".auth-badge");',
            '  var stateText = document.querySelector(".state-text");',
            '  var listEl = document.querySelector(".dishes");',
            '  var errEl = document.querySelector(".mock-err");',
            '  function mark(t) { if (!t) return; if (errEl && !errEl.textContent) errEl.textContent = t; }',
            '  function setState(t) { if (stateText) stateText.textContent = t; }',
            '  function setToast(t, okCls) { if (toast) { toast.textContent = t || "（暂无提示）"; toast.className = okCls ? "toast ok" : "toast"; } }',
            '  window.showTip = function (msg) { setToast(String(msg), false); };',
            '  function combine(base, url) {',
            '    if (!base) return String(url || "");',
            '    return String(base).replace(/\\/+$/, "") + "/" + String(url || "").replace(/^\\/+/, "");',
            '  }',
            '  function readHeader(config, name) {',
            '    var out = "";',
            '    try {',
            '      var hd = config.headers || {};',
            '      if (typeof hd.get === "function") { out = hd.get(name) || hd.get("authorization") || ""; }',
            '      if (!out) { out = hd[name] || hd[name.toLowerCase()] || ""; }',
            '    } catch (e) {}',
            '    return out ? String(out) : "";',
            '  }',
            '  function adapter(config) {',
            '    var full = combine(config.baseURL, config.url);',
            '    var auth = readHeader(config, "Authorization");',
            '    if (authBadge) authBadge.textContent = auth ? ("Authorization: " + auth) : "未携带 Authorization";',
            '    return new Promise(function (resolve, reject) {',
            '      setTimeout(function () {',
            '        if (full === "/api/menu") {',
            '          resolve({ data: [',
            "            { id: 1, name: '番茄牛腩饭', price: 18 },",
            "            { id: 2, name: '香煎鸡排饭', price: 16 },",
            "            { id: 3, name: '菌菇时蔬汤', price: 6 },",
            "            { id: 4, name: '扬州炒饭', price: 12 }",
            '          ], status: 200, statusText: "OK", headers: {}, config: config, request: {} });',
            '        } else if (full === "/api/profile") {',
            '          var e1 = new Error("Request failed with status code 401");',
            '          e1.config = config;',
            '          e1.response = { status: 401, statusText: "Unauthorized", data: { message: "未登录" }, headers: {}, config: config };',
            '          reject(e1);',
            '        } else if (full === "/api/order") {',
            '          var e2 = new Error("Request failed with status code 500");',
            '          e2.config = config;',
            '          e2.response = { status: 500, statusText: "Server Error", data: { message: "服务器错误" }, headers: {}, config: config };',
            '          reject(e2);',
            '        } else {',
            '          var e3 = new Error("Request failed with status code 404");',
            '          e3.config = config;',
            '          e3.response = { status: 404, statusText: "Not Found", data: { message: "接口不存在" }, headers: {}, config: config };',
            '          reject(e3);',
            '        }',
            '      }, 60);',
            '    });',
            '  }',
            '  var service;',
            '  try {',
            '    var getCfg = new Function("return (" + H[0] + ");");',
            '    var opts = getCfg();',
            '    if (!opts || typeof opts !== "object") { opts = {}; mark("空①配置应该是一个对象：{ baseURL: \'/api\', timeout: 5000 }"); }',
            '    service = axios.create(Object.assign({}, opts, { adapter: adapter }));',
            '  } catch (e) {',
            '    mark("空①实例配置加载失败：" + (e && e.message ? e.message : e));',
            '    service = axios.create({ adapter: adapter });',
            '  }',
            '  service.interceptors.request.use(function (config) {',
            '    var token = "demo-token";',
            '    try {',
            '      var run = new Function("config", "token", H[1]);',
            '      run(config, token);',
            '    } catch (e) {',
            '      mark("空②写法有误：" + (e && e.message ? e.message : e));',
            '    }',
            '    return config;',
            '  });',
            '  service.interceptors.response.use(',
            '    function (response) {',
            '      try {',
            '        var unwrap = new Function("response", H[2]);',
            '        return unwrap(response);',
            '      } catch (e) {',
            '        mark("空③写法有误：" + (e && e.message ? e.message : e));',
            '        return undefined;',
            '      }',
            '    },',
            '    function (error) {',
            '      var msg = error && error.response && error.response.status === 401 ? "登录已过期，请重新登录" : "网络开小差了，请稍后再试";',
            '      try {',
            '        var tipFn = new Function("msg", "showTip", H[3]);',
            '        tipFn(msg, window.showTip);',
            '      } catch (e) {',
            '        mark("空④写法有误：" + (e && e.message ? e.message : e));',
            '      }',
            '      return Promise.reject(error);',
            '    }',
            '  );',
            '  function loadMenu() {',
            '    setToast("", true);',
            '    if (listEl) listEl.innerHTML = "";',
            '    setState("请求中…");',
            '    service.get("/menu").then(function (data) {',
            '      if (Array.isArray(data)) {',
            '        setState("成功：拿到 " + data.length + " 道菜");',
            '        for (var i = 0; i < data.length; i++) {',
            '          var li = document.createElement("li");',
            '          li.className = "dish";',
            '          li.innerHTML = "<span>" + data[i].name + "</span><span class=\\"price\\">¥" + data[i].price + "</span>";',
            '          listEl.appendChild(li);',
            '        }',
            '      } else {',
            '        setState("响应拦截器返回的不是菜单数组：业务拿到的是 " + (data === undefined ? "undefined" : typeof data));',
            '        mark("空③响应拦截器要把 response.data 返回给业务");',
            '      }',
            '    }).catch(function (err) {',
            '      setState("请求失败：状态码 " + (err && err.response ? err.response.status : "未知"));',
            '    });',
            '  }',
            '  var bOk = document.querySelector(".btn-ok");',
            '  if (bOk) bOk.addEventListener("click", loadMenu);',
            '  var b401 = document.querySelector(".btn-401");',
            '  if (b401) b401.addEventListener("click", function () { setState("正在请求 401 接口…"); service.get("/profile").catch(function () {}); });',
            '  var b500 = document.querySelector(".btn-500");',
            '  if (b500) b500.addEventListener("click", function () { setState("正在请求 500 接口…"); service.get("/order").catch(function () {}); });',
            '})();'
        ].join('\n');
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  function dishes() { var ns = document.querySelectorAll(".dishes .dish"); var a = []; for (var i = 0; i < ns.length; i++) { a.push(ns[i].textContent.replace(/\\s+/g, " ").trim()); } return a; }',
            '  var okBtn = document.querySelector(".btn-ok");',
            '  if (okBtn) okBtn.click();',
            '  setTimeout(function () {',
            '    var menuDishes = dishes(); var auth = txt(".auth-badge"); var state = txt(".state-text"); var toast1 = txt(".toast");',
            '    var b401 = document.querySelector(".btn-401"); if (b401) b401.click();',
            '    setTimeout(function () {',
            '      var toast401 = txt(".toast");',
            '      var b500 = document.querySelector(".btn-500"); if (b500) b500.click();',
            '      setTimeout(function () {',
            '        send({ menuDishes: menuDishes, auth: auth, state: state, toast1: toast1, toast401: toast401, toast500: txt(".toast"), err: txt(".mock-err") });',
            '      }, 170);',
            '    }, 170);',
            '  }, 170);',
            '})();'
        ].join('\n');
        return gbPage(body, js, probe, ['axios']);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const t0 = gbTight(h[0]);
        if (!/^\{.*\}$/.test(t0)) {
            ok = false;
            lines.push("空①要写成一个配置对象：{ baseURL: '/api', timeout: 5000 }，外面的大括号不能少。");
        } else {
            if (!/baseURL/.test(t0)) {
                ok = false;
                lines.push("空①缺少 baseURL：实例要配 baseURL: '/api'，后面 get('/menu') 才会拼成 /api/menu。");
            } else if (!/baseURL:['"]\/api['"]/.test(t0)) {
                ok = false;
                lines.push("空① baseURL 不对：项目接口都以 /api 开头，写 baseURL: '/api'。");
            }
            if (!/timeout:/.test(t0)) {
                ok = false;
                lines.push('空①缺少 timeout：实例里要统一设置超时时间，比如 timeout: 5000。');
            } else if (!/timeout:\d+/.test(t0)) {
                ok = false;
                lines.push('空① timeout 要写毫秒数字（如 timeout: 5000），不要加引号或单位。');
            }
        }
        const t1 = gbTight(h[1]);
        if (!/config\.headers\.authorization=/i.test(t1)) {
            ok = false;
            if (/headers\.authorization=/i.test(t1) && !/config\.headers/i.test(t1)) lines.push('空②少写了 config.：要改的是配置对象的请求头，写 config.headers.Authorization = ...。');
            else if (/authorization/i.test(t1) && !/headers/i.test(t1)) lines.push('空② token 要加到请求头上：config.headers.Authorization = \'Bearer \' + token。');
            else if (/headers/i.test(t1) && !/authorization/i.test(t1)) lines.push("空②请求头字段名不对：统一用 Authorization，写 config.headers.Authorization = 'Bearer ' + token。");
            else lines.push("空②还没把 token 加到请求头上：写 config.headers.Authorization = 'Bearer ' + token。");
        } else if (!/bearer/i.test(t1) || !/token/.test(t1)) {
            ok = false;
            lines.push("空②请求头格式不对：要拼成 'Bearer ' + token，Bearer 和 token 都不能少。");
        }
        const t2 = gbTight(h[2]);
        if (!/return/.test(t2)) {
            ok = false;
            lines.push('空③少了 return：拦截器要 return response.data，业务才能拿到数据。');
        } else if (!/response\.data/.test(t2)) {
            ok = false;
            lines.push('空③返回了整个响应对象：业务要的是数据，写 return response.data。');
        }
        const t3 = gbTight(h[3]);
        if (!/showTip\(/.test(t3)) {
            ok = false;
            lines.push('空④没有调用统一提示函数：写 showTip(msg)，把统一文案弹出来。');
        } else if (!/msg/.test(t3)) {
            ok = false;
            lines.push("空④参数要传 msg 变量：写 showTip(msg)，401 和其他错误才能显示不同文案，写死一句话就分不出来了。");
        }
        if (ok) {
            const dishes = d.menuDishes || [];
            const auth = String(d.auth || '');
            if (auth.indexOf('Bearer demo-token') === -1) {
                ok = false;
                lines.push('请求头里没有带上 Authorization: Bearer demo-token（预览显示：' + (auth || '空') + '）：检查空②有没有在请求拦截器里改 config.headers 并返回 config。');
            } else if (dishes.length !== 4) {
                ok = false;
                const st = String(d.state || '');
                const er = String(d.err || '');
                if (st.indexOf('不是菜单数组') !== -1) {
                    lines.push('业务没拿到菜单数组（预览状态：' + st + '）：检查空③是否真的 return response.data。');
                } else if (st.indexOf('404') !== -1) {
                    lines.push('请求返回 404（预览状态：' + st + '）：检查空①实例的 baseURL 是否配成 /api。');
                } else {
                    lines.push('点「加载菜单」没渲染出 4 道菜（预览状态：' + (st || '空') + '，提示：' + (er || '无') + '）：检查空①③的配置和返回。');
                }
            } else if (String(d.toast401).indexOf('登录已过期') === -1) {
                ok = false;
                lines.push('点「模拟 401」后提示不对（当前提示：' + (d.toast401 || '空') + '）：响应拦截器错误分支要调用 showTip(msg)，401 时 msg 是「登录已过期，请重新登录」。');
            } else if (String(d.toast500).indexOf('网络开小差') === -1) {
                ok = false;
                lines.push('点「模拟 500」后提示不对（当前提示：' + (d.toast500 || '空') + '）：空④要传 msg 变量，不能写死 401 的文案。');
            }
        }
        if (ok) lines.push('✓ 通过：实例统一配 baseURL 和 timeout；请求拦截器自动加上 Authorization: Bearer demo-token；响应拦截器解包出 4 道菜，401 提示「登录已过期，请重新登录」，500 提示「网络开小差了，请稍后再试」。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！拦截器的分工：**axios.create 统一 baseURL / timeout；请求拦截器在发出前统一加 token 并 return config；响应拦截器成功时 return response.data，失败时统一提示并 Promise.reject(error)**。',
        '401 和 500 的文案不同，靠的是错误分支里的 `msg` 变量传给 `showTip(msg)`，写死一句话就区分不开了。',
        '去助学看请求封装的完整写法，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p7-2-before.svg',
            caption: '这是现在的点餐系统：每个页面各写各的请求，有的忘了带 token，401/500 报错提示到处都是。',
            paragraphs: [
                ['先看效果图：菜单页、订单页、个人中心每个接口都要复制一遍「加 token、取 res.data、写 catch 提示」，改一次 token 规则要翻好几个文件。', '而且每个地方报错文案还不一样，用户根本不知道发生了什么。'],
                ['这一页我们建一个统一的请求实例，让所有接口都从它发出去，把公共的事在一处做完。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p7-2-after.svg',
            caption: '目标效果：点「加载菜单」，请求自动带上 Authorization 头并拿到 4 道菜；点「模拟 401」「模拟 500」，顶部统一显示对应错误提示。',
            paragraphs: [
                ["空①的样板 `axios.create({ baseURL: '/api', timeout: 5000 })`：创建一个**实例**，后面 `request.get('/menu')` 会自动拼成 `/api/menu`，并且统一 5 秒超时。", "空②写在请求拦截器里：`config.headers.Authorization = 'Bearer ' + token`，每个请求发出前自动加上 token；改完后面已有 `return config` 把配置交回去。"],
                ['**拦截器**分请求和响应两道：请求拦截器在发出前动手，响应拦截器在回来后才动手。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p7-2-after.svg',
            caption: '再看响应拦截器：成功时只返回 response.data 给业务；失败时按状态码取统一文案，用 showTip 弹出提示并把错误继续抛出。',
            paragraphs: [
                ["空③写 `return response.data`：业务代码拿到 request.get('/menu') 的结果时，直接就是数据数组，不用再 `.data`。", '空④写 `showTip(msg)`：401 弹「登录已过期，请重新登录」，其他错误弹「网络开小差了，请稍后再试」；注意用 `msg` 变量，写死一句话就分不出两种错误了。'],
                ['四个空填完后点「运行预览」：小智会依次点「加载菜单」「模拟 401」「模拟 500」，检查请求头、菜品列表和两处提示是不是都对。']
            ]
        }
    ]
};

/* ==================== p7-3 axios 提交订单 · 轮询订单状态 ==================== */
window.GUIDE_BASIC['p7-3'] = {
    title: 'axios 提交订单 · 轮询订单状态',
    subtitle: '先体会：下单后不知道什么时候出餐，只能手动刷新',
    codeTitle: 'src/views/Order.vue · 下单与状态轮询',
    chatPlaceholder: '有疑问随时问，例如：定时器为什么一定要清理？',
    coachHint: '这一页用智慧食堂提交订单认识 axios.post 与轮询：拿到 orderId 后用 setInterval 定时查询，状态变成已出餐时 clearInterval 停止，组件卸载时也要清理。',
    coachGreeting: '我是小智老师。这一页提交订单后，页面会自动盯着后厨状态：每 400ms 查一次，变成「已出餐」就停下来。先看效果图，再填四个空，运行预览看订单状态一步步变化。',
    chips: [
        { q: 'axios.post 怎么传请求体？', a: "axios.post(url, data)，第二个参数就是请求体对象，比如 axios.post('/api/orders', order)，axios 会自动用 JSON 发送。" },
        { q: 'res.data.orderId 从哪里来？', a: "提交订单接口返回 { orderId: 'ORD...' }，axios 把它放在 res.data 里，所以订单号是 res.data.orderId，后面查状态要用它拼接口地址。" },
        { q: '为什么轮询用 setInterval 而不是 setTimeout？', a: 'setInterval 会每隔一段时间反复执行，适合持续查询直到状态变化；setTimeout 只执行一次。查完拿到结果后要主动 clearInterval 才能停。' },
        { q: '四个空分别怎么填？', a: "空① axios.post('/api/orders', order)；空② res.data.orderId；空③ setInterval(() => pollStatus(orderId), 400)；空④ clearInterval(timer)。" }
    ],
    codeLines: [
        '// src/views/Order.vue · 下单并轮询出餐状态',
        "import { ref, onUnmounted } from 'vue'",
        "import axios from 'axios'",
        '',
        "const order = { tableNo: 8, dish: '番茄牛腩饭', count: 1 }",
        "const statusText = ref('还没有下单')",
        'let timer = null',
        '',
        'async function submitOrder() {',
        "  statusText.value = '订单提交中…'",
        '  try {',
        '    const res = await [[0]]              // 空① 提交订单（第二个参数是订单对象）',
        '    const orderId = [[1]]                // 空② 从返回结果里取订单号',
        "    statusText.value = '订单已提交，等待后厨接单…'",
        '    timer = [[2]]                        // 空③ 每 400ms 查一次订单状态',
        '  } catch (e) {',
        "    statusText.value = '下单失败，请稍后重试'",
        '  }',
        '}',
        '',
        'async function pollStatus(orderId) {',
        '  try {',
        "    const res = await axios.get('/api/orders/' + orderId)",
        '    const order = res.data',
        "    if (order.status === '已出餐') {",
        '      [[3]]                              // 空④ 出餐了，停止轮询',
        "      statusText.value = '已出餐，请到取餐口取餐'",
        '      return',
        '    }',
        "    statusText.value = '后厨制作中：' + order.status",
        '  } catch (e) {',
        "    statusText.value = '订单状态查询失败'",
        '  }',
        '}',
        '',
        'onUnmounted(function () {                 // 离开页面时也要停止定时器',
        '  clearInterval(timer)',
        '})'
    ],
    holes: [
        { def: "axios.post('/api/orders', order)", placeholder: '提交订单请求', width: '270px', tip: "空①样板：axios.post('/api/orders', order)，接口地址 /api/orders，第二个参数传订单对象。" },
        { placeholder: '取订单号', width: '160px', tip: '空②：res.data.orderId，提交接口把订单号放在返回数据的 orderId 里。' },
        { placeholder: '启动每 400ms 一次的轮询', width: '320px', tip: '空③：setInterval(() => pollStatus(orderId), 400)，照注释写 400ms 间隔；别写成 setTimeout（只查一次）。' },
        { placeholder: '停止轮询', width: '180px', tip: '空④：clearInterval(timer)，把定时器停掉，不然页面会一直查下去。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const body = '<div class="mock">' +
            '<div class="mock-head"><span>智慧食堂 · 确认订单</span><span class="tag">轮询状态</span></div>' +
            '<div class="mock-err"></div>' +
            '<div class="dish"><span>番茄牛腩饭 × 1（8 号桌）</span><span class="price">¥18</span></div>' +
            '<div class="kv">订单号：<b class="order-id">{{ orderIdText }}</b></div>' +
            '<div class="status-line">订单状态：<span class="order-status">{{ statusText }}</span></div>' +
            '<div class="kv">接口查询：<span class="poll-count">{{ pollCount }} 次</span></div>' +
            '<button class="btn btn-submit" @click="submitOrder">提交订单</button>' +
            '</div>';
        const js = [
            '(function () {',
            '  var H = [' + gbJsLit(h[0]) + ', ' + gbJsLit(h[1]) + ', ' + gbJsLit(h[2]) + ', ' + gbJsLit(h[3]) + '];',
            '  var Vue3 = Vue;',
            '  var pollCountRef = Vue3.ref(0);',
            '  var errMsg = "";',
            '  function noteErr(t) { if (!t) return; if (!errMsg) errMsg = t; var el = document.querySelector(".mock-err"); if (el && !el.textContent) el.textContent = errMsg; }',
            '  function flushErr() { var el = document.querySelector(".mock-err"); if (el && errMsg) el.textContent = errMsg; }',
            '  function adapter(config) {',
            '    var full = config.baseURL ? String(config.baseURL).replace(/\\/+$/, "") + "/" + String(config.url || "").replace(/^\\/+/, "") : String(config.url || "");',
            '    var method = String(config.method || "get").toLowerCase();',
            '    return new Promise(function (resolve, reject) {',
            '      if (full === "/api/orders" && method === "post") {',
            '        setTimeout(function () {',
            '          resolve({ data: { orderId: "ORD20261228001" }, status: 200, statusText: "OK", headers: {}, config: config, request: {} });',
            '        }, 50);',
            '        return;',
            '      }',
            '      if (full.indexOf("/api/orders/") === 0 && method === "get") {',
            '        var oid = full.slice("/api/orders/".length);',
            '        setTimeout(function () {',
            '          if (!oid || oid === "undefined" || oid === "null") {',
            '            var e0 = new Error("Request failed with status code 404");',
            '            e0.config = config;',
            '            e0.response = { status: 404, data: { message: "订单不存在" }, headers: {}, config: config };',
            '            reject(e0);',
            '            return;',
            '          }',
            '          pollCountRef.value = pollCountRef.value + 1;',
            '          var st = pollCountRef.value === 1 ? "制作中" : "已出餐";',
            '          resolve({ data: { orderId: oid, status: st }, status: 200, statusText: "OK", headers: {}, config: config, request: {} });',
            '        }, 35);',
            '        return;',
            '      }',
            '      var e = new Error("Request failed with status code 404");',
            '      e.config = config;',
            '      e.response = { status: 404, data: { message: "接口不存在" }, headers: {}, config: config };',
            '      setTimeout(function () { reject(e); }, 35);',
            '    });',
            '  }',
            '  var plain = axios.create({ adapter: adapter, timeout: 5000 });',
            '  var app = Vue3.createApp({',
            '    setup: function () {',
            '      var statusText = Vue3.ref("还没有下单");',
            '      var orderIdText = Vue3.ref("未生成");',
            '      var timer = null;',
            '      var order = { tableNo: 8, dish: "番茄牛腩饭", count: 1 };',
            '      async function submitOrder() {',
            '        statusText.value = "订单提交中…";',
            '        var res;',
            '        try {',
            '          var call = new Function("axios", "order", "return (" + H[0] + ");");',
            '          res = await call(plain, order);',
            '        } catch (e) {',
            '          statusText.value = "下单失败，请稍后重试";',
            '          noteErr("空①提交订单写法有误：" + (e && e.message ? e.message : e));',
            '          return;',
            '        }',
            '        var orderId;',
            '        try {',
            '          var getId = new Function("res", "return (" + H[1] + ");");',
            '          orderId = getId(res);',
            '        } catch (e) {',
            '          orderId = undefined;',
            '          noteErr("空②取订单号写法有误：" + (e && e.message ? e.message : e));',
            '        }',
            '        orderIdText.value = (orderId === undefined || orderId === null || orderId === "") ? "undefined" : String(orderId);',
            '        if (!orderId) {',
            '          statusText.value = "没拿到订单号，无法查询状态";',
            '          return;',
            '        }',
            '        statusText.value = "订单已提交，等待后厨接单…";',
            '        if (timer) { window.clearInterval(timer); window.clearTimeout(timer); timer = null; }',
            '        try {',
            '          var raw = String(H[2]).replace(/;\\s*$/, "");',
            '          var start = new Function("setInterval", "setTimeout", "pollStatus", "orderId", "return (" + raw + ");");',
            '          timer = start(window.setInterval.bind(window), window.setTimeout.bind(window), pollStatus, orderId);',
            '        } catch (e) {',
            '          try {',
            '            var start2 = new Function("setInterval", "setTimeout", "pollStatus", "orderId", H[2]);',
            '            timer = start2(window.setInterval.bind(window), window.setTimeout.bind(window), pollStatus, orderId);',
            '          } catch (e2) {',
            '            timer = null;',
            '            noteErr("空③启动轮询写法有误：" + (e2 && e2.message ? e2.message : e2));',
            '          }',
            '        }',
            '      }',
            '      async function pollStatus(orderId) {',
            '        try {',
            '          var res = await plain.get("/api/orders/" + orderId);',
            '          var data = res.data || {};',
            '          if (data.status === "已出餐") {',
            '            try {',
            '              var stop = new Function("timer", "clearInterval", "clearTimeout", H[3]);',
            '              var clear = function (tid) { window.clearInterval(tid); window.clearTimeout(tid); };',
            '              stop(timer, clear, clear);',
            '            } catch (e) {',
            '              noteErr("空④停止轮询写法有误：" + (e && e.message ? e.message : e));',
            '            }',
            '            statusText.value = "已出餐，请到取餐口取餐";',
            '            return;',
            '          }',
            '          statusText.value = "后厨制作中：" + data.status;',
            '        } catch (e) {',
            '          statusText.value = "订单状态查询失败";',
            '          noteErr("订单状态查询失败：检查空②订单号与提交接口是否匹配");',
            '        }',
            '      }',
            '      Vue3.onUnmounted(function () {',
            '        if (timer) { window.clearInterval(timer); window.clearTimeout(timer); }',
            '      });',
            '      flushErr();',
            '      return { statusText: statusText, orderIdText: orderIdText, pollCount: pollCountRef, submitOrder: submitOrder };',
            '    }',
            '  });',
            '  app.mount("#app");',
            '  setTimeout(flushErr, 80);',
            '})();'
        ].join('\n');
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  function polls() { var m = txt(".poll-count").match(/\\d+/); return m ? parseInt(m[0], 10) : 0; }',
            '  var submit = document.querySelector(".btn-submit");',
            '  var start = Date.now();',
            '  var reachedAt = 0;',
            '  var countAtReached = -1;',
            '  if (submit) submit.click();',
            '  var timer = setInterval(function () {',
            '    var st = txt(".order-status");',
            '    if (st.indexOf("已出餐") !== -1 && !reachedAt) { reachedAt = Date.now(); countAtReached = polls(); }',
            '    if (reachedAt && Date.now() - reachedAt >= 680) {',
            '      clearInterval(timer);',
            '      send({ reached: true, status: st, orderId: txt(".order-id"), pollsAtReached: countAtReached, pollsFinal: polls(), stopped: polls() === countAtReached, err: txt(".mock-err"), hasSubmit: !!submit });',
            '    } else if (!reachedAt && Date.now() - start >= 1400) {',
            '      clearInterval(timer);',
            '      send({ reached: false, status: txt(".order-status"), orderId: txt(".order-id"), pollsAtReached: -1, pollsFinal: polls(), stopped: false, err: txt(".mock-err"), hasSubmit: !!submit });',
            '    }',
            '  }, 60);',
            '})();'
        ].join('\n');
        return gbPage(body, js, probe, ['axios']);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;
        const t0 = gbTight(h[0]);
        if (!/^axios\.post\(['"]\/api\/orders['"],order\)$/.test(t0)) {
            ok = false;
            if (/axios\.get/.test(t0)) lines.push("空①提交订单用了 axios.get：提交订单要用 axios.post('/api/orders', order)，并通过第二个参数把订单对象发出去。");
            else if (!/axios\.post/.test(t0)) lines.push("空①没有用 axios.post 提交：写 axios.post('/api/orders', order)。");
            else if (!/\/api\/orders/.test(t0)) lines.push("空①接口地址不对：提交订单接口是 /api/orders，写 axios.post('/api/orders', order)。");
            else if (!/,\s*order\s*\)?$/.test(gbTrim(h[0]))) lines.push("空①缺少请求体：axios.post 的第二个参数要传订单对象 order。");
            else lines.push("空①写法不太对：应该是 axios.post('/api/orders', order)。");
        }
        const t1 = gbTight(h[1]);
        if (t1 !== 'res.data.orderId') {
            ok = false;
            if (t1 === 'res.orderId') lines.push('空②写成了 res.orderId：axios 把返回数据放在 res.data 里，要写 res.data.orderId。');
            else if (t1 === 'res.data') lines.push('空②只写到 res.data：res.data 是整个返回对象，订单号要再取 .orderId。');
            else if (/orderId/.test(t1)) lines.push('空②取订单号的路径不对：写 res.data.orderId。');
            else lines.push('空②还没取到订单号：写 res.data.orderId。');
        }
        const t2 = gbTight(h[2]);
        if (/setTimeout/.test(t2)) {
            ok = false;
            lines.push('空③写成了 setTimeout：setTimeout 只查一次，轮询要持续查询，要改用 setInterval(() => pollStatus(orderId), 400)。');
        } else if (!/setInterval/.test(t2)) {
            ok = false;
            lines.push('空③没有启动定时查询：用 setInterval(() => pollStatus(orderId), 400) 每 400ms 查一次。');
        } else if (!/pollStatus/.test(t2)) {
            ok = false;
            lines.push('空③的定时回调没有调用 pollStatus：写 setInterval(() => pollStatus(orderId), 400)。');
        } else if (/^setInterval\(pollStatus\(/.test(t2)) {
            ok = false;
            lines.push('空③直接把 pollStatus(orderId) 传给了 setInterval：这样会立刻执行一次而结果是 Promise；要包成函数 () => pollStatus(orderId)。');
        } else if (!/,\s*\d+\s*\)/.test(gbTight(h[2]))) {
            ok = false;
            lines.push('空③缺少间隔时间：setInterval 第二个参数要写毫秒数，按注释写 400。');
        } else if (!d.reached && /,\s*(\d+)\s*\)/.test(gbTight(h[2]))) {
            const iv = parseInt(/,\s*(\d+)\s*\)/.exec(gbTight(h[2]))[1], 10);
            if (iv > 900) {
                ok = false;
                lines.push('空③轮询间隔写了 ' + iv + 'ms，太慢导致预览里等不到状态变化：按注释写 400ms 左右。');
            }
        }
        const t3 = gbTight(h[3]);
        if (!/clearInterval\(timer\)/.test(t3)) {
            ok = false;
            if (/clearTimeout/.test(t3)) lines.push('空④用了 clearTimeout：轮询用的是 setInterval，停止要用 clearInterval(timer)。');
            else if (/timer\s*=/.test(t3) && !/clearInterval/.test(t3)) lines.push('空④只把 timer 置空不会真正停止定时器：要调用 clearInterval(timer)。');
            else if (/clearInterval/.test(t3) && !/timer/.test(t3)) lines.push('空④ clearInterval 里要传 timer：clearInterval(timer)。');
            else lines.push('空④出餐后要停止轮询：写 clearInterval(timer)。');
        }
        if (ok) {
            const oid = String(d.orderId || '');
            if (!d.hasSubmit) {
                ok = false;
                lines.push('预览里没有找到「提交订单」按钮：检查组件是否正常挂载。');
            } else if (oid.indexOf('ORD') === -1) {
                ok = false;
                lines.push('下单后没有拿到订单号（页面订单号：' + (oid || '空') + '）：检查空①的提交接口与空② res.data.orderId。');
            } else if (!d.reached) {
                ok = false;
                const st = String(d.status || '');
                const er = String(d.err || '');
                if (st.indexOf('下单失败') !== -1) {
                    lines.push('下单失败了（状态：' + st + '）：检查空①的接口地址 /api/orders 和请求方式 post。');
                } else if (st.indexOf('没拿到订单号') !== -1 || st.indexOf('查询失败') !== -1) {
                    lines.push('订单号有问题导致查不到状态（状态：' + st + '）：检查空②是否写 res.data.orderId。');
                } else if ((d.pollsFinal || 0) <= 1) {
                    lines.push('订单只查了 ' + (d.pollsFinal || 0) + ' 次就停了（状态：' + (st || '空') + '）：空③要用 setInterval 持续查询，而不是 setTimeout 只查一次。');
                } else {
                    lines.push('预览超时还没等到「已出餐」（状态：' + (st || '空') + '，查询 ' + (d.pollsFinal || 0) + ' 次）：检查空③轮询间隔（按注释写 400ms）与回调写法。' + (er ? '提示：' + er : ''));
                }
            } else if (!d.stopped) {
                ok = false;
                lines.push('状态已经变成「已出餐」，但接口查询次数还在增加（' + d.pollsAtReached + ' 次 → ' + d.pollsFinal + ' 次）：空④要调用 clearInterval(timer) 真正停掉定时器。');
            }
        }
        if (ok) lines.push('✓ 通过：提交订单拿到订单号 ' + d.orderId + '，每 400ms 查询一次，第 1 次「制作中」、第 2 次「已出餐」后立即停止，查询次数不再增加。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！**提交订单用 `axios.post(url, data)`，订单号从 `res.data.orderId` 取**；之后用 `setInterval` 每 400ms 查询一次状态。',
        '查询到「已出餐」后用 `clearInterval(timer)` 停掉定时器；离开页面的 `onUnmounted` 里也要清理，养成「定时器开了就要关」的习惯。',
        '去助学把提交订单与轮询的完整写法走一遍，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p7-3-before.svg',
            caption: '这是提交订单后的旧页面：只显示一句「下单成功」，后厨做到哪一步完全不知道，只能手动刷新。',
            paragraphs: [
                ['先看效果图：点「提交订单」后，页面只知道自己下单成功，不知道后厨是「制作中」还是「已出餐」；用户只能反复手动刷新。', '如果让页面每隔一小段时间自动去问一次接口，状态一变页面就跟着变，就不用守着手动刷新了。'],
                ['前面已经学过用 axios 发请求、取 res.data；这一页把提交订单和定时查询接起来。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p7-3-after.svg',
            caption: '目标效果：点「提交订单」，拿到订单号后每 400ms 查询一次，状态从「制作中」变成「已出餐」，页面自动更新。',
            paragraphs: [
                ["空①的样板 `axios.post('/api/orders', order)`：提交订单用 post，第二个参数传订单对象；空②写 `res.data.orderId`，把返回的订单号取出来，后面查状态要用它拼地址。", '空③启动轮询：`setInterval(() => pollStatus(orderId), 400)`，每隔 400ms 调一次查询函数。别写成 setTimeout，它只查一次。'],
                ['定时查询用 **setInterval** 反复执行，而不是 setTimeout 只执行一次。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p7-3-after.svg',
            caption: '最后看出餐那一刻：查到「已出餐」就调用 clearInterval 停掉定时器，离开页面时 onUnmounted 也会再清理一次。',
            paragraphs: [
                ['空④写 `clearInterval(timer)`：状态变成「已出餐」后必须停掉定时器，否则页面会一直请求接口，浪费资源。', '代码末尾 `onUnmounted` 里的 `clearInterval(timer)` 是离开页面时的兜底清理；写定时器要养成「开了就要关」的习惯。'],
                ['四个空填完后点「运行预览」：小智会点「提交订单」，观察订单状态和查询次数，确认变成「已出餐」后查询次数不再增加。']
            ]
        }
    ]
};

/* ==================== p7-4 axios 并发请求 · 菜单与桌台一起加载 ==================== */
window.GUIDE_BASIC['p7-4'] = {
    title: 'axios 并发请求 · 菜单与桌台信息',
    subtitle: '先体会：菜单加载完再等桌台，两个接口串行等太久',
    codeTitle: 'src/views/Order.vue · 并发请求菜单与桌台',
    chatPlaceholder: '有疑问随时问，例如：为什么用 Promise.all 而不是两个 await？',
    coachHint: '这一页用智慧食堂点餐页认识 axios 并发请求：用 Promise.all 同时发 /api/menu 与 /api/table/8，按顺序拿到两个响应再合并渲染，并用一套 try/catch/finally 统一 loading 与错误提示。',
    coachGreeting: '我是小智老师。这一页点餐页要同时拿菜单和桌台信息：两个接口串行等太慢，我们让它们并发跑起来，再统一处理加载中和出错。先看效果图，再填四个空，运行预览看加载、失败和恢复。',
    chips: [
        { q: '为什么用 Promise.all 而不是两个 await？', a: '两个 await 写在同一个函数里是串行：第一个请求回来后才发起第二个，总耗时是两者相加。Promise.all([...]) 会同时发起数组里所有请求，全部完成后一起返回结果数组，总耗时取最慢的那个。' },
        { q: 'Promise.all 的结果怎么取？', a: '它返回一个数组，顺序和传入的 Promise 顺序一致。const [menuRes, tableRes] = await Promise.all([...]) 按顺序解构出两个响应对象，每个都还是 axios 的响应，数据在各自的 .data 里。' },
        { q: '其中一个接口失败了会怎样？', a: 'Promise.all 是「一损俱损」：只要有一个请求 reject，整体立刻 reject 进 catch。所以两个接口可以共用一套 try/catch，错误提示写「桌台信息加载失败，请稍后重试」，loading 在 finally 里统一关闭。' },
        { q: '四个空分别怎么填？', a: "空① Promise.all；空② axios.get('/api/table/8')；空③ menuRes.data.dishes；空④ tableRes.data.tableNo。" }
    ],
    codeLines: [
        '// src/views/Order.vue · 点餐页并发加载菜单与桌台',
        "import { ref, onMounted } from 'vue'",
        "import axios from 'axios'",
        '',
        'const dishes = ref([])',
        "const tableInfo = ref({ tableNo: '', hall: '' })",
        'const loading = ref(false)',
        "const error = ref('')",
        '',
        'async function loadPage() {',
        '  loading.value = true',
        "  error.value = ''",
        '  try {',
        '    const [menuRes, tableRes] = await [[0]]([      // 空① 并发等待两个请求',
        "      axios.get('/api/menu'),",
        '      [[1]]                                         // 空② 同时请求 8 号桌信息',
        '    ])',
        '    dishes.value = [[2]]                            // 空③ 菜单数组在哪个字段？',
        '    tableInfo.value = {',
        '      tableNo: [[3]],                               // 空④ 桌号从 tableRes 里取',
        '      hall: tableRes.data.hall',
        '    }',
        '  } catch (e) {',
        "    error.value = '桌台信息加载失败，请稍后重试'",
        '  } finally {',
        '    loading.value = false',
        '  }',
        '}',
        '',
        'onMounted(loadPage)',
        '',
        '<!-- 模板：同一套 loading / error，成功后一起渲染 -->',
        '<div v-if="loading" class="tip loading">页面加载中…</div>',
        '<div v-else-if="error" class="empty">{{ error }}</div>',
        '<template v-else>',
        '  <p class="table-text">{{ tableInfo.tableNo }} 号桌 · {{ tableInfo.hall }}</p>',
        '  <ul class="dishes">',
        '    <li v-for="d in dishes" :key="d.id" class="dish">{{ d.name }} ¥{{ d.price }}</li>',
        '  </ul>',
        '</template>'
    ],
    holes: [
        { def: 'Promise.all', placeholder: '并发等待两个请求', width: '150px', tip: '空①样板：Promise.all，传入多个请求 Promise 组成的数组，全部完成后按顺序返回结果。' },
        { placeholder: '第二个请求：请求 8 号桌信息', width: '270px', tip: "空②：axios.get('/api/table/8')，桌台接口地址是 /api/table/8，桌号写在路径里。" },
        { placeholder: '取菜单数组', width: '200px', tip: '空③：menuRes.data.dishes，axios 把数据放在 res.data 里，菜单数组在 dishes 字段。' },
        { placeholder: '取桌号', width: '200px', tip: '空④：tableRes.data.tableNo，桌号在桌台响应的 tableNo 字段里。' }
    ],
    buildPreview: function (holes) {
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const body = '<div class="mock">' +
            '<div class="mock-head"><span>智慧食堂 · 点餐页</span><span class="tag">并发请求</span></div>' +
            '<div class="mock-err" v-if="errTip">{{ errTip }}</div>' +
            '<div class="tip loading" v-if="loading">页面加载中…（菜单与桌台同时请求）</div>' +
            '<div class="empty" v-else-if="error">{{ error }}</div>' +
            '<div v-else class="loaded">' +
            '<div class="status-line">当前桌台：<b class="table-text">{{ tableText }}</b></div>' +
            '<ul class="dishes">' +
            '<li class="dish" v-for="d in dishes" :key="d.id"><span>{{ d.name }}</span><span class="price">¥{{ d.price }}</span></li>' +
            '</ul>' +
            '</div>' +
            '<div class="url-bar">请求日志：<span class="req-log">{{ reqLog }}</span></div>' +
            '<div class="bar">' +
            '<button class="btn btn-reload" @click="reload">重新加载</button>' +
            '<button class="btn ghost-btn btn-fail" @click="simulateFail">模拟失败</button>' +
            '</div>' +
            '</div>';
        const js = [
            '(function () {',
            '  var H = [' + gbJsLit(h[0]) + ', ' + gbJsLit(h[1]) + ', ' + gbJsLit(h[2]) + ', ' + gbJsLit(h[3]) + '];',
            '  var Vue3 = Vue;',
            '  var errMsg = "";',
            '  var setErr = null;',
            '  function mark(t) { if (!t) return; if (!errMsg) errMsg = t; if (setErr) setErr(errMsg); }',
            '  var mock = { failTable: false, log: [] };',
            '  window.__gbReqs = mock.log;',
            '  function adapter(config) {',
            '    var full = config.baseURL ? String(config.baseURL).replace(/\\/+$/, "") + "/" + String(config.url || "").replace(/^\\/+/, "") : String(config.url || "");',
            '    var entry = { url: full, start: Date.now(), end: 0 };',
            '    mock.log.push(entry);',
            '    return new Promise(function (resolve, reject) {',
            '      setTimeout(function () {',
            '        entry.end = Date.now();',
            '        if (full === "/api/menu") {',
            '          resolve({ data: { dishes: [',
            "            { id: 1, name: '宫保鸡丁', price: 22 },",
            "            { id: 2, name: '番茄炒蛋', price: 16 },",
            "            { id: 3, name: '扬州炒饭', price: 14 },",
            "            { id: 4, name: '柠檬茶', price: 6 }",
            '          ] }, status: 200, statusText: "OK", headers: {}, config: config, request: {} });',
            '          return;',
            '        }',
            '        if (full === "/api/table/8" && !mock.failTable) {',
            "          resolve({ data: { tableNo: 8, hall: '二楼大厅', seats: 4 }, status: 200, statusText: \"OK\", headers: {}, config: config, request: {} });",
            '          return;',
            '        }',
            '        var e = new Error("Request failed with status code 500");',
            '        e.config = config;',
            '        e.response = { status: 500, statusText: "Server Error", data: { message: "桌台接口开小差了" }, headers: {}, config: config };',
            '        reject(e);',
            '      }, 500);',
            '    });',
            '  }',
            '  var plain = axios.create({ adapter: adapter, timeout: 5000 });',
            '  var app = Vue3.createApp({',
            '    setup: function () {',
            '      var dishes = Vue3.ref([]);',
            '      var tableText = Vue3.ref("");',
            '      var loading = Vue3.ref(false);',
            '      var error = Vue3.ref("");',
            "      var errTipValue = Vue3.ref('');",
            '      var reqLog = Vue3.ref("暂无请求");',
            '      setErr = function (t) { if (!errTipValue.value) errTipValue.value = t; };',
            '      function updateLog() {',
            '        var arr = mock.log || [];',
            '        if (!arr.length) { reqLog.value = "暂无请求"; return; }',
            '        var parts = [];',
            '        for (var i = 0; i < arr.length; i++) parts.push(String(arr[i].url) + (arr[i].end ? " ✓" : " …"));',
            '        reqLog.value = parts.join(" | ");',
            '      }',
            '      function evalHole(src, names, args) {',
            '        var body = "return (" + String(src == null ? "" : src).replace(/;\\s*$/, "") + ");";',
            '        var fn = Function.apply(null, (names || []).concat([body]));',
            '        return fn.apply(null, args || []);',
            '      }',
            '      async function loadPage() {',
            '        loading.value = true;',
            '        error.value = "";',
            '        try {',
            '          var allFn;',
            '          try {',
            '            allFn = evalHole(H[0], [], []);',
            '          } catch (e0) {',
            '            mark("空①写法有误：" + (e0 && e0.message ? e0.message : e0));',
            '            throw e0;',
            '          }',
            '          if (typeof allFn !== "function") {',
            '            mark("空①要写成一个能调用的方法：Promise.all");',
            '            throw new Error("空①不是函数");',
            '          }',
            '          var second;',
            '          try {',
            '            second = evalHole(H[1], ["axios"], [plain]);',
            '          } catch (e1) {',
            '            mark("空②写法有误：" + (e1 && e1.message ? e1.message : e1));',
            '            throw e1;',
            '          }',
            '          if (!second || typeof second.then !== "function") {',
            "            mark(\"空②要写 axios.get('/api/table/8')，它返回 Promise 请求\");",
            '            throw new Error("空②不是请求");',
            '          }',
            '          var pair = await allFn.call(Promise, [plain.get("/api/menu"), second]);',
            '          var menuRes = pair && pair[0];',
            '          var tableRes = pair && pair[1];',
            '          var list;',
            '          try {',
            '            list = evalHole(H[2], ["menuRes"], [menuRes]);',
            '          } catch (e2) {',
            '            mark("空③写法有误：" + (e2 && e2.message ? e2.message : e2));',
            '            throw e2;',
            '          }',
            '          if (!Array.isArray(list)) {',
            '            mark("空③取到的不是菜单数组：菜单在 menuRes.data.dishes 里");',
            '            throw new Error("菜单数组没取到");',
            '          }',
            '          var tableNo;',
            '          try {',
            '            tableNo = evalHole(H[3], ["tableRes"], [tableRes]);',
            '          } catch (e3) {',
            '            mark("空④写法有误：" + (e3 && e3.message ? e3.message : e3));',
            '            throw e3;',
            '          }',
            '          dishes.value = list;',
            '          var hall = tableRes && tableRes.data && tableRes.data.hall ? tableRes.data.hall : "";',
            '          tableText.value = (tableNo === undefined || tableNo === null || tableNo === "") ? "桌台信息缺失" : (String(tableNo) + " 号桌 · " + hall);',
            '        } catch (e) {',
            '          error.value = "桌台信息加载失败，请稍后重试";',
            '          dishes.value = [];',
            '          tableText.value = "";',
            '        } finally {',
            '          loading.value = false;',
            '          updateLog();',
            '        }',
            '      }',
            '      function reload() { mock.failTable = false; loadPage(); }',
            '      function simulateFail() { mock.failTable = true; loadPage(); }',
            '      Vue3.onMounted(function () { loadPage(); });',
            '      return { dishes: dishes, tableText: tableText, loading: loading, error: error, errTip: errTipValue, reqLog: reqLog, reload: reload, simulateFail: simulateFail };',
            '    }',
            '  });',
            '  app.mount("#app");',
            '})();'
        ].join('\n');
        const probe = [
            '(function () {',
            '  function txt(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }',
            '  function has(s) { return !!document.querySelector(s); }',
            '  function list() { var ns = document.querySelectorAll(".dishes .dish"); var a = []; for (var i = 0; i < ns.length; i++) { a.push(ns[i].textContent.replace(/\\s+/g, " ").trim()); } return a; }',
            '  function waitUntil(fn, cb) {',
            '    var t0 = Date.now();',
            '    (function loop() {',
            '      if (fn()) { cb(); return; }',
            '      if (Date.now() - t0 > 2000) { cb(); return; }',
            '      setTimeout(loop, 20);',
            '    })();',
            '  }',
            '  function clickAndWait(btn, cb) {',
            '    if (!btn) { cb(); return; }',
            '    btn.click();',
            '    waitUntil(function () { return has(".tip.loading"); }, function () {',
            '      waitUntil(function () { return !has(".tip.loading"); }, cb);',
            '    });',
            '  }',
            '  var startLoading = has(".tip.loading");',
            '  var failBtn = document.querySelector(".btn-fail");',
            '  var reloadBtn = document.querySelector(".btn-reload");',
            '  waitUntil(function () { return !has(".tip.loading") && (has(".table-text") || has(".empty")); }, function () {',
            '    var firstDishes = list();',
            '    var firstTable = txt(".table-text");',
            '    var firstError = txt(".empty");',
            '    clickAndWait(failBtn, function () {',
            '      var errorAfterFail = txt(".empty");',
            '      var loadingAfterFail = has(".tip.loading");',
            '      clickAndWait(reloadBtn, function () {',
            '        var reqLog = [];',
            '        var raw = window.__gbReqs || [];',
            '        for (var i = 0; i < raw.length; i++) reqLog.push({ url: String(raw[i].url || ""), start: Number(raw[i].start || 0), end: Number(raw[i].end || 0) });',
            '        send({ startLoading: startLoading, firstDishes: firstDishes, firstTable: firstTable, firstError: firstError, errorAfterFail: errorAfterFail, loadingAfterFail: loadingAfterFail, recoveredDishes: list(), recoveredTable: txt(".table-text"), recoveredError: txt(".empty"), err: txt(".mock-err"), reqLog: reqLog, hasFailBtn: !!failBtn, hasReloadBtn: !!reloadBtn });',
            '      });',
            '    });',
            '  });',
            '})();'
        ].join('\n');
        return gbPage(body, js, probe, ['axios']);
    },
    judge: function (data, holes) {
        const d = data || {};
        const h = (holes || []).map(function (x) { return gbTrim(x); });
        const lines = [];
        let ok = true;

        const t0 = gbTight(h[0]);
        if (t0 !== 'Promise.all') {
            ok = false;
            if (t0 === '') lines.push('空①还没填：两个请求要并发等待，用 Promise.all 把请求放进一个数组里。');
            else if (/promise\.allsettled/i.test(t0)) lines.push('空①写成了 Promise.allSettled：它不会因为一个请求失败就进 catch，这里要写 Promise.all，任一请求失败整体进 catch 统一提示。');
            else if (/promise\.race/i.test(t0)) lines.push('空①写成了 Promise.race：race 只返回最快的那一个，拿不到两个响应，要写 Promise.all。');
            else if (/axios\.get/.test(t0)) lines.push('空①把请求写进来了：这里只填并发方法 Promise.all，两个 axios.get 在后面的数组里已经写好了。');
            else if (/^promise\.all\(/i.test(t0)) lines.push('空①多写了括号和数组：后面已经写好了 ([...])，空里只填 Promise.all。');
            else if (/await/.test(t0)) lines.push('空①不用写 await：前面的 await 已经写好了，空里只填 Promise.all。');
            else if (/promise/i.test(t0)) lines.push('空①写法不太对：两个请求并发等待要用 Promise.all。');
            else lines.push('空①还没有用 Promise.all：两个请求并发等待要写 Promise.all。');
        }

        const t1 = gbTight(h[1]);
        const t1q = t1.replace(/"/g, "'");
        if (t1q !== "axios.get('/api/table/8')") {
            ok = false;
            const urlMatch = /axios\.get\(['"]([^'"]*)['"]\)/.exec(t1);
            if (/fetch/.test(t1)) lines.push('空②用的是 fetch：这一页统一用 axios 发请求，写 axios.get(\'/api/table/8\')。');
            else if (/axios\.post/.test(t1)) lines.push('空②用了 axios.post：查询桌台信息是 GET 请求，写 axios.get(\'/api/table/8\')。');
            else if (!/axios\.get/.test(t1)) lines.push('空②没有用 axios.get 发请求：写 axios.get(\'/api/table/8\')。');
            else if (urlMatch) {
                const u = urlMatch[1];
                if (u === '/api/menu') lines.push('空②又请求了一次菜单接口 /api/menu：菜单请求已经写在数组第一行了，空②要请求桌台 axios.get(\'/api/table/8\')。');
                else if (u === '/api/table') lines.push('空②桌台接口少了桌号：桌台接口是 /api/table/8，桌号要写在路径里。');
                else if (u === '/api/tables/8') lines.push('空②接口路径写错了：是 /api/table/8（table 不加 s）。');
                else lines.push('空②接口地址不对：现在写的是 ' + u + '，桌台接口地址是 /api/table/8（桌号写在路径里）。');
            } else lines.push('空②写法不太对：应该是 axios.get(\'/api/table/8\')，地址要加引号作为参数传给 axios.get。');
        }

        const t2 = gbTight(h[2]);
        if (t2 !== 'menuRes.data.dishes') {
            ok = false;
            if (t2 === '') lines.push('空③还没填：菜单数组要从第一个响应 menuRes 里取。');
            else if (/^tableRes/i.test(t2)) lines.push('空③取错了响应：菜单是第一个请求的返回，变量名是 menuRes，应该写 menuRes.data.dishes。');
            else if (/^res\./.test(t2)) lines.push('空③响应变量名写成了 res：解构出来的名字是 menuRes，要写 menuRes.data.dishes。');
            else if (t2 === 'menuRes') lines.push('空③只写了 menuRes：它是 axios 的响应对象，菜单在 menuRes.data.dishes 里。');
            else if (t2 === 'menuRes.data') lines.push('空③只取到 menuRes.data：菜单接口返回的是 { dishes: [...] }，还要再取 .dishes。');
            else if (/menuRes\.dishes/i.test(t2)) lines.push('空③漏了 .data：axios 把接口数据放在 res.data 里，菜单数组是 menuRes.data.dishes。');
            else if (/dishes/.test(t2) && !/menuRes/.test(t2)) lines.push('空③响应变量不对：菜单来自第一个请求 menuRes，写 menuRes.data.dishes。');
            else lines.push('空③取菜单的路径不对：写 menuRes.data.dishes。');
        }

        const t3 = gbTight(h[3]);
        if (t3 !== 'tableRes.data.tableNo') {
            ok = false;
            if (t3 === '') lines.push('空④还没填：桌号要从第二个响应 tableRes 里取。');
            else if (/^menuRes/.test(t3)) lines.push('空④取错了响应：桌台信息是第二个请求的返回，变量名是 tableRes，写 tableRes.data.tableNo。');
            else if (/^res\./.test(t3)) lines.push('空④响应变量名写成了 res：解构出来的名字是 tableRes，要写 tableRes.data.tableNo。');
            else if (t3 === 'tableRes' || t3 === 'tableRes.data') lines.push('空④只取到 ' + t3 + '：桌号还要再往下取 .tableNo，写 tableRes.data.tableNo。');
            else if (/tableRes\.tableNo/.test(t3)) lines.push('空④漏了 .data：接口数据都在 res.data 里，桌号是 tableRes.data.tableNo。');
            else if (/tableRes\.data\.(table_no|table_number|no)/i.test(t3)) lines.push('空④字段名不对：桌台接口返回的是 tableNo（驼峰命名），写 tableRes.data.tableNo。');
            else if (/hall/.test(t3)) lines.push('空④要取的是桌号 tableNo（不是 hall 大厅），写 tableRes.data.tableNo。');
            else lines.push('空④取桌号的路径不对：写 tableRes.data.tableNo。');
        }

        if (ok) {
            const first = d.firstDishes || [];
            const table = String(d.firstTable || '');
            const reqs = d.reqLog || [];
            const menuReq = reqs.filter(function (x) { return String(x.url || '').indexOf('/api/menu') !== -1; })[0];
            const tableReq = reqs.filter(function (x) { return String(x.url || '').indexOf('/api/table/8') !== -1; })[0];
            const overlap = !!(menuReq && tableReq && Number(menuReq.start) < Number(tableReq.end) && Number(tableReq.start) < Number(menuReq.end));
            if (!d.startLoading) {
                ok = false;
                lines.push('预览一开始没有出现「页面加载中…」：检查空①是否用了 Promise.all 并发等待两个请求（写法不对会提前进入错误分支）。');
            } else if (!menuReq) {
                ok = false;
                lines.push('请求日志里没有 /api/menu：菜单请求没有真正发出去，检查数组第一行的 axios.get(\'/api/menu\') 与空①的 Promise.all。');
            } else if (!tableReq) {
                ok = false;
                lines.push('请求日志里没有 /api/table/8：桌台请求没有真正发出去，检查空②是否写 axios.get(\'/api/table/8\')。');
            } else if (!overlap) {
                ok = false;
                lines.push('两个请求没有并发：桌台请求在菜单请求结束后才开始。空①要用 Promise.all 把两个请求同时发出去，而不是一个 await 完再发下一个。');
            } else if (first.length !== 4) {
                ok = false;
                const er = String(d.err || '');
                const fe = String(d.firstError || '');
                if (er.indexOf('空③') !== -1) lines.push('菜单没有渲染出来（' + er + '）：空③要写 menuRes.data.dishes。');
                else if (er) lines.push('菜单没有渲染出来（' + er + '）：检查空①空②的请求写法。');
                else if (fe) lines.push('初始加载直接显示了错误提示「' + fe + '」：说明请求链里有一步失败，检查空①空②的写法。');
                else lines.push('页面只渲染出 ' + first.length + ' 道菜（应该是 4 道）：检查空③是否写 menuRes.data.dishes。');
            } else if (table.indexOf('8 号桌') === -1 || table.indexOf('二楼大厅') === -1) {
                ok = false;
                lines.push('桌台信息没有渲染成「8 号桌 · 二楼大厅」（预览显示：' + (table || '空') + '）：检查空④是否写 tableRes.data.tableNo，空②是否请求了 /api/table/8。');
            } else if (String(d.errorAfterFail || '').indexOf('桌台信息加载失败，请稍后重试') === -1) {
                ok = false;
                lines.push('点「模拟失败」后没有显示「桌台信息加载失败，请稍后重试」（预览提示：' + (d.errorAfterFail || '空') + '）：Promise.all 只要一个请求失败就整体进 catch，catch 里的错误提示要保留。');
            } else if (d.loadingAfterFail === true) {
                ok = false;
                lines.push('桌台接口失败后「页面加载中…」还没有消失：关闭 loading 要写在 finally 里，成功失败都会执行。');
            } else if ((d.recoveredDishes || []).length !== 4) {
                ok = false;
                lines.push('点「重新加载」后没有恢复出 4 道菜：重新加载时要重新走一遍 Promise.all 并发请求与渲染。');
            } else if (String(d.recoveredTable || '').indexOf('8 号桌') === -1) {
                ok = false;
                lines.push('点「重新加载」后桌台信息没有恢复：检查空④ tableRes.data.tableNo 与重新加载逻辑。');
            } else if (String(d.recoveredError || '') !== '') {
                ok = false;
                lines.push('点「重新加载」成功后错误提示没有清空：每次发请求前要先 error.value = \'\'。');
            }
        }
        if (ok) lines.push('✓ 通过：Promise.all 同时请求 /api/menu 与 /api/table/8，两个请求并发执行；菜单 4 道菜与「8 号桌 · 二楼大厅」一起渲染；桌台接口失败时统一提示「桌台信息加载失败，请稍后重试」并在 finally 关闭 loading，重新加载后恢复。');
        return { pass: ok, lines: lines };
    },
    passLines: [
        '导学完成！两个互不依赖的接口用 **`Promise.all([请求1, 请求2])`** 同时发出去，`const [menuRes, tableRes] = await Promise.all([...])` 按顺序拿到两个响应，总耗时取最慢的那个。',
        '每个响应还是各取各的 `res.data`：菜单是 `menuRes.data.dishes`，桌号是 `tableRes.data.tableNo`；`Promise.all` 一损俱损，任一请求失败整体进 `catch`，所以统一在 `catch` 提示、在 `finally` 关 loading。',
        '去助学看并发请求的完整写法，然后到助训闯关。'
    ],
    acts: [
        {
            step: 1,
            image: 'images/guide-p7-4-before.svg',
            caption: '这是现在的点餐页：先等菜单接口返回，再等桌台接口返回，两个请求串行等待，页面要转两倍时间才出来。',
            paragraphs: [
                ['先看效果图：进入点餐页要同时拿菜单和桌台信息。现在代码先 `await` 菜单，拿到之后再 `await` 桌台，两个接口串行等待，总耗时是两者相加。', '菜单 1 秒、桌台 1 秒，页面就要转 2 秒；桌台接口再慢一点，用户只能干等。'],
                ['前面学过用 `axios.get` 一次请求一个接口；这一页要让两个互不依赖的接口**同时发出去**，等全部回来再一起渲染。']
            ]
        },
        {
            step: 2,
            image: 'images/guide-p7-4-after.svg',
            caption: '目标效果：进入页面用 Promise.all 同时请求 /api/menu 与 /api/table/8，两个请求并发进行，菜单 4 道菜和「8 号桌 · 二楼大厅」一起出现。',
            paragraphs: [
                ["空①的样板 `Promise.all`：它接收一个由多个请求 Promise 组成的数组，全部成功后才返回结果数组，按顺序对应 `[menuRes, tableRes]`。", "空②写 `axios.get('/api/table/8')`：菜单请求已经在数组里了，第二个请求是 8 号桌信息，桌号写在路径里。"],
                ['两个请求是**同时**发出去的：`Promise.all` 一拿到数组就并发发起，总耗时只取最慢的那一个，而不是两个相加。']
            ]
        },
        {
            step: 3,
            image: 'images/guide-p7-4-after.svg',
            caption: '再看合并渲染与统一错误：桌台接口失败时两个结果都不要，统一提示「桌台信息加载失败，请稍后重试」，并在 finally 里关掉 loading。',
            paragraphs: [
                ['空③写 `menuRes.data.dishes`：axios 每个响应的数据都在各自的 `.data` 里，菜单数组在 `dishes` 字段。', '空④写 `tableRes.data.tableNo`：桌号在桌台响应的 `tableNo` 里，配合同样的 `data.hall` 拼出「8 号桌 · 二楼大厅」。'],
                ['`Promise.all` 只要有一个请求失败，整体就会直接进 `catch`；所以 try/catch/finally 可以**统一**处理 loading 和错误提示，不用两个接口各写一套。'],
                ['四个空填完后点「运行预览」：小智会先看「页面加载中…」→ 4 道菜 + 「8 号桌 · 二楼大厅」，再点「模拟失败」看错误提示，最后点「重新加载」确认能恢复。']
            ]
        }
    ]
};
