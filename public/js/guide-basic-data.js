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
        '.empty{text-align:center;font-size:12px;color:#93A8A3;padding:8px 0}'
    ].join('|').replace(/\|/g, '\n');
}

function gbPage(body, js, probe) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<style>' + gbStyle() + '</style></head><body>',
        '<div id="app">' + body + '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'Vue.config.errorHandler = function (e) { window.parent.postMessage({ type: "gb-result", ok: false, error: String(e && e.message ? e.message : e) }, "*"); };',
        js,
        '<\/script>',
        '<script>',
        'window.onerror = function (m) { window.parent.postMessage({ type: "gb-result", ok: false, error: String(m) }, "*"); return false; };',
        'setTimeout(function () {',
        '  function send(data) { window.parent.postMessage({ type: "gb-result", ok: true, data: data }, "*"); }',
        '  try { ' + probe + ' } catch (e) { window.parent.postMessage({ type: "gb-result", ok: false, error: String(e) }, "*"); }',
        '}, 360);',
        '<\/script>',
        '</body></html>'
    ].join('\n');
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
