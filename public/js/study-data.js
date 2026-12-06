/* ==================== 助学 · 技能点学习剧本 ====================
 * 按小节（sectionId）配置，本文件先落地 p4-1 组件注册。
 * 剧本为预编排数据（逐行代码 + 逐行话术），播放器照数据演示，不调用大模型。
 * 代码写法：组合式 API（CDN 全局构建，setup 写在组件对象里），常规 function，不用箭头函数。
 * 案例与导学保持同款：学习打卡墙 · CheckinCard · <checkin-card> · class=checkin。
 *
 * 代码面板分两块：
 *   html 块 = 骨架（常驻）+ 第3步的标签 + 第4步的 <template>
 *   js   块 = 骨架（常驻）+ 逐行书写的教学代码
 * 骨架常驻不占点击，学生一进来就直接看正题。
 */
window.STUDY_SECTIONS = window.STUDY_SECTIONS || {};

/* ---------- 预览页公共样式（绿色系，与系统整体风格一致） ---------- */
function studyPreviewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eaf7f2 0%,#f7fcfa 100%);display:flex;flex-direction:column;align-items:center;padding:24px 12px;color:#3f4a4a}',
        '.stage{width:100%;max-width:360px;display:flex;flex-direction:column;gap:14px}',
        '.stage h1{font-size:19px;text-align:center}',
        '.stage .sub{font-size:12px;text-align:center;color:#93a8a3;margin:-6px 0 4px}',
        '.checkin{background:#fff;border-radius:12px;box-shadow:0 6px 20px rgba(63,120,110,.10);padding:18px 20px}',
        '.checkin h3{font-size:15px;color:#3e8f83;margin-bottom:8px;letter-spacing:1px}',
        '.checkin .num{font-size:13px;color:#93a8a3;margin-bottom:12px}',
        '.checkin .num span{color:#3f4a4a;font-size:18px;font-weight:700;margin:0 3px}',
        '.checkin button{width:100%;padding:11px;border:none;border-radius:9px;background:#3e8f83;color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer}',
        '.checkin button:active{background:#2f7a6f}',
        '.wall{display:flex;gap:12px}',
        '.wall .checkin{flex:1}',
        '.slot{width:100%;max-width:360px;min-height:96px;border:2px dashed #CDE6DF;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-top:14px}',
        '.slot-cap{font-size:12px;color:#A9BCB7;margin-top:10px}'
    ].join('\n');
}

/* 卡片模具：两处引用（内联模板 / 外置模板），保持完全一致的结构 */
function cardTemplateInner(indent) {
    return [
        indent + '<div class="checkin">',
        indent + '  <h3>每日打卡</h3>',
        indent + '  <p class="num">今日 <span>{{ count }}</span> 次</p>',
        indent + '  <button @click="add">打 卡</button>',
        indent + '</div>'
    ];
}

/* ---------- 演示页构造 ---------- */

/* 第3步运行：对象里内联模板 + 全局注册 + 3 个标签 */
function buildInlineDemo() {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>打卡墙 · 组件版</title>',
        '<style>' + studyPreviewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>学习打卡墙</h1>',
        '  <p class="sub">三个标签 = 三个打卡器，模具只写了一次</p>',
        '  <checkin-card></checkin-card>',
        '  <checkin-card></checkin-card>',
        '  <checkin-card></checkin-card>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'const CheckinCard = {',
        '  template: `',
        cardTemplateInner('    ').join('\n'),
        '  `,',
        '  setup: function () {',
        '    const count = ref(0);',
        '    function add() {',
        '      count.value++;',
        '    }',
        '    return { count: count, add: add };',
        '  }',
        '};',
        'const app = createApp({});',
        "app.component('checkin-card', CheckinCard);",
        'app.mount("#app");',
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* 第4步运行：模板外置到 <template id> + 对象里只留 #id 引用 */
function buildExtDemo() {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>打卡墙 · 模板外置</title>',
        '<style>' + studyPreviewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>学习打卡墙</h1>',
        '  <p class="sub">模板住进了 template 标签，效果一模一样</p>',
        '  <checkin-card></checkin-card>',
        '  <checkin-card></checkin-card>',
        '  <checkin-card></checkin-card>',
        '</div>',
        '<template id="checkin-card-tpl">',
        cardTemplateInner('  ').join('\n'),
        '</template>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'const CheckinCard = {',
        "  template: '#checkin-card-tpl',",
        '  setup: function () {',
        '    const count = ref(0);',
        '    function add() {',
        '      count.value++;',
        '    }',
        '    return { count: count, add: add };',
        '  }',
        '};',
        'const app = createApp({});',
        "app.component('checkin-card', CheckinCard);",
        'app.mount("#app");',
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* 技能点二 · 注册范围：墙里正常，加不加门口那行看参数 */
function buildScopeDemo(withStray) {
    const lines = [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>打卡墙 · 注册范围</title>',
        '<style>' + studyPreviewStyle() + '#app{width:100%;max-width:360px}.wall{display:flex;gap:12px}.slot-in{font-size:12px;color:#A9BCB7}' + '</style></head><body>',
        '<div id="app">',
        '  <h1>学习打卡墙 · 注册范围</h1>',
        '  <p class="sub">checkin-card 只登记给 CheckinWall 这一个组件</p>',
        '  <checkin-wall></checkin-wall>'
    ];
    if (withStray) {
        lines.push('  <div class="slot"><span class="slot-in">&lt;checkin-card&gt; 写在根组件里</span></div>');
        lines.push('  <p class="slot-cap">↑ 这行标签没登记给根组件：不渲染，页面也不崩</p>');
    }
    lines.push('</div>');
    lines.push('<script src="vue.global.js"><\/script>');
    lines.push('<script>');
    lines.push('const { createApp, ref } = Vue;');
    lines.push('const CheckinCard = {');
    lines.push('  template: `');
    lines.push(cardTemplateInner('    ').join('\n'));
    lines.push('  `,');
    lines.push('  setup: function () {');
    lines.push('    const count = ref(0);');
    lines.push('    function add() { count.value++; }');
    lines.push('    return { count: count, add: add };');
    lines.push('  }');
    lines.push('};');
    lines.push('const CheckinWall = {');
    lines.push("  components: { 'checkin-card': CheckinCard },");
    lines.push('  template: `');
    lines.push('    <div class="wall">');
    lines.push('      <checkin-card></checkin-card>');
    lines.push('      <checkin-card></checkin-card>');
    lines.push('    </div>');
    lines.push('  `');
    lines.push('};');
    lines.push('const app = createApp({});');
    lines.push("app.component('checkin-wall', CheckinWall);");
    lines.push('app.mount("#app");');
    lines.push('<\/script>');
    lines.push('</body></html>');
    return lines.join('\n');
}/* ---------- p4-1 组件注册 ---------- */
window.STUDY_SECTIONS['p4-1'] = {
    /* 技能点清单：技能点学习顶部可展开选择；某项没单独配置 script 时，沿用下面外层的 script。
       以后要加技能点，直接往这个数组里追加一项即可。 */
    skills: [
        {
            id: 'component-register',
            name: '组件注册',
            desc: '对象 → 全局注册 → 写标签 → 模板外置，4 步走完',
            level: '重点'
        },
        {
            id: 'component-scope',
            name: '组件的注册范围',
            desc: '全局注册 vs 局部注册：谁登记，谁才能用',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                welcome: '技能点一你把打卡器全局注册了，整个应用都能用。可组件一多，全都登记给整个应用合适吗？这次换成局部注册，把卡片只登记给「墙」这一个组件。四步走完，你自己判断：这两种登记方式，到底差在哪。',
                /* 打卡器模具沿用上一节，作为常驻骨架摆在上面 */
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>学习打卡墙 · 注册范围</h1>'],
                    htmlBottom: '</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        '// 打卡器模具沿用上一节，不重写',
                        'const CheckinCard = {',
                        '  template: `',
                        '    <div class="checkin">',
                        '      <h3>每日打卡</h3>',
                        '      <p class="num">今日 <span>{{ count }}</span> 次</p>',
                        '      <button @click="add">打 卡</button>',
                        '    </div>',
                        '  `,',
                        '  setup: function () {',
                        '    const count = ref(0);',
                        '    function add() { count.value++; }',
                        '    return { count: count, add: add };',
                        '  }',
                        '};'
                    ],
                    jsBottom: '</script>'
                },
                buildDemo: function (stepIdx) {
                    return buildScopeDemo(stepIdx >= 3);
                },
                steps: [
                    /* ---------- 第1步 · 局部注册 ---------- */
                    {
                        title: '局部注册：登记给「墙」',
                        intro: '这次不登记给整个应用，而是登记给一个要用它的组件。先造一堵「打卡墙」，在它的 components 里登记卡片。',
                        lines: [
                            { region: 'js', code: 'const CheckinWall = {', say: '造一个组件叫 CheckinWall——一堵墙。它自己也是组件，职责是把几张打卡卡摆在一起。' },
                            { region: 'js', code: "  components: { 'checkin-card': CheckinCard },", cls: 'i1', ann: '局部注册就写在这里：components 选项，左边标签名，右边模具名。', say: '局部注册的位置和全局注册完全不同：不写 app.component，而是写在「要用它的那个组件」的 components 选项里。左边标签名 checkin-card，右边模具 CheckinCard——参数和全局注册长得一模一样，只是登记对象从「整个应用」换成了「这一堵墙」。' }
                        ],
                        recap: ['局部注册 = 写在组件的 components 里', '参数和全局注册一样：标签名 → 模具', '登记对象是「谁要用」，不是整个应用'],
                        outro: '对比一下：上一节是 app.component(...)，登记给应用；这一行是 components 选项，登记给 CheckinWall 这堵墙。范围从写下的这一刻就定死了——只有墙的模板里认识 checkin-card。对象还没收口，下一步补模板。'
                    },
                    /* ---------- 第2步 · 墙的模板 ---------- */
                    {
                        title: '墙里用起来：写模板',
                        intro: '登记好了，回到这堵墙自己身上：把模板写出来，里面摆两张卡片。',
                        lines: [
                            { region: 'js', code: '  template: `', cls: 'i1', say: '模板写在对象里，和 components 是兄弟成员，同一个对象里各管各的。' },
                            { region: 'js', lang: 'html', code: '    <div class="wall">', cls: 'i2', say: '墙的外壳。' },
                            { region: 'js', lang: 'html', code: '      <checkin-card></checkin-card>', cls: 'i3', say: '第一张卡片。和上一节写标签的手感一样——因为这堵墙登记过它，墙的模板里直接写就行。' },
                            { region: 'js', lang: 'html', code: '      <checkin-card></checkin-card>', cls: 'i3', say: '第二张。复用的老规矩：标签写几遍，就摆几个。' },
                            { region: 'js', lang: 'html', code: '    </div>', cls: 'i2' },
                            { region: 'js', code: '  `,', cls: 'i1' },
                            { region: 'js', code: '};', say: '到这里，这堵墙自己齐活了：登记 + 模板都写完了。' }
                        ],
                        recap: ['模板和 components 在同一个组件对象里', '登记过的标签，模板里直接写', '卡片只对这堵墙可见'],
                        outro: '墙内部已经通了。可墙本身还没放到页面上——下一步把墙挂出去，顺便看一眼「范围」到底怎么起作用。'
                    },
                    /* ---------- 第3步 · 挂墙 + 对照全局 ---------- */
                    {
                        title: '把墙挂到页面（对照全局）',
                        intro: '墙要用在页面里，还是得让整个应用认识它——这一步又回到了全局注册。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({});', say: '创建应用，根组件先空着。' },
                            { region: 'js', code: "app.component('checkin-wall', CheckinWall);", cls: 'i1', ann: '墙本身还是用全局注册——它要出现在整个应用的页面里。', say: '注意：这里又出现了全局注册 app.component(...)，登记的是 checkin-wall 这堵墙。墙要挂在页面上，就得让应用认识它；而卡片只在墙内部用，所以只登记给墙。两种方式不是二选一，而是各管一层。' },
                            { region: 'js', code: "app.mount('#app');", cls: 'i1', say: '挂载。顺序还是老规矩：先注册，再挂载。' },
                            { region: 'tags', lang: 'html', code: '  <checkin-wall></checkin-wall>', say: '最后在 #app 里写上墙的标签，把它摆到页面上。' }
                        ],
                        recap: ['墙 → 全局注册（整个应用都要用）', '卡片 → 局部注册（只有墙要用）', '两种注册可以同时出现在一个页面'],
                        outro: '点「运行看看」：墙里两张卡片都正常，各自计数、互不干扰。记住这个正常状态，最后一步我们做个范围实验。'
                    },
                    /* ---------- 第4步 · 范围实验 ---------- */
                    {
                        title: '范围实验：换个地方就失效',
                        intro: '同样一行标签，写到墙外面试试。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <checkin-card></checkin-card>', cls: 'bad', ann: '这一行写在根组件里，checkin-card 没登记给它——运行后不会显示。', say: '我在 #app 里、墙的外面，直接写一行 <checkin-card>。标签长得一模一样，可根组件从来没登记过 checkin-card。' }
                        ],
                        recap: ['全局注册：整个应用都能用', '局部注册：只有登记它的那个组件能用', '范围不对时：不渲染，页面也不崩'],
                        outro: '再点一次「运行看看」：墙里两张卡片正常，这一行位置空着。这就是「注册范围」——谁登记，谁能用。全局像学校广播，通知一次全校都听得到；局部像私发消息，只发给登记过的人。以后判断该用哪种，就问一句：这东西是全场都要用，还是只有某一块要用？'
                    }
                ]
            }
        }
    ],
    script: {
        fileTitle: 'index.html',
        welcome: '导学里你已经体会到：三块卡片长得一样，代码却要写三遍；组件就是把这重复的一整块打包起来。但要用上组件，一共得走四步：先写组件对象、再注册、然后写标签使用、最后把模板外置。这一节我把这 4 步代码亲手敲一遍：左边我讲、右边我写。跟着我的节奏，看完一句点一次下面的「下一步」，想回看就点「上一步」——代码按我脑子里的顺序写，写到缺什么，我会跳回去补给你看。',
        /* 常驻骨架：一进来就在，不占点击 */
        skeleton: {
            htmlTop: ['<div id="app">', '  <h1>学习打卡墙</h1>'],
            htmlBottom: '</div>',
            jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref } = Vue;'],
            jsBottom: '</script>'
        },
        buildDemo: function (stepIdx) {
            return stepIdx >= 3 ? buildExtDemo() : buildInlineDemo();
        },
        steps: [
            /* ---------- 第1步 · 创建组件对象（先结构、再造数据、最后回填） ---------- */
            {
                title: '创建组件对象',
                intro: '页面骨架和 script 开头已经写好了。这一大步分三段走：先把结构摆出来、再回头造数据、最后把数据接进结构。',
                lines: [
                    /* --- 1a 摆空壳 --- */
                    { region: 'js', code: 'const CheckinCard = {', say: '先起个名字：CheckinCard。组件模具本质就是一个普通对象，名字习惯用大驼峰。' },
                    { region: 'js', code: '  template: `', cls: 'i1', tag: 'tplInline', say: '第一个成员 template——说白了，它就是这段组件真正显示在页面上的 HTML，里面写的就是一行行标签，页面长什么样全看它。先把它写出来。' },
                    { region: 'js', lang: 'html', code: '    <div class="checkin">', cls: 'i2', tag: 'tplInline', say: '外层 div，class 叫 checkin——这就是导学里那个打卡器的外壳，结构照搬过来。' },
                    { region: 'js', lang: 'html', code: '      <h3>每日打卡</h3>', cls: 'i3', tag: 'tplInline', say: '标题。' },
                    { id: 'tpl-num', region: 'js', lang: 'html', code: '      <p class="num">今日 <!-- 次数放这里 --> 次</p>', cls: 'i3', tag: 'tplInline', say: '这一行本来要显示打卡次数，可是次数现在还不存在——先留个注释占位，等下补。你写代码不用逼自己一次写全，想清楚了再回来填。' },
                    { id: 'tpl-btn', region: 'js', lang: 'html', code: '      <button>打 卡</button>', cls: 'i3', tag: 'tplInline', say: '按钮也先光着，不绑点击——因为点击要触发的那个动作，我还没造出来。' },
                    { region: 'js', lang: 'html', code: '    </div>', cls: 'i2', tag: 'tplInline' },
                    { region: 'js', code: '  `,', cls: 'i1', tag: 'tplInline', say: '结构摆完了。记住现在这两处是空的：次数、点击——因为数据还没造。图纸先画好，电路等下接。' },
                    /* --- 1b 造数据 --- */
                    { region: 'js', code: '  setup: function () {', cls: 'i1', say: '写下 setup，进「数据车间」——数据和动作都在这里造。' },
                    { region: 'js', code: '    const count = ref(0);', cls: 'i2', say: '我脑子里先冒出来的是「0」：要存一个从 0 开始数的数；再给它起名 count，用 const 声明、用 ref 包起来。一句话：定义一个叫 count 的数据，初值 0。' },
                    { region: 'js', code: '    function add() {', cls: 'i2', say: '刚才那个按钮要干什么？让次数加 1。先写下这个动作的壳子：add。' },
                    { region: 'js', code: '      count.value++;', cls: 'i3', say: '动作写进壳子里：count 加 1。ref 的值必须用 .value 去改，这点漏了不生效。' },
                    { region: 'js', code: '    }', cls: 'i2' },
                    { region: 'js', code: '    return { count: count, add: add };', cls: 'i2', say: '数据和动作都造好了，最后 return 交出去——不 return，模板就拿不到它们。' },
                    { region: 'js', code: '  }', cls: 'i1' },
                    { region: 'js', code: '};', say: '模具暂时写成这样。数据有了来源：count 是 ref(0)，add 让它加 1。现在该回去把那两个空补上了——跳到上面的模板。' },
                    /* --- 1c 回头补渲染 --- */
                    { revise: 'tpl-num', ann: '把占位注释换成 {{ count }}——模板里写谁的名字，页面就显示谁的值。', code: '      <p class="num">今日 <span>{{ count }}</span> 次</p>', say: '回到刚才留空的那一行。现在数据有了，接上去：把注释换成插值 {{ count }}——模板里写谁的名字，就显示谁的值。' },
                    { revise: 'tpl-btn', ann: '给按钮绑上 @click="add"——点一次就调用 setup 里造好的 add。', code: '      <button @click="add">打 卡</button>', say: '再回到按钮那一行，把 action 绑上：@click="add"。点一次按钮，就调用我们在 setup 里造好的 add。到这儿，数据算是「通上电」了。' }
                ],
                recap: ['模具 = 一个普通对象', 'template 决定「长什么样」，setup 造数据', '没造好的数据，模板里先留空，回头再补', '过程可以乱，成品要整齐'],
                outro: '你看一遍刚才的动作：先摆结构 → 造数据 → 回头把数据接上，中间还回去了两次。我写代码从来不是从第一行顺着敲到最后一行，而是按脑子里的顺序走，缺什么回头补什么。你现在看到的结构，是「结果」；刚才的过程，才是真实写代码的样子。'
            },
            /* ---------- 第2步 · 全局注册 ---------- */
            {
                title: '组件注册（全局）',
                intro: '模具和数据都齐了，第2步把它登记给 Vue。',
                recap: ['注册 = app.component(标签名, 模具)', '顺序：先注册，再 mount', '注册完页面还是空的——因为还没「用」'],
                lines: [
                    { region: 'js', code: '// 第2步：全局注册 —— 把模具挂到 app 上', cls: 'cmt', say: '第2步：注册。模具做好了，还要告诉 Vue「这个模具可以拿来用了」。' },
                    { region: 'js', code: 'const app = createApp({});', say: '先创建应用。这次根组件先空着——页面内容全部交给组件去拼。' },
                    { region: 'js', code: "app.component('checkin-card', CheckinCard);", cls: 'i1', say: '注册就这一行：app.component(标签名, 模具名)。前面是小写连字符的标签名 checkin-card，后面是刚写的模具。挂到 app 上之后，整个应用里任何地方都能用——所以叫全局注册，像学校广播，通知一次处处有效。' },
                    { region: 'js', code: "app.mount('#app');", cls: 'i1', say: '最后 mount 挂载。顺序别乱：先注册、再挂载。先挂载后注册，页面就认不到标签了。' }
                ],
                outro: '这里有个反直觉的点：注册执行完，页面上仍然什么都没有！注册只是「把工具发下来」，还没人「领工具干活」。要在页面上放打卡器，得写标签——第3步。'
            },
            /* ---------- 第3步 · 使用组件 ---------- */
            {
                title: '使用组件',
                intro: '第3步：到页面结构里，真正把标签写上去。',
                recap: ['写标签才叫「用」', '标签名必须和注册名一致（小写连字符）', '几个标签 = 几个实例，各管各的数据'],
                lines: [
                    { region: 'tags', lang: 'html', code: '  <checkin-card></checkin-card>', say: '看上面 HTML 那块：在 #app 里写一个 <checkin-card> 标签，页面上就多一个打卡器。标签名必须和注册时的一模一样——注册 checkin-card，就写 <checkin-card>。' },
                    { region: 'tags', lang: 'html', code: '  <checkin-card></checkin-card>', say: '第二个：同一行标签再写一遍。不用抄任何 JS——这就是「复用」。' },
                    { region: 'tags', lang: 'html', code: '  <checkin-card></checkin-card>', say: '第三个。三行标签 = 三个打卡器，而模具从头到尾只写了一次。' }
                ],
                outro: '三个打卡器初始都是 0；点哪一个，只有那一个的数字变；它们互不干扰——这就是导学里验证过的「隔离」。想亲眼再看一遍？点下面「运行看看」。'
            },
            /* ---------- 第4步 · template 标签外置 ---------- */
            {
                title: 'template 标签定义模板',
                intro: '最后一步：给模板一个更好的家。',
                recap: ['模板搬进 <template id>', '对象里只留 #id 引用', '逻辑一行没动，只是换了住处'],
                lines: [
                    { region: 'tpl', lang: 'html', code: '<template id="checkin-card-tpl">', ann: '模板的「新家」：<template> 不会显示在页面上，只负责存放模板，给它一个 id 才好引用。', say: '第4步：模板外置。先说隐患：模板字符串写在对象里，几行还行；等模板一长——加重置按钮、加结构——反引号里塞一大段 HTML，没有高亮、引号容易打架，对象也被撑得又肥又长。解法：在 HTML 里加一个 <template> 标签，起个 id。<template> 不会显示在页面上，它只是一个「模板仓库」。' },
                    { region: 'tpl', lang: 'html', code: '  <div class="checkin">', cls: 'i1', tag: 'tplInline2' },
                    { region: 'tpl', lang: 'html', code: '    <h3>每日打卡</h3>', cls: 'i2' },
                    { region: 'tpl', lang: 'html', code: '    <p class="num">今日 <span>{{ count }}</span> 次</p>', cls: 'i2' },
                    { region: 'tpl', lang: 'html', code: '    <button @click="add">打 卡</button>', cls: 'i2' },
                    { region: 'tpl', lang: 'html', code: '  </div>', cls: 'i1' },
                    { region: 'tpl', lang: 'html', code: '</template>', say: '模板内容一行没改，原样搬进了 <template> 标签里。' },
                    { replace: 'tplInline', region: 'js', code: "  template: '#checkin-card-tpl',", cls: 'i1', ann: '原来塞在对象里的一大段模板整块删掉，换成这一行 #id 引用——这就是「模板外置」。', say: '回到组件对象这里：原来塞在这里的一大段反引号模板整块删掉，只留这一行 #id 引用——告诉 Vue，去页面里找 id 为 checkin-card-tpl 的 <template>，拿它的内容当模板。逻辑一行没动。' }
                ],
                outro: '模板外置就完成了：模板住进 <template> 标签，写 HTML 有高亮、不和 JS 引号打架、组件对象也清爽。再剧透一句：下一章学工程化，模板还要再搬家——搬进 .vue 文件，连 #id 都省了。到这里，组件注册四步你全部走完了。'
            }
        ]
    }
};

/* ---------- p4-2 组件切换 ---------- */
function p42DemoStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eef3fb 0%,#f7f9fc 100%);display:flex;justify-content:center;padding:24px 12px;color:#2c3e50}',
        '#app{width:100%;max-width:360px}',
        'h1{font-size:19px;text-align:center;margin-bottom:12px}',
        '.tabs{display:flex;gap:8px;margin-bottom:12px}',
        '.tabs button{flex:1;padding:8px 0;border:none;border-radius:8px;background:#f2f5fa;color:#7c8798;font:inherit;font-size:13px;cursor:pointer;transition:.2s}',
        '.tabs button.on{background:#4f86f7;color:#fff;font-weight:700}',
        '.panel{background:#fff;border-radius:12px;box-shadow:0 6px 20px rgba(64,92,140,.08);padding:18px 20px;min-height:160px}',
        '.info p{font-size:13px;padding:8px 0;border-bottom:1px dashed #eef1f6}',
        '.info p:last-child{border-bottom:none}',
        '.info input{width:100%;margin-top:8px;padding:8px 10px;border:1px solid #dbe3ef;border-radius:8px;font:inherit;font-size:12px;outline:none;box-sizing:border-box}',
        '.track{list-style:none}',
        '.track li{position:relative;padding:0 0 12px 16px;font-size:13px}',
        '.track li:last-child{padding-bottom:0}',
        '.track li:before{content:"";position:absolute;left:2px;top:5px;width:8px;height:8px;border-radius:50%;background:#4f86f7}'
    ].join('\n');
}

function buildP42Demo() {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>运单详情</title>',
        '<style>' + p42DemoStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>运单详情</h1>',
        '  <div class="tabs">',
        '    <button :class="{ on: current === \'info\' }" @click="current = \'info\'">基本信息</button>',
        '    <button :class="{ on: current === \'track\' }" @click="current = \'track\'">物流轨迹</button>',
        '  </div>',
        '  <div class="panel">',
        '    <component :is="currentComp"></component>',
        '  </div>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref, computed } = Vue;',
        "const WaybillInfo = { template: '<div class=\"info\"><p>寄件人：张伟</p><p>收件人：李娜</p><p>始发：杭州西湖揽收点</p></div>' };",
        "const TrackTimeline = { template: '<ul class=\"track\"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };",
        'const app = createApp({',
        '  setup: function () {',
        "    const current = ref('info');",
        '    const currentComp = computed(function () {',
        "      return current.value === 'info' ? 'waybill-info' : 'track-timeline';",
        '    });',
        '    return { current, currentComp };',
        '  }',
        '});',
        "app.component('waybill-info', WaybillInfo);",
        "app.component('track-timeline', TrackTimeline);",
        'app.mount("#app");',
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* 第二个技能点用：标签来自数组，由 v-for 生成 */
function buildP42Demo2() {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>运单详情</title>',
        '<style>' + p42DemoStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>运单详情</h1>',
        '  <div class="tabs">',
        '    <button v-for="t in tabs" :key="t.key" :class="{ on: current === t.key }" @click="current = t.key">{{ t.label }}</button>',
        '  </div>',
        '  <div class="panel">',
        '    <component :is="currentComp"></component>',
        '  </div>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref, computed } = Vue;',
        "const WaybillInfo = { template: '<div class=\"info\"><p>寄件人：张伟</p><p>收件人：李娜</p><p>始发：杭州西湖揽收点</p></div>' };",
        "const TrackTimeline = { template: '<ul class=\"track\"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };",
        'const app = createApp({',
        '  setup: function () {',
        "    const current = ref('info');",
        '    const tabs = [',
        "      { key: 'info', label: '基本信息', comp: 'waybill-info' },",
        "      { key: 'track', label: '物流轨迹', comp: 'track-timeline' }",
        '    ];',
        '    const currentComp = computed(function () {',
        '      for (let i = 0; i < tabs.length; i++) {',
        '        if (tabs[i].key === current.value) {',
        '          return tabs[i].comp;',
        '        }',
        '      }',
        "      return 'waybill-info';",
        '    });',
        '    return { current, tabs, currentComp };',
        '  }',
        '});',
        "app.component('waybill-info', WaybillInfo);",
        "app.component('track-timeline', TrackTimeline);",
        'app.mount("#app");',
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* 第三个技能点用：按 stepIdx 决定是否启用 keep-alive */
function buildP42Demo3(stepIdx) {
    const cache = stepIdx >= 1;
    const compLine = cache
        ? '    <keep-alive><component :is="currentComp"></component></keep-alive>'
        : '    <component :is="currentComp"></component>';

    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>运单详情</title>',
        '<style>' + p42DemoStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>运单详情</h1>',
        '  <div class="tabs">',
        '    <button v-for="t in tabs" :key="t.key" :class="{ on: current === t.key }" @click="current = t.key">{{ t.label }}</button>',
        '  </div>',
        '  <div class="panel">',
        compLine,
        '  </div>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref, computed } = Vue;',
        'const WaybillInfo = {',
        "  template: '<div class=\"info\"><p>寄件人：张伟</p><p>收件人：李娜</p><input v-model=\"remark\" placeholder=\"添加备注\"></div>',",
        '  setup: function () {',
        "    const remark = ref('');",
        '    return { remark };',
        '  }',
        '};',
        "const TrackTimeline = { template: '<ul class=\"track\"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };",
        'const app = createApp({',
        '  setup: function () {',
        "    const current = ref('info');",
        '    const tabs = [',
        "      { key: 'info', label: '基本信息', comp: 'waybill-info' },",
        "      { key: 'track', label: '物流轨迹', comp: 'track-timeline' }",
        '    ];',
        '    const currentComp = computed(function () {',
        '      for (let i = 0; i < tabs.length; i++) {',
        '        if (tabs[i].key === current.value) {',
        '          return tabs[i].comp;',
        '        }',
        '      }',
        "      return 'waybill-info';",
        '    });',
        '    return { current, tabs, currentComp };',
        '  }',
        '});',
        "app.component('waybill-info', WaybillInfo);",
        "app.component('track-timeline', TrackTimeline);",
        'app.mount("#app");',
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

window.STUDY_SECTIONS['p4-2'] = {
    skills: [
        {
            id: 'dynamic-component',
            name: '组件切换',
            desc: '按钮写死 → 记住当前是谁 → 固定位置轮流显示',
            level: '重点'
        },
        {
            id: 'tab-data',
            name: '标签数据化',
            desc: '标签写成数组，加一个标签只加一项',
            level: '进阶',
            script: {
                fileTitle: 'index.html',
                welcome: '上一节你已经把切换做出来了：两个按钮写死，一个 current 决定放谁。可标签一多，按钮还得一个个手写。这一节把标签变成数组，加标签只加一项。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>运单详情</h1>', '  <div class="tabs">'],
                    htmlBottom: '  </div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref, computed } = Vue;',
                        '// 两个组件沿用上一节，不再重写',
                        "const WaybillInfo = { template: '<div class=\"info\">寄件人 / 收件人 / 网点</div>' };",
                        "const TrackTimeline = { template: '<ul class=\"track\">已揽收 → 运输中 → 待派送</ul>' };",
                        'const app = createApp({',
                        '  setup: function () {',
                        "    const current = ref('info');"
                    ],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP42Demo2(); },
                steps: [
                    /* ---------- 第1步 · 标签做成数组 ---------- */
                    {
                        title: '把标签做成数组',
                        intro: '先看一眼上一节的标签：两个手写的按钮。现在把这两行背后的信息抽成数组，后面就能自动生成。',
                        lines: [
                            { region: 'tags', code: '    <button :class="{ on: current === \'info\' }" @click="current = \'info\'">基本信息</button>', tag: 'btns', dim: true },
                            { region: 'tags', code: '    <button :class="{ on: current === \'track\' }" @click="current = \'track\'">物流轨迹</button>', tag: 'btns', dim: true },
                            { region: 'tpl', code: '  <div class="panel">', dim: true },
                            { region: 'tpl', code: '    <component :is="currentComp"></component>', dim: true },
                            { region: 'tpl', code: '  </div>', dim: true },
                            { region: 'tpl', code: '</div>', dim: true },
                            { region: 'js', code: '    const tabs = [', say: '把每个标签的信息收进一个数组：叫什么、按钮上显示什么、对应哪个组件。' },
                            { region: 'js', code: "      { key: 'info', label: '基本信息', comp: 'waybill-info' },", say: '第一项：key 用来判断选中，label 是按钮文字，comp 是组件名。' },
                            { region: 'js', code: "      { key: 'track', label: '物流轨迹', comp: 'track-timeline' }", say: '第二项同理。以后加标签，就是往这里再加一项。' },
                            { region: 'js', code: '    ];', say: '' }
                        ],
                        recap: ['tabs 是普通数组，不用 ref', '每项三个字段：key / label / comp', '标签从此有了数据来源'],
                        outro: '数组有了，可上面的按钮还是手写的，和 tabs 没有关系。下一步把这两个按钮交给数组生成。'
                    },
                    /* ---------- 第2步 · 按钮改 v-for ---------- */
                    {
                        title: '按钮交给数组生成',
                        intro: '把上面两个手写按钮换成一行 v-for，由 tabs 逐个生成。',
                        lines: [
                            { replace: 'btns', region: 'tags', code: '    <button v-for="t in tabs" :key="t.key" :class="{ on: current === t.key }" @click="current = t.key">{{ t.label }}</button>', ann: 'v-for 遍历 tabs，一项生成一个按钮；加一项就多一个标签', say: '一行 v-for 顶替了刚才两行：tabs 里有几项就生成几个按钮，点哪个就把 current 改成哪一项的 key。' }
                        ],
                        recap: ['v-for="t in tabs" 按数组生成按钮', ':key 用不会重复的 key', '下面的 component :is 一行没动'],
                        outro: '按钮现在是数组生成的了。但还有一个地方认死了 info——currentComp 里还在用两选一。下一步把它也改成查数组。'
                    },
                    /* ---------- 第3步 · currentComp 查数组 ---------- */
                    {
                        title: 'currentComp 改成查数组',
                        intro: 'currentComp 现在是「info 就放基本信息，否则放物流轨迹」。改成在数组里按 key 找，找到谁就返回谁的组件名。',
                        lines: [
                            { region: 'js', code: '    const currentComp = computed(function () {', say: '上一节是两选一的三元表达式，标签一多就跟不上了。现在改成用循环在数组里找。' },
                            { region: 'js', code: '      for (let i = 0; i < tabs.length; i++) {', say: '从第一项开始，逐个看 tabs 里的标签。' },
                            { region: 'js', code: '        if (tabs[i].key === current.value) {', say: '如果这一项的 key 和 current 一样，就是它了。' },
                            { region: 'js', code: '          return tabs[i].comp;', ann: '找到当前项，返回它的组件名', say: '直接返回这一项的组件名，循环就此结束。' },
                            { region: 'js', code: '        }', say: '' },
                            { region: 'js', code: '      }', say: '' },
                            { region: 'js', code: "      return 'waybill-info';", say: '万一没找到，兜底放基本信息。' },
                            { region: 'js', code: '    });', say: '' },
                            { region: 'js', code: '    return { current, tabs, currentComp };', say: 'tabs 也要 return，模板里的 v-for 才拿得到。' },
                            { region: 'js', code: '  }', say: '' },
                            { region: 'js', code: '});', say: '' },
                            { region: 'js', code: "app.component('waybill-info', WaybillInfo);", say: '把两个组件注册成标签。' },
                            { region: 'js', code: "app.component('track-timeline', TrackTimeline);", say: '' },
                            { region: 'js', code: 'app.mount("#app");', say: '最后挂载。' }
                        ],
                        recap: ['用 for 循环逐个比对 key', '找到就返回对应的组件名', '<component :is> 始终没动', '加标签 = 往 tabs 加一项'],
                        outro: 'currentComp 里不再写死任何组件名，全靠 tabs 里的数据。跑一下预览：两个标签都能切。现在要加「费用明细」，写一个组件、往 tabs 加一项、注册一下，模板和 currentComp 都不用改。'
                    }
                ],
                outro: '两个技能点走完：先让切换跑起来，再让标签可扩展。前者只关心一个变量，后者只加一个数组——两件事分开学，一次只想一件。'
            }
        },
        {
            id: 'keep-alive',
            name: '状态缓存',
            desc: '先加备注看它丢，再加 keep-alive 留住',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                welcome: '这一节只做两件事：先给组件加一个备注输入框，运行后你会发现切走再回来备注没了；再加一层 keep-alive，备注就留住了。其他代码都沿用上一节，不再重写。',
                /* 第 1 步走完就解锁运行：先体验状态丢失 */
                runAfterStep: 0,
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>运单详情</h1>',
                        '  <div class="tabs">',
                        '    <button v-for="t in tabs" :key="t.key" :class="{ on: current === t.key }" @click="current = t.key">{{ t.label }}</button>',
                        '  </div>',
                        '  <div class="panel">',
                        { id: 'switch-line', code: '    <component :is="currentComp"></component>' },
                        '  </div>',
                        '</div>'
                    ],
                    htmlBottom: '',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref, computed } = Vue;',
                        '',
                        'const WaybillInfo = {',
                        { id: 'wi-tpl', code: "  template: '<div class=\"info\"><p>寄件人：张伟</p><p>收件人：李娜</p></div>'," },
                        '  setup: function () {',
                        { id: 'wi-state', code: '    // 备注状态写在这里' },
                        { id: 'wi-return', code: '    // 把状态 return 出去' },
                        '  }',
                        '};',
                        '',
                        "const TrackTimeline = { template: '<ul class=\"track\"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };",
                        '',
                        'const app = createApp({',
                        '  setup: function () {',
                        "    const current = ref('info');",
                        '    const tabs = [',
                        "      { key: 'info', label: '基本信息', comp: 'waybill-info' },",
                        "      { key: 'track', label: '物流轨迹', comp: 'track-timeline' }",
                        '    ];',
                        '    const currentComp = computed(function () {',
                        '      for (let i = 0; i < tabs.length; i++) {',
                        '        if (tabs[i].key === current.value) {',
                        '          return tabs[i].comp;',
                        '        }',
                        '      }',
                        "      return 'waybill-info';",
                        '    });',
                        '    return { current, tabs, currentComp };',
                        '  }',
                        '});',
                        '',
                        "app.component('waybill-info', WaybillInfo);",
                        "app.component('track-timeline', TrackTimeline);",
                        'app.mount("#app");'
                    ],
                    jsBottom: '</script>'
                },
                buildDemo: function (stepIdx) { return buildP42Demo3(stepIdx); },
                steps: [
                    /* ---------- 第1步 · 给组件加备注 ---------- */
                    {
                        title: '给组件加备注',
                        intro: '只补三行：模板里的输入框、setup 里的 remark、把它 return 出去。其他代码都是上一节留下的。',
                        lines: [
                            { revise: 'wi-tpl', code: "  template: '<div class=\"info\"><p>寄件人：张伟</p><p>收件人：李娜</p><input v-model=\"remark\" placeholder=\"添加备注\"></div>',", ann: '备注输入框，用 v-model 绑定 remark', say: '在模板里补一个输入框，把它绑到 remark。' },
                            { revise: 'wi-state', code: "    const remark = ref('');", ann: '组件自己的状态', say: '在 setup 里定义 remark，存用户输入的备注。' },
                            { revise: 'wi-return', code: '    return { remark };', ann: 'return 出去，模板才能用', say: '把它 return 出去，模板里的 v-model 才取得到。' }
                        ],
                        recap: ['备注是组件内部状态', '输入后 remark 会变', '切走时组件会被销毁'],
                        outro: '现在点「运行看看」：输入备注，切到物流轨迹，再切回来——备注没了。下一步加 keep-alive。'
                    },
                    /* ---------- 第2步 · 加 keep-alive ---------- */
                    {
                        title: '加 keep-alive 缓存',
                        intro: '只改一行：把 <component> 用 <keep-alive> 包起来。',
                        lines: [
                            { revise: 'switch-line', code: '    <keep-alive><component :is="currentComp"></component></keep-alive>', ann: 'keep-alive 缓存切走的组件，状态不丢', say: '加上这一层，再跑一次：切走再切回，备注还在。' }
                        ],
                        recap: ['keep-alive 包住切换占位', '切走的组件不销毁', '切回来还是原来的状态'],
                        outro: '再跑一次：输入备注，切走再切回，备注还在。标签页、步骤页这种「切走还要回来」的场景，都适合 keep-alive。'
                    }
                ],
                outro: '这一节只改了两处：组件里加备注、占位外套 keep-alive。组件会销毁，keep-alive 把它留住；不需要缓存的页面别乱包。'
            }
        }
    ],
    script: {
        fileTitle: 'index.html',
        welcome: '导学里你用 v-if / v-else 做出了两个标签的切换。这一节把「更省事的那种写法」敲一遍：页面结构只留一个位置，由数据决定放哪个组件。跟着节奏，看一句点一次「下一步」。',
        skeleton: {
            htmlTop: [
                '<div id="app">',
                '  <h1>运单详情</h1>',
                '  <div class="tabs">',
                '    <button :class="{ on: current === \'info\' }" @click="current = \'info\'">基本信息</button>',
                '    <button :class="{ on: current === \'track\' }" @click="current = \'track\'">物流轨迹</button>',
                '  </div>',
                '  <div class="panel">'
            ],
            htmlBottom: '  </div>\n</div>',
            jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref, computed } = Vue;'],
            jsBottom: '</script>'
        },
        buildDemo: function () {
            return buildP42Demo();
        },
        steps: [
            /* ---------- 第1步 · 定义两个内容组件 ---------- */
            {
                title: '定义两个内容组件',
                intro: '先把「基本信息」和「物流轨迹」各做成一个组件——这一步用的还是上一节的定义方式，没有新东西。',
                lines: [
                    { region: 'js', code: 'const WaybillInfo = {', say: '第一个组件：WaybillInfo，负责显示寄件人、收件人、始发网点这些字段。' },
                    { region: 'js', code: `  template: '<div class="info"><p>寄件人：张伟</p><p>收件人：李娜</p><p>始发：杭州西湖揽收点</p></div>'`, cls: 'i1', say: '模板就是一段 HTML，结构照抄导学里那一屏。这里为了短，三个字段写在一行里。' },
                    { region: 'js', code: '};', say: '' },
                    { region: 'js', code: 'const TrackTimeline = {', say: '第二个组件：TrackTimeline，负责显示物流轨迹。' },
                    { region: 'js', code: `  template: '<ul class="track"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>'`, cls: 'i1', say: '轨迹用一个列表，三条记录。内容形态和基本信息完全不同，这正是「整块换掉」的前提。' },
                    { region: 'js', code: '};', say: '' }
                ],
                recap: ['每个标签的内容都做成一个独立组件', '组件里只放自己的结构，互不掺和', '定义方式和上一节完全一样'],
                outro: '两个组件备好了。但它们还只是「模具」——下一步创建根组件，把切换变量放进 setup。'
            },
            /* ---------- 第2步 · 定义根组件，准备切换变量 ---------- */
            {
                title: '定义根组件，准备切换变量',
                intro: '两个按钮已经在骨架里写死。现在创建根组件，把响应式数据写在 setup 里面。',
                lines: [
                    { region: 'js', code: 'const app = createApp({', say: '第一步的两个组件已经备好。现在创建根组件——它是整个页面的入口。' },
                    { region: 'js', code: '  setup: function () {', cls: 'i1', say: '响应式数据和计算属性都写在 setup 里面，这是组合式 API 的固定位置。' },
                    { region: 'js', code: "    const current = ref('info');", cls: 'i2', say: 'current 记住现在选的是谁，初值 info。按钮点一下就改它。' }
                ],
                recap: ['根组件用 createApp 创建', '响应式数据写在 setup 里', 'current 记住当前选的是谁'],
                outro: 'current 已经放进了 setup。下一步把计算属性补上，把 setup 收尾，再注册组件、挂载。'
            },
            /* ---------- 第3步 · 计算属性、注册、挂载 ---------- */
            {
                title: '计算属性、注册、挂载',
                intro: '在 setup 里补上 currentComp，把它和 current 一起 return；然后注册两个组件、挂载应用。',
                lines: [
                    { region: 'tags', lang: 'html', code: '    <component :is="currentComp"></component>', ann: '组件切换标签：component 是占位，:is 决定这个位置放哪个组件', say: '这就是那个「固定位置」：component 本身不是某个具体组件，它是一个占位标签。:is 的值是谁，这个位置就渲染谁。以后加标签，这一行完全不用改。' },
                    { region: 'js', code: '    const currentComp = computed(function () {', cls: 'i2', say: 'currentComp 负责把「当前选中的是谁」翻译成「组件名」。' },
                    { region: 'js', code: "      return current.value === 'info' ? 'waybill-info' : 'track-timeline';", cls: 'i3', say: "current 是 info 就放基本信息组件，否则放物流轨迹组件。只有这一个变量在决定。" },
                    { region: 'js', code: '    });', cls: 'i2', say: '' },
                    { region: 'js', code: '    return { current, currentComp };', cls: 'i2', say: '模板里用到的两个名字都要 return 出去。' },
                    { region: 'js', code: '  }', cls: 'i1', say: '' },
                    { region: 'js', code: '});', say: '' },
                    { region: 'js', code: "app.component('waybill-info', WaybillInfo);", cls: 'i1', say: '把第一个组件注册成 waybill-info 标签。' },
                    { region: 'js', code: "app.component('track-timeline', TrackTimeline);", cls: 'i1', say: '第二个注册成 track-timeline。注册名要和 currentComp 里返回的名字对上。' },
                    { region: 'js', code: 'app.mount("#app");', cls: 'i1', say: '挂载。顺序还是老规矩：先注册，再挂载。' }
                ],
                recap: ['响应式数据和计算属性都在 setup 里', 'return 之后模板才能用', '先注册组件，再挂载'],
                outro: '跑一下预览：点上面的标签，current 一变，下面同一块位置就换成对应组件。整个切换只靠一个变量，模板里的占位始终没动。'
            }
        ],
        outro: '这一节就到这：两个内容组件、一个切换变量、一个固定占位。真要继续加「费用明细」，写一个 FeeDetail 组件、加一个按钮、在 currentComp 里多一个分支，模板那行 <component> 不用动。'
    }
};
