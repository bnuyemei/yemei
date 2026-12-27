/* ==================== 助学 · 技能点学习剧本 ====================
 * 按小节（sectionId）配置，本文件先落地 p4-1 组件注册。
 * 剧本为预编排数据（逐行代码 + 逐行话术），播放器照数据演示，不调用大模型。
 * 代码写法：组合式 API（CDN 全局构建，setup 写在组件对象里，对象方法用 setup() 简写），常规 function，不用箭头函数。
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
        '  setup() {',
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
        '  setup() {',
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
    lines.push('  setup() {');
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
                        '  setup() {',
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
                    { region: 'js', code: '  setup() {', cls: 'i1', say: '写下 setup，进「数据车间」——数据和动作都在这里造。' },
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
        '  setup() {',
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
        '  setup() {',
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
        '  setup() {',
        "    const remark = ref('');",
        '    return { remark };',
        '  }',
        '};',
        "const TrackTimeline = { template: '<ul class=\"track\"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };",
        'const app = createApp({',
        '  setup() {',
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
                        '  setup() {',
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
                        '  setup() {',
                        { id: 'wi-state', code: '    // 备注状态写在这里' },
                        { id: 'wi-return', code: '    // 把状态 return 出去' },
                        '  }',
                        '};',
                        '',
                        "const TrackTimeline = { template: '<ul class=\"track\"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };",
                        '',
                        'const app = createApp({',
                        '  setup() {',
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
                    { region: 'js', code: '  setup() {', cls: 'i1', say: '响应式数据和计算属性都写在 setup 里面，这是组合式 API 的固定位置。' },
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

/* ==================== p3-1 计算属性 · 技能学习 ====================
 * 案例：奶茶店点单算价（主动避开助训已经用过的快递寄件单，换一个业务再认一遍）
 * 四个技能点按「会写 → 会算 → 会串 → 想明白」分层：
 *   1 会写：computed 的创建与使用（重点）
 *   2 会算：在 computed 里读 ref、遍历数组（重点）
 *   3 会串：链式派生，先踩坑再修正（难点）
 *   4 辨析：computed 与 methods 的缓存差异（难点）
 * 代码风格：常规 function + 普通 for 循环，不用箭头函数、不用 reduce。
 */

/* 奶茶店演示页公共样式（与系统整体绿色系一致） */
function studyP31Style() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eaf7f2 0%,#f7fcfa 100%);display:flex;justify-content:center;padding:24px 12px;color:#3f4a4a}',
        '.shop{width:100%;max-width:380px;background:#fff;border-radius:14px;box-shadow:0 8px 24px rgba(63,120,110,.12);padding:20px 22px}',
        '.shop h1{font-size:18px;margin-bottom:4px}',
        '.shop .sub{font-size:12px;color:#93a8a3;margin-bottom:12px;line-height:1.6}',
        '.row{display:flex;align-items:center;gap:8px;font-size:14px;padding:7px 0;border-bottom:1px dashed #E6EFEC}',
        '.row .k{color:#5c6b68}',
        '.row .v{margin-left:auto;font-weight:700;color:#3e8f83}',
        '.row.total .v{font-size:18px}',
        '.money{color:#e8574f;font-weight:700}',
        '.topping{display:flex;align-items:center;gap:8px;font-size:13.5px;padding:6px 0}',
        '.topping .money{margin-left:auto}',
        '.bill{margin-top:12px;background:#F7FCFA;border:1px solid #E4F4EF;border-radius:10px;padding:10px 14px}',
        '.bill .row:last-child{border-bottom:none}',
        '.hint{margin-top:10px;font-size:12px;line-height:1.7;color:#C0504A;background:#FDEEEC;border-radius:8px;padding:8px 10px}',
        '.hint.good{color:#3E8F83;background:#E4F4EF}',
        '.btn{margin-top:10px;margin-right:8px;padding:8px 12px;border:none;border-radius:8px;background:#3e8f83;color:#fff;font:inherit;font-size:13px;cursor:pointer}',
        '.btn.ghost{background:#E4F4EF;color:#3e8f83}'
    ].join('\n');
}

/* 把演示片段拼成完整可运行页面 */
function p31Page(title, body, script) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>' + title + '</title>',
        '<style>' + studyP31Style() + '</style></head><body>',
        '<div class="shop">',
        '<div id="app">',
        body,
        '</div>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        script,
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* 技能点一：一杯的小计 */
function buildP31Demo1() {
    const body = [
        '    <h1>🧋 奶茶点单</h1>',
        '    <p class="sub">一杯的价钱，交给计算属性</p>',
        '    <p class="row"><span class="k">单价</span><span class="v">￥{{ price }}</span></p>',
        '    <p class="row"><span class="k">杯数</span><span class="v">{{ count }} 杯</span></p>',
        '    <p class="row total"><span class="k">小计</span><span class="v money">￥{{ subtotal }}</span></p>'
    ].join('\n');
    const script = [
        'const { createApp, ref, computed } = Vue;',
        'createApp({',
        '  setup() {',
        '    const price = ref(12);',
        '    const count = ref(2);',
        '    const subtotal = computed(function () {',
        '      return price.value * count.value;',
        '    });',
        '    return { price, count, subtotal };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return p31Page('奶茶点单 · 小计', body, script);
}

/* 技能点二：加料费与合计 */
function buildP31Demo2() {
    const body = [
        '    <h1>🧋 奶茶点单</h1>',
        '    <p class="sub">勾选加料，看合计自动变</p>',
        '    <p class="row"><span class="k">单价</span><span class="v">￥{{ price }} × {{ count }} 杯</span></p>',
        '    <div class="topping" v-for="t in toppings" :key="t.name">',
        '      <input type="checkbox" v-model="t.checked" /><span>{{ t.name }}</span><span class="money">+￥{{ t.price }}</span>',
        '    </div>',
        '    <div class="bill">',
        '      <p class="row"><span class="k">小计</span><span class="v">￥{{ subtotal }}</span></p>',
        '      <p class="row"><span class="k">加料费</span><span class="v money">￥{{ toppingFee }}</span></p>',
        '      <p class="row total"><span class="k">合计</span><span class="v money">￥{{ total }}</span></p>',
        '    </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref, computed } = Vue;',
        'createApp({',
        '  setup() {',
        '    const price = ref(12);',
        '    const count = ref(2);',
        '    const subtotal = computed(function () {',
        '      return price.value * count.value;',
        '    });',
        '    const toppings = ref([',
        "      { name: '珍珠', price: 3, checked: true },",
        "      { name: '奶盖', price: 5, checked: true },",
        "      { name: '椰果', price: 2, checked: false }",
        '    ]);',
        '    const toppingFee = computed(function () {',
        '      let sum = 0;',
        '      for (let i = 0; i < toppings.value.length; i++) {',
        '        if (toppings.value[i].checked) {',
        '          sum = sum + toppings.value[i].price;',
        '        }',
        '      }',
        '      return sum;',
        '    });',
        '    const total = computed(function () {',
        '      return subtotal.value + toppingFee.value;',
        '    });',
        '    return { price, count, toppings, subtotal, toppingFee, total };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return p31Page('奶茶点单 · 加料与合计', body, script);
}

/* 技能点三：满减与实付，stepIdx 决定演到哪一步（踩坑 / 修正） */
function buildP31Demo3(stepIdx) {
    const withPacking = stepIdx >= 3;
    const fixed = stepIdx >= 4;
    const body = [
        '    <h1>🧋 奶茶点单 · 满减</h1>',
        '    <p class="sub">满 30 减 5：合计和实付要对得上</p>',
        '    <div class="bill">',
        '      <p class="row"><span class="k">商品小计</span><span class="v">￥{{ subtotal }}</span></p>',
        '      <p class="row"><span class="k">加料费</span><span class="v">￥{{ toppingFee }}</span></p>',
        '      <p class="row"><span class="k">合计</span><span class="v">￥{{ total }}</span></p>',
        '      <p class="row"><span class="k">满 30 减</span><span class="v">￥{{ discount }}</span></p>',
        '      <p class="row total"><span class="k">实付</span><span class="v money">￥{{ payable }}</span></p>',
        '    </div>'
    ];
    if (withPacking && !fixed) {
        body.push('    <p class="hint">老板加了 2 元打包费，只加进「合计」：合计已经是 34，实付还停在 27——同一件事被算了两遍。</p>');
    } else if (fixed) {
        body.push('    <p class="hint good">实付直接读合计：合计一变，实付自动跟着变，两个数字对上了。</p>');
    }
    const script = [
        'const { createApp, ref, computed } = Vue;',
        'createApp({',
        '  setup() {',
        '    const price = ref(12);',
        '    const count = ref(2);',
        '    const subtotal = computed(function () {',
        '      return price.value * count.value;',
        '    });',
        '    const toppings = ref([',
        "      { name: '珍珠', price: 3, checked: true },",
        "      { name: '奶盖', price: 5, checked: true },",
        "      { name: '椰果', price: 2, checked: false }",
        '    ]);',
        '    const toppingFee = computed(function () {',
        '      let sum = 0;',
        '      for (let i = 0; i < toppings.value.length; i++) {',
        '        if (toppings.value[i].checked) {',
        '          sum = sum + toppings.value[i].price;',
        '        }',
        '      }',
        '      return sum;',
        '    });'
    ];
    if (withPacking) script.push('    const packingFee = ref(2);');
    script.push('    const total = computed(function () {');
    script.push(withPacking ? '      return subtotal.value + toppingFee.value + packingFee.value;' : '      return subtotal.value + toppingFee.value;');
    script.push('    });');
    script.push('    const discount = computed(function () {');
    script.push('      return total.value >= 30 ? 5 : 0;');
    script.push('    });');
    script.push('    const payable = computed(function () {');
    script.push(fixed ? '      return total.value - discount.value;' : '      return price.value * count.value + toppingFee.value - discount.value;');
    script.push('    });');
    script.push('    return { price, count, toppings, subtotal, toppingFee, total, discount, payable };');
    script.push('  }');
    script.push('}).mount("#app");');
    return p31Page('奶茶点单 · 满减', body.join('\n'), script.join('\n'));
}

/* 技能点四：computed 与 method 的次数对照 */
function buildP31Demo4(withComputed) {
    const body = [
        '    <h1>🧋 奶茶点单 · 算一次还是算很多次</h1>',
        '    <p class="sub">换一句欢迎语（金额不变），看看谁在重复算</p>',
        '    <p class="row"><span class="k">欢迎语</span><span class="v">{{ note }}</span></p>'
    ];
    if (withComputed) {
        body.push('    <p class="row"><span class="k">computed 实付</span><span class="v money">￥{{ payable }}</span></p>');
    }
    body.push('    <p class="row"><span class="k">method 实付</span><span class="v money">￥{{ getPayable() }}</span></p>');
    body.push('    <p class="row"><span class="k">统计</span><span class="v">' + (withComputed ? 'computed {{ stats.computedRuns }} 次 · ' : '') + 'method {{ stats.methodRuns }} 次</span></p>');
    body.push('    <button class="btn" @click="changeNote">换句欢迎语（金额不变）</button>');
    body.push('    <button class="btn ghost" @click="count++">再加一杯（金额变了）</button>');
    const script = [
        'const { createApp, ref, computed } = Vue;',
        'createApp({',
        '  setup() {',
        '    const price = ref(12);',
        '    const count = ref(2);',
        '    const note = ref("欢迎光临");',
        '    const stats = { computedRuns: 0, methodRuns: 0 };'
    ];
    if (withComputed) {
        script.push('    const payable = computed(function () {');
        script.push('      stats.computedRuns++;');
        script.push('      return price.value * count.value;');
        script.push('    });');
    }
    script.push('    function getPayable() {');
    script.push('      stats.methodRuns++;');
    script.push('      return price.value * count.value;');
    script.push('    }');
    script.push('    function changeNote() {');
    script.push('      note.value = note.value === "欢迎光临" ? "第二杯半价哦" : "欢迎光临";');
    script.push('    }');
    script.push('    return { price, count, note, stats' + (withComputed ? ', payable' : '') + ', getPayable, changeNote };');
    script.push('  }');
    script.push('}).mount("#app");');
    return p31Page('奶茶点单 · 算一次还是算很多次', body.join('\n'), script.join('\n'));
}

window.STUDY_SECTIONS['p3-1'] = {
    skills: [
        {
            id: 'p31-write',
            name: 'computed 的创建与使用 · 算一杯的钱',
            desc: '单价 × 杯数：演示写法、JS 里 .value、模板只写名字',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                welcome: '导学里你已经体会到：同一段算价写三遍，改规则要改三处。这一节把「只维护一处」的写法真正敲出来——计算属性。先只看一杯奶茶：单价 12 元、2 杯，小计交给 computed 算。跟着我的节奏，看一句点一次「下一步」。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>🧋 奶茶点单</h1>', '  <p class="sub">一杯的价钱，交给计算属性</p>'],
                    htmlBottom: '</div>',
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref, computed } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP31Demo1(); },
                steps: [
                    /* ---------- 第1步 · 先摆结构 ---------- */
                    {
                        title: '先把页面结构摆出来',
                        intro: '小计还没算，先把要显示的三行摆好；名字先写着，数据稍后造。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">单价</span><span class="v">￥{{ price }}</span></p>', say: '第一行：单价。{{ price }} 先占个名字，等会儿在 setup 里造出 price。' },
                            { region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">杯数</span><span class="v">{{ count }} 杯</span></p>', say: '第二行：杯数，同样先写名字 count。模板里先用，数据后面造，这个顺序是允许的。' },
                            { id: 'p31-w-tpl', region: 'tags', lang: 'html', code: '  <p class="row total"><span class="k">小计</span><span class="v money"><!-- 待算 --></span></p>', say: '第三行是小计。它不能写死数字，得算出来——所以先留个空，等计算属性写好再回来填。' }
                        ],
                        recap: ['先摆结构，再填数据', '还没造出来的数据，模板里先写名字占位', '要算出来的值，先留空'],
                        outro: '结构摆好了。接下来进 setup：造单价、杯数，再让 computed 把算式收成一个名字。'
                    },
                    /* ---------- 第2步 · 数据 + computed ---------- */
                    {
                        title: '造数据，写出计算属性',
                        intro: '进 setup 造两个数据，然后把「单价 × 杯数」收进计算属性 subtotal。',
                        lines: [
                            { region: 'js', code: 'createApp({', say: '创建应用。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '数据和计算属性都写在 setup 里面。' },
                            { region: 'js', code: '    const price = ref(12);', cls: 'i2', say: '单价：一杯 12 元。用 ref 存，它变了页面会跟着更新。' },
                            { region: 'js', code: '    const count = ref(2);', cls: 'i2', say: '杯数：先点 2 杯。' },
                            { region: 'js', code: '    const subtotal = computed(function () {', cls: 'i2', ann: '新面孔：const 名字 = computed(function () { return 算出来的值; })', say: '新面孔来了：把函数交给 computed 包一层，函数返回什么，这个计算属性就是什么。注意——subtotal 不是函数，你不需要在模板里加括号调用它。' },
                            { region: 'js', code: '      return price.value * count.value;', cls: 'i3', say: '里面就是普通算式：单价乘杯数。ref 在 JS 里取值得加 .value，这个前面已经用过。' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { price, count, subtotal };', cls: 'i2', say: '三个名字都要交出去，模板才认得到。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '}).mount("#app");', say: '挂到 #app 上。顺序还是老规矩：先写数据，再交出去，最后挂载。' }
                        ],
                        recap: ['computed 写法：const 名字 = computed(function () { return 值; })', 'JS 里读 ref 要 .value', 'computed 是值，不是函数，不要调用它'],
                        outro: '数据和算式都有了。最后回到模板，把留空的小计接上——看看模板里到底怎么写这个名字。'
                    },
                    /* ---------- 第3步 · 回模板只写名字 ---------- */
                    {
                        title: '回模板：只写名字',
                        intro: '只需要改一行：把占位换成插值。重点看「两个不要」。',
                        lines: [
                            { revise: 'p31-w-tpl', code: '  <p class="row total"><span class="k">小计</span><span class="v money">￥{{ subtotal }}</span></p>', ann: '模板里写 {{ subtotal }}：不加括号、不加 .value', say: '写 {{ subtotal }} 就完了。两个不要记牢：一不要加括号（它不是函数），二不要加 .value（模板会自动帮你拆开）。这和刚才 setup 里的写法刚好相反——因为你现在站在模板里，不是 JS 里。' }
                        ],
                        recap: ['模板里：写名字，不加括号、不加 .value', 'JS 里：读 ref 要 .value', '同一份数据，两个环境两种写法'],
                        outro: '点「运行看看」：单价 12、两杯，小计 24。这一层你已经会写了——下一层把加料钱也算进去，看看 computed 里怎么读数组。'
                    }
                ]
            }
        },
        {
            id: 'p31-read',
            name: '在 computed 里读数据 · 把加料钱也算进去',
            desc: '遍历加料数组、判断勾选，再让合计依赖两个 computed',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                welcome: '一杯的小计已经会写了。这一节加三样加料：珍珠 3 元、奶盖 5 元、椰果 2 元。勾选哪几样，加料费就累加哪几样。重点看两件事：computed 里怎么读数组、computed 之间怎么互相用。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>🧋 奶茶点单</h1>', '  <p class="sub">加料也要算钱：在计算属性里遍历加料列表</p>'],
                    htmlBottom: '</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref, computed } = Vue;',
                        'createApp({',
                        '  setup() {',
                        '    // 上一节的小计，直接沿用',
                        '    const price = ref(12);',
                        '    const count = ref(2);',
                        '    const subtotal = computed(function () {',
                        '      return price.value * count.value;',
                        '    });'
                    ],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP31Demo2(); },
                runAfterStep: 4,
                steps: [
                    /* ---------- 第1步 · 加料区与账单 ---------- */
                    {
                        title: '把加料区和账单摆出来',
                        intro: '加料用复选框列出来；账单里先摆小计，加料费和合计先留空。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <div class="topping" v-for="t in toppings" :key="t.name">', say: '加料列表用 v-for 渲染，每一项是一个加料对象。v-for 项目二已经用过，这里直接拿来用。' },
                            { region: 'tags', lang: 'html', code: '    <input type="checkbox" v-model="t.checked" /><span>{{ t.name }}</span><span class="money">+￥{{ t.price }}</span>', cls: 'i1', say: '复选框绑 t.checked：勾上就是 true。右边顺势显示这项加料的价格。' },
                            { region: 'tags', lang: 'html', code: '  </div>', say: '' },
                            { region: 'tags', lang: 'html', code: '  <div class="bill">', say: '下面是账单。' },
                            { region: 'tags', lang: 'html', code: '    <p class="row"><span class="k">小计</span><span class="v">￥{{ subtotal }}</span></p>', cls: 'i1', say: '小计沿用上一节的计算属性。' },
                            { id: 'p31-s-tpl-fee', region: 'tags', lang: 'html', code: '    <p class="row"><span class="k">加料费</span><span class="v money"><!-- 待算 --></span></p>', cls: 'i1', say: '加料费先留空：要从勾选的加料里累加出来。' },
                            { id: 'p31-s-tpl-total', region: 'tags', lang: 'html', code: '    <p class="row total"><span class="k">合计</span><span class="v money"><!-- 待算 --></span></p>', cls: 'i1', say: '合计也留空：小计加加料费，等会儿用计算属性串起来。' },
                            { region: 'tags', lang: 'html', code: '  </div>', say: '' }
                        ],
                        recap: ['加料用 v-for 列出来', '勾选状态用 v-model 绑到每一项的 checked', '要算的两处先留空'],
                        outro: '结构有了。下一步造加料数据，让「勾没勾」真的有东西可绑。'
                    },
                    /* ---------- 第2步 · 加料数据 ---------- */
                    {
                        title: '造加料数据',
                        intro: '加料是一个数组，每一项存名字、价格和有没有勾选。',
                        lines: [
                            { region: 'js', code: '    const toppings = ref([', cls: 'i2', say: 'toppings 是一个 ref 数组，每一项有名字、价格、有没有勾选。' },
                            { region: 'js', code: "      { name: '珍珠', price: 3, checked: true },", cls: 'i3', say: '珍珠 3 元，默认勾上。' },
                            { region: 'js', code: "      { name: '奶盖', price: 5, checked: true },", cls: 'i3', say: '奶盖 5 元，也勾上。' },
                            { region: 'js', code: "      { name: '椰果', price: 2, checked: false }", cls: 'i3', say: '椰果 2 元，默认没勾。' },
                            { region: 'js', code: '    ]);', cls: 'i2', say: '三项加料，当前勾选的是珍珠和奶盖，加起来 8 元——记住这个数，等会儿对答案。' }
                        ],
                        recap: ['加料是一个 ref 数组', 'checked 决定勾没勾', '默认勾选：珍珠 + 奶盖 = 8 元'],
                        outro: '数据有了。下一步在 computed 里遍历数组，把勾选的加料价格累加。'
                    },
                    /* ---------- 第3步 · 加料费 ---------- */
                    {
                        title: '加料费：在 computed 里遍历',
                        intro: 'computed 里不神秘，就是普通 JS：遍历、判断、累加。',
                        lines: [
                            { region: 'js', code: '    const toppingFee = computed(function () {', cls: 'i2', ann: 'computed 里可以遍历数组、做判断、累加', say: '再加一个计算属性 toppingFee，专门算加料费。' },
                            { region: 'js', code: '      let sum = 0;', cls: 'i3', say: '先准备一个累加器 sum，从 0 开始。' },
                            { region: 'js', code: '      for (let i = 0; i < toppings.value.length; i++) {', cls: 'i3', say: '普通 for 循环遍历数组——toppings 是 ref，数组本体要用 .value 取。' },
                            { region: 'js', code: '        if (toppings.value[i].checked) {', cls: 'i3', say: '只把勾选的加料算进去。' },
                            { region: 'js', code: '          sum = sum + toppings.value[i].price;', cls: 'i3', say: '勾了就累加它的价格。' },
                            { region: 'js', code: '        }', cls: 'i3', say: '' },
                            { region: 'js', code: '      }', cls: 'i3', say: '' },
                            { region: 'js', code: '      return sum;', cls: 'i3', say: '循环结束，把总和返回出去——这就是加料费。' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' }
                        ],
                        recap: ['computed 内部就是普通 JS', '数组在 ref 里，要用 .value 取', '勾选判断 + 累加，最后 return'],
                        outro: '加料费算出来了：3 + 5 = 8。下一步把合计算出来——它会依赖前面两个计算属性。'
                    },
                    /* ---------- 第4步 · 合计 + 收口 ---------- */
                    {
                        title: '合计：依赖另一个计算属性',
                        intro: '合计 = 小计 + 加料费。注意这两样都是计算属性。',
                        lines: [
                            { region: 'js', code: '    const total = computed(function () {', cls: 'i2', ann: 'computed 里可以读另一个 computed：同样要 .value', say: '合计也用计算属性。computed 之间可以互相依赖，这正是它比函数省心的地方。' },
                            { region: 'js', code: '      return subtotal.value + toppingFee.value;', cls: 'i3', say: '关键点：computed 也是 ref，在 JS 里读它照样要 .value。很多人在这里漏掉 .value，结果拼成了两段文字。' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { price, count, toppings, subtotal, toppingFee, total };', cls: 'i2', say: '把所有要在模板里用的名字交出去。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '}).mount("#app");', say: '挂载。' }
                        ],
                        recap: ['合计依赖小计和加料费', 'computed 在 JS 里也是 ref，读它要 .value', 'return 之后模板才能用'],
                        outro: '三个值都会算了。最后回模板，把两处留空填上。'
                    },
                    /* ---------- 第5步 · 回填模板 ---------- */
                    {
                        title: '回模板：填上加料费与合计',
                        intro: '两处留空，各换成一个名字。',
                        lines: [
                            { revise: 'p31-s-tpl-fee', code: '    <p class="row"><span class="k">加料费</span><span class="v money">￥{{ toppingFee }}</span></p>', ann: '模板里写名字 toppingFee，不加括号、不加 .value', say: '模板里写 {{ toppingFee }}——再次提醒：模板不加括号、不加 .value。' },
                            { revise: 'p31-s-tpl-total', code: '    <p class="row total"><span class="k">合计</span><span class="v money">￥{{ total }}</span></p>', ann: '合计同理：只写名字', say: '合计同理，写 {{ total }}。' }
                        ],
                        recap: ['模板只写名字', '勾选加料时，加料费和合计自动更新', '小计 + 加料费 = 合计'],
                        outro: '点「运行看看」：勾掉奶盖，加料费从 8 变 3，合计跟着变。这就是「一处算、多处用」的联动。'
                    }
                ]
            }
        },
        {
            id: 'p31-chain',
            name: '链式派生 · 满减之后实付多少',
            desc: '满 30 减 5：先踩重复计算的坑，再改成依赖 computed',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                welcome: '前两层你已经会算小计、加料费和合计了。这一层加一条业务规则：满 30 减 5。难点不在算式，而在「同一个值到底写几遍」。我先按最直觉的方式写一版，再带你踩一个坑，最后修正。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>🧋 奶茶点单 · 满减</h1>', '  <p class="sub">满 30 减 5：合计和实付要对得上</p>'],
                    htmlBottom: '</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref, computed } = Vue;',
                        'createApp({',
                        '  setup() {',
                        '    // 前两节的结果，直接摆在这',
                        '    const price = ref(12);',
                        '    const count = ref(2);',
                        '    const subtotal = computed(function () {',
                        '      return price.value * count.value;',
                        '    });',
                        '    const toppings = ref([',
                        "      { name: '珍珠', price: 3, checked: true },",
                        "      { name: '奶盖', price: 5, checked: true },",
                        "      { name: '椰果', price: 2, checked: false }",
                        '    ]);',
                        '    const toppingFee = computed(function () {',
                        '      let sum = 0;',
                        '      for (let i = 0; i < toppings.value.length; i++) {',
                        '        if (toppings.value[i].checked) {',
                        '          sum = sum + toppings.value[i].price;',
                        '        }',
                        '      }',
                        '      return sum;',
                        '    });'
                    ],
                    jsBottom: '</script>'
                },
                buildDemo: function (stepIdx) { return buildP31Demo3(stepIdx); },
                runAfterStep: 2,
                steps: [
                    /* ---------- 第1步 · 账单 ---------- */
                    {
                        title: '把账单摆出来',
                        intro: '账单要看三个数：合计、满减、实付。先把名字写上，金额交给计算属性。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <div class="bill">', say: '账单区。' },
                            { region: 'tags', lang: 'html', code: '    <p class="row"><span class="k">合计</span><span class="v">￥{{ total }}</span></p>', cls: 'i1', say: '合计：前面算过，小计 + 加料费。' },
                            { region: 'tags', lang: 'html', code: '    <p class="row"><span class="k">满 30 减</span><span class="v">￥{{ discount }}</span></p>', cls: 'i1', say: '满减：满 30 减 5，也是一个算出来的值。' },
                            { region: 'tags', lang: 'html', code: '    <p class="row total"><span class="k">实付</span><span class="v money">￥{{ payable }}</span></p>', cls: 'i1', say: '实付：真正要付的钱。' },
                            { region: 'tags', lang: 'html', code: '  </div>', say: '' }
                        ],
                        recap: ['账单看三个数：合计、满减、实付', '三个都用计算属性算', '模板只写名字'],
                        outro: '名字先写上。下一步在 setup 里把合计和满减算出来。'
                    },
                    /* ---------- 第2步 · 合计与满减 ---------- */
                    {
                        title: '合计与满减',
                        intro: '合计沿用上一节的写法；满减只看合计满不满 30。',
                        lines: [
                            { region: 'js', code: '    const total = computed(function () {', cls: 'i2', say: '合计还是老写法。' },
                            { id: 'p31-c-total-return', region: 'js', code: '      return subtotal.value + toppingFee.value;', cls: 'i3', ann: '合计 = 小计 + 加料费', say: '小计 + 加料费，两样都是计算属性，都要 .value。' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' },
                            { region: 'js', code: '    const discount = computed(function () {', cls: 'i2', ann: '满减依赖合计：这就是链式派生的起点', say: '满减也用计算属性。注意它读的是 total——computed 依赖 computed。' },
                            { region: 'js', code: '      return total.value >= 30 ? 5 : 0;', cls: 'i3', say: '合计满 30 就减 5，不满不减。写法和普通三元表达式一样。' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' }
                        ],
                        recap: ['合计 = 小计 + 加料费', '满减依赖合计', 'computed 里读 computed 要 .value'],
                        outro: '两个数有了。接下来写实付——先按最直觉的方式写，下一步我们看它埋的坑。'
                    },
                    /* ---------- 第3步 · 实付（重复写法） ---------- */
                    {
                        title: '实付：最直觉的写法',
                        intro: '实付 = 合计 - 满减。但先别急着依赖合计，我按直觉把算式再抄一遍。',
                        lines: [
                            { region: 'js', code: '    const payable = computed(function () {', cls: 'i2', say: '实付也写成计算属性。' },
                            { id: 'p31-c-pay-return', region: 'js', code: '      return price.value * count.value + toppingFee.value - discount.value;', cls: 'i3', ann: '这里把「单价 × 杯数」又算了一遍：和 total 是两套算法', say: '看到了吗？我把「单价 × 杯数」又写了一遍，再加加料费、减满减。现在它能跑对，因为两套算法的结果暂时一样。先记住这一行，别改。' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { price, count, toppings, subtotal, toppingFee, total, discount, payable };', cls: 'i2', say: '把要在模板里用的名字交出去。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '}).mount("#app");', say: '挂载。' }
                        ],
                        recap: ['实付也能用重复的算式算出来', '现在合计和实付是两套算法', '能跑对，不等于改得动'],
                        outro: '先点「运行看看」：合计 32、实付 27，对得上。记住这个正常状态——下一步老板要加规则。'
                    },
                    /* ---------- 第4步 · 踩坑 ---------- */
                    {
                        title: '老板加规则：打包费',
                        intro: '老板说每单加 2 元打包费。我顺手把它加进合计。',
                        lines: [
                            { region: 'js', code: '    const packingFee = ref(2);', cls: 'i2', ann: '打包费也是数据，用 ref 存', say: '新增一个打包费数据，2 元。' },
                            { revise: 'p31-c-total-return', code: '      return subtotal.value + toppingFee.value + packingFee.value;', ann: '只改了合计——实付那边还是旧公式', say: '注意：我只改了合计这一处。实付那一行完全没动。' }
                        ],
                        recap: ['新规则只加进了合计', '实付还在用重复的旧算式', '两套算法开始不一致'],
                        outro: '点「运行看看」：合计变成 34，实付还是 27。同一张单，两个金额对不上——这就是重复计算的代价。下一步修正它。'
                    },
                    /* ---------- 第5步 · 修正 ---------- */
                    {
                        title: '修正：实付只依赖合计',
                        intro: '把实付里重复的算式删掉，直接读合计。',
                        lines: [
                            { revise: 'p31-c-pay-return', code: '      return total.value - discount.value;', ann: '实付 = 合计 - 满减：只保留一处口径', say: '改成读 total：实付 = 合计 - 满减。以后合计怎么变，实付都会自动跟上。' }
                        ],
                        recap: ['同一个值只在一处算', '实付依赖合计，形成链式派生', '改规则只改源头，下游自动更新'],
                        outro: '再点一次「运行看看」：合计 34、实付 29，对上了。记住这个套路——先想清楚「谁依赖谁」，再决定在哪写算式。'
                    }
                ]
            }
        },
        {
            id: 'p31-methods',
            name: 'computed 与 methods · 用函数也能算，为什么还要 computed',
            desc: '用计算次数对照看见缓存，讲清只读与使用场景',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                welcome: '到这一层，写法你都会了。但学生常问一句：我用普通函数也能算，为什么非要用 computed？这一节把两种写法放同一页，用「计算次数」直接看出区别。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>🧋 奶茶点单 · 算一次还是算很多次</h1>', '  <p class="sub">换一句欢迎语（金额不变），看看谁在重复算</p>'],
                    htmlBottom: '</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref, computed } = Vue;',
                        'createApp({',
                        '  setup() {',
                        '    const price = ref(12);',
                        '    const count = ref(2);',
                        '    const note = ref("欢迎光临");'
                    ],
                    jsBottom: '</script>'
                },
                buildDemo: function (stepIdx) { return buildP31Demo4(stepIdx >= 1); },
                runAfterStep: 1,
                steps: [
                    /* ---------- 第1步 · 先用函数算 ---------- */
                    {
                        title: '先用普通函数算',
                        intro: '先按最直觉的方式：写一个普通函数 getPayable，模板里调用它。computed 那一行先留空。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">欢迎语</span><span class="v">{{ note }}</span></p>', say: '页面上先放一句欢迎语。它和金额无关，后面用来触发页面重新渲染。' },
                            { id: 'p31-d-tpl-computed', region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">computed 实付</span><span class="v money"><!-- 待补 --></span></p>', say: '这一行留给 computed 版本，先空着，等会儿对照。' },
                            { region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">method 实付</span><span class="v money">￥{{ getPayable() }}</span></p>', say: '这一行调用普通函数。模板里调用函数要带括号，和 computed 刚好相反。' },
                            { id: 'p31-d-tpl-stat', region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">统计</span><span class="v"><!-- 待补 --></span></p>', say: '再放一行统计，等会儿把两个的「算了多少次」摆出来。' },
                            { region: 'tags', lang: 'html', code: '  <button class="btn" @click="changeNote">换句欢迎语（金额不变）</button>', say: '按钮一：只改欢迎语，金额一个都不动。' },
                            { region: 'tags', lang: 'html', code: '  <button class="btn ghost" @click="count++">再加一杯（金额变了）</button>', say: '按钮二：真的加一杯，金额会变。' },
                            { region: 'js', code: '    const stats = { computedRuns: 0, methodRuns: 0 };', cls: 'i2', ann: '普通对象，只记次数，不参与页面更新', say: '准备一个普通对象记次数。注意它不是 ref——这里只是计数，不需要响应式。' },
                            { region: 'js', code: '    function getPayable() {', cls: 'i2', say: '普通函数：每次被调用，都把次数加一。' },
                            { region: 'js', code: '      stats.methodRuns++;', cls: 'i3', say: '' },
                            { region: 'js', code: '      return price.value * count.value;', cls: 'i3', say: '算的东西和小计一样：单价乘杯数。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    function changeNote() {', cls: 'i2', say: '换欢迎语的函数。' },
                            { region: 'js', code: '      note.value = note.value === "欢迎光临" ? "第二杯半价哦" : "欢迎光临";', cls: 'i3', say: '两句来回切。这一改，页面就会重新渲染，但金额没有变。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { id: 'p31-d-return', region: 'js', code: '    return { price, count, note, stats, getPayable, changeNote };', cls: 'i2', say: '交出去。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '}).mount("#app");', say: '挂载。' }
                        ],
                        recap: ['普通函数也能算出实付', '模板里调用函数要带括号：{{ getPayable() }}', '先记住这个能跑的版本'],
                        outro: '现在它能算。下一步引入 computed，把两个结果放在同一页对照。'
                    },
                    /* ---------- 第2步 · 换成 computed 对照 ---------- */
                    {
                        title: '换成 computed 对照',
                        intro: '补一个 computed 版本，把两次「算了多少次」都显示出来。',
                        lines: [
                            { region: 'js', code: '    const payable = computed(function () {', cls: 'i2', ann: 'computed 版本：同样算一次，但会把结果存住', say: '加一个 computed 版本。写法你已经很熟了。' },
                            { region: 'js', code: '      stats.computedRuns++;', cls: 'i3', say: '这里也记一次数，方便对比。真实业务里不需要这行，只是给你看缓存。' },
                            { region: 'js', code: '      return price.value * count.value;', cls: 'i3', say: '' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' },
                            { revise: 'p31-d-return', code: '    return { price, count, note, stats, payable, getPayable, changeNote };', ann: '把 payable 也交出去', say: '把 payable 加进 return。' },
                            { revise: 'p31-d-tpl-computed', code: '  <p class="row"><span class="k">computed 实付</span><span class="v money">￥{{ payable }}</span></p>', ann: 'computed 在模板里只写名字，不加括号', say: 'computed 在模板里只写名字 {{ payable }}，不加括号——和下面那一行的函数调用形成对照。' },
                            { revise: 'p31-d-tpl-stat', code: '  <p class="row"><span class="k">统计</span><span class="v">computed {{ stats.computedRuns }} 次 · method {{ stats.methodRuns }} 次</span></p>', ann: '两个计数并列，一眼看出谁在重复算', say: '把两个计数摆在一起：上面是 computed 算了几次，下面是 method 调了几次。' }
                        ],
                        recap: ['两个版本放在同一页', 'computed 模板不加括号，函数要加括号', '看统计里的次数变化'],
                        outro: '点「运行看看」，然后点「换句欢迎语（金额不变）」。盯住统计：method 的次数一直涨，computed 的次数不动。'
                    },
                    /* ---------- 第3步 · 讲清缓存与只读 ---------- */
                    {
                        title: '为什么：缓存与只读',
                        intro: '不写新代码，把刚才看到的现象说清楚。',
                        lines: [],
                        recap: ['computed 会缓存：依赖不变就不重算', 'method 每次渲染都被调用一次', 'computed 是只读的派生值，不能赋值', '需要传参、需要执行动作时，用 method'],
                        outro: '一句话选型：能用「数据算出来的值」就用 computed；需要点击执行、需要传参、需要改状态，就用 method。再点一次「再加一杯」试试：金额真的变了，computed 才会重算一次。'
                    }
                ]
            }
        }
    ]
};

/* ==================== p4-3 父向子传值 · 技能学习 ====================
 * 案例：今日运单列表（继承 p4-1 / p4-2 的运单卡片场景）
 * 两个技能点按「传入 → 传多条」分层：
 *   1 开数据入口：props 声明与取值（重点）
 *   2 父组件传值：v-bind 与 v-for 渲染列表（重点）
 * 代码风格：常规 function，不用箭头函数。
 */

function studyP43Style() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eaf7f2 0%,#f7fcfa 100%);display:flex;justify-content:center;padding:24px 12px;color:#3f4a4a}',
        '#app{width:100%;max-width:380px;display:flex;flex-direction:column;gap:12px}',
        'h1{font-size:19px;text-align:center}',
        '.sub{font-size:12px;text-align:center;color:#93a8a3;margin:-4px 0 4px}',
        '.wb{background:#fff;border-radius:12px;box-shadow:0 6px 20px rgba(63,120,110,.10);padding:14px 16px}',
        '.wb-top{display:flex;justify-content:space-between;align-items:center;gap:8px}',
        '.wb-no{font-size:13px;font-weight:700}',
        '.wb-name{font-size:13.5px;font-weight:700;color:#3f4a4a}',
        '.wb-status{font-size:11px;font-weight:700;padding:3px 9px;border-radius:20px;background:#E4F4EF;color:#3E8F83}',
        '.wb-route{font-size:12px;color:#93a8a3;margin-top:10px;padding-top:10px;border-top:1px dashed #DFEDE8}',
        '.btn{margin-top:10px;padding:6px 10px;border:none;border-radius:8px;background:#3e8f83;color:#fff;font:inherit;font-size:12.5px;cursor:pointer}',
        '.hint{margin-top:10px;font-size:12px;line-height:1.7;border-radius:8px;padding:8px 10px}',
        '.hint.bad{color:#C0504A;background:#FDEEEC}',
        '.hint.good{color:#3E8F83;background:#E4F4EF}'
    ].join('\n');
}

function p43Page(title, body, script) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>' + title + '</title>',
        '<style>' + studyP43Style() + '</style></head><body>',
        '<div id="app">',
        body,
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        script,
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* 技能点一：和导学同一个案例，一个组件 + 三条数据，用 props 解决「三张不同」 */
function buildP43Demo1() {
    const body = [
        '  <h1>今日运单</h1>',
        '  <p class="sub">一个卡片组件，三条运单各自递进来</p>',
        '  <waybill-card :waybill="waybill1"></waybill-card>',
        '  <waybill-card :waybill="waybill2"></waybill-card>',
        '  <waybill-card :waybill="waybill3"></waybill-card>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'const WaybillCard = {',
        "  props: ['waybill'],",
        '  template: `',
        '    <div class="wb">',
        '      <div class="wb-no">运单号 {{ waybill.no }}</div>',
        '      <div class="wb-name">收件人 {{ waybill.name }}</div>',
        '    </div>',
        '  `',
        '};',
        'const app = createApp({',
        '  setup() {',
        "    const waybill1 = ref({ no: 'WX20261201001', name: '张明' });",
        "    const waybill2 = ref({ no: 'WX20261201002', name: '李娜' });",
        "    const waybill3 = ref({ no: 'WX20261201003', name: '王强' });",
        '    return { waybill1, waybill2, waybill3 };',
        '  }',
        '});',
        "app.component('waybill-card', WaybillCard);",
        'app.mount("#app");'
    ].join('\n');
    return p43Page('今日运单 · 父传子', body, script);
}

/* 技能点二：多条运单，v-for + v-bind */
function buildP43Demo2() {
    const body = [
        '  <h1>今日运单</h1>',
        '  <p class="sub">三条运单，同一个卡片组件</p>',
        '  <waybill-card v-for="item in waybills" :key="item.no" :waybill="item"></waybill-card>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'const WaybillCard = {',
        "  props: ['waybill'],",
        '  template: `',
        '    <div class="wb">',
        '      <div class="wb-no">运单号 {{ waybill.no }}</div>',
        '      <div class="wb-name">收件人 {{ waybill.name }}</div>',
        '    </div>',
        '  `',
        '};',
        'const app = createApp({',
        '  setup() {',
        '    const waybills = ref([',
        "      { no: 'WX20261201001', name: '张明' },",
        "      { no: 'WX20261201002', name: '李娜' },",
        "      { no: 'WX20261201003', name: '王强' }",
        '    ]);',
        '    return { waybills };',
        '  }',
        '});',
        "app.component('waybill-card', WaybillCard);",
        'app.mount("#app");'
    ].join('\n');
    return p43Page('今日运单 · 列表', body, script);
}

window.STUDY_SECTIONS['p4-3'] = {
    skills: [
        {
            id: 'p43-props',
            name: 'props 声明与取值 · 给卡片开一个数据入口',
            desc: '先备数据，再开 props 入口，最后把三条运单递给同一个组件',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                welcome: '导学里为了让三张卡显示不同运单，你复制了三份组件，比不用组件还麻烦。这一节按真实写代码的顺序来：先在父组件里准备三条运单数据，再写子组件的 props 入口，然后注册组件，最后用三个标签把数据分别递进去。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>今日运单</h1>', '  <p class="sub">一个卡片组件，三条运单各自递进来</p>'],
                    htmlBottom: '</div>',
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP43Demo1(); },
                runAfterStep: 3,
                steps: [
                    {
                        title: '先看数据：父组件里有什么',
                        intro: '子组件要接的运单，先从父组件里准备出来。先看清楚数据长什么样。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '根组件，也就是父组件。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '' },
                            { region: 'js', code: "    const waybill1 = ref({ no: 'WX20261201001', name: '张明' });", cls: 'i2', ann: '手里先有三条运单数据', say: '第一条：运单号 001，收件人张明。三条运单都放在父组件里。' },
                            { region: 'js', code: "    const waybill2 = ref({ no: 'WX20261201002', name: '李娜' });", cls: 'i2', say: '第二条：换运单号、换收件人。' },
                            { region: 'js', code: "    const waybill3 = ref({ no: 'WX20261201003', name: '王强' });", cls: 'i2', say: '第三条。' },
                            { region: 'js', code: '    return { waybill1, waybill2, waybill3 };', cls: 'i2', say: '三条都交出去，模板才拿得到。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' }
                        ],
                        recap: ['三条运单数据都在父组件里', '每条数据有运单号和收件人', '此刻子组件还不存在'],
                        outro: '数据有了。接下来写卡片组件：它怎么把父组件里的三条运单接过去？'
                    },
                    {
                        title: '再写子组件：开一个 props 入口',
                        intro: '卡片组件不自己造数据，只声明一个入口 props，等父组件把运单递进来。',
                        lines: [
                            { region: 'js', code: 'const WaybillCard = {', say: '现在写卡片组件，注意：它手里没有任何运单数据。' },
                            { region: 'js', code: "  props: ['waybill'],", cls: 'i1', ann: 'props 的名字，要跟父组件准备递进来的数据对上', say: '声明入口 props：数组里写 waybill，意思是「父组件要递给我一条运单」。这个名字不是乱起的，后面标签上绑的就是它。' },
                            { region: 'js', code: '  template: `', cls: 'i1', say: '模板开始。' },
                            { region: 'js', lang: 'html', code: '    <div class="wb">', cls: 'i2', say: '卡片外壳。' },
                            { region: 'js', lang: 'html', code: '      <div class="wb-no">运单号 {{ waybill.no }}</div>', cls: 'i3', ann: '从 props 里取运单号', say: '运单号不再是写死的文字，而是从入口里取：{{ waybill.no }}。' },
                            { region: 'js', lang: 'html', code: '      <div class="wb-name">收件人 {{ waybill.name }}</div>', cls: 'i3', ann: '从 props 里取收件人', say: '收件人同理：{{ waybill.name }}。模板里用的 waybill，就是刚才 props 里声明的那个名字。' },
                            { region: 'js', lang: 'html', code: '    </div>', cls: 'i2', say: '' },
                            { region: 'js', code: '  `', cls: 'i1', say: '' },
                            { region: 'js', code: '};', say: '组件写完了：它只负责显示递进来的运单。可页面还认不出这个组件。' }
                        ],
                        recap: ['props 里的名字 = 父组件要递的数据名', '模板里用 {{ waybill.xx }} 取值', '组件自己不造数据'],
                        outro: '入口和显示都写好了，但还没注册——页面还不认识 <waybill-card> 这个标签。'
                    },
                    {
                        title: '注册组件：让标签认得它',
                        intro: '把 WaybillCard 注册成 waybill-card，页面里才能用这个标签。',
                        lines: [
                            { region: 'js', code: "app.component('waybill-card', WaybillCard);", cls: 'i1', ann: '注册名 waybill-card，就是模板里要用的标签名', say: '注册：把组件对象登记成 waybill-card。前面定义的 WaybillCard 终于能当标签用了。' },
                            { region: 'js', code: 'app.mount("#app");', cls: 'i1', say: '挂载到页面上。' }
                        ],
                        recap: ['注册名就是标签名', '注册要写在 mount 之前', '此时还没有标签，页面上还看不到卡片'],
                        outro: '组件能用了。最后一步：写三个标签，把父组件里的三条运单分别递给它。'
                    },
                    {
                        title: '最后一步：三个标签分别传值',
                        intro: '三个标签各写一次，把父组件里准备好的三条运单分别绑到 waybill 上。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <waybill-card :waybill="waybill1"></waybill-card>', ann: '左边 waybill 是子组件 props 名，右边 waybill1 是父组件数据', say: '左边 waybill 是子组件 props 里的名字，右边 waybill1 是父组件里第一条运单。两边对上了，数据就递进去了。' },
                            { region: 'tags', lang: 'html', code: '  <waybill-card :waybill="waybill2"></waybill-card>', say: '第二个标签换成 waybill2。' },
                            { region: 'tags', lang: 'html', code: '  <waybill-card :waybill="waybill3"></waybill-card>', say: '第三个标签换成 waybill3。同一个组件用三次，每次递进去的数据不同。' }
                        ],
                        recap: [':waybill 左边是子组件 props 名', '右边是父组件里已有的数据', '同一个组件 + 三份数据 = 三张不同卡片'],
                        outro: '点「运行看看」：导学里抄三份组件的活，现在一份组件加三行传值就解决了。下一层把三行标签合成一行，用 v-for 渲染列表。'
                    }
                ]
            }
        },
        {
            id: 'p43-list',
            name: 'v-bind 与 v-for · 一个组件渲染运单列表',
            desc: '父组件存数组，v-for 把每条运单递给卡片',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                welcome: '上一步三个标签写了三遍，再来第四条是不是还得再抄一行？这一节把三个单独的运单对象收进一个数组，让 v-for 用一行标签自动重复。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>今日运单</h1>', '  <p class="sub">三条运单，同一个卡片组件</p>'],
                    htmlBottom: '</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'const WaybillCard = {',
                        "  props: ['waybill'],",
                        '  template: `',
                        '    <div class="wb">',
                        '      <div class="wb-no">运单号 {{ waybill.no }}</div>',
                        '      <div class="wb-name">收件人 {{ waybill.name }}</div>',
                        '    </div>',
                        '  `',
                        '};'
                    ],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP43Demo2(); },
                runAfterStep: 1,
                steps: [
                    {
                        title: '父组件：三个对象收进数组',
                        intro: '把上一步的三个运单对象，按顺序放进 waybills 数组。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '还是那个根组件。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '' },
                            { region: 'js', code: '    const waybills = ref([', cls: 'i2', ann: '数据源从三个对象变成一个数组', say: '上一步是 waybill1、waybill2、waybill3 三个单独的对象；现在把它们按顺序放进一个数组。数组里有几条，页面上就该出现几张卡片。' },
                            { region: 'js', code: "      { no: 'WX20261201001', name: '张明' },", cls: 'i3', say: '第一条，和上一步一样。' },
                            { region: 'js', code: "      { no: 'WX20261201002', name: '李娜' },", cls: 'i3', say: '第二条。' },
                            { region: 'js', code: "      { no: 'WX20261201003', name: '王强' }", cls: 'i3', say: '第三条。' },
                            { region: 'js', code: '    ]);', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { waybills };', cls: 'i2', say: '把数组交出去。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' },
                            { region: 'js', code: "app.component('waybill-card', WaybillCard);", cls: 'i1', say: '注册。' },
                            { region: 'js', code: 'app.mount("#app");', cls: 'i1', say: '挂载。' }
                        ],
                        recap: ['三个单独对象收进一个数组', '数组里一条数据，对应页面上一张卡片', '父组件仍然是唯一的数据来源'],
                        outro: '数据准备好了。下一步让 v-for 把数组里的每一条都递给卡片。'
                    },
                    {
                        title: '模板：v-for 递数据',
                        intro: '只用一行标签，把数组里的每一条都渲染成卡片。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <waybill-card v-for="item in waybills" :key="item.no" :waybill="item"></waybill-card>', ann: 'v-for 负责重复，:waybill="item" 负责把当前这条递进去', say: '这一行干三件事：v-for 让标签按数组重复；:key 给每一项一个唯一标识；:waybill="item" 把当前这一条递给卡片。数组里有三条，就生成三张卡片。' }
                        ],
                        recap: ['v-for 控制重复', ':key 用运单号保证唯一', ':waybill 把当前项传进去'],
                        outro: '点「运行看看」：三张卡片、三条运单号，组件只写了一次。'
                    }
                ]
            }
        }
    ]
};



/* ==================== p4-4 子向父通信 · 技能学习 ====================
 * 案例：两张运单卡（与导学同款）；子组件发 sign 事件，父组件记账。
 * 顺序：先父组件数据 -> 子组件发事件 -> 回父组件模板监听 -> 再回父组件补 onSign 函数体。
 */
function studyP44Style() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eaf7f2 0%,#f7fcfa 100%);display:flex;justify-content:center;padding:24px 12px;color:#3f4a4a}',
        '#app{width:100%;max-width:380px;display:flex;flex-direction:column;gap:10px}',
        'h1{font-size:19px;text-align:center}',
        '.sub{font-size:12px;text-align:center;color:#93a8a3;margin:-4px 0 4px}',
        '.kpi{padding:10px 12px;background:#fff;border:1px solid #DFEDE8;border-radius:9px;font-size:12px;color:#6b807b}',
        '.kpi b{font-size:17px;color:#3E8F83;margin:0 2px}',
        '.log{padding:10px 12px;background:#fff;border:1px dashed #DFEDE8;border-radius:9px;font-size:12px;color:#93a8a3}',
        '.wb{background:#fff;border-radius:12px;box-shadow:0 6px 20px rgba(63,120,110,.10);padding:14px 16px}',
        '.wb-no{font-size:12px;color:#93a8a3;margin-bottom:6px}',
        '.wb-name{font-size:13.5px;font-weight:700;color:#3f4a4a}',
        '.status{display:inline-block;margin-top:8px;font-size:11px;font-weight:700;padding:3px 9px;border-radius:20px;background:#FDEDEB;color:#E8574F}',
        '.status.done{background:#E4F4EF;color:#3E8F83}',
        '.sign-btn{margin-top:10px;padding:5px 14px;border:none;border-radius:7px;background:#3E8F83;color:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer}'
    ].join('\n');
}

function p44Page(title, body, script, extra) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>' + title + '</title>',
        '<style>' + studyP44Style() + '</style></head><body>',
        '<div id="app">',
        body,
        '</div>',
        extra || '',
        '<script src="vue.global.js"></script>',
        '<script>',
        script,
        '</script>',
        '</body></html>'
    ].join('\n');
}

function buildP44Demo() {
    const body = [
        '  <h1>运单签收</h1>',
        '  <p class="sub">子组件发事件，父组件记账</p>',
        '  <p class="kpi">今日已签收：<b>{{ signedCount }}</b> 单</p>',
        "  <p class=\"log\">操作记录：{{ log || '（还没有操作）' }}</p>",
        '  <waybill-card v-for="item in waybills" :key="item.no" :waybill="item" @sign="onSign"></waybill-card>'
    ].join('\n');
    const extra = [
        '<template id="p44-card-tpl">',
        '  <div class="wb">',
        '    <div class="wb-no">运单号 {{ waybill.no }}</div>',
        '    <div class="wb-name">收件人 {{ waybill.name }}</div>',
        "    <span class=\"status\" :class=\"{ done: waybill.status === '已签收' }\">{{ waybill.status }}</span>",
        '    <button class="sign-btn" v-if="waybill.status !== \'已签收\'" @click="onSignClick">签收</button>',
        '  </div>',
        '</template>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'const app = createApp({',
        '  setup() {',
        '    const waybills = ref([',
        "      { no: 'WX20261201001', name: '张明', status: '待签收' },",
        "      { no: 'WX20261201002', name: '李娜', status: '待签收' }",
        '    ]);',
        '    const signedCount = ref(0);',
        "    const log = ref('');",
        '    function onSign(no) {',
        '      let target = null;',
        '      for (let i = 0; i < waybills.value.length; i++) {',
        '        if (waybills.value[i].no === no) {',
        '          target = waybills.value[i];',
        '        }',
        '      }',
        "      if (target) target.status = '已签收';",
        '      signedCount.value = signedCount.value + 1;',
        "      log.value = '收到 ' + no + ' 要签收';",
        '    }',
        '    return { waybills, signedCount, log, onSign };',
        '  }',
        '});',
        'const WaybillCard = {',
        "  props: ['waybill'],",
        "  emits: ['sign'],",
        "  template: '#p44-card-tpl',",
        '  setup(props, context) {',
        '    function onSignClick() {',
        "      context.emit('sign', props.waybill.no);",
        '    }',
        '    return { onSignClick };',
        '  }',
        '};',
        "app.component('waybill-card', WaybillCard);",
        'app.mount("#app");'
    ].join('\n');
    return p44Page('运单签收', body, script, extra);
}

/* ---- 技能点1：子组件发事件，父组件计数 ---- */
function buildP44CountDemo() {
    const body = [
        '  <h1>运单签收</h1>',
        '  <p class="sub">子组件发事件，父组件计数</p>',
        '  <p class="kpi">今日已签收：<b>{{ signedCount }}</b> 单</p>',
        '  <waybill-card :waybill="waybill" @sign="onSign"></waybill-card>'
    ].join('\n');
    const extra = [
        '<template id="p44-card-tpl">',
        '  <div class="wb">',
        '    <div class="wb-no">运单号 {{ waybill.no }}</div>',
        '    <div class="wb-name">收件人 {{ waybill.name }}</div>',
        "    <span class=\"status\" :class=\"{ done: waybill.status === '已签收' }\">{{ waybill.status }}</span>",
        '    <button class="sign-btn" v-if="waybill.status !== \'已签收\'" @click="onSignClick">签收</button>',
        '  </div>',
        '</template>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'const app = createApp({',
        '  setup() {',
        "    const waybill = ref({ no: 'WX20261201001', name: '张明', status: '待签收' });",
        '    const signedCount = ref(0);',
        '    function onSign() {',
        "      waybill.value.status = '已签收';",
        '      signedCount.value = signedCount.value + 1;',
        '    }',
        '    return { waybill, signedCount, onSign };',
        '  }',
        '});',
        'const WaybillCard = {',
        "  props: ['waybill'],",
        "  emits: ['sign'],",
        "  template: '#p44-card-tpl',",
        '  setup(props, context) {',
        '    function onSignClick() {',
        "      context.emit('sign');",
        '    }',
        '    return { onSignClick };',
        '  }',
        '};',
        "app.component('waybill-card', WaybillCard);",
        'app.mount("#app");'
    ].join('\n');
    return p44Page('运单签收', body, script, extra);
}

window.STUDY_SECTIONS['p4-4'] = {
    skills: [
        {
            id: 'p44-emit-count',
            name: '自定义事件 · 子组件发事件，父组件计数',
            desc: '子组件只发「有人签收了」，父组件把计数加一',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                welcome: '先看最简单的情况：子组件点签收，把「有人签收了」告诉父组件，父组件把签收计数加一。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>运单签收</h1>', '  <p class="sub">子组件发事件，父组件计数</p>', '  <p class="kpi">今日已签收：{{ signedCount }} 单</p>'],
                    htmlBottom: ['</div>', '', '<template id="p44-card-tpl">', '  <div class="wb">', '    <div class="wb-no">运单号 {{ waybill.no }}</div>', '    <div class="wb-name">收件人 {{ waybill.name }}</div>', "    <span class=\"status\" :class=\"{ done: waybill.status === '已签收' }\">{{ waybill.status }}</span>", '    <button class="sign-btn" v-if="waybill.status !== \'已签收\'" @click="onSignClick">签收</button>', '  </div>', '</template>'].join('\n'),
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP44CountDemo(); },
                runAfterStep: 4,
                steps: [
                    {
                        title: '先写父组件：运单数据和签收计数',
                        intro: '父组件持有运单数据和签收计数；处理函数先搭个空架子，函数体稍后回来补。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '还是先从父组件开始。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '' },
                            { region: 'js', code: "    const waybill = ref({ no: 'WX20261201001', name: '张明', status: '待签收' });", cls: 'i2', ann: '一条运单数据，归父组件', say: '父组件持有运单数据。' },
                            { region: 'js', code: '    const signedCount = ref(0);', cls: 'i2', ann: '签收计数：归父组件', say: '签收计数是所有签收的合计，只能由父组件持有。' },
                            { region: 'js', code: '    function onSign() {', cls: 'i2', say: '先把处理函数架子搭好，函数体等子组件写完再回来补。' },
                            { region: 'js', id: 'p44c-fn-status', code: '      // 把这张运单改成已签收', cls: 'i3', say: '这一行先占位，回头补成改状态的代码。' },
                            { region: 'js', id: 'p44c-fn-count', code: '      // 签收总数加一', cls: 'i3', say: '这一行也先占位，回头补成真正的加一代码。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { waybill, signedCount, onSign };', cls: 'i2', say: '函数声明好就一起交出去：数据和 onSign 都进 return，模板上的 @sign="onSign" 才接得到。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' }
                        ],
                        recap: ['运单数据和计数都在父组件', 'onSign 先搭好空架子', 'onSign 已经随 return 交出去'],
                        outro: '父组件的数据和计数好了。接下来写子组件：它怎么把「这一单签收了」发出去？'
                    },
                    {
                        title: '再写子组件：声明事件并触发',
                        intro: '卡片只声明 sign 事件，被点击时把事件发出去。',
                        lines: [
                            { region: 'js', code: 'const WaybillCard = {', say: '写卡片子组件。' },
                            { region: 'js', code: "  props: ['waybill'],", cls: 'i1', say: '接自己那一条运单。' },
                            { region: 'js', code: "  emits: ['sign'],", cls: 'i1', ann: '声明：这个组件会发一个 sign 事件', say: '先声明它会发 sign 事件，外面才知道该听什么。' },
                            { region: 'js', code: "  template: '#p44-card-tpl',", cls: 'i1', ann: '卡片结构写在页面里的 template 标签', say: '模板引用页面上写好的卡片结构。' },
                            { region: 'js', code: '  setup(props, context) {', cls: 'i1', ann: '第一个参数 props 接父组件传进来的数据（这个函数体没用到它，但位置固定要占着）；第二个参数 context 是上下文对象，emit 就装在它身上，靠它向父组件发事件', say: '' },
                            { region: 'js', code: '    function onSignClick() {', cls: 'i2', say: '这个 onSignClick 就是卡片模板里按钮 @click 要调的函数，它只负责把事件发出去。' },
                            { region: 'js', code: "      context.emit('sign');", cls: 'i3', ann: '点击时把事件发出去', say: 'emit 括号里写事件名 sign。父组件收到后，就知道有人签收了。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { onSignClick };', cls: 'i2', say: '把它交出去，模板里的 @click="onSignClick" 才找得到。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '};', say: '' },
                            { region: 'js', code: "app.component('waybill-card', WaybillCard);", cls: 'i1', say: '注册组件。' },
                            { region: 'js', code: 'app.mount("#app");', cls: 'i1', say: '挂载到页面上。' }
                        ],
                        recap: ['emits 声明事件名', "context.emit('sign') 只发事件", '子组件不碰父组件的计数'],
                        outro: '子组件会发事件了，但父组件还没接。下一步回到父组件，先把收到事件后的处理函数写好。'
                    },
                    {
                        title: '回到父组件：写好 onSign 函数体',
                        intro: '回到父组件刚才占位的两行，把状态和计数补上。',
                        lines: [
                            { revise: 'p44c-fn-status', code: "      waybill.value.status = '已签收';", ann: '状态由父组件改', say: '回到第一行占位：把这张运单的状态改成已签收。运单数据在父组件手里，子组件不碰它。' },
                            { revise: 'p44c-fn-count', code: '      signedCount.value = signedCount.value + 1;', ann: '计数加一：账在父组件里更新', say: '这一行：签收计数加一。子组件的函数碰不到这个数，只有父组件自己能改。' }
                        ],
                        recap: ['状态和计数都由父组件改', 'onSign 的函数体补回了父组件', 'onSign 早在声明时就 return 了'],
                        outro: '处理函数写好了，但模板还没接。下一步回到模板，先把卡片挂上，再补事件监听。'
                    },
                    {
                        title: '回到父组件模板：先把卡片挂上',
                        intro: '先做学过的事：用 :waybill 把父组件的运单递给卡片，事件监听留到下一步。',
                        lines: [
                            { region: 'tags', lang: 'html', tag: 'p44c-card', code: '  <waybill-card :waybill="waybill"></waybill-card>', ann: ':waybill 把父组件的运单递给卡片', say: '回到父组件模板：先用 :waybill 把这条运单递给卡片，这一步是父向子传值，之前学过。' }
                        ],
                        recap: ['卡片先挂进父组件模板', ':waybill 把运单递给子组件', '事件监听还没写'],
                        outro: '卡片能显示运单了，但子组件点签收发出来的事件父组件还收不到。下一步只补一个 @sign。'
                    },
                    {
                        title: '补上 @sign：接住子组件的事件',
                        intro: '在卡片标签后面补上 @sign="onSign"，父组件才收得到子组件发来的 sign 事件。',
                        lines: [
                            { replace: 'p44c-card', region: 'tags', lang: 'html', code: '  <waybill-card :waybill="waybill" @sign="onSign"></waybill-card>', ann: '@sign 监听子组件发来的 sign 事件', say: '只补这一处：@sign 监听子组件 emit 出来的 sign 事件，onSign 是父组件里写好的处理函数。' }
                        ],
                        recap: ['@事件名 接住子组件的事件', '监听和处理函数都在父组件', '计数由父组件自己更新'],
                        outro: '点「运行看看」：点签收，卡片变「已签收」，计数加一。现在只有一张卡，父组件收到事件就能直接改；如果页面有多张卡，父组件就不知道改哪一张——这就是下一个技能点要解决的。另外，子组件的 onSignClick 和父组件的 onSign 是两个不同的函数，名字不同是为了让职责一眼看清；实际开发为了省事，两边都叫 onSign 也行，互不影响。'
                    }
                ]
            }
        },
        {
            id: 'p44-emit-param',
            name: '自定义事件 · 带参数：告诉父组件是哪一单',
            desc: '子组件把运单号一起上报，父组件定位这一单并记账',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                welcome: '上一个技能点里只有一张卡，父组件收到「有人签收了」就能直接改。这一节页面有两张卡，光报「有人签收了」不够——父组件得知道是哪一张。所以让子组件把运单号一起报上去：父组件收到后就能改这一单状态、总数加一、留一条记录。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>运单签收</h1>', '  <p class="sub">子组件发事件，父组件记账</p>', '  <p class="kpi">今日已签收：{{ signedCount }} 单</p>', '  <p class="log">操作记录：{{ log || \'（还没有操作）\' }}</p>'],
                    htmlBottom: ['</div>', '', '<template id="p44-card-tpl">', '  <div class="wb">', '    <div class="wb-no">运单号 {{ waybill.no }}</div>', '    <div class="wb-name">收件人 {{ waybill.name }}</div>', "    <span class=\"status\" :class=\"{ done: waybill.status === '已签收' }\">{{ waybill.status }}</span>", '    <button class="sign-btn" v-if="waybill.status !== \'已签收\'" @click="onSignClick">签收</button>', '  </div>', '</template>'].join('\n'),
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP44Demo(); },
                runAfterStep: 3,
                steps: [
                    {
                        title: '先写父组件：两张运单 + 一本账',
                        intro: '先打开父组件，把两张运单、签收总数、操作记录写进去；事件处理函数先搭个空架子，函数体稍后回来补。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '从父组件开始写。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '' },
                            { region: 'js', code: '    const waybills = ref([', cls: 'i2', ann: '两张运单，两条数据', say: '两条运单放进数组，页面就渲染两张卡。' },
                            { region: 'js', code: "      { no: 'WX20261201001', name: '张明', status: '待签收' },", cls: 'i3', say: '第一条，张明。' },
                            { region: 'js', code: "      { no: 'WX20261201002', name: '李娜', status: '待签收' }", cls: 'i3', say: '第二条，李娜。' },
                            { region: 'js', code: '    ]);', cls: 'i2', say: '' },
                            { region: 'js', code: '    const signedCount = ref(0);', cls: 'i2', ann: '签收总数：所有运单的合计，归父组件', say: '签收总数是所有运单加起来的总数，这种汇总数只能由父组件持有。' },
                            { region: 'js', code: "    const log = ref('');", cls: 'i2', ann: '操作记录也归父组件', say: '操作记录也放在父组件。' },
                            { region: 'js', code: '    function onSign(no) {', cls: 'i2', say: '处理函数架子先搭好。参数 no 就是子组件报上来的运单号，函数体稍后回来补。' },
                            { region: 'js', code: '      let target = null;', cls: 'i3', say: '先准备一个变量，用来装找到的那条运单。' },
                            { region: 'js', code: '      for (let i = 0; i < waybills.value.length; i++) {', cls: 'i3', say: '父组件要自己找：用普通 for 循环，从第一条开始一条一条比运单号。' },
                            { region: 'js', code: '        if (waybills.value[i].no === no) {', cls: 'i3', say: '比到运单号一样的，就是子组件报上来的那一单。' },
                            { region: 'js', id: 'p44-fn-set', code: '          // 把它记下来', cls: 'i3', say: '把它记下来，后面改状态要用，这一行稍后补。' },
                            { region: 'js', code: '        }', cls: 'i3', say: '' },
                            { region: 'js', code: '      }', cls: 'i3', say: '' },
                            { region: 'js', id: 'p44-fn-status', code: '      // 把这条运单的状态改成已签收', cls: 'i3', say: '这一行也先占位。' },
                            { region: 'js', id: 'p44-fn-count', code: '      // 签收总数加一', cls: 'i3', say: '签收总数加一的占位。' },
                            { region: 'js', id: 'p44-fn-log', code: '      // 留一条操作记录', cls: 'i3', say: '留记录的占位。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { waybills, signedCount, log, onSign };', cls: 'i2', say: '函数声明好就一起交出去：数据和 onSign 都进 return，模板上的 @sign="onSign" 才接得到。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' }
                        ],
                        recap: ['运单数据和账都在父组件', 'onSign 先搭好空架子', 'onSign 已经随 return 交出去'],
                        outro: '父组件的骨架和数据好了。接下来写子组件：它怎么把「这一单签收了」连同运单号发出去？'
                    },
                    {
                        title: '再写子组件：带参数发事件',
                        intro: '卡片不碰账，声明 sign 事件，被点击时把运单号一起发出去。',
                        lines: [
                            { region: 'js', code: 'const WaybillCard = {', say: '写卡片子组件。' },
                            { region: 'js', code: "  props: ['waybill'],", cls: 'i1', say: '只接自己那一条运单。' },
                            { region: 'js', code: "  emits: ['sign'],", cls: 'i1', ann: '声明：这个组件会发一个叫 sign 的事件', say: '先声明它会发 sign 事件。' },
                            { region: 'js', code: "  template: '#p44-card-tpl',", cls: 'i1', say: '模板引用页面上写好的卡片结构。' },
                            { region: 'js', code: '  setup(props, context) {', cls: 'i1', say: '' },
                            { region: 'js', code: '    function onSignClick() {', cls: 'i2', say: '这个 onSignClick 就是卡片模板里按钮 @click 要调的函数。' },
                            { region: 'js', code: "      context.emit('sign', props.waybill.no);", cls: 'i3', ann: '事件名 + 运单号：父组件才拿得到是哪一单', say: '和上一个技能点的区别就在这：emit 的第二个参数把运单号一起报上去，父组件才知道是哪一单。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { onSignClick };', cls: 'i2', say: '交出去，模板里的 @click="onSignClick" 才找得到。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '};', say: '' },
                            { region: 'js', code: "app.component('waybill-card', WaybillCard);", cls: 'i1', say: '注册组件。' },
                            { region: 'js', code: 'app.mount("#app");', cls: 'i1', say: '挂载到页面上。' }
                        ],
                        recap: ["context.emit('sign', 运单号)", '参数是父组件定位运单的依据', '子组件仍然不碰账'],
                        outro: '事件带着运单号发出去了。下一步回到父组件，把收到事件后的处理函数写好。'
                    },
                    {
                        title: '回到父组件：写好 onSign 函数体',
                        intro: '回到父组件刚才留空的几行，把收到运单号后的记账逻辑补上。',
                        lines: [
                            { revise: 'p44-fn-set', code: '          target = waybills.value[i];', ann: '找到的这一条，装进 target', say: '回到循环里那一行：运单号对上，就把这一条运单装进 target，后面改状态就用它。' },
                            { revise: 'p44-fn-status', code: "      if (target) target.status = '已签收';", ann: '状态由父组件改', say: '这一行补上：改运单状态。' },
                            { revise: 'p44-fn-count', code: '      signedCount.value = signedCount.value + 1;', ann: '签收总数加一：账在父组件里更新', say: '这一行补上：签收总数加一。' },
                            { revise: 'p44-fn-log', code: "      log.value = '收到 ' + no + ' 要签收';", ann: '操作记录也由父组件留', say: '最后一行补上：留操作记录。' }
                        ],
                        recap: ['用 for 循环按运单号找到运单', '状态、总数、记录都由父组件改', 'onSign 早在声明时就 return 了'],
                        outro: '处理函数写好了，但模板还没监听。下一步回到模板用 @sign 接上。'
                    },
                    {
                        title: '再回到父组件：模板监听 sign',
                        intro: '回到父组件模板，用 @sign 接住子组件报上来的事件。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <waybill-card v-for="item in waybills" :key="item.no" :waybill="item" @sign="onSign"></waybill-card>', ann: '@sign 监听子组件报上来的事件', say: '回到父组件模板：v-for 渲染两张卡；每条运单递进去，同时用 @sign 监听子组件发来的事件。' }
                        ],
                        recap: ['@事件名 接住子组件的事件', 'v-for 让两张卡共用同一个组件', '监听和处理函数都在父组件'],
                        outro: '点「运行看看」：点哪张卡，哪张变已签收，总数 +1，记录留一条。和上一个技能点比，这次父组件拿着运单号，才能精确到是哪一单。'
                    }
                ]
            }
        }
    ]
};

/* ==================== p4-5 双向通信 · 技能学习 ====================
 * 案例：寄件单的面单备注；子组件用 modelValue + update:modelValue，
 * 父组件用 v-model 双向绑定，父组件改 remark 时输入框也跟着变。
 * 顺序：先父组件数据 -> 子组件模板与 props/emits -> 父组件模板用 v-model 挂上。
 */
function studyP45Style() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eaf7f2 0%,#f7fcfa 100%);display:flex;justify-content:center;padding:24px 12px;color:#3f4a4a}',
        '#app{width:100%;max-width:380px;display:flex;flex-direction:column;gap:10px}',
        'h1{font-size:19px;text-align:center}',
        '.sub{font-size:12px;text-align:center;color:#93a8a3;margin:-4px 0 4px}',
        '.kpi{padding:10px 12px;background:#fff;border:1px solid #DFEDE8;border-radius:9px;font-size:12px;color:#6b807b}',
        '.kpi b{font-size:15px;color:#3E8F83;margin:0 2px}',
        '.quick-row{display:flex;gap:8px;flex-wrap:wrap}',
        '.quick-btn{padding:5px 11px;border:1px solid #CFE3DD;background:#F5FAF8;color:#3E8F83;border-radius:8px;font:inherit;font-size:12px;cursor:pointer}',
        '.quick-btn:hover{background:#E4F4EF}',
        '.remark-box{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #DFEDE8;border-radius:10px;padding:10px 12px}',
        '.rb-label{font-size:12px;color:#6b807b;white-space:nowrap}',
        '.remark-input{flex:1;padding:8px 10px;border:1px solid #CFE3DD;border-radius:8px;font:inherit;font-size:12.5px;color:#3F4A4A;outline:none}',
        '.cards{display:flex;flex-direction:column;gap:10px}',
        '.waybill-card{background:#fff;border:1px solid #DFEDE8;border-radius:10px;padding:12px 14px}',
        '.waybill-card .no{font-size:12px;color:#93a8a3;margin-bottom:4px}',
        '.waybill-card .name{font-size:13.5px;font-weight:700;margin-bottom:8px}',
        '.waybill-card .show{font-size:12px;color:#6b807b;margin-top:8px}',
        '.waybill-card .show b{color:#3E8F83}'
    ].join('\n');
}

function p45Page(title, body, script, extra) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>' + title + '</title>',
        '<style>' + studyP45Style() + '</style></head><body>',
        '<div id="app">',
        body,
        '</div>',
        extra || '',
        '<script src="vue.global.js"></script>',
        '<script>',
        script,
        '</script>',
        '</body></html>'
    ].join('\n');
}

function buildP45Demo() {
    const body = [
        '  <h1>寄件单 · 面单备注</h1>',
        '  <p class="sub">父组件用 v-model 和备注子组件双向同步</p>',
        "  <p class=\"kpi\">面单备注：<b class=\"remark-text\">{{ remark || '无' }}</b></p>",
        '  <div class="quick-row">',
        "    <button class=\"quick-btn\" @click=\"applyRemark('放快递柜')\">放快递柜</button>",
        "    <button class=\"quick-btn\" @click=\"applyRemark('轻拿轻放')\">轻拿轻放</button>",
        "    <button class=\"quick-btn\" @click=\"applyRemark('')\">清空</button>",
        '  </div>',
        '  <waybill-remark v-model="remark"></waybill-remark>'
    ].join('\n');
    const extra = [
        '<template id="p45-remark-tpl">',
        '  <div class="remark-box">',
        '    <span class="rb-label">备注</span>',
        '    <input class="remark-input" :value="modelValue" @input="onInput" placeholder="如：放快递柜、轻拿轻放">',
        '  </div>',
        '</template>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'const app = createApp({',
        '  setup() {',
        "    const remark = ref('');",
        '    function applyRemark(text) {',
        '      remark.value = text;',
        '    }',
        '    return { remark: remark, applyRemark: applyRemark };',
        '  }',
        '});',
        'const WaybillRemark = {',
        "  template: '#p45-remark-tpl',",
        "  props: ['modelValue'],",
        "  emits: ['update:modelValue'],",
        '  setup(props, context) {',
        '    function onInput(event) {',
        "      context.emit('update:modelValue', event.target.value);",
        '    }',
        '    return { onInput: onInput };',
        '  }',
        '};',
        "app.component('waybill-remark', WaybillRemark);",
        'app.mount("#app");'
    ].join('\n');
    return p45Page('面单备注同步', body, script, extra);
}

function buildP45ListDemo() {
    const body = [
        '  <h1>今日寄件 · 每张运单一条备注</h1>',
        '  <p class="sub">在 v-for 里各自 v-model 绑定</p>',
        '  <p class="kpi">已填备注：<b class="filled-count">{{ filledCount }}</b> / 2 张</p>',
        '  <div class="cards">',
        '    <div class="waybill-card" v-for="item in waybills" :key="item.no">',
        '      <div class="no">运单号 {{ item.no }}</div>',
        '      <div class="name">收件人 {{ item.name }}</div>',
        '      <waybill-remark v-model="item.remark"></waybill-remark>',
        "      <p class=\"show\">备注：<b class=\"show-remark\">{{ item.remark || '无' }}</b></p>",
        '    </div>',
        '  </div>'
    ].join('\n');
    const extra = [
        '<template id="p45-card-remark-tpl">',
        '  <div class="remark-box">',
        '    <span class="rb-label">备注</span>',
        '    <input class="remark-input" :value="modelValue" @input="onInput" placeholder="填写这一单的备注">',
        '  </div>',
        '</template>'
    ].join('\n');
    const script = [
        'const { createApp, ref, computed } = Vue;',
        'const app = createApp({',
        '  setup() {',
        '    const waybills = ref([',
        "      { no: 'WX20261201001', name: '张明', remark: '放快递柜' },",
        "      { no: 'WX20261201002', name: '李娜', remark: '' }",
        '    ]);',
        '    const filledCount = computed(function () {',
        '      let n = 0;',
        '      for (let i = 0; i < waybills.value.length; i++) {',
        "        if (String(waybills.value[i].remark || '').trim() !== '') {",
        '          n = n + 1;',
        '        }',
        '      }',
        '      return n;',
        '    });',
        '    return { waybills: waybills, filledCount: filledCount };',
        '  }',
        '});',
        'const WaybillRemark = {',
        "  template: '#p45-card-remark-tpl',",
        "  props: ['modelValue'],",
        "  emits: ['update:modelValue'],",
        '  setup(props, context) {',
        '    function onInput(event) {',
        "      context.emit('update:modelValue', event.target.value);",
        '    }',
        '    return { onInput: onInput };',
        '  }',
        '};',
        "app.component('waybill-remark', WaybillRemark);",
        'app.mount("#app");'
    ].join('\n');
    return p45Page('每张运单各自备注', body, script, extra);
}

window.STUDY_SECTIONS['p4-5'] = {
    skills: [
        {
            id: 'p45-vmodel-basic',
            name: '组件 v-model · 一个属性 + 一个事件',
            desc: '父组件用 v-model 双向同步 remark，子组件用 modelValue + update:modelValue',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                welcome: '这一节看组件上的 v-model 到底做了什么：父组件写一行 v-model="remark"，背后其实是「父组件把 remark 传给子组件（modelValue 属性）+ 子组件把新值报回来（update:modelValue 事件）」。两件事都做了，父变子也变、子变父也变。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>寄件单 · 面单备注</h1>', '  <p class="sub">父组件用 v-model 和备注子组件双向同步</p>', "  <p class=\"kpi\">面单备注：<b class=\"remark-text\">{{ remark || '无' }}</b></p>", '  <div class="quick-row">', "    <button class=\"quick-btn\" @click=\"applyRemark('放快递柜')\">放快递柜</button>", "    <button class=\"quick-btn\" @click=\"applyRemark('轻拿轻放')\">轻拿轻放</button>", "    <button class=\"quick-btn\" @click=\"applyRemark('')\">清空</button>", '  </div>'],
                    htmlBottom: '</div>',
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP45Demo(); },
                runAfterStep: 4,
                steps: [
                    {
                        title: '先写父组件：remark 和快捷按钮',
                        intro: '面单备注这个值住在父组件里；快捷按钮只是父组件在改自己的 remark。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '还是先从父组件开始。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '' },
                            { region: 'js', code: "    const remark = ref('');", cls: 'i2', ann: '面单备注：归父组件持有', say: '面单备注这个值放在父组件里，初始为空。' },
                            { region: 'js', code: '    function applyRemark(text) {', cls: 'i2', say: '再写一个快捷改备注的函数，给按钮用。' },
                            { region: 'js', code: '      remark.value = text;', cls: 'i3', ann: '按钮改的是父组件自己的 remark', say: '点快捷按钮，改的是父组件的 remark。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { remark: remark, applyRemark: applyRemark };', cls: 'i2', say: '把数据和函数一起交出去，模板里才用得到。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' }
                        ],
                        recap: ['remark 归父组件持有', '快捷按钮改的是父组件自己的数据', '后续再把组件标签用 v-model 挂进来'],
                        outro: '父组件的数据和按钮好了。接下来写子组件：它要把父组件传来的值显示在输入框里，输入时再把新值报回去。'
                    },
                    {
                        title: '子组件模板：输入框显示 modelValue',
                        intro: '子组件模板里，输入框的 value 绑到 modelValue；值从父组件传下来，输入框才会跟着刷新。',
                        lines: [
                            { region: 'tpl', lang: 'html', code: '<template id="p45-remark-tpl">', say: '写备注子组件的模板。' },
                            { region: 'tpl', lang: 'html', code: '  <div class="remark-box">', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '    <span class="rb-label">备注</span>', cls: 'i2', say: '左边是标签“备注”。' },
                            { region: 'tpl', lang: 'html', code: '    <input class="remark-input" :value="modelValue" @input="onInput" placeholder="如：放快递柜、轻拿轻放">', cls: 'i2', ann: ':value="modelValue"：父组件改值时，输入框跟着刷新', say: '输入框的 value 绑到 modelValue，输入时触发 onInput。后面父组件用快捷按钮改 remark 时，输入框会跟着变，靠的就是这个 :value。' },
                            { region: 'tpl', lang: 'html', code: '  </div>', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '</template>', say: '' }
                        ],
                        recap: ['子组件模板用 :value="modelValue" 显示父组件的值', '输入框用 @input="onInput" 接住输入动作'],
                        outro: '模板写好了。下一步写子组件的 props 和事件：接住 modelValue，输入时把新值用 update:modelValue 报回去。'
                    },
                    {
                        title: '子组件对象：props 接值 + emits 回传',
                        intro: '组件上的 v-model 默认约定：属性叫 modelValue，事件叫 update:modelValue。子组件照着这两个名字接和发就行。',
                        lines: [
                            { region: 'js', code: 'const WaybillRemark = {', say: '写备注子组件对象。' },
                            { region: 'js', code: "  template: '#p45-remark-tpl',", cls: 'i1', say: '模板引用上面写好的备注结构。' },
                            { region: 'js', code: "  props: ['modelValue'],", cls: 'i1', ann: 'v-model 默认传下来的属性叫 modelValue', say: '先用 props 接住父组件传下来的 modelValue。' },
                            { region: 'js', code: "  emits: ['update:modelValue'],", cls: 'i1', ann: 'v-model 默认监听的事件叫 update:modelValue', say: '再声明它会把新值通过 update:modelValue 事件报回去。名字必须一字不差，父组件的 v-model 就认这两个名字。' },
                            { region: 'js', code: '  setup(props, context) {', cls: 'i1', say: '' },
                            { region: 'js', code: '    function onInput(event) {', cls: 'i2', say: '这个 onInput 就是模板里输入框 @input 调的函数。' },
                            { region: 'js', code: "      context.emit('update:modelValue', event.target.value);", cls: 'i3', ann: '输入时把新值报给父组件', say: '输入时把输入框里的新值通过 update:modelValue 报出去，父组件的 remark 就跟着更新。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { onInput: onInput };', cls: 'i2', say: '把它交出去，模板里的 @input="onInput" 才找得到。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '};', say: '' }
                        ],
                        recap: ['props 接 modelValue', "emits 声明 update:modelValue", '输入时 emit 新值，子组件不直接改父组件数据'],
                        outro: '子组件会接值、也会回传了。最后回父组件模板，用 v-model 一行把两头都接上。'
                    },
                    {
                        title: '父组件模板：用 v-model 一行接上两头',
                        intro: 'v-model="remark" 就是 :model-value="remark" + @update:model-value="remark = $event" 的简写。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <waybill-remark v-model="remark"></waybill-remark>', ann: 'v-model = 属性传下去 + 事件报上来 + 赋值', say: '父组件模板用 v-model="remark" 把备注组件挂上：它等价于 :model-value="remark" 加 @update:model-value="remark = $event"。一行就把父→子和子→父两头都接上了。' },
                            { region: 'js', code: "app.component('waybill-remark', WaybillRemark);", say: '注册组件。' },
                            { region: 'js', code: 'app.mount("#app");', say: '挂载到页面上。' }
                        ],
                        recap: ['v-model 是 :model-value + @update:model-value 的简写', '父组件改 remark：面单预览和输入框一起变', '输入框打字：子组件回传新值，面单预览跟着变'],
                        outro: '点「运行看看」：在输入框里打字，面单备注跟着变；点「放快递柜」快捷按钮，输入框也会同步成「放快递柜」。这就是组件 v-model 的双向同步。'
                    }
                ]
            }
        },
        {
            id: 'p45-vmodel-list',
            name: 'v-model 放进列表 · 每张运单各绑各的',
            desc: '在 v-for 里把 item.remark 双向绑定到备注组件，改一张不影响另一张',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                welcome: '上一节只有一条备注。这一节页面有两张运单，每张卡里放一个备注组件：要把它各自绑定到这一条数据的 remark 上，而不是大家共用一个变量。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>今日寄件 · 每张运单一条备注</h1>', '  <p class="sub">在 v-for 里各自 v-model 绑定</p>', '  <p class="kpi">已填备注：<b class="filled-count">{{ filledCount }}</b> / 2 张</p>', '  <div class="cards">'],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref, computed } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP45ListDemo(); },
                runAfterStep: 3,
                steps: [
                    {
                        title: '父组件：两张运单 + 已填备注计数',
                        intro: '两张运单各有自己的 remark；已填备注数用计算属性统计。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '从父组件开始。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '' },
                            { region: 'js', code: '    const waybills = ref([', cls: 'i2', ann: '两张运单，每张自带一个 remark', say: '两张运单放进数组，每张有自己的 remark。' },
                            { region: 'js', code: "      { no: 'WX20261201001', name: '张明', remark: '放快递柜' },", cls: 'i3', say: '张明这一单，原本就填了“放快递柜”。' },
                            { region: 'js', code: "      { no: 'WX20261201002', name: '李娜', remark: '' }", cls: 'i3', say: '李娜这一单备注还是空的。' },
                            { region: 'js', code: '    ]);', cls: 'i2', say: '' },
                            { region: 'js', code: '    const filledCount = computed(function () {', cls: 'i2', ann: '已填备注数：统计几条 remark 有内容', say: '再写一个计算属性，统计有几张运单填了备注。' },
                            { region: 'js', code: '      let n = 0;', cls: 'i3', say: '' },
                            { region: 'js', code: '      for (let i = 0; i < waybills.value.length; i++) {', cls: 'i3', say: '用普通 for 循环一条一条看。' },
                            { region: 'js', code: "        if (String(waybills.value[i].remark || '').trim() !== '') {", cls: 'i3', say: '这一条 remark 去掉首尾空格后不是空串，就算已填。' },
                            { region: 'js', code: '          n = n + 1;', cls: 'i3', say: '计数加一。' },
                            { region: 'js', code: '        }', cls: 'i3', say: '' },
                            { region: 'js', code: '      }', cls: 'i3', say: '' },
                            { region: 'js', code: '      return n;', cls: 'i3', say: '' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { waybills: waybills, filledCount: filledCount };', cls: 'i2', say: '把两张运单和计数交出去。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' }
                        ],
                        recap: ['两张运单各有自己的 remark', '已填计数用计算属性自动统计', '下一步给每张卡里的备注组件做双向绑定'],
                        outro: '父组件的数据好了。接下来把上一节的备注子组件搬过来，换个模板 id 就能用。'
                    },
                    {
                        title: '备注子组件：modelValue + update:modelValue',
                        intro: '和上一节完全一样：props 接 modelValue、emits 声明 update:modelValue、输入时 emit 新值。',
                        lines: [
                            { region: 'tpl', lang: 'html', code: '<template id="p45-card-remark-tpl">', say: '写这一页用的备注模板。' },
                            { region: 'tpl', lang: 'html', code: '  <div class="remark-box">', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '    <span class="rb-label">备注</span>', cls: 'i2', say: '' },
                            { region: 'tpl', lang: 'html', code: '    <input class="remark-input" :value="modelValue" @input="onInput" placeholder="填写这一单的备注">', cls: 'i2', ann: ':value="modelValue"：把每张运单原本的 remark 显示进输入框', say: '输入框 :value 绑 modelValue，@input 绑 onInput。' },
                            { region: 'tpl', lang: 'html', code: '  </div>', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '</template>', say: '' },
                            { region: 'js', code: 'const WaybillRemark = {', say: '再写组件对象。' },
                            { region: 'js', code: "  template: '#p45-card-remark-tpl',", cls: 'i1', say: '模板引用上面这个 id。' },
                            { region: 'js', code: "  props: ['modelValue'],", cls: 'i1', say: '接住父组件传下来的 modelValue。' },
                            { region: 'js', code: "  emits: ['update:modelValue'],", cls: 'i1', say: '声明会把新值通过 update:modelValue 报回去。' },
                            { region: 'js', code: '  setup(props, context) {', cls: 'i1', say: '' },
                            { region: 'js', code: '    function onInput(event) {', cls: 'i2', say: '' },
                            { region: 'js', code: "      context.emit('update:modelValue', event.target.value);", cls: 'i3', say: '输入时把新值报出去。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { onInput: onInput };', cls: 'i2', say: '' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '};', say: '' },
                            { region: 'js', code: "app.component('waybill-remark', WaybillRemark);", cls: 'i1', say: '注册组件。' }
                        ],
                        recap: ['子组件用 modelValue 接受值', '子组件用 update:modelValue 回传新值', '输入框 :value 跟 modelValue 同步'],
                        outro: '子组件准备好了。最后在每张运单卡里放一个备注组件，用 v-model 绑到这一条运单自己的 remark 上。'
                    },
                    {
                        title: '父组件模板：每张卡里 v-model="item.remark"',
                        intro: '卡片外层已用 v-for 渲染；每张卡里的备注组件绑定到自己这个 item.remark，不共用同一个变量。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '    <div class="waybill-card" v-for="item in waybills" :key="item.no">', say: '每张运单卡用 v-for 渲染，:key 用运单号。' },
                            { region: 'tags', lang: 'html', code: '      <div class="no">运单号 {{ item.no }}</div>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '      <div class="name">收件人 {{ item.name }}</div>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '      <waybill-remark v-model="item.remark"></waybill-remark>', cls: 'i1', ann: '绑定到这一条运单自己的 item.remark', say: '关键这一行：v-model 绑的是当前这一条运单的 item.remark，不是共享变量。改第一张只改第一张的 remark。' },
                            { region: 'tags', lang: 'html', code: "      <p class=\"show\">备注：<b class=\"show-remark\">{{ item.remark || '无' }}</b></p>", cls: 'i1', say: '卡片底部同步显示这条备注。' },
                            { region: 'tags', lang: 'html', code: '    </div>', cls: 'i1', say: '' },
                            { region: 'js', code: 'app.mount("#app");', say: '挂载到页面上。' }
                        ],
                        recap: ['在 v-for 的每张卡里放一个备注组件', 'v-model 绑定到各自的 item.remark', '父组件改一条 / 子组件改一条，互不影响'],
                        outro: '点「运行看看」：第一张卡输入框里已经显示着「放快递柜」；给第二张填「轻拿轻放」，第一张不受影响，已填备注数变成 2；清空第一张又变回 1。'
                    }
                ]
            }
        }
    ]
};

/* ==================== p4-6 组件插槽 · 技能学习 ====================
 * 从导学案例「快递弹窗」入手，分三个技能点：
 * 1. 默认插槽：base-modal 内容区留 <slot>，取消寄件弹窗把提示和按钮写在标签中间；
 * 2. 具名插槽：header / 默认 / footer 三个空位，取消寄件、修改收件信息、超重提醒共用外壳；
 * 3. 作用域插槽：快递工作台运单列表把 item 从插槽传出来，父组件按状态决定操作区。
 */
function studyP46Style() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eaf7f2 0%,#f7fcfa 100%);display:flex;justify-content:center;padding:24px 12px;color:#3f4a4a}',
        '#app{width:100%;max-width:400px;display:flex;flex-direction:column;gap:10px}',
        'h1{font-size:19px;text-align:center}',
        '.sub{font-size:12px;text-align:center;color:#93a8a3;margin:-4px 0 4px}',
        '.modal-card{background:#fff;border:1px solid #DFEDE8;border-radius:12px;overflow:hidden;box-shadow:0 4px 14px rgba(63,120,110,.08)}',
        '.modal-head{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#F3FAF7;border-bottom:1px solid #DFEDE8;min-height:42px}',
        '.modal-head .title{font-size:13px;font-weight:700;color:#3E8F83}',
        '.modal-head .default-title{font-size:13px;font-weight:700;color:#3E8F83}',
        '.modal-close{font-size:15px;color:#93a8a3;line-height:1}',
        '.modal-body{padding:14px 16px}',
        '.modal-body .msg{margin:0;font-size:13px;color:#3f4a4a;line-height:1.7}',
        '.actions{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}',
        '.modal-foot{padding:10px 14px;border-top:1px solid #EEF5F2;display:flex;gap:8px;justify-content:flex-end}',
        '.btn{padding:5px 13px;border:1px solid #CFE3DD;border-radius:8px;font:inherit;font-size:12px;cursor:pointer;background:#F5FAF8;color:#3E8F83}',
        '.btn.primary{background:#3E8F83;border-color:#3E8F83;color:#fff}',
        '.btn.ghost{background:#fff;color:#6b807b}',
        '.btn.danger{background:#FDEDEC;border-color:#F3C4C0;color:#C0504A}',
        '.field{display:flex;align-items:center;gap:8px;margin:8px 0}',
        '.field label{font-size:12px;color:#6b807b;width:48px;flex:0 0 auto}',
        '.input{flex:1;padding:7px 9px;border:1px solid #CFE3DD;border-radius:8px;font:inherit;font-size:12px;outline:none}',
        '.notice{padding:8px 11px;background:#fff;border:1px solid #DFEDE8;border-radius:8px;font-size:12px;color:#6b807b}',
        '.list{display:flex;flex-direction:column;gap:10px}',
        '.row{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#fff;border:1px solid #DFEDE8;border-radius:10px;padding:11px 13px}',
        '.row-main p{margin:2px 0}',
        '.row-main .name{font-size:13.5px;font-weight:700;color:#2F3F3B}',
        '.row-main .status{font-size:12px;color:#93a8a3}',
        '.row-actions{flex:0 0 auto;display:flex;align-items:center;gap:6px}',
        '.done-tag{padding:4px 10px;border-radius:999px;background:#E4F4EF;color:#2F7D6E;font-size:11.5px;font-weight:700}'
    ].join('\n');
}

function p46Page(title, body, script, extra) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>' + title + '</title>',
        '<style>' + studyP46Style() + '</style></head><body>',
        '<div id="app">',
        body,
        '</div>',
        extra || '',
        '<script src="vue.global.js"></script>',
        '<script>',
        script,
        '</script>',
        '</body></html>'
    ].join('\n');
}

/* 技能点 1：默认插槽 · 取消寄件弹窗 */
function buildP46DefaultDemo() {
    const body = [
        '  <h1>快递弹窗 · 默认插槽</h1>',
        '  <p class="sub">子组件在内容区留 &lt;slot&gt;，父组件把内容写在 base-modal 标签中间</p>',
        '  <base-modal>',
        '    <p class="msg">确定要取消这个寄件订单吗？取消后需要重新下单。</p>',
        '    <div class="actions">',
        '      <button class="btn ghost" @click="cancel">再想想</button>',
        '      <button class="btn danger" @click="confirmCancel">取消寄件</button>',
        '    </div>',
        '  </base-modal>',
        '  <p class="notice">{{ notice }}</p>'
    ].join('\n');
    const extra = [
        '<template id="p46-default-tpl">',
        '  <div class="modal-card">',
        '    <div class="modal-head">',
        '      <span class="title">提示</span>',
        '      <span class="modal-close">×</span>',
        '    </div>',
        '    <div class="modal-body"><slot>暂无内容</slot></div>',
        '  </div>',
        '</template>',
        '<!-- 效果预览标注：用虚线框标出默认插槽的位置范围 -->',
        '<style>',
        'body{padding:24px 12px 24px 112px}',
        '.modal-card{overflow:visible}',
        '.modal-head{border-radius:11px 11px 0 0}',
        '.modal-body{position:relative;border-radius:8px;outline:1.5px dashed #E7B592;outline-offset:-4px}',
        '.modal-body::before{content:"默认插槽\\A <slot> 空位";position:absolute;right:calc(100% + 14px);top:50%;transform:translateY(-50%);padding:4px 8px;border-radius:8px;border:1px solid #E7A877;background:#FFF6EC;color:#C05621;font-size:10px;font-weight:700;line-height:1.45;text-align:center;white-space:pre}',
        '</style>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'const BaseModal = {',
        "  template: '#p46-default-tpl'",
        '};',
        'const app = createApp({',
        '  setup() {',
        "    const notice = ref('还没有操作');",
        '    function cancel() {',
        "      notice.value = '先不取消了';",
        '    }',
        '    function confirmCancel() {',
        "      notice.value = '已取消寄件';",
        '    }',
        '    return { notice, cancel, confirmCancel };',
        '  }',
        '});',
        "app.component('base-modal', BaseModal);",
        'app.mount("#app");'
    ].join('\n');
    return p46Page('默认插槽 · 快递弹窗', body, script, extra);
}

/* 技能点 2：具名插槽 · 三种快递弹窗共用一个外壳 */
function buildP46NamedDemo() {
    const body = [
        '  <h1>快递弹窗 · 具名插槽</h1>',
        '  <p class="sub">同一套外壳 + 一个默认插槽 + 两个具名插槽，装三种快递业务弹窗</p>',
        '  <base-modal>',
        '    <template #header>',
        '      <span class="title">取消寄件</span>',
        '    </template>',
        '    <p class="msg">确定要取消这个寄件订单吗？取消后需要重新下单。</p>',
        '    <template #footer>',
        '      <button class="btn ghost" @click="say(\'先不取消了\')">再想想</button>',
        '      <button class="btn danger" @click="say(\'已取消寄件\')">取消寄件</button>',
        '    </template>',
        '  </base-modal>',
        '  <base-modal>',
        '    <template #header>',
        '      <span class="title">修改收件信息</span>',
        '    </template>',
        '    <div class="field"><label>收件人</label><input class="input" placeholder="请输入收件人姓名" /></div>',
        '    <div class="field"><label>手机号</label><input class="input" placeholder="请输入手机号" /></div>',
        '    <template #footer>',
        '      <button class="btn primary" @click="say(\'已保存收件信息\')">保存</button>',
        '    </template>',
        '  </base-modal>',
        '  <base-modal>',
        '    <template #header>',
        '      <span class="title">超重提醒</span>',
        '    </template>',
        '    <p class="msg">包裹称重 5.2kg，超出首重 1kg，需要补收运费 12 元。</p>',
        '    <template #footer>',
        '      <button class="btn primary" @click="say(\'知道了\')">知道了</button>',
        '    </template>',
        '  </base-modal>',
        '  <p class="notice">{{ notice }}</p>'
    ].join('\n');
    const extra = [
        '<template id="p46-named-tpl">',
        '  <div class="modal-card">',
        '    <div class="modal-head">',
        '      <slot name="header"><span class="title">提示</span></slot>',
        '      <span class="modal-close">×</span>',
        '    </div>',
        '    <div class="modal-body"><slot>暂无内容</slot></div>',
        '    <div class="modal-foot"><slot name="footer">暂无操作</slot></div>',
        '  </div>',
        '</template>',
        '<!-- 效果预览标注：用矩形框框出三个插槽的范围，标签放在弹窗左侧 -->',
        '<style>',
        '#app{gap:18px}',
        'body{padding:24px 12px 24px 112px}',
        '.modal-card{overflow:visible}',
        '.modal-head,.modal-body,.modal-foot{position:relative}',
        '.modal-head{border-radius:11px 11px 0 0;outline:1.5px dashed #9CCFC6;outline-offset:-4px}',
        '.modal-body{border-radius:8px;outline:1.5px dashed #E7B592;outline-offset:-4px}',
        '.modal-foot{border-radius:8px;outline:1.5px dashed #BCA9F0;outline-offset:-4px}',
        '.modal-head::before,.modal-body::before,.modal-foot::before{position:absolute;right:calc(100% + 14px);top:50%;transform:translateY(-50%);padding:4px 8px;border-radius:8px;border:1.5px solid;background:#fff;font-size:10px;font-weight:700;line-height:1.45;text-align:center;white-space:pre}',
        '.modal-head::before{content:"标题栏\\A header 插槽";color:#2F7D6E;border-color:#3E8F83;background:#F0FBF7}',
        '.modal-body::before{content:"中间内容区\\A 默认插槽";color:#C05621;border-color:#C05621;background:#FFF6EC}',
        '.modal-foot::before{content:"底部按钮区\\A footer 插槽";color:#6D4FD6;border-color:#7C5CE0;background:#F5F1FF}',
        '</style>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'const app = createApp({',
        '  setup() {',
        "    const notice = ref('还没有操作');",
        '    function say(text) {',
        '      notice.value = text;',
        '    }',
        '    return { notice, say };',
        '  }',
        '});',
        'const BaseModal = {',
        "  template: '#p46-named-tpl'",
        '};',
        "app.component('base-modal', BaseModal);",
        'app.mount("#app");'
    ].join('\n');
    return p46Page('具名插槽 · 快递弹窗', body, script, extra);
}

/* 技能点 3：作用域插槽 · 快递工作台运单列表 */
function buildP46ScopedDemo() {
    const body = [
        '  <h1>快递工作台 · 作用域插槽</h1>',
        '  <p class="sub">运单数据在子组件里，操作区显示什么由父组件按状态决定</p>',
        '  <waybill-list>',
        '    <template #actions="{ item }">',
        '      <button class="btn primary" v-if="item.status === \'待揽收\'" @click="askCancel(item.no)">取消寄件</button>',
        '      <span class="done-tag" v-else>运输中</span>',
        '    </template>',
        '  </waybill-list>',
        '  <p class="notice">{{ notice }}</p>'
    ].join('\n');
    const extra = [
        '<template id="p46-list-tpl">',
        '  <div class="list">',
        '    <div class="row" v-for="item in waybills" :key="item.no">',
        '      <div class="row-main">',
        '        <p class="name">{{ item.no }}</p>',
        '        <p class="status">状态：{{ item.status }}</p>',
        '      </div>',
        '      <div class="row-actions">',
        '        <slot name="actions" :item="item">未配置操作</slot>',
        '      </div>',
        '    </div>',
        '  </div>',
        '</template>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'const WaybillList = {',
        "  template: '#p46-list-tpl',",
        '  setup() {',
        '    const waybills = ref([',
        "      { no: 'SF20260612001', status: '待揽收' },",
        "      { no: 'SF20260612002', status: '运输中' }",
        '    ]);',
        '    return { waybills };',
        '  }',
        '};',
        'const app = createApp({',
        '  setup() {',
        "    const notice = ref('还没有操作');",
        '    function askCancel(no) {',
        "      notice.value = '已申请取消 ' + no;",
        '    }',
        '    return { notice, askCancel };',
        '  }',
        '});',
        "app.component('waybill-list', WaybillList);",
        'app.mount("#app");'
    ].join('\n');
    return p46Page('作用域插槽 · 快递工作台', body, script, extra);
}

window.STUDY_SECTIONS['p4-6'] = {
    skills: [
        {
            id: 'p46-slot-default',
            name: '默认插槽 · 快递弹窗内容区',
            desc: '先从子组件 BaseModal 的弹窗外壳写起：内容区留一个 <slot> 空位；父组件把提示文字和按钮写在 base-modal 标签中间，就会填进这个空位',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                welcome: '导学里看过：同一个快递弹窗外壳，能装取消寄件、修改收件信息、超重提醒三种内容。这一节只学一件事——默认插槽，并且只做其中的「取消寄件」弹窗。动笔之前，先点右边「**先看效果**」，看看这一节最终做出来长什么样。我们从子组件开始写：先做一个弹窗外壳 BaseModal（注册后父组件里就用 <base-modal> 标签调它），中间内容区留一个 <slot> 空位；再写父组件，把提示文字和按钮写在 base-modal 标签中间，看看它们会不会填进这个空位。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>快递弹窗 · 默认插槽</h1>', '  <p class="sub">子组件在内容区留 &lt;slot&gt;，父组件把内容写在 base-modal 标签中间</p>'],
                    htmlBottom: '  <p class="notice">{{ notice }}</p>\n</div>',
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP46DefaultDemo(); },
                /* 运行看看旁边提供「先看效果」：先看成品效果，再跟着写 */
                previewDemo: true,
                /* 台词重点高亮关键词 */
                highlights: ['默认插槽', '<slot>', 'slot', '<base-modal>', 'base-modal', 'BaseModal', '分发内容', '分发', '默认内容', '空位'],
                runAfterStep: 4,
                steps: [
                    {
                        title: '子组件模板：BaseModal 弹窗外壳 + 内容区的 <slot>',
                        intro: '先写子组件 BaseModal：白色卡片、标题栏、关闭按钮都固定；中间内容区放一个 <slot> 空位。它注册成 base-modal 标签后，父组件就能用 <base-modal> 调它。',
                        lines: [
                            { region: 'tpl', lang: 'html', code: '<template id="p46-default-tpl">', say: '先从子组件开始，写 BaseModal 的弹窗外壳模板。' },
                            { region: 'tpl', lang: 'html', code: '  <div class="modal-card">', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '    <div class="modal-head">', cls: 'i2', say: '' },
                            { region: 'tpl', lang: 'html', code: '      <span class="title">提示</span>', cls: 'i3', say: '标题栏先写固定文字「提示」。' },
                            { region: 'tpl', lang: 'html', code: '      <span class="modal-close">×</span>', cls: 'i3', say: '关闭按钮也固定在外壳里。' },
                            { region: 'tpl', lang: 'html', code: '    </div>', cls: 'i2', say: '' },
                            { region: 'tpl', lang: 'html', code: '    <div class="modal-body"><slot>暂无内容</slot></div>', cls: 'i2', ann: '默认插槽：父组件写在标签中间的内容会进这里；没人填时显示「暂无内容」', say: '中间内容区只放一个 <slot>，先记住：这里就是留给使用方填内容的空位；没人填时显示默认文字「暂无内容」。' },
                            { region: 'tpl', lang: 'html', code: '  </div>', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '</template>', say: '' }
                        ],
                        recap: ['子组件 BaseModal 先写固定外壳：白色卡片 + 标题栏 + 关闭按钮', '内容区留一个 <slot> 空位', 'slot 中间的文字是没人填时的默认内容'],
                        outro: '子组件 BaseModal 的模板写好了。下一步把它包装成组件对象并注册。'
                    },
                    {
                        title: '子组件对象：包装成 BaseModal 组件',
                        intro: '把 BaseModal 的模板包装成组件对象，组件对象里只写 template。',
                        lines: [
                            { region: 'js', code: 'const BaseModal = {', say: '写 BaseModal 组件对象。' },
                            { region: 'js', code: "  template: '#p46-default-tpl'", cls: 'i1', say: '引用上面写好的 BaseModal 弹窗外壳模板。' },
                            { region: 'js', code: '};', say: '' }
                        ],
                        recap: ['子组件 BaseModal 只做两件事：固定外壳 + 留 <slot> 空位', '组件对象只写 template', '下一步写父组件'],
                        outro: '子组件定义好了。接下来写父组件：先把架子搭好，注册子组件并挂载。'
                    },
                    {
                        title: '父组件骨架：先注册子组件并挂载',
                        intro: '父组件的提示行和两个按钮函数，等模板写出来、知道按钮要调谁之后再回来补。这一步先把父组件的架子搭好：留好占位，注册子组件，再挂载应用。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '现在写父组件。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '先把 setup 的架子搭起来。' },
                            { region: 'js', id: 'p46d-notice', code: '    // 提示行：稍后补', cls: 'i2', say: '先占一行：提示行记录按钮点击后的反馈，等模板写完再回来补。' },
                            { region: 'js', id: 'p46d-cancel', code: '    function cancel() {', cls: 'i2', say: '先搭一个按钮函数的空架子：点「再想想」要做什么，等模板写完再回来填。' },
                            { region: 'js', id: 'p46d-cancel-body', code: '      // 函数体：稍后补', cls: 'i3', say: '函数体先空着，稍后补。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', id: 'p46d-confirm', code: '    function confirmCancel() {', cls: 'i2', say: '再搭一个按钮函数的空架子。' },
                            { region: 'js', id: 'p46d-confirm-body', code: '      // 函数体：稍后补', cls: 'i3', say: '函数体同样先空着。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', id: 'p46d-return', code: '    // 交给模板的 return：稍后补', cls: 'i2', say: '最后一行也先占位：要把提示行和两个函数 return 出去，模板才用得到，稍后补。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' },
                            { region: 'js', code: "app.component('base-modal', BaseModal);", say: '先注册子组件：把 BaseModal 注册成 base-modal 标签（app.component 第一个参数就是标签名），父组件模板才认识 <base-modal> 标签。' },
                            { region: 'js', code: 'app.mount("#app");', say: '最后挂载到页面上，脚本这边先写到这里。' }
                        ],
                        recap: ['setup 里先留占位：提示行、两个按钮函数、return 稍后补', '把 BaseModal 注册成 base-modal 标签，父组件模板才认识这个标签', '再 mount 挂载到 #app 容器'],
                        outro: '父组件的架子搭好，BaseModal 注册成 base-modal 标签并挂载完成。接下来回到父组件模板，在页面里使用这个 base-modal 标签，把内容写在标签中间。'
                    },
                    {
                        title: '父组件模板：使用 base-modal 标签写内容',
                        intro: '脚本方面注册并挂载完成，现在回到父组件模板，在 <div id="app"> 里使用 <base-modal> 标签；父组件写在标签中间、没有被 template 包起来的内容，就是向子组件的插槽分发内容，会被填进子组件的默认插槽。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <base-modal>', say: '父组件模板使用刚才注册的 base-modal 标签——它对应的子组件就是前面写的 BaseModal。' },
                            { region: 'tags', lang: 'html', code: '    <p class="msg">确定要取消这个寄件订单吗？取消后需要重新下单。</p>', cls: 'i1', ann: '父组件向插槽分发内容：提示段落写在标签中间 → 进默认插槽', say: '先说明这个动作：父组件在子组件标签中间写内容，就是在向子组件的插槽分发内容。提示段落直接写在标签中间，它会被分发进子组件的 <slot> 空位。' },
                            { region: 'tags', lang: 'html', code: '    <div class="actions">', cls: 'i1', say: '下面放两个按钮。' },
                            { region: 'tags', lang: 'html', code: '      <button class="btn ghost" @click="cancel">再想想</button>', cls: 'i2', say: '「再想想」按钮调用 cancel——就是刚才在父组件里搭好架子的那个函数。' },
                            { region: 'tags', lang: 'html', code: '      <button class="btn danger" @click="confirmCancel">取消寄件</button>', cls: 'i2', say: '「取消寄件」按钮调用 confirmCancel。' },
                            { region: 'tags', lang: 'html', code: '    </div>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '  </base-modal>', say: '' }
                        ],
                        recap: ['父组件写在标签中间的内容，就是向插槽分发内容 → 默认插槽', '子组件的 <slot> 空位会接住这些内容', '两个按钮分别调用父组件的 cancel 和 confirmCancel'],
                        outro: '模板写完了：提示文字和两个按钮都写在标签中间，按钮还分别指向 cancel 和 confirmCancel。最后回到父组件，把刚才占位的提示行、两个函数体和 return 补上。'
                    },
                    {
                        title: '回到父组件：补上提示行、按钮函数和 return',
                        intro: '模板里的 {{ notice }} 要有数据、「再想想」要调 cancel、「取消寄件」要调 confirmCancel，现在回到父组件占位的几行，把它们补完整。',
                        lines: [
                            { revise: 'p46d-notice', code: "    const notice = ref('还没有操作');", ann: '提示行：告诉用户刚才点了哪个按钮', say: '回到第一行占位：准备一行提示，记录用户点了什么。' },
                            { revise: 'p46d-cancel-body', code: "      notice.value = '先不取消了';", ann: '点「再想想」：把提示改成「先不取消了」', say: '补上 cancel 的函数体：点「再想想」，把提示行改成「先不取消了」。' },
                            { revise: 'p46d-confirm-body', code: "      notice.value = '已取消寄件';", ann: '点「取消寄件」：把提示改成「已取消寄件」', say: '补上 confirmCancel 的函数体：点「取消寄件」，把提示行改成「已取消寄件」。' },
                            { revise: 'p46d-return', code: '    return { notice, cancel, confirmCancel };', ann: 'return 出去，模板里的 {{ notice }} 和两个 @click 才找得到', say: '最后补上 return：把提示行和两个函数交给模板，模板里的 {{ notice }} 和两个 @click 才找得到。' }
                        ],
                        recap: ['先写模板：提示行用 {{ notice }}，两个按钮用 @click 指向函数', '再回父组件：补上提示行、两个函数体和 return', '没填内容时显示 slot 里的默认文字「暂无内容」'],
                        outro: '点「运行看看」：子组件外壳里的 <slot> 位置，被父组件写的提示文字和两个按钮填上了；点按钮，下面提示行会跟着变。注意：按钮也是写在标签中间的内容，和提示段落一起进同一个 <slot>，外壳底部并没有单独的按钮空位。'
                    }
                ]
            }
        },
        {
            id: 'p46-slot-named',
            name: '具名插槽 · 三种快递弹窗共用一个外壳',
            desc: '外壳拆成 header / 默认 / footer 三个空位，取消寄件、修改收件信息、超重提醒各自把内容送进对应位置',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                welcome: '上一节的默认插槽只有一处内容空位：标题「提示」写死在外壳里，按钮也只是内容的一部分。现在三种弹窗的标题、按钮各不相同，外壳就得把标题栏、内容区、底部按钮区都变成可填的位置，并给空位起名字区分——这就是具名插槽：<slot name="header"> 管标题栏，<slot> 管内容区，<slot name="footer"> 管底部按钮；父组件用 <template #header>、<template #footer> 送到对应位置。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>快递弹窗 · 具名插槽</h1>', '  <p class="sub">同一套外壳 + 一个默认插槽 + 两个具名插槽，装三种快递业务弹窗</p>'],
                    htmlBottom: '  <p class="notice">{{ notice }}</p>\n</div>',
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP46NamedDemo(); },
                highlights: ['具名插槽', '默认插槽', 'name="header"', 'name="footer"', '#header', '#footer', 'header', 'footer', '<slot>', 'slot', 'base-modal', 'BaseModal', '默认内容'],
                runAfterStep: 6,
                steps: [
                    {
                        title: '子组件模板：弹窗外壳 + header / 默认 / footer 三个空位',
                        intro: '先写子组件：白色卡片、标题栏、关闭按钮、内容区、底部按钮区都固定；标题栏留具名插槽 header，内容区留默认插槽，底部按钮区留具名插槽 footer。给 slot 加 name 属性就成了具名插槽；没写 name 的 <slot> 是默认插槽；每个 slot 标签中间的文字都是默认内容。',
                        lines: [
                            { region: 'tpl', lang: 'html', code: '<template id="p46-named-tpl">', say: '先从子组件开始，写带三个空位的弹窗外壳模板。' },
                            { region: 'tpl', lang: 'html', code: '  <div class="modal-card">', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '    <div class="modal-head">', cls: 'i2', say: '' },
                            { region: 'tpl', lang: 'html', code: '      <slot name="header"><span class="title">提示</span></slot>', cls: 'i3', ann: '具名插槽 header：标题栏由父组件填，没填时显示「提示」', say: '标题栏留具名插槽 name="header"，父组件没填时显示默认的「提示」。' },
                            { region: 'tpl', lang: 'html', code: '      <span class="modal-close">×</span>', cls: 'i3', say: '关闭按钮固定在外壳里，所有弹窗都有。' },
                            { region: 'tpl', lang: 'html', code: '    </div>', cls: 'i2', say: '' },
                            { region: 'tpl', lang: 'html', code: '    <div class="modal-body"><slot>暂无内容</slot></div>', cls: 'i2', ann: '默认插槽：中间内容区，父组件直接写在标签中间的内容进这里', say: '中间内容区放默认插槽，没填时显示「暂无内容」。' },
                            { region: 'tpl', lang: 'html', code: '    <div class="modal-foot"><slot name="footer">暂无操作</slot></div>', cls: 'i2', ann: '具名插槽 footer：底部按钮区由父组件填', say: '底部按钮区留具名插槽 name="footer"，没填时显示「暂无操作」。' },
                            { region: 'tpl', lang: 'html', code: '  </div>', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '</template>', say: '' },
                        ],
                        recap: ['name="header" 具名插槽放标题栏', '默认插槽放中间内容区', 'name="footer" 具名插槽放底部按钮', 'slot 中间文字是默认内容'],
                        outro: '子组件弹窗外壳的模板写好了。下一步把 BaseModal 包装成组件对象。'
                    },
                    {
                        title: '子组件对象：包装成 BaseModal 组件',
                        intro: '把上面带三个空位的弹窗外壳模板包装成组件对象，组件对象里只写 template。',
                        lines: [
                            { region: 'js', code: 'const BaseModal = {', say: '写 BaseModal 弹窗组件对象。' },
                            { region: 'js', code: "  template: '#p46-named-tpl'", cls: 'i1', say: '引用上面写好的弹窗外壳模板。' },
                            { region: 'js', code: '};', say: '' }
                        ],
                        recap: ['组件对象只写 template', '外壳的固定结构和三个空位都在模板里', '下一步写父组件骨架，再把 BaseModal 注册成标签'],
                        outro: 'BaseModal 定义好了。接下来写父组件：先把架子搭好，再把 BaseModal 注册成 base-modal 标签并挂载；提示行和 say 函数等模板写完再回来补。'
                    },
                    {
                        title: '父组件骨架：先搭架子、注册并挂载',
                        intro: '父组件的提示行和 say 函数，等模板写出来、知道按钮要调谁之后再回来补。这一步先把父组件的架子搭好：占位留好，再注册子组件，最后挂载应用。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '现在写父组件。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '先把 setup 的架子搭起来。' },
                            { region: 'js', id: 'p46n-notice', code: '    // 提示行：稍后补', cls: 'i2', say: '先占一行：提示行记录按钮点击后的反馈，等模板写完再回来补。' },
                            { region: 'js', id: 'p46n-say', code: '    function say(text) {', cls: 'i2', say: '先搭一个按钮函数的空架子：三个弹窗的按钮都调它，函数体等模板写完再回来填。' },
                            { region: 'js', id: 'p46n-say-body', code: '      // 函数体：稍后补', cls: 'i3', say: '函数体先空着，稍后补。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', id: 'p46n-return', code: '    // 交给模板的 return：稍后补', cls: 'i2', say: '最后一行也先占位：要把提示行和 say 函数 return 出去，模板才用得到，稍后补。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' },
                            { region: 'js', code: "app.component('base-modal', BaseModal);", cls: 'i1', say: 'app 定义好了，再注册子组件：把 BaseModal 注册成 base-modal 标签，父组件模板才认识 <base-modal> 标签。顺序不能反——先有 app，才能用 app.component 注册。' },
                            { region: 'js', code: 'app.mount("#app");', say: '最后挂载到页面上，脚本这边先写到这里。' }
                        ],
                        recap: ['setup 里先留占位：提示行、say 函数体、return 稍后补', '先定义 app，再把 BaseModal 注册成 base-modal 标签（顺序不能反）', 'mount 挂载到 #app 容器'],
                        outro: '父组件的架子搭好并挂载完成。接下来回到父组件模板，用三个弹窗把内容分别送进对应名字的插槽。'
                    },
                    {
                        title: '父组件模板（一）：取消寄件弹窗填三个空位',
                        intro: '<template #header> 里的内容进 name="header" 插槽；直接写在标签中间的进默认插槽；<template #footer> 里的进 footer 插槽。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <base-modal>', say: '父组件模板写第一个弹窗：取消寄件。' },
                            { region: 'tags', lang: 'html', code: '    <template #header>', cls: 'i1', ann: '#header 对应子组件 name="header" 的插槽', say: '#header 把标题栏内容送到 header 插槽。' },
                            { region: 'tags', lang: 'html', code: '      <span class="title">取消寄件</span>', cls: 'i2', say: '标题栏放「取消寄件」。' },
                            { region: 'tags', lang: 'html', code: '    </template>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '    <p class="msg">确定要取消这个寄件订单吗？取消后需要重新下单。</p>', cls: 'i1', ann: '直接写在标签中间：进默认插槽', say: '提示段落直接写在标签中间，这些内容进默认插槽。' },
                            { region: 'tags', lang: 'html', code: '    <template #footer>', cls: 'i1', ann: '#footer 对应子组件 name="footer" 的插槽', say: '#footer 把底部按钮送到 footer 插槽。' },
                            { region: 'tags', lang: 'html', code: '      <button class="btn ghost" @click="say(\'先不取消了\')">再想想</button>', cls: 'i2', say: '「再想想」按钮调用 say，传入提示文字——say 就是刚才在父组件里搭好架子的那个函数。' },
                            { region: 'tags', lang: 'html', code: '      <button class="btn danger" @click="say(\'已取消寄件\')">取消寄件</button>', cls: 'i2', say: '「取消寄件」按钮也调用 say，同样传入提示文字。' },
                            { region: 'tags', lang: 'html', code: '    </template>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '  </base-modal>', say: '' }
                        ],
                        recap: ['#header → 标题栏插槽', '直接写在标签中间 → 默认插槽', '#footer → 底部按钮插槽'],
                        outro: '第一个弹窗填好了。接着用同一个 base-modal 外壳再写「修改收件信息」弹窗，中间换成两个输入框。'
                    },
                    {
                        title: '父组件模板（二）：修改收件信息弹窗',
                        intro: '同一个外壳，内容区换成了收件人、手机号两个输入框；标题栏和底部按钮还是用 #header、#footer 送进去。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <base-modal>', say: '再写第二个弹窗：修改收件信息。' },
                            { region: 'tags', lang: 'html', code: '    <template #header>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '      <span class="title">修改收件信息</span>', cls: 'i2', say: '标题栏放「修改收件信息」。' },
                            { region: 'tags', lang: 'html', code: '    </template>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '    <div class="field"><label>收件人</label><input class="input" placeholder="请输入收件人姓名" /></div>', cls: 'i1', ann: '内容区换成两个输入框：标签元素不同，正是插槽要解决的事', say: '内容区换成收件人输入框，这是导学里说过的「标签元素不同」。' },
                            { region: 'tags', lang: 'html', code: '    <div class="field"><label>手机号</label><input class="input" placeholder="请输入手机号" /></div>', cls: 'i1', say: '再来一个手机号输入框。' },
                            { region: 'tags', lang: 'html', code: '    <template #footer>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '      <button class="btn primary" @click="say(\'已保存收件信息\')">保存</button>', cls: 'i2', say: '底部只放一个「保存」按钮。' },
                            { region: 'tags', lang: 'html', code: '    </template>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '  </base-modal>', say: '' }
                        ],
                        recap: ['同一个外壳，标题和内容都换了', '输入框这些标签元素由父组件自己写', '#header 和 #footer 照常使用'],
                        outro: '第二个弹窗好了。最后再写「超重提醒」弹窗。'
                    },
                    {
                        title: '父组件模板（三）：超重提醒弹窗',
                        intro: '第三个弹窗内容区只放一段正文，底部一个「知道了」按钮；三个弹窗共用同一个 base-modal 外壳。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <base-modal>', say: '第三个弹窗：超重提醒。' },
                            { region: 'tags', lang: 'html', code: '    <template #header>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '      <span class="title">超重提醒</span>', cls: 'i2', say: '标题栏放「超重提醒」。' },
                            { region: 'tags', lang: 'html', code: '    </template>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '    <p class="msg">包裹称重 5.2kg，超出首重 1kg，需要补收运费 12 元。</p>', cls: 'i1', say: '内容区放一段超重提醒正文。' },
                            { region: 'tags', lang: 'html', code: '    <template #footer>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '      <button class="btn primary" @click="say(\'知道了\')">知道了</button>', cls: 'i2', say: '底部放「知道了」按钮。' },
                            { region: 'tags', lang: 'html', code: '    </template>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '  </base-modal>', say: '' }
                        ],
                        recap: ['三个快递弹窗共用同一个 base-modal 外壳', '标题栏走 #header，内容区直接写，按钮走 #footer', '外壳只写一次，内容由使用弹窗的父组件决定'],
                        outro: '三个弹窗都写完了。按钮都在调 say，提示行要显示 notice——最后回父组件把占位的几行补上。'
                    },
                    {
                        title: '回到父组件：补上提示行、say 函数和 return',
                        intro: '模板里用到了 {{ notice }}，三个弹窗的按钮都在调 say(text)，现在回到父组件占位的几行，把它们补完整。',
                        lines: [
                            { revise: 'p46n-notice', code: "    const notice = ref('还没有操作');", ann: '提示行：记录点了哪个弹窗按钮', say: '回到第一行占位：准备一行提示，记录用户点了哪个按钮。' },
                            { revise: 'p46n-say-body', code: '      notice.value = text;', ann: '把提示行改成传进来的文字', say: '补上 say 的函数体：把按钮传进来的那句提示文字写进提示行。' },
                            { revise: 'p46n-return', code: '    return { notice, say };', ann: 'return 出去，模板里的 {{ notice }} 和三个弹窗的 @click 才找得到', say: '最后补上 return：把提示行和 say 函数交给模板，模板里的 {{ notice }} 和 @click 才找得到。' }
                        ],
                        recap: ['先写模板：按钮调 say、提示行显示 notice', '再回父组件：补上提示行、say 函数体和 return', '三个弹窗共用一个外壳，内容各自由插槽填'],
                        outro: '点「运行看看」：取消寄件、修改收件信息、超重提醒三个弹窗同时出现，外壳一模一样，只有插槽里填的内容不同；点各处按钮，下面提示行会跟着变。'
                    }
                ]
            }
        },
        {
            id: 'p46-slot-scoped',
            name: '作用域插槽 · 快递工作台操作区',
            desc: '运单数据在子组件里，子组件用 :item="item" 从插槽传出来，父组件按状态决定显示「取消寄件」按钮还是「运输中」标签',
            level: '难点',
            /* 暂不在技能学习中展示（与知识测评的作用域插槽选项卡同步隐藏），放开时去掉 hidden 即可 */
            hidden: true,
            script: {
                fileTitle: 'index.html',
                welcome: '导学里的快递工作台有两条运单：一条待揽收、一条运输中。这一节把运单列表做成子组件 waybill-list：列表结构和运单数据都在子组件里，但每行右边操作区显示「取消寄件」按钮还是「运输中」标签，要由使用方按这条运单的状态决定，子组件不能替使用方写死。子组件用 <slot name="actions" :item="item"> 把当前这条运单从插槽传出来，父组件用 #actions="{ item }" 接住，再按 item.status 决定显示什么。数据在子组件、长什么样由父组件定，这就是作用域插槽的作用。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>快递工作台 · 作用域插槽</h1>', '  <p class="sub">运单数据在子组件里，操作区显示什么由父组件按状态决定</p>'],
                    htmlBottom: '  <p class="notice">{{ notice }}</p>\n</div>',
                    jsTop: ['<script src="vue.global.js"></script>', '<script>', 'const { createApp, ref } = Vue;'],
                    jsBottom: '</script>'
                },
                buildDemo: function () { return buildP46ScopedDemo(); },
                highlights: ['作用域插槽', '作用域', ':item="item"', '#actions', 'item', 'waybill-list', 'WaybillList', '具名插槽', 'base-modal'],
                runAfterStep: 3,
                steps: [
                    {
                        title: '子组件对象：先写组件对象和两条运单数据',
                        intro: '子组件负责数据和列表。先写组件对象，把两条运单数据放进 setup 并 return 出去——先有数据，模板里的 v-for 才有来源。',
                        lines: [
                            { region: 'js', code: 'const WaybillList = {', say: '写运单列表组件对象。' },
                            { region: 'js', code: "  template: '#p46-list-tpl',", cls: 'i1', say: '模板先引用 #p46-list-tpl，模板内容下一步写。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '在 setup 里准备数据。' },
                            { region: 'js', code: '    const waybills = ref([', cls: 'i2', ann: '两条运单数据放在子组件里', say: '两条运单数据放在子组件里。' },
                            { region: 'js', code: "      { no: 'SF20260612001', status: '待揽收' },", cls: 'i3', say: '第一条运单待揽收。' },
                            { region: 'js', code: "      { no: 'SF20260612002', status: '运输中' }", cls: 'i3', say: '第二条运单运输中。' },
                            { region: 'js', code: '    ]);', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { waybills };', cls: 'i2', say: 'return 出去，模板的 v-for 才拿得到 waybills。这里用简写 { waybills }，等价于 { waybills: waybills }。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '};', say: '' }
                        ],
                        recap: ['数据在子组件里：waybills 存两条运单', 'return { waybills } 简写交出去，模板才有数据来源', '下一步写模板，用 v-for 渲染这两条运单'],
                        outro: '数据写好了。接下来写子组件模板：用 v-for 把 waybills 渲染成两行，并留出作用域插槽。'
                    },
                    {
                        title: '子组件模板：v-for 渲染运单 + 作用域插槽',
                        intro: '数据有了，模板就能用 v-for="item in waybills" 渲染每一行；操作区放一个具名插槽 actions，并用 :item="item" 把当前这一行的运单数据传给使用插槽的父组件。',
                        lines: [
                            { region: 'tpl', lang: 'html', code: '<template id="p46-list-tpl">', say: '数据有了，现在写运单列表组件的模板。' },
                            { region: 'tpl', lang: 'html', code: '  <div class="list">', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '    <div class="row" v-for="item in waybills" :key="item.no">', cls: 'i2', say: '用 v-for 把 waybills 里的两条运单渲染成两行，:key 用运单号。' },
                            { region: 'tpl', lang: 'html', code: '      <div class="row-main">', cls: 'i3', say: '' },
                            { region: 'tpl', lang: 'html', code: '        <p class="name">{{ item.no }}</p>', cls: 'i4', say: '左边显示运单号和状态。' },
                            { region: 'tpl', lang: 'html', code: '        <p class="status">状态：{{ item.status }}</p>', cls: 'i4', say: '' },
                            { region: 'tpl', lang: 'html', code: '      </div>', cls: 'i3', say: '' },
                            { region: 'tpl', lang: 'html', code: '      <div class="row-actions">', cls: 'i3', say: '右边是操作区，留一个具名作用域插槽。' },
                            { region: 'tpl', lang: 'html', code: '        <slot name="actions" :item="item">未配置操作</slot>', cls: 'i4', ann: 'name="actions" 给插槽起名；:item="item" 把当前这条运单传给父组件', say: 'name="actions" 给插槽起名字；:item="item" 把当前这一行的运单传出去，父组件才拿得到 item；没人填时显示「未配置操作」。' },
                            { region: 'tpl', lang: 'html', code: '      </div>', cls: 'i3', say: '' },
                            { region: 'tpl', lang: 'html', code: '    </div>', cls: 'i2', say: '' },
                            { region: 'tpl', lang: 'html', code: '  </div>', cls: 'i1', say: '' },
                            { region: 'tpl', lang: 'html', code: '</template>', say: '' }
                        ],
                        recap: ['v-for 渲染 waybills 的每一行', '具名插槽 name="actions"', '用 :item="item" 把当前行数据作为插槽属性传出去', 'slot 中间文字是默认内容'],
                        outro: '模板写好了。下一步写父组件：先定义 app、准备提示行和取消寄件函数，再把 WaybillList 注册成 waybill-list 标签。'
                    },
                    {
                        title: '父组件：提示行 + 取消寄件函数，并注册子组件',
                        intro: '父组件不存运单数据，只准备提示行和点击「取消寄件」后要做的事；app 定义好之后，再把子组件注册成 waybill-list 标签。',
                        lines: [
                            { region: 'js', code: 'const app = createApp({', say: '写父组件。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '' },
                            { region: 'js', code: "    const notice = ref('还没有操作');", cls: 'i2', ann: '提示行：记录操作结果', say: '准备一行提示，记录操作结果。' },
                            { region: 'js', code: '    function askCancel(no) {', cls: 'i2', ann: '接收父组件模板传进来的运单号', say: '写申请取消寄件的函数，参数是运单号。' },
                            { region: 'js', code: "      notice.value = '已申请取消 ' + no;", cls: 'i3', say: '把提示改成「已申请取消 + 运单号」。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { notice, askCancel };', cls: 'i2', say: '把提示和函数交给模板使用，用对象简写。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '});', say: '' },
                            { region: 'js', code: "app.component('waybill-list', WaybillList);", cls: 'i1', say: 'app 定义好了，再注册子组件：把 WaybillList 注册成 waybill-list 标签。顺序不能反——先有 app，才能用 app.component 注册。' }
                        ],
                        recap: ['父组件持有提示行', 'askCancel 接收运单号并更新提示', '先定义 app，再注册 waybill-list 标签（顺序不能反）'],
                        outro: '父组件的数据好了。最后写父组件模板：接住子组件传出来的 item，再按状态显示按钮或标签。'
                    },
                    {
                        title: '父组件模板：接住 item，按状态显示不同操作',
                        intro: '#actions="{ item }" 表示使用 actions 插槽，并把子组件传出来的 item 解构出来；然后就能用 item.status 判断了。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <waybill-list>', say: '父组件模板写运单列表组件标签。' },
                            { region: 'tags', lang: 'html', code: '    <template #actions="{ item }">', cls: 'i1', ann: '#actions 使用 actions 插槽，{ item } 接住子组件传出来的当前运单', say: '#actions 指定使用 actions 插槽，{ item } 接住子组件传出来的当前运单。' },
                            { region: 'tags', lang: 'html', code: '      <button class="btn primary" v-if="item.status === \'待揽收\'" @click="askCancel(item.no)">取消寄件</button>', cls: 'i2', ann: '待揽收：显示取消寄件按钮', say: '状态是「待揽收」时显示「取消寄件」按钮，点击把这一单的运单号传给 askCancel。' },
                            { region: 'tags', lang: 'html', code: '      <span class="done-tag" v-else>运输中</span>', cls: 'i2', ann: '运输中：显示状态标签', say: '其他状态用 v-else 显示「运输中」标签。' },
                            { region: 'tags', lang: 'html', code: '    </template>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '  </waybill-list>', say: '' },
                            { region: 'js', code: 'app.mount("#app");', say: '挂载到页面上。' }
                        ],
                        recap: ['#actions="{ item }" 使用具名作用域插槽并接住 item', 'v-if / v-else 按 item.status 显示不同内容', '数据在子组件，操作区显示什么由父组件决定'],
                        outro: '点「运行看看」：待揽收的 SF20260612001 右边是「取消寄件」按钮，点一下提示行会变成「已申请取消 SF20260612001」；运输中的 SF20260612002 右边显示「运输中」标签。'
                    }
                ]
            }
        }
    ]
};

/* ==================== p3-2 侦听器 · 技能学习 ====================
 * 案例：快递驿站寄件面单（与助训 p3-2 五关同一套业务字段：weight / overTip /
 * submitCount / sender / completeTip / lastChange）
 * 三个技能点按「会盯 → 盯对象 → 挑时机」分层：
 *   1 会盯：watch 的创建与使用，超重提醒（重点）
 *   2 盯对象：deep 深层侦听，寄件人信息完整性（重点）
 *   3 挑时机：immediate 与新旧值，首屏校验 + 调整记录（难点）
 * 代码风格：常规 function，不用箭头函数、不用模板字符串。
 */

/* 快递寄件面单演示页公共样式（与系统整体绿色系一致） */
function studyP32Style() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eaf7f2 0%,#f7fcfa 100%);display:flex;justify-content:center;padding:24px 12px;color:#3f4a4a}',
        '.slip{width:100%;max-width:380px;background:#fff;border-radius:14px;box-shadow:0 8px 24px rgba(63,120,110,.12);padding:20px 22px;border-top:4px dashed #B7DED4}',
        '.slip h1{font-size:18px;margin-bottom:4px}',
        '.sub{font-size:12px;color:#93a8a3;margin-bottom:12px;line-height:1.6}',
        '.row{display:flex;align-items:center;gap:8px;font-size:14px;padding:8px 0;border-bottom:1px dashed #E6EFEC}',
        '.row .k{color:#5c6b68}',
        '.row .v{margin-left:auto;font-weight:700;color:#3e8f83;text-align:right}',
        '.row input{padding:5px 8px;border:1px solid #d9e2ec;border-radius:6px;font:inherit;font-size:13px;width:96px;text-align:right}',
        '.row input[type="text"]{width:158px;text-align:left}',
        '.result{color:#e8574f}',
        '.result.ok{color:#2ea86a}',
        '.record{color:#2f6fbf}',
        '.from{color:#b08900;background:#fff8e1;border-radius:6px;padding:6px 9px;font-size:12px;line-height:1.6;margin-top:10px;font-weight:400}'
    ].join('\n');
}

/* 把演示片段拼成完整可运行页面 */
function p32Page(title, body, script) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>' + title + '</title>',
        '<style>' + studyP32Style() + '</style></head><body>',
        '<div class="slip">',
        '<div id="app">',
        body,
        '</div>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        script,
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* 技能点一：重量超了要提醒（stepIdx 决定演到哪一步：聚焦 0 → 有数据 1 → 有侦听器 2 → 回填模板 3） */
function buildP32Demo1(stepIdx) {
    const idx = (stepIdx == null) ? 99 : stepIdx;
    const withWatch = idx >= 2;
    const filled = idx >= 3;
    const body = [
        '  <h1>📦 寄件面单 · 重量</h1>',
        '  <p class="sub">普快单件不超过 10kg，超了要提醒客户拆分包裹</p>',
        '  <p class="row"><span class="k">重量</span><span class="v"><input type="number" v-model.number="weight" min="0" step="0.5" /> kg</span></p>',
        filled
            ? '  <p class="row"><span class="k">超重提醒</span><span class="v result">{{ overTip }}</span></p>'
            : '  <p class="row"><span class="k">超重提醒</span><span class="v result"><!-- 待提醒 --></span></p>'
    ].join('\n');
    const script = [
        'const { createApp, ref, watch } = Vue;',
        'createApp({',
        '  setup() {',
        '    const weight = ref(3);',
        '    const overTip = ref("");'
    ];
    if (withWatch) {
        script.push('    watch(weight, function (n) {');
        script.push('      if (n > 10) {');
        script.push('        overTip.value = "超重，需拆分包裹";');
        script.push('      } else {');
        script.push('        overTip.value = "";');
        script.push('      }');
        script.push('    });');
    }
    script.push('    return { weight, overTip };');
    script.push('  }');
    script.push('}).mount("#app");');
    return p32Page('寄件面单 · 重量提醒', body, script.join('\n'));
}

/* 技能点二：寄件人两项都填了才提示（1 有输入框 → 2 有对象 → 3 不加 deep 不响 → 4 加 deep → 5 回填） */
function buildP32Demo2(stepIdx) {
    const idx = (stepIdx == null) ? 99 : stepIdx;
    const withWatch = idx >= 2;
    const deep = idx >= 3;
    const filled = idx >= 4;
    const body = [
        '  <h1>📦 寄件面单 · 寄件人</h1>',
        '  <p class="sub">姓名和电话都填了，才算填完</p>',
        '  <p class="row"><span class="k">姓名</span><span class="v"><input type="text" v-model="sender.name" placeholder="例如：张三" /></span></p>',
        '  <p class="row"><span class="k">电话</span><span class="v"><input type="text" v-model="sender.phone" placeholder="例如：13800138000" /></span></p>',
        filled
            ? '  <p class="row"><span class="k">信息完整性</span><span class="v result ok">{{ completeTip }}</span></p>'
            : '  <p class="row"><span class="k">信息完整性</span><span class="v result ok"><!-- 待核对 --></span></p>'
    ].join('\n');
    const script = [
        'const { createApp, ref, watch } = Vue;',
        'createApp({',
        '  setup() {',
        '    const sender = ref({ name: "", phone: "" });',
        '    const completeTip = ref("");'
    ];
    if (withWatch) {
        script.push('    watch(sender, function (v) {');
        script.push('      if (v.name && v.phone) {');
        script.push('        completeTip.value = "寄件人信息已完整";');
        script.push('      } else {');
        script.push('        completeTip.value = "";');
        script.push('      }');
        script.push(deep ? '    }, { deep: true });' : '    });');
    }
    script.push('    return { sender, completeTip };');
    script.push('  }');
    script.push('}).mount("#app");');
    return p32Page('寄件面单 · 寄件人信息', body, script.join('\n'));
}

/* 技能点三：首屏就校验、留一次调整记录（1 有结构 → 2 有数据 → 3 有侦听器 → 4 immediate 与兜底 → 5 回填） */
function buildP32Demo3(stepIdx) {
    const idx = (stepIdx == null) ? 99 : stepIdx;
    const withWatch = idx >= 2;
    const immediate = idx >= 3;
    const filled = idx >= 4;
    const body = [
        '  <h1>📦 寄件面单 · 首屏校验</h1>',
        '  <p class="sub">后台带进来的单子，一打开就是 12kg</p>',
        '  <p class="row"><span class="k">重量</span><span class="v"><input type="number" v-model.number="weight" min="0" step="0.5" /> kg</span></p>',
        '  <p class="from">这一单是后台带进来的：页面一打开就是 12kg，客户根本没动过输入框。</p>',
        filled
            ? '  <p class="row"><span class="k">超重提醒</span><span class="v result">{{ overTip }}</span></p>'
            : '  <p class="row"><span class="k">超重提醒</span><span class="v result"><!-- 待提醒 --></span></p>',
        filled
            ? '  <p class="row"><span class="k">重量变化</span><span class="v record">{{ lastChange }}</span></p>'
            : '  <p class="row"><span class="k">重量变化</span><span class="v record"><!-- 待记录 --></span></p>'
    ].join('\n');
    const script = [
        'const { createApp, ref, watch } = Vue;',
        'createApp({',
        '  setup() {',
        '    const weight = ref(12);',
        '    const overTip = ref("");',
        '    const lastChange = ref("");'
    ];
    if (withWatch) {
        script.push('    watch(weight, function (n, o) {');
        script.push('      if (n > 10) {');
        script.push('        overTip.value = "超重，需拆分包裹";');
        script.push('      } else {');
        script.push('        overTip.value = "";');
        script.push('      }');
        script.push(immediate
            ? '      const before = o === undefined ? "初始" : o + "kg";'
            : '      const before = o + "kg";');
        script.push('      lastChange.value = before + " → " + n + "kg";');
        script.push(immediate ? '    }, { immediate: true });' : '    });');
    }
    script.push('    return { weight, overTip, lastChange };');
    script.push('  }');
    script.push('}).mount("#app");');
    return p32Page('寄件面单 · 首屏校验与调整记录', body, script.join('\n'));
}

window.STUDY_SECTIONS['p3-2'] = {
    skills: [
        {
            id: 'p32-watch',
            name: 'watch 的创建与使用 · 重量超了要提醒',
            desc: '盯住 weight：超过 10kg 出提示，改回正常要能清掉',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['watch', 'weight', 'overTip', '.value', 'else', 'function (n)'],
                welcome: '导学里你已经看到：客户把重量从 3 改成 12，面单上一点反应都没有。这一节就把这条提醒接上——用 watch 盯住重量，重量一变就重新判断。规矩还是老样子：跟着我一句一句敲，看一句点一次「下一步」。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>📦 寄件面单 · 重量</h1>', '  <p class="sub">普快单件不超过 10kg，超了要提醒客户拆分包裹</p>'],
                    htmlBottom: '</div>',
                    jsTop: ['<script src="vue.global.js"><\/script>', '<script>', 'const { createApp, ref, watch } = Vue;'],
                    jsBottom: '<\/script>'
                },
                buildDemo: function (stepIdx) { return buildP32Demo1(stepIdx); },
                runAfterStep: 3,
                steps: [
                    /* ---------- 第1步 · 摆模板 ---------- */
                    {
                        title: '先把重量和提醒位摆出来',
                        intro: '模板先摆两行：一行是客户能改的重量，一行是等会儿要出提示的位置。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">重量</span><span class="v"><input type="number" v-model.number="weight" min="0" step="0.5" /> kg</span></p>', say: '第一行是重量。输入框用 v-model.number 绑到 weight 上——加 .number 是让输入框里的内容变成数字，不然客户敲的 12 会被当成字符串，比大小会比错。' },
                            { id: 'p32-w-tpl', region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">超重提醒</span><span class="v result"><!-- 待提醒 --></span></p>', ann: '提醒的内容还没有来源，先留空', say: '第二行是超重提醒。现在还没有任何东西能算出这句话，所以先留个空，等侦听器写好再回来填。' }
                        ],
                        recap: ['重量用 v-model.number 绑到 weight', '提醒位先留空', '模板里要显示的东西，先写名字占位'],
                        outro: '两行摆好了。接下来进 setup，把 weight 和 overTip 造出来——数据先有出处，模板才接得上。'
                    },
                    /* ---------- 第2步 · 造数据 ---------- */
                    {
                        title: 'setup 里造两个数据',
                        intro: 'weight 存重量，overTip 存提醒文字，两个都用 ref：一个给输入框，一个给提醒位。',
                        lines: [
                            { region: 'js', code: 'createApp({', say: '创建应用。' },
                            { region: 'js', code: '  setup() {', cls: 'i1', say: '数据、侦听器都写在 setup 里面。' },
                            { region: 'js', code: '    const weight = ref(3);', cls: 'i2', say: '重量先给 3kg——在 10 以内，是一张正常面单。客户会在这个基础上改。' },
                            { region: 'js', code: '    const overTip = ref("");', cls: 'i2', ann: '提示文字也是 ref，初始给空字符串：没超重就不显示', say: '提醒文字也用一个 ref 存，初始给空字符串。正常件的时候，面单上那一行就是空白，不打扰客户。' },
                            { region: 'js', code: '    return { weight, overTip };', cls: 'i2', say: '两个名字交出去，模板才认得——还是对象简写。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '}).mount("#app");', say: '挂载。现在页面能跑、重量能改，但提醒位一直是空的——差的正是「谁在盯着重量」。' }
                        ],
                        recap: ['weight 存重量，overTip 存提醒文字', '提示初始给空字符串', 'return 用对象简写'],
                        outro: '数据有了。正题来了：写侦听器，盯着 weight。'
                    },
                    /* ---------- 第3步 · 写 watch ---------- */
                    {
                        title: '写 watch：盯住 weight',
                        intro: '侦听器就三件事：盯谁、变了做什么、什么情况提醒。这一步有三个坑：盯错对象、漏掉 .value、省掉 else。',
                        lines: [
                            { region: 'js', code: '    watch(weight, function (n) {', cls: 'i2', ann: '第一个参数写 weight 本身，不要写 weight.value', say: 'watch 的第一个参数是「盯谁」：写 weight 本身。这是最容易错的一格——不要写成 weight.value，传 .value 进去只是一个数字快照，之后重量怎么变它都不会知道。' },
                            { region: 'js', code: '      if (n > 10) {', cls: 'i3', ann: 'n 是变化后的新值', say: '回调的第一个参数 n 是变化后的新值，也就是这次称出来的重量。超过 10kg 就要提醒。' },
                            { region: 'js', code: '        overTip.value = "超重，需拆分包裹";', cls: 'i3', ann: '改提示必须写 overTip.value', say: '要改提示，必须写 overTip.value。漏掉 .value，等于把变量重新指向了一段文字，面单上的提醒位根本收不到。' },
                            { region: 'js', code: '      } else {', cls: 'i3', ann: 'else 不能省：改回正常时提示要清空', say: '这个 else 千万别省。客户把重量从 12 改回 8，如果只写「超了要提醒」，提示就一直挂在那儿，这张面单永远显示超重。' },
                            { region: 'js', code: '        overTip.value = "";', cls: 'i3', say: '不超重就把提示清空，恢复成一张正常面单。' },
                            { region: 'js', code: '      }', cls: 'i3', say: '' },
                            { region: 'js', code: '    });', cls: 'i2', say: '侦听器写完：重量一变，这段代码自动跑一次；没变就一次都不跑。' }
                        ],
                        recap: ['watch(weight, function (n) { ... })：第一个参数是 weight 本身', '回调参数 n 是新值，判断 n > 10', '改提示写 overTip.value，不能漏 .value', 'else 必须写，改回正常要清空'],
                        outro: '侦听器在改 overTip 了，可模板上还是那块空占位。最后一步回模板把它接上。'
                    },
                    /* ---------- 第4步 · 回模板 ---------- */
                    {
                        title: '回模板：把提醒位接上',
                        intro: '只改一行：占位换成插值。',
                        lines: [
                            { revise: 'p32-w-tpl', code: '  <p class="row"><span class="k">超重提醒</span><span class="v result">{{ overTip }}</span></p>', ann: '模板里只写名字 overTip，不加 .value', say: '写 {{ overTip }} 就行。模板里不写 .value——那是 JS 里的规矩，模板会自己帮你拆开，写了反而错。' }
                        ],
                        recap: ['模板只写名字，不加 .value', '重量一变，提醒自动出现或自动消失', '判断只写一处，提示只写一处'],
                        outro: '点「运行看看」：把重量改成 12，提醒立刻出来；改回 8，提醒自己消失；输 10 还是正常——判断用的是大于 10。'
                    }
                ]
            }
        },
        {
            id: 'p32-deep',
            name: '深层侦听 · 寄件人两项都填了才提示',
            desc: '改对象里的属性不会触发，要加 { deep: true } 才看得到',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['deep', '{ deep: true }', 'sender', 'completeTip', '对象', '属性'],
                welcome: '上一节盯的是一个数字，重量一变就触发。这一节盯的是一个对象：寄件人信息，名字装姓名、电话两个字段。客户改的是对象里面的某一项，事情就不一样了——我先按老写法写一遍，你会看到它根本不响。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>📦 寄件面单 · 寄件人</h1>', '  <p class="sub">姓名和电话都填了，才算填完</p>'],
                    htmlBottom: '</div>',
                    jsTop: ['<script src="vue.global.js"><\/script>', '<script>', 'const { createApp, ref, watch } = Vue;'],
                    jsBottom: '<\/script>'
                },
                buildDemo: function (stepIdx) { return buildP32Demo2(stepIdx); },
                runAfterStep: 4,
                steps: [
                    /* ---------- 第1步 · 摆模板 ---------- */
                    {
                        title: '先把两个输入框摆出来',
                        intro: '寄件人信息有两项：姓名、电话。它们装在同一个对象 sender 里，模板直接绑对象里的字段。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">姓名</span><span class="v"><input type="text" v-model="sender.name" placeholder="例如：张三" /></span></p>', say: '姓名输入框绑 sender.name。注意这里没有 .value——模板里绑的永远是数据本身，对象里的字段就一路点下去。' },
                            { region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">电话</span><span class="v"><input type="text" v-model="sender.phone" placeholder="例如：13800138000" /></span></p>', say: '电话同理，绑 sender.phone。客户改哪一项，都是改在这个对象里。' },
                            { id: 'p32-d-tpl', region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">信息完整性</span><span class="v result ok"><!-- 待核对 --></span></p>', ann: '核对结果还没有来源，先留空', say: '第三行先留空：等会儿两项都填了，才出这句话。' }
                        ],
                        recap: ['两项装在一个对象 sender 里', '模板绑对象字段：v-model="sender.phone"', '结果位先留空'],
                        outro: '输入框有了，但 sender 还没造。下一步进 setup 把它建出来。'
                    },
                    /* ---------- 第2步 · 造对象 ---------- */
                    {
                        title: 'setup 里造寄件人对象',
                        intro: 'sender 是一个 ref，里面放两项；completeTip 存核对结果。',
                        lines: [
                            { region: 'js', code: '    const sender = ref({ name: "", phone: "" });', cls: 'i2', ann: '一个 ref 装一个对象，两项初始都是空的', say: '寄件人用一个 ref 装一个对象，姓名、电话都从空字符串开始——客户还没填。' },
                            { region: 'js', code: '    const completeTip = ref("");', cls: 'i2', say: '核对结果也是 ref，初始空：信息不完整就不显示。' },
                            { region: 'js', code: '    return { sender, completeTip };', cls: 'i2', say: '两个名字交出去。模板里能写 sender.name、sender.phone，靠的就是这一个 sender。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '}).mount("#app");', say: '挂载。现在能打字了，但下面那行还是空的。' }
                        ],
                        recap: ['sender 是 ref，里面装一个对象', 'completeTip 初始为空', 'return 用对象简写'],
                        outro: '数据有了。下一步先按上一节的老写法盯住 sender——然后你会看到它不响。'
                    },
                    /* ---------- 第3步 · 先踩坑 ---------- */
                    {
                        title: '先按老写法：盯住 sender',
                        intro: '按上一节的经验，watch 第一个参数给 sender，回调里判断两项都非空。',
                        lines: [
                            { region: 'js', code: '    watch(sender, function (v) {', cls: 'i2', ann: '先不加配置：默认只盯「sender 有没有被换成新对象」', say: '盯住 sender。回调参数 v 是整个寄件人对象，不是某一项。' },
                            { region: 'js', code: '      if (v.name && v.phone) {', cls: 'i3', ann: '两项都非空才算填完', say: '两项都非空才算填完。空字符串在判断里算假，所以这一句就够了。' },
                            { region: 'js', code: '        completeTip.value = "寄件人信息已完整";', cls: 'i3', say: '填完了就给出提示。' },
                            { region: 'js', code: '      } else {', cls: 'i3', say: '少一项就把提示清掉——和上一节一样，else 不能省。' },
                            { region: 'js', code: '        completeTip.value = "";', cls: 'i3', say: '' },
                            { region: 'js', code: '      }', cls: 'i3', say: '' },
                            { id: 'p32-d-end', region: 'js', code: '    });', cls: 'i2', say: '写完跑一下：在姓名框里敲字，下面那行一动不动。为什么？客户改的是对象里面的属性，sender 这个变量本身没被换掉——默认的 watch 只盯「整体有没有换」，看不到里面。' }
                        ],
                        recap: ['watch 盯对象，默认只看整体有没有被替换', '改 sender.name 这种内部属性，回调不触发', '不是写错了，是看得不够深'],
                        outro: '这就是对象侦听的坑：代码没错，就是不响。下一步给它加一只往里看的眼睛。'
                    },
                    /* ---------- 第4步 · 加 deep ---------- */
                    {
                        title: '加上 { deep: true }：往对象内部看',
                        intro: '只改结尾那一行：补第三个参数。',
                        lines: [
                            { revise: 'p32-d-end', code: '    }, { deep: true });', ann: '{ deep: true } 是 watch 的第三个参数：让它往对象内部看', say: '加上第三个参数 { deep: true }：告诉 Vue 别只看盒子有没有被换，往里面看——里面任何一个属性变了，都叫我。' }
                        ],
                        recap: ['{ deep: true } 是 watch 的第三个参数', 'deep 让 Vue 往对象内部看', '判断条件不变，还是那两句'],
                        outro: '再跑一下：姓名填「张三」，下面还是没反应，因为只填了一项；电话补上，提示立刻出来。这就是 deep 的区别。'
                    },
                    /* ---------- 第5步 · 回模板 ---------- */
                    {
                        title: '回模板：把核对结果接上',
                        intro: '一行的事：占位换成 {{ completeTip }}。',
                        lines: [
                            { revise: 'p32-d-tpl', code: '  <p class="row"><span class="k">信息完整性</span><span class="v result ok">{{ completeTip }}</span></p>', ann: '模板里只写名字', say: '写 {{ completeTip }}，同样不加 .value。' }
                        ],
                        recap: ['模板只写名字', '两项都填了才提示完整', '删掉任一项，提示自动消失'],
                        outro: '点「运行看看」：姓名填「张三」，提示还没出；电话再补上，提示变成「寄件人信息已完整」；把电话删掉，提示又没了。'
                    }
                ]
            }
        },
        {
            id: 'p32-immediate',
            name: 'immediate 与新旧值 · 首屏就校验、留一次调整记录',
            desc: '打开就先跑一次，并把「旧值 → 新值」记成 12kg → 8kg',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                highlights: ['immediate', '{ immediate: true }', 'lastChange', '旧值', 'undefined', 'function (n, o)'],
                welcome: '最后这一层是两个真实问题叠在一起：这单是后台带进来的，一打开就是 12kg，客户没动过输入框——提醒该不该出？还有，客户每改一次重量，售后要看到「改之前 → 改之后」。这两件事，一件靠配置，一件靠回调的两个参数。',
                skeleton: {
                    htmlTop: ['<div id="app">', '  <h1>📦 寄件面单 · 首屏校验</h1>', '  <p class="sub">后台带进来的单子，一打开就是 12kg</p>'],
                    htmlBottom: '</div>',
                    jsTop: ['<script src="vue.global.js"><\/script>', '<script>', 'const { createApp, ref, watch } = Vue;'],
                    jsBottom: '<\/script>'
                },
                buildDemo: function (stepIdx) { return buildP32Demo3(stepIdx); },
                runAfterStep: 4,
                steps: [
                    /* ---------- 第1步 · 摆模板 ---------- */
                    {
                        title: '先把首屏情况和三行摆出来',
                        intro: '这一单是后台带进来的，一打开就是 12kg。页面上要有三行：重量、超重提醒、重量变化。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">重量</span><span class="v"><input type="number" v-model.number="weight" min="0" step="0.5" /> kg</span></p>', say: '重量还是那个输入框，绑 weight。' },
                            { region: 'tags', lang: 'html', code: '  <p class="from">这一单是后台带进来的：页面一打开就是 12kg，客户根本没动过输入框。</p>', say: '加一句说明：页面打开时重量就已经是 12kg，不是客户敲出来的。这一点很关键，等会儿就卡在这儿。' },
                            { id: 'p32-i-tpl-tip', region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">超重提醒</span><span class="v result"><!-- 待提醒 --></span></p>', ann: '超重提醒先留空', say: '超重提醒先留空。' },
                            { id: 'p32-i-tpl-change', region: 'tags', lang: 'html', code: '  <p class="row"><span class="k">重量变化</span><span class="v record"><!-- 待记录 --></span></p>', ann: '调整记录也先留空', say: '再留一行「重量变化」：客户每改一次，这里要显示「改之前 → 改之后」。两处都先空着。' }
                        ],
                        recap: ['首屏重量就已经是 12kg', '页面要显示超重提醒和调整记录', '要显示的值先留空占位'],
                        outro: '结构摆好。接下来造数据：weight 直接给 12，overTip 和 lastChange 都给空。'
                    },
                    /* ---------- 第2步 · 造数据 ---------- */
                    {
                        title: 'setup 里造三个数据',
                        intro: 'weight 给 12（后台带进来的），overTip 和 lastChange 都从空开始。',
                        lines: [
                            { region: 'js', code: '    const weight = ref(12);', cls: 'i2', ann: '首屏就是 12kg：后台带进来的，客户没改过', say: '重量直接给 12——这是后台带进来的数据，页面一打开它就是这个值，从来没有「变过」。' },
                            { region: 'js', code: '    const overTip = ref("");', cls: 'i2', say: '超重提醒，初始空。' },
                            { region: 'js', code: '    const lastChange = ref("");', cls: 'i2', say: '调整记录，初始空。它记的是「上一次 → 这一次」。' },
                            { region: 'js', code: '    return { weight, overTip, lastChange };', cls: 'i2', say: '三个名字都交出去。' },
                            { region: 'js', code: '  }', cls: 'i1', say: '' },
                            { region: 'js', code: '}).mount("#app");', say: '挂载。现在打开页面：重量写着 12，提醒和记录都是空的——这正是问题。' }
                        ],
                        recap: ['weight 初始给 12kg', 'lastChange 记「上一次 → 这一次」'],
                        outro: '数据到位。下一步写侦听器，把新值和旧值都用上。'
                    },
                    /* ---------- 第3步 · 写 watch ---------- */
                    {
                        title: '写 watch：同时拿新值和旧值',
                        intro: '回调带两个参数：(新值, 旧值)。新值判断超没超，两个一起拼调整记录。',
                        lines: [
                            { region: 'js', code: '    watch(weight, function (n, o) {', cls: 'i2', ann: '两个参数：n 是新值，o 是旧值，顺序由 Vue 定死', say: '回调写成两个参数：n 是新值，o 是旧值。顺序是 Vue 定死的，写反了不会报错，但记录会全倒过来。' },
                            { region: 'js', code: '      if (n > 10) {', cls: 'i3', say: '先照旧判断超没超。' },
                            { region: 'js', code: '        overTip.value = "超重，需拆分包裹";', cls: 'i3', say: '' },
                            { region: 'js', code: '      } else {', cls: 'i3', say: '' },
                            { region: 'js', code: '        overTip.value = "";', cls: 'i3', say: '' },
                            { region: 'js', code: '      }', cls: 'i3', say: '' },
                            { id: 'p32-i-before', region: 'js', code: '      const before = o + "kg";', cls: 'i3', ann: '先把旧值整理成「12kg」这样的文字', say: '旧值先整理成带单位的文字，单独存一个 before，等会儿要在这里做兜底。' },
                            { id: 'p32-i-change', region: 'js', code: '      lastChange.value = before + " → " + n + "kg";', cls: 'i3', ann: '旧值在前、新值在后，才是「改之前 → 改之后」', say: '记录这样拼：旧值在前、新值在后，读出来就是「12kg → 8kg」。要是写成新值在前，售后看到的是「8kg → 12kg」，会以为重量往反方向改。' },
                            { id: 'p32-i-end', region: 'js', code: '    });', cls: 'i2', say: '先这么跑一下：页面打开，12kg 明摆着，超重提醒却是空的——因为 weight 从创建到现在从来没「变」过，默认的 watch 一次都不跑。' }
                        ],
                        recap: ['回调两个参数：(新值, 旧值)', '旧值在前、新值在后，才是「改之前 → 改之后」', 'watch 默认只在值真的变化时触发，首屏不跑'],
                        outro: '客户不动，这张面单就是错的。下一步让它在页面打开的那一刻先跑一次。'
                    },
                    /* ---------- 第4步 · immediate ---------- */
                    {
                        title: '加 { immediate: true }：首屏先跑一次',
                        intro: '补第三个参数；同时要处理一个副作用：第一次跑的时候没有旧值。',
                        lines: [
                            { revise: 'p32-i-end', code: '    }, { immediate: true });', ann: 'immediate 让回调在建立侦听的那一刻先执行一次', say: '加 { immediate: true }：侦听器建立的那一刻先跑一次，把首屏这种情况算进去；跑完这次之后，还是重量一变就跑。' },
                            { revise: 'p32-i-before', code: '      const before = o === undefined ? "初始" : o + "kg";', ann: '首帧没有旧值：o 是 undefined，要兜底', say: '一加 immediate，新问题来了：第一次跑的时候根本没有「上一次」，o 是 undefined。不兜底，记录会写成「undefinedkg → 12kg」。所以先判断：没有旧值就写「初始」，有旧值才带单位。' }
                        ],
                        recap: ['{ immediate: true } 让回调在建立时先跑一次', '首帧没有旧值，o 是 undefined，必须兜底', '兜底之后再拼「旧 → 新」'],
                        outro: '现在页面一打开：12kg 带着超重提醒一起出来，记录写着「初始 → 12kg」。最后回模板把两处占位填上。'
                    },
                    /* ---------- 第5步 · 回模板 ---------- */
                    {
                        title: '回模板：把两处占位填上',
                        intro: '两处留空，各换成一个名字。',
                        lines: [
                            { revise: 'p32-i-tpl-tip', code: '  <p class="row"><span class="k">超重提醒</span><span class="v result">{{ overTip }}</span></p>', ann: '模板里只写名字', say: '超重提醒写 {{ overTip }}。' },
                            { revise: 'p32-i-tpl-change', code: '  <p class="row"><span class="k">重量变化</span><span class="v record">{{ lastChange }}</span></p>', ann: '调整记录同理', say: '调整记录写 {{ lastChange }}。' }
                        ],
                        recap: ['模板只写名字，不加 .value', '首屏就有提醒和「初始 → 12kg」', '改重量时记录变成「12kg → 8kg」'],
                        outro: '点「运行看看」：一打开就有超重提醒，记录写着「初始 → 12kg」；把重量改成 8，提醒消失，记录变成「12kg → 8kg」。immediate 和两个参数，在这两行上看全了。'
                    }
                ]
            }
        }
    ]
};

/* ==================== 项目一、项目二 · 技能学习 ====================
 * 案例：淘学集市首页与商品列表（p1-1 ~ p2-3）
 * 知识点严格限定在对应小节：插值、v-bind、v-on、v-for、v-if / v-show、v-model。
 * 写法：组合式 API（setup + ref），常规 function，不用箭头函数、不用 reduce。
 */

/* 淘学集市演示页公共样式（与系统整体绿色系一致） */
function shopStudyStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eaf7f2 0%,#f7fcfa 100%);display:flex;justify-content:center;padding:24px 12px;color:#3f4a4a}',
        '#app{width:100%;max-width:380px;background:#fff;border-radius:14px;box-shadow:0 8px 24px rgba(63,120,110,.12);padding:20px 22px}',
        'h1{font-size:18px;margin-bottom:4px}',
        '.sub{font-size:12px;color:#93a8a3;margin-bottom:12px;line-height:1.6}',
        '.board{display:flex;gap:10px;margin-top:6px}',
        '.stat{flex:1;background:#F4FBF8;border:1px solid #E0F1EB;border-radius:10px;padding:12px 10px;text-align:center}',
        '.stat .label{display:block;font-size:12px;color:#7c918c;margin-bottom:6px}',
        '.stat .num{font-size:24px;font-weight:700;color:#3e8f83}',
        '.stat .unit{font-size:12px;color:#93a8a3;margin-left:2px}',
        '.card{margin-top:8px;background:#F7FCFA;border:1px solid #E4F4EF;border-radius:12px;padding:14px 16px}',
        '.card h3{font-size:15px;color:#3e8f83;margin-bottom:8px}',
        '.card .num{font-size:20px;font-weight:700;color:#3e8f83}',
        '.card .num span{font-size:12px;font-weight:400;color:#93a8a3;margin-left:2px}',
        '.badge{display:inline-block;margin-top:8px;padding:4px 12px;border-radius:999px;background:#E4F4EF;color:#2f8f6f;font-size:12.5px;font-weight:700}',
        '.tip{margin-top:8px;font-size:13px;color:#5c6b68}',
        '.banner{position:relative;height:120px;border-radius:12px;overflow:hidden;margin-top:8px;background:linear-gradient(135deg,#3e8f83,#6bbfa5)}',
        '.banner img{display:block;width:100%;height:100%;object-fit:cover}',
        '.banner-cap{position:absolute;left:14px;bottom:12px;color:#fff;font-size:15px;font-weight:700;letter-spacing:1px}',
        '.dots{display:flex;justify-content:center;gap:8px;margin-top:10px}',
        '.dots span{width:8px;height:8px;border-radius:50%;background:#D6E6E1;cursor:pointer;transition:.2s}',
        '.dots span.active{width:20px;border-radius:4px;background:#3e8f83}',
        '.pname{font-size:14px;font-weight:700;margin-bottom:6px}',
        '.stock{font-size:13px;font-weight:700;margin:4px 0 8px}',
        '.tabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}',
        '.tabs button{flex:1;min-width:62px;padding:8px 0;border:none;border-radius:8px;background:#F2F7F5;color:#7c8798;font:inherit;font-size:13px;cursor:pointer;transition:.2s}',
        '.tabs button.active{background:#3e8f83;color:#fff;font-weight:700}',
        '.now{margin-top:12px;font-size:13px;color:#5c6b68}',
        '.now b{color:#3e8f83}',
        '.jump-tip{margin-top:8px;font-size:13px;color:#3e8f83;font-weight:700;min-height:20px}',
        '.list{margin-top:6px}',
        '.item{display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px dashed #E6EFEC;font-size:13.5px}',
        '.item:last-child{border-bottom:none}',
        '.item .no{width:20px;height:20px;border-radius:50%;background:#E4F4EF;color:#3e8f83;font-size:11.5px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0}',
        '.item .name{flex:1}',
        '.item .cat{font-size:11.5px;color:#93a8a3;background:#F2F7F5;padding:2px 7px;border-radius:999px}',
        '.item .price{color:#e8574f;font-weight:700}',
        '.tag{display:inline-block;margin-top:8px;padding:4px 12px;border-radius:999px;font-size:12.5px;font-weight:700}',
        '.tag.ok{background:#E4F4EF;color:#2f8f6f}',
        '.tag.warn{background:#FFF6E5;color:#d18b1f}',
        '.tag.bad{background:#FDEEEC;color:#e8574f}',
        '.soldout{display:inline-block;margin-top:10px;padding:8px 16px;border-radius:8px;background:#FDEEEC;color:#e8574f;font-size:13px;font-weight:700;vertical-align:middle}',
        '.btn{margin-top:10px;margin-right:8px;padding:8px 14px;border:none;border-radius:8px;background:#3e8f83;color:#fff;font:inherit;font-size:13px;font-weight:700;cursor:pointer;vertical-align:middle}',
        '.btn.ghost{background:#E4F4EF;color:#3e8f83}',
        '.ops{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}',
        '.ops .btn{margin:0}',
        '.hint{margin-top:12px;font-size:12px;line-height:1.7;color:#3e8f83;background:#E4F4EF;border-radius:8px;padding:8px 10px}',
        '.card input,.card select{display:block;width:100%;margin-bottom:8px;padding:9px 10px;border:1px solid #dbe3ef;border-radius:8px;font:inherit;font-size:13px;outline:none;background:#fff;box-sizing:border-box}',
        '.echo{margin-top:4px;font-size:13px;color:#5c6b68}',
        '.echo b{color:#3e8f83}',
        '.empty{margin-top:12px;padding:14px;text-align:center;font-size:13px;color:#93a8a3;background:#F7FCFA;border:1px dashed #CDE6DF;border-radius:10px}'
    ].join('\n');
}

/* 轮播占位图：内联 SVG 数据，不依赖外部图片 */
function shopBannerImg() {
    return 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="%233e8f83"/></svg>';
}

/* 把演示片段拼成完整可运行页面 */
function taoxuePage(title, body, script) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>' + title + '</title>',
        '<style>' + shopStudyStyle() + '</style></head><body>',
        '<div id="app">',
        body,
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        script,
        '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* 项目一 · 插值表达式（p1-1） */
function buildP11Demo1() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">首页在售看板 · 插值表达式</p>',
        '  <div class="board">',
        '    <div class="stat"><span class="label">在售商品</span><span class="num">{{ onSale }}</span><span class="unit">件</span></div>',
        '    <div class="stat"><span class="label">商品分类</span><span class="num">{{ categories.length }}</span><span class="unit">个</span></div>',
        '  </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const onSale = ref(128);',
        `    const categories = ref(['数码', '图书', '文具', '零食', '美妆', '家居']);`,
        '    return { onSale, categories };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 首页在售看板', body, script);
}

function buildP11Demo2() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">首页在售卡片 · 表达式</p>',
        '  <div class="card">',
        '    <h3>今日在售</h3>',
        '    <p class="num">{{ onSale }} <span>件</span></p>',
        `    <p class="badge">{{ onSale >= 100 ? '热卖中' : '补货中' }}</p>`,
        `    <p class="tip">{{ '共 ' + categories.length + ' 个分类' }}</p>`,
        '  </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const onSale = ref(128);',
        `    const categories = ref(['数码', '图书', '文具', '零食', '美妆', '家居']);`,
        '    return { onSale, categories };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 在售卡片', body, script);
}

/* 项目一 · v-bind（p1-2） */
function buildP12Demo1(stepIdx) {
    const fixed = stepIdx >= 2;
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">首页轮播与商品图 · v-bind 属性绑定</p>',
        '  <div class="banner">',
        fixed ? `    <a :href="banner.link">` : `    <a href="banner.link">`,
        fixed ? `      <img :src="banner.img" :alt="banner.alt" />` : `      <img src="banner.img" alt="banner.alt" />`,
        '    </a>',
        `    <span class="banner-cap">{{ banner.alt }}</span>`,
        '  </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const banner = ref({',
        `      img: '${shopBannerImg()}',`,
        `      alt: '淘学集市 · 开学季轮播图',`,
        `      link: '#sale'`,
        '    });',
        '    return { banner };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 首页轮播', body, script);
}

function buildP12Demo2() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">首页轮播 · class 与 style 动态绑定</p>',
        `  <div class="banner"><span class="banner-cap">{{ banners[current] }}</span></div>`,
        '  <div class="card">',
        '    <p class="pname">限量帆布包</p>',
        '    <div class="dots">',
        `      <span v-for="(b, i) in banners" :key="i" :class="{ active: current === i }" @click="current = i"></span>`,
        '    </div>',
        `    <p class="stock" :style="{ color: stock > 0 ? '#2f8f6f' : '#e8574f' }">库存：{{ stock }} 件</p>`,
        `    <button class="btn" @click="stock = stock > 0 ? 0 : 6">切换库存</button>`,
        '  </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        `    const banners = ref(['开学季', '文具节', '零食周']);`,
        '    const current = ref(0);',
        '    const stock = ref(6);',
        '    return { banners, current, stock };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 动态样式', body, script);
}

/* 项目一 · v-on（p1-3） */
function buildP13Demo1() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">首页分类跳转 · @click 绑定事件</p>',
        '  <div class="tabs">',
        `    <button :class="{ active: current === '全部' }" @click="current = '全部'">全部</button>`,
        `    <button :class="{ active: current === '数码' }" @click="current = '数码'">数码</button>`,
        `    <button :class="{ active: current === '图书' }" @click="current = '图书'">图书</button>`,
        `    <button :class="{ active: current === '文具' }" @click="current = '文具'">文具</button>`,
        '  </div>',
        `  <p class="now">当前频道：<b>{{ current }}</b></p>`
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        `    const current = ref('全部');`,
        '    return { current };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 分类跳转', body, script);
}

function buildP13Demo2() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">首页分类跳转 · 事件处理函数与传参</p>',
        '  <div class="tabs">',
        `    <button v-for="cat in categories" :key="cat.name" :class="{ active: current === cat.name }" @click="select(cat.name)">{{ cat.name }}</button>`,
        '  </div>',
        `  <p class="now">当前频道：<b>{{ current }}</b></p>`,
        `  <p class="jump-tip">{{ jumpTip }}</p>`
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const categories = ref([',
        `      { name: '数码' },`,
        `      { name: '图书' },`,
        `      { name: '文具' },`,
        `      { name: '零食' }`,
        '    ]);',
        `    const current = ref('数码');`,
        `    const jumpTip = ref('');`,
        '    function select(name) {',
        '      current.value = name;',
        `      jumpTip.value = '正在前往：' + name + ' 频道';`,
        '    }',
        '    return { categories, current, jumpTip, select };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 分类跳转', body, script);
}

/* ---------- p1-1 插值表达式 · 淘学集市首页在售看板 ---------- */
window.STUDY_SECTIONS['p1-1'] = {
    skills: [
        {
            id: 'p11-basic',
            name: '插值表达式基本写法 · 在售看板',
            desc: 'ref 造数据，{{ }} 显示到页面，return 交给模板',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['插值表达式', '{{ onSale }}', '{{ categories.length }}', '{{ }}', 'onSale', 'categories', 'ref', 'return'],
                welcome: '导学里你已经看到：数字和分类写死在 HTML 里，数据一变就得回来改页面。这一节开始，让数据自己「流」到页面上。第一个要学的就是 **插值表达式**：一对双大括号，把 setup 里造的数据显示出来。跟着我一句一句敲，看一句点一次「下一步」。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">首页在售看板 · 插值表达式</p>',
                        '  <div class="board">'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP11Demo1(); },
                steps: [
                    /* ---------- 第1步 · 模板里的插值位 ---------- */
                    {
                        title: '模板里先摆两个插值位',
                        intro: '先不管数据从哪来，在模板里把要显示的两个位置摆好：在售数量、分类数量。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <div class="stat"><span class="label">在售商品</span><span class="num">{{ onSale }}</span><span class="unit">件</span></div>`, cls: 'i1', say: `第一张卡片显示在售商品数量。重点看这对双大括号：{{ onSale }} 就是插值表达式——双大括号里写一个表达式，Vue 会把算出来的结果放到页面上。这里先写名字 onSale，数据等会儿再造。` },
                            { region: 'tags', lang: 'html', code: `    <div class="stat"><span class="label">商品分类</span><span class="num">{{ categories.length }}</span><span class="unit">个</span></div>`, cls: 'i1', say: '第二张卡片显示分类数量。双大括号里不只能写一个名字，还能写表达式：categories.length 就是取 categories 这个数组的长度，页面上会直接显示算出来的数字。' }
                        ],
                        recap: ['{{ }} 是插值表达式，把结果直接显示到页面', '双大括号里可以写名字，也可以写表达式', 'categories.length 取数组长度'],
                        outro: '模板里已经写好了 onSale 和 categories 两个名字，可它们现在还不存在。数据没造出来，模板就取不到值。下一步进 setup 把数据造出来。'
                    },
                    /* ---------- 第2步 · setup 造数据 ---------- */
                    {
                        title: 'setup 里用 ref 造数据',
                        intro: '在 setup 里造两样数据：在售数量 onSale、分类数组 categories。',
                        lines: [
                            { region: 'js', code: '    const onSale = ref(128);', cls: 'i2', ann: '用 ref 把数据包起来，初值是 128', say: '在售商品数量：用 ref 包起来，初值 128。**ref** 是 Vue 用来存响应式数据的工具，先记住：数据用 ref 造。' },
                            { region: 'js', code: `    const categories = ref(['数码', '图书', '文具', '零食', '美妆', '家居']);`, cls: 'i2', say: '分类也用一个 ref 存，里面是一个数组，一共 6 项。模板里写 categories.length，算的就是这个数组的长度。' }
                        ],
                        recap: ['数据写在 setup 里，用 ref 包起来', 'onSale 存数量：128', 'categories 存数组：6 个分类'],
                        outro: '两个数据造好了，但它们还关在 setup 里，外面看不见。最后一步把名字交出去。'
                    },
                    /* ---------- 第3步 · return 给模板 ---------- */
                    {
                        title: 'return 出去，模板才看得见',
                        intro: 'setup 里造的东西，要通过 return 交出去，模板里的插值才拿得到。',
                        lines: [
                            { region: 'js', code: '    return { onSale, categories };', cls: 'i2', ann: '把模板要用到的名字都 return 出去', say: '**return** 把 onSale 和 categories 交出去，写法是对象简写：return { onSale, categories }。这一步千万别漏——setup 里的变量不会自动给模板，没 return，模板里写的 {{ onSale }} 就拿不到值。' }
                        ],
                        recap: ['setup 里造好的数据要 return 模板才用得上', 'return 用对象简写：{ onSale, categories }', '模板里只写名字，不写 .value'],
                        outro: '点「运行看看」：在售商品显示 128，商品分类显示 6——两个数字都是从数据算出来的，不是写死在 HTML 里的。'
                    }
                ]
            }
        },
        {
            id: 'p11-expression',
            name: '表达式与常见错误 · 在售卡片',
            desc: '三元、拼接都能写；if / for / 赋值不能写在双大括号里',
            level: '进阶',
            script: {
                fileTitle: 'index.html',
                highlights: ['表达式', '三元表达式', '三元', 'if', 'for', '赋值', '字符串拼接', 'onSale', 'categories', '热卖中', '补货中', 'return'],
                welcome: '上一节把 onSale 和 categories 显示出来了，但双大括号里只放了一个名字。这一节往里面放「会算的东西」：判断在售状态、拼分类文案。同时认清一条红线：双大括号里只能写**表达式**，不能写 if、for、赋值这些语句。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">首页在售卡片 · 表达式</p>',
                        '  <div class="card">',
                        '    <h3>今日在售</h3>',
                        '    <p class="num">{{ onSale }} <span>件</span></p>'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP11Demo2(); },
                steps: [
                    /* ---------- 第1步 · 数据 ---------- */
                    {
                        title: 'setup 里把数据备齐',
                        intro: '在售数量和分类数组还是那两样，用 ref 造出来再 return。',
                        lines: [
                            { region: 'js', code: '    const onSale = ref(128);', cls: 'i2', say: '在售数量 128，用 ref 存。' },
                            { region: 'js', code: `    const categories = ref(['数码', '图书', '文具', '零食', '美妆', '家居']);`, cls: 'i2', say: '分类数组 6 项，同样用 ref 存。' },
                            { region: 'js', code: '    return { onSale, categories };', cls: 'i2', say: '两个都 return 出去，模板里的表达式才算得出结果。' }
                        ],
                        recap: ['onSale 存数量：128', 'categories 存 6 个分类', '两个都 return 出去'],
                        outro: '数据就位。下一步回到模板，用三元表达式让状态跟着数量自动变。'
                    },
                    /* ---------- 第2步 · 三元表达式 ---------- */
                    {
                        title: '三元表达式：一行写出状态',
                        intro: '在售数量 >= 100 显示「热卖中」，否则显示「补货中」。用三元表达式写进插值里。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <p class="badge">{{ onSale >= 100 ? '热卖中' : '补货中' }}</p>`, cls: 'i1', ann: '三元表达式：条件 ? 成立的值 : 不成立的值', say: `状态不是固定写死的：128 的时候显示「热卖中」，不到 100 要显示「补货中」。用三元表达式：条件 ? 成立时的值 : 不成立时的值。onSale >= 100 成立，页面就显示热卖中。整段写在双大括号里，是一个表达式。千万别写成 "{{ if (onSale >= 100) { '热卖中' } }}"——if 是语句，不是表达式，插值里不能写。` }
                        ],
                        recap: ['三元表达式：条件 ? 值1 : 值2', '双大括号里放表达式，结果直接显示', 'if、for、赋值是语句，不能写进插值'],
                        outro: '状态会自己判断了。再往下一行看：文字也能在插值里拼出来。'
                    },
                    /* ---------- 第3步 · 字符串拼接 ---------- */
                    {
                        title: '字符串拼接：拼出分类文案',
                        intro: '把固定文字和分类数量拼成一句「共 6 个分类」。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <p class="tip">{{ '共 ' + categories.length + ' 个分类' }}</p>`, cls: 'i1', ann: '字符串拼接也是表达式，可以写进双大括号', say: `想显示「共 6 个分类」，就用 + 把文字和数字拼起来：'共 ' + categories.length + ' 个分类'。这是一个能算出结果的表达式。像 onSale = 200 这种赋值也不行——赋值是改数据，不是算结果；要改数据请交给事件。运算、比较、三元、取属性、拼接都算表达式，记住这条线就行。` }
                        ],
                        recap: ['字符串拼接是表达式', '运算、比较、三元、取属性、拼接都可以写', '赋值、if、for 不能写进插值'],
                        outro: '点「运行看看」：卡片上显示 128 件、热卖中、共 6 个分类。把 onSale 改成 80 再跑，状态会自动变成补货中——判断写在模板的表达式里，数据一变结果跟着变。'
                    }
                ]
            }
        }
    ]
};

/* ---------- p1-2 v-bind · 首页轮播与商品图 ---------- */
window.STUDY_SECTIONS['p1-2'] = {
    skills: [
        {
            id: 'p12-attr',
            name: 'v-bind 属性绑定 · 首页轮播图',
            desc: 'src / alt / href 绑到数据上，冒号不能丢',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['v-bind', 'v-bind:src', ':src', ':alt', ':href', 'banner', '普通字符串', '冒号', '属性绑定'],
                welcome: '导学里图片地址、链接地址写死在标签上，换个活动就得回来改 HTML。这一节用 **v-bind** 把标签的属性和数据接起来：属性值不再写死，而是从 setup 里的 banner 对象取。关键就差一个冒号，我们边写边看它丢了的后果。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">首页轮播与商品图 · v-bind 属性绑定</p>',
                        '  <div class="banner">'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function (stepIdx) { return buildP12Demo1(stepIdx); },
                runAfterStep: 1,
                steps: [
                    /* ---------- 第1步 · banner 对象 ---------- */
                    {
                        title: 'setup 里准备 banner 对象',
                        intro: '轮播图有三项信息：图片地址、图片说明、跳转链接。用一个对象装起来，再用 ref 包住。',
                        lines: [
                            { region: 'js', code: '    const banner = ref({', cls: 'i2', say: '轮播图的信息不止一个：图片地址、图片说明、跳转链接。用一个对象装起来，外面再用 ref 包住。' },
                            { region: 'js', code: "      img: '" + shopBannerImg() + "',", cls: 'i3', ann: 'img 存图片地址（这里用内联 SVG 数据当占位图）', say: 'img 存图片地址。这里用一段内联的 SVG 数据充当占位图，换成真实项目的图片路径也是同样的写法。重点不是这个值长什么样，而是它住在 banner 里。' },
                            { region: 'js', code: `      alt: '淘学集市 · 开学季轮播图',`, cls: 'i3', say: 'alt 是图片的说明文字：图片没加载出来或读屏时，会显示这句话。' },
                            { region: 'js', code: `      link: '#sale'`, cls: 'i3', say: 'link 是点击轮播图要跳的地址，这里先用页面锚点 #sale。' },
                            { region: 'js', code: '    });', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { banner };', cls: 'i2', say: 'banner 要 return 出去，模板里的绑定才拿得到它。' }
                        ],
                        recap: ['一个对象装三项轮播信息', 'img / alt / link 都放在 banner 里', 'banner 也要 return'],
                        outro: '数据准备好了。下一步先按普通 HTML 的写法把属性写死——然后运行看看哪里不对。'
                    },
                    /* ---------- 第2步 · 先踩坑 ---------- */
                    {
                        title: '先写普通属性：冒号没加',
                        intro: '先不加冒号，按普通 HTML 写属性。',
                        lines: [
                            { id: 'p12-a', region: 'tags', lang: 'html', code: `    <a href="banner.link">`, cls: 'i1', ann: '没有冒号：banner.link 被当成普通字符串', say: '先按普通 HTML 的写法写：href="banner.link"。注意这里没有冒号——Vue 会把引号里的 banner.link 当成普通字符串，不会去 setup 里取值。' },
                            { id: 'p12-img', region: 'tags', lang: 'html', code: `      <img src="banner.img" alt="banner.alt" />`, cls: 'i2', ann: 'src、alt 也没加冒号：拿到的是字面量字符串', say: 'img 的 src 和 alt 同样没有冒号，浏览器拿到的是字面上的 banner.img 和 banner.alt 两个字符串，图片路径并不存在，自然裂开。' },
                            { region: 'tags', lang: 'html', code: `    </a>`, cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: `    <span class="banner-cap">{{ banner.alt }}</span>`, cls: 'i1', say: '下面这行标题用插值，它没问题——因为它走的是双大括号，不是属性绑定。正好对比一下：标签里的文字用插值，属性值要靠 v-bind。' }
                        ],
                        recap: ['属性不加冒号 = 写死一个普通字符串', 'banner.link、banner.img 会被原样当成文字', '文字用插值，属性用 v-bind'],
                        outro: '现在点「运行看看」：图片是裂的，链接也是错的。怎么修？给属性名前面加个冒号。'
                    },
                    /* ---------- 第3步 · 加冒号修正 ---------- */
                    {
                        title: '加冒号：v-bind 的简写',
                        intro: '回到刚才那两行，在属性名前面加冒号。',
                        lines: [
                            { revise: 'p12-a', code: `    <a :href="banner.link">`, ann: ':href 是 v-bind:href 的简写，引号里变成表达式', say: '回到链接那一行，在 href 前面加冒号：:href="banner.link"。冒号就是 **v-bind** 的简写，完整写法是 v-bind:href="banner.link"，两者完全一样，平时都写简写。加了冒号，引号里的 banner.link 就变成表达式，会去 setup 里取链接。' },
                            { revise: 'p12-img', code: `      <img :src="banner.img" :alt="banner.alt" />`, ann: 'src、alt 前面都加冒号', say: 'img 的 src 和 alt 也一样，各自前面加冒号：:src="banner.img"、:alt="banner.alt"。加完再运行，图片就出来了。记住：**冒号是属性绑定，不加冒号是普通字符串**。' }
                        ],
                        recap: [':属性名 是 v-bind:属性名的简写', ':src / :alt / :href 的值是表达式', '不加冒号就只是普通字符串'],
                        outro: '再试一下：把 setup 里的 link 改成别的锚点，模板一行不用动，点链接就去新地址了——属性跟着数据走，这就是 v-bind。'
                    }
                ]
            }
        },
        {
            id: 'p12-class-style',
            name: 'class 与 style 动态绑定 · 指示点与库存颜色',
            desc: ':class 对象写法切换 active，:style 跟着库存变色',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: [':class', ':style', 'active', 'current', 'stock', '对象写法', '三元表达式', 'v-for', '指示点', 'return'],
                welcome: '图片和链接已经能跟着数据走了。这一节让样式也动起来：当前是第几张轮播，对应的指示点就高亮；库存大于 0 显示绿色，售罄变红色。用的还是 v-bind，只是这次绑的是 class 和 style。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">首页轮播 · class 与 style 动态绑定</p>',
                        `  <div class="banner"><span class="banner-cap">{{ banners[current] }}</span></div>`,
                        '  <div class="card">',
                        '    <p class="pname">限量帆布包</p>'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP12Demo2(); },
                steps: [
                    /* ---------- 第1步 · 数据 ---------- */
                    {
                        title: 'setup 里准备轮播和库存数据',
                        intro: '三张轮播标题、当前是第几张、库存数量，都用 ref 准备好。',
                        lines: [
                            { region: 'js', code: `    const banners = ref(['开学季', '文具节', '零食周']);`, cls: 'i2', say: '三张轮播用一个数组装标题。current 指向哪一项，页面就显示哪一张的标题。' },
                            { region: 'js', code: '    const current = ref(0);', cls: 'i2', say: 'current 记住当前第几张，从 0 开始，对应第一张「开学季」。' },
                            { region: 'js', code: '    const stock = ref(6);', cls: 'i2', say: 'stock 是库存，先给 6，表示有货；等会儿切到 0 看颜色变化。' },
                            { region: 'js', code: '    return { banners, current, stock };', cls: 'i2', say: '三个都 return 出去，模板里的 v-for、:class、:style 都靠它们。' }
                        ],
                        recap: ['banners 存轮播标题，current 记住当前第几张', 'stock 存库存：6 有货，0 售罄', '三个数据都要 return'],
                        outro: '数据准备好了。下一步用 :class 把当前指示点点亮。'
                    },
                    /* ---------- 第2步 · :class ---------- */
                    {
                        title: ':class 对象写法：点亮当前指示点',
                        intro: '三个指示点按 banners 生成，当前是第几张，第几个点就带上 active 类。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <div class="dots">`, cls: 'i1', say: '指示点放在一个 .dots 容器里，方便横向排开。' },
                            { region: 'tags', lang: 'html', code: `      <span v-for="(b, i) in banners" :key="i" :class="{ active: current === i }" @click="current = i"></span>`, cls: 'i2', ann: ':class 接对象：键 active 是类名，值 current === i 是条件', say: '这里先用 v-for 把三个指示点列出来（下一章会细讲），i 是下标。核心看 :class：后面接一个对象，键 active 是类名，值 current === i 是条件。条件成立，这个 span 就带上 active 类；不成立就不带。点一下执行 @click，把 current 改成对应的 i，高亮就跳过去了（@click 下一节会专门讲，这里先照着用）。:key 是列表项的身份，下一章也会讲，先照着写。' },
                            { region: 'tags', lang: 'html', code: `    </div>`, cls: 'i1', say: '' }
                        ],
                        recap: [':class 对象写法：键是类名，值是条件', '条件成立加类，不成立不加', '点指示点改 current，高亮自动跟着换'],
                        outro: '指示点能跟着 current 亮了。下一步给商品库存文字绑动态 style，让颜色随库存变。'
                    },
                    /* ---------- 第3步 · :style ---------- */
                    {
                        title: ':style 动态绑定：库存颜色跟着变',
                        intro: '库存大于 0 用绿色，等于 0 用红色；再放一个按钮切换库存。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <p class="stock" :style="{ color: stock > 0 ? '#2f8f6f' : '#e8574f' }">库存：{{ stock }} 件</p>`, cls: 'i1', ann: ':style 也是对象写法，color 的值是一个三元表达式', say: 'v-bind 绑 style 也是一样的对象写法：这里绑的是 color，值是一个三元表达式——stock 大于 0 用绿色 #2f8f6f，否则用红色 #e8574f。stock 从 6 变成 0，颜色自动从绿变红，不用手动改样式。' },
                            { region: 'tags', lang: 'html', code: `    <button class="btn" @click="stock = stock > 0 ? 0 : 6">切换库存</button>`, cls: 'i1', say: '加个按钮切换库存：大于 0 就置 0，等于 0 就补回 6。点一下，看库存文字的颜色变不变。' }
                        ],
                        recap: [':style 对象写法：{ color: 条件 ? 颜色1 : 颜色2 }', 'style 的值可以是三元表达式', '数据变，绑定的样式自动更新'],
                        outro: '点「运行看看」：点指示点，高亮会跳；点「切换库存」，库存文字在绿色和红色之间切换。class 和 style 都是属性，绑法和上一节的 src、href 一样，都是冒号加表达式。'
                    }
                ]
            }
        }
    ]
};

/* ---------- p1-3 v-on · 首页分类跳转 ---------- */
window.STUDY_SECTIONS['p1-3'] = {
    skills: [
        {
            id: 'p13-click',
            name: '@click 绑定事件 · 分类按钮高亮',
            desc: 'v-on:click 的简写；行内语句直接改 current',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['@click', 'v-on:click', 'v-on', '行内语句', 'current', 'active', '高亮', '事件绑定'],
                welcome: '导学里点分类按钮，页面上的内容跟着换。这一节开始学事件绑定：**v-on** 用来监听用户在页面上的动作，比如点击。它有个更好写的简写 @click。我们先从最简单的行内语句开始：点击按钮，直接把 current 改成对应的分类。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">首页分类跳转 · @click 绑定事件</p>',
                        '  <div class="tabs">'
                    ],
                    htmlBottom: '</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP13Demo1(); },
                steps: [
                    /* ---------- 第1步 · 数据 ---------- */
                    {
                        title: 'setup 里记住当前分类',
                        intro: '先造一个 current，记住用户点的是哪个分类。',
                        lines: [
                            { region: 'js', code: `    const current = ref('全部');`, cls: 'i2', say: 'current 记住当前选中的分类，初值「全部」，表示一开始显示全部分类。' },
                            { region: 'js', code: '    return { current };', cls: 'i2', say: 'return 出去，按钮的高亮和下面的「当前频道」才拿得到它。' }
                        ],
                        recap: ['current 存当前选中的分类', '初值「全部」', 'current 要 return'],
                        outro: '数据有了。下一步给每个分类按钮绑点击事件。'
                    },
                    /* ---------- 第2步 · @click 行内语句 ---------- */
                    {
                        title: '按钮绑定 @click：行内语句',
                        intro: '四个分类按钮，各自在 @click 里直接写一句赋值，点击就改 current。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <button :class="{ active: current === '全部' }" @click="current = '全部'">全部</button>`, cls: 'i1', ann: '@click 是 v-on:click 的简写，引号里写行内语句', say: `看第一个按钮：前面 :class 是上一节学的动态 class——current 等于「全部」时加上 active 类，按钮就高亮。后面 @click 是今天的主角：@click 是 v-on:click 的简写，完整写法是 v-on:click="current = '全部'"。引号里直接写一句赋值语句，点击时执行——这叫行内语句。点它，current 变成「全部」，这个按钮就亮起来；其他按钮的 :class 条件不成立，自动熄灭。` },
                            { region: 'tags', lang: 'html', code: `    <button :class="{ active: current === '数码' }" @click="current = '数码'">数码</button>`, cls: 'i1', say: `数码按钮同理：点击时执行 current = '数码'，高亮就切到数码。` },
                            { region: 'tags', lang: 'html', code: `    <button :class="{ active: current === '图书' }" @click="current = '图书'">图书</button>`, cls: 'i1', say: `图书：点击时执行 current = '图书'。` },
                            { region: 'tags', lang: 'html', code: `    <button :class="{ active: current === '文具' }" @click="current = '文具'">文具</button>`, cls: 'i1', say: `文具：点击时执行 current = '文具'。` }
                        ],
                        recap: ['@click 是 v-on:click 的简写', '引号里写行内语句，点击就执行', ':class 根据 current 自动高亮当前分类'],
                        outro: '按钮都会响应点击了。最后加一行显示当前频道，把效果看全。'
                    },
                    /* ---------- 第3步 · 看效果 ---------- */
                    {
                        title: '加一行当前频道，看点击效果',
                        intro: '把按钮区收个尾，下面用插值显示 current。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  </div>', say: '' },
                            { region: 'tags', lang: 'html', code: `  <!-- @click 是 v-on:click 的简写：写法不同，效果一样 -->`, say: '这句话记在代码里：v-on:click 和 @click 完全等价，@ 就是为了少打字。' },
                            { region: 'tags', lang: 'html', code: `  <p class="now">当前频道：<b>{{ current }}</b></p>`, say: '把 current 用插值显示出来。现在点哪个按钮，哪个变绿，下面「当前频道」也跟着变成对应分类——改一处数据 current，:class 和插值两处同时更新。' }
                        ],
                        recap: ['v-on:click 监听点击，@click 是它的简写', '行内语句适合只做一件小事', '数据一变，class 和插值一起更新'],
                        outro: '点「运行看看」：点「数码」，数码按钮变绿、下面显示数码；再点「图书」，又跟着换。下一节把行内赋值换成事件处理函数，还能传参数、做多件事。'
                    }
                ]
            }
        },
        {
            id: 'p13-handler',
            name: '事件处理函数与传参 · 分类跳转提示',
            desc: '函数写在 setup 并 return；@click="select(cat.name)" 带括号传参',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                highlights: ['select', 'function', 'select(cat.name)', 'cat.name', 'jumpTip', 'current', 'categories', '带括号', '不带括号', '传参', 'return'],
                welcome: '上一节点一个按钮只改一个 current，用的是行内语句。可实际业务里点一下往往要做好几件事：记住分类、更新提示、以后还要跳转。这时候就该把逻辑写成一个函数。这一节写一个 select(name) 函数，再在 @click 里调用它、把分类名传进去。还要分清带括号和不带括号的区别。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">首页分类跳转 · 事件处理函数与传参</p>',
                        '  <div class="tabs">'
                    ],
                    htmlBottom: '</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP13Demo2(); },
                steps: [
                    /* ---------- 第1步 · 数据 ---------- */
                    {
                        title: 'setup 里准备分类数组和两个数据',
                        intro: '分类写成数组，每项有 name；current 记住当前频道，jumpTip 存跳转提示。',
                        lines: [
                            { region: 'js', code: '    const categories = ref([', cls: 'i2', say: '把四个分类写成数组，每个分类是一个对象，名字放在 name 里。后面按钮的 v-for 就是按这个数组生成的。' },
                            { region: 'js', code: `      { name: '数码' },`, cls: 'i3', say: '' },
                            { region: 'js', code: `      { name: '图书' },`, cls: 'i3', say: '' },
                            { region: 'js', code: `      { name: '文具' },`, cls: 'i3', say: '' },
                            { region: 'js', code: `      { name: '零食' }`, cls: 'i3', say: '' },
                            { region: 'js', code: '    ]);', cls: 'i2', say: '' },
                            { region: 'js', code: `    const current = ref('数码');`, cls: 'i2', say: 'current 记住当前频道，先停在「数码」。' },
                            { region: 'js', code: `    const jumpTip = ref('');`, cls: 'i2', say: 'jumpTip 存跳转提示，初始空字符串。' }
                        ],
                        recap: ['categories 是分类数组，每项有 name', 'current 记住当前频道', 'jumpTip 存跳转提示，初始为空'],
                        outro: '数据齐了。下一步写点击时要执行的函数 select。'
                    },
                    /* ---------- 第2步 · 写处理函数 ---------- */
                    {
                        title: '写 select 函数：改分类 + 出提示',
                        intro: '用 function 定义一个 select(name)，把「改分类」和「出提示」两件事都放进去。',
                        lines: [
                            { region: 'js', code: '    function select(name) {', cls: 'i2', ann: 'name 是点击时传进来的分类名', say: '用 function 定义一个事件处理函数 select，它接收一个参数 name——也就是被点击的那个分类名。' },
                            { region: 'js', code: '      current.value = name;', cls: 'i3', say: '第一件事：把当前频道改成传进来的分类。current 是 ref，在 JS 里要写 .value。' },
                            { region: 'js', code: `      jumpTip.value = '正在前往：' + name + ' 频道';`, cls: 'i3', say: '第二件事：拼一句跳转提示。「正在前往：」加 name 再加「频道」，name 是数码，拼出来就是「正在前往：数码 频道」。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' }
                        ],
                        recap: ['事件处理函数写成 function select(name) { ... }', '参数 name 是模板里传进来的', 'ref 在 JS 里要用 .value 读写'],
                        outro: '函数写好了，但还没交出去。下一步在模板里调用它，把它和按钮接上。'
                    },
                    /* ---------- 第3步 · 模板调用 + return ---------- */
                    {
                        title: '模板：@click 调用并传参',
                        intro: '按钮用 @click="select(cat.name)" 调用函数、把分类名传进去；最后把 select 也 return 出去。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <button v-for="cat in categories" :key="cat.name" :class="{ active: current === cat.name }" @click="select(cat.name)">{{ cat.name }}</button>`, cls: 'i1', ann: '带括号 = 点击时调用 select，并把 cat.name 作为参数传进去', say: '按钮用 v-for 按 categories 生成（v-for 下一章会细讲，这里先照着用）。重点看 @click="select(cat.name)"：select 后面带括号，意思是点击时调用 select 这个函数，并把当前这一项的 cat.name 当作参数传进去。' },
                            { region: 'tags', lang: 'html', code: '  </div>', say: '' },
                            { region: 'tags', lang: 'html', code: `  <p class="now">当前频道：<b>{{ current }}</b></p>`, say: '把 current 显示出来，点按钮就能看到当前频道切换。' },
                            { region: 'tags', lang: 'html', code: `  <p class="jump-tip">{{ jumpTip }}</p>`, say: '把 jumpTip 也显示出来。点一个分类，这句提示就会出现或更新。' },
                            { region: 'js', code: '    return { categories, current, jumpTip, select };', cls: 'i2', ann: '函数和普通数据一样，也要 return，模板才用得上', say: '函数也要 return，和普通数据一样写进对象里。没 return select，模板里的 @click 就找不到这个函数。' }
                        ],
                        recap: ['函数要 return，模板才能调用', '@click="select(cat.name)" 带括号调用并传参', '不带括号是直接把函数交给事件，拿不到指定的分类名'],
                        outro: '重点区分两种写法：写成 @click="select" 不带括号，Vue 会在点击时调用 select，但传进去的是事件对象，name 不是你想要的分类名；写成 @click="select(cat.name)" 带括号，才会先算出 cat.name 再传进去。点「运行看看」：点「图书」，按钮高亮切过去，提示变成「正在前往：图书 频道」。'
                    }
                ]
            }
        }
    ]
};

/* 项目二 · v-for（p2-1） */
function buildP21Demo1() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">商品列表 · v-for 基本写法</p>',
        '  <div class="list">',
        '    <div class="item" v-for="item in goods">',
        '      <span class="name">{{ item.name }}</span>',
        '      <span class="price">￥{{ item.price }}</span>',
        '    </div>',
        '  </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const goods = ref([',
        `      { id: 1, name: '保温杯', price: 59 },`,
        `      { id: 2, name: '帆布包', price: 39 },`,
        `      { id: 3, name: '错题本', price: 12.5 }`,
        '    ]);',
        '    return { goods };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 商品列表', body, script);
}

function buildP21Demo2() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">商品列表 · index、key 与列表更新</p>',
        '  <div class="list">',
        `    <div class="item" v-for="(item, index) in goods" :key="item.id">`,
        '      <span class="no">{{ index + 1 }}</span>',
        '      <span class="name">{{ item.name }}</span>',
        '      <span class="price">￥{{ item.price }}</span>',
        '    </div>',
        '  </div>',
        `  <button class="btn" @click="addGood">上架新商品</button>`
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const goods = ref([',
        `      { id: 1, name: '保温杯', price: 59 },`,
        `      { id: 2, name: '帆布包', price: 39 },`,
        `      { id: 3, name: '错题本', price: 12.5 }`,
        '    ]);',
        '    function addGood() {',
        '      const id = goods.value.length + 1;',
        `      goods.value.push({ id: id, name: '新品上架', price: 29 });`,
        '    }',
        '    return { goods, addGood };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 商品列表', body, script);
}

/* 项目二 · v-if / v-else（p2-2） */
function buildP22Demo1() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">商品在售状态 · v-if / v-else</p>',
        '  <div class="card">',
        `    <p class="pname">限量帆布包</p>`,
        `    <p class="stock">库存：{{ stock }} 件</p>`,
        `    <button v-if="stock > 0" class="btn" @click="stock = stock - 1">在售 · 购买一件</button>`,
        `    <span v-else class="soldout">已售罄</span>`,
        `    <button class="btn ghost" @click="stock = 3">补货 3 件</button>`,
        '  </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const stock = ref(0);',
        '    return { stock };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 在售状态', body, script);
}

function buildP22Demo2() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">商品在售状态 · v-else-if 与 v-show</p>',
        '  <div class="card">',
        `    <p class="pname">限量帆布包</p>`,
        `    <p class="stock">库存：{{ stock }} 件</p>`,
        `    <p v-if="stock > 10" class="tag ok">库存充足</p>`,
        `    <p v-else-if="stock > 0" class="tag warn">仅剩少量</p>`,
        `    <p v-else class="tag bad">已售罄</p>`,
        `    <button v-show="stock > 0" class="btn" @click="stock = stock - 1">立即购买</button>`,
        '    <div class="ops">',
        `      <button class="btn ghost" @click="stock = 15">充足 15</button>`,
        `      <button class="btn ghost" @click="stock = 5">少量 5</button>`,
        `      <button class="btn ghost" @click="stock = 0">售罄 0</button>`,
        '    </div>',
        '  </div>',
        `  <p class="hint">打开浏览器 F12 的 Elements：库存为 0 时，v-show 的「立即购买」按钮还在 DOM 里，只是多了 display: none；v-if 的状态标签则是真正在 DOM 里替换。</p>`
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const stock = ref(15);',
        '    return { stock };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 在售状态', body, script);
}

/* 项目二 · v-model（p2-3） */
function buildP23Demo1() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">搜索与分类筛选 · v-model 双向绑定</p>',
        '  <div class="card">',
        '    <input v-model="keyword" placeholder="搜索商品名称" />',
        `    <p class="echo">关键词：<b>{{ keyword }}</b></p>`,
        '    <select v-model="category">',
        `      <option value="全部">全部分类</option>`,
        `      <option value="数码">数码</option>`,
        `      <option value="图书">图书</option>`,
        `      <option value="文具">文具</option>`,
        '    </select>',
        `    <p class="echo">分类：<b>{{ category }}</b></p>`,
        '  </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        `    const keyword = ref('');`,
        `    const category = ref('全部');`,
        '    return { keyword, category };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · v-model', body, script);
}

function buildP23Demo2() {
    const body = [
        '  <h1>🛒 淘学集市</h1>',
        '  <p class="sub">搜索与分类筛选 · 组合过滤</p>',
        '  <div class="card">',
        '    <input v-model="keyword" placeholder="搜索商品名称" />',
        '    <select v-model="category">',
        `      <option value="全部">全部分类</option>`,
        `      <option value="数码">数码</option>`,
        `      <option value="图书">图书</option>`,
        `      <option value="文具">文具</option>`,
        '    </select>',
        '    <div class="list">',
        `      <div class="item" v-for="item in filterGoods()" :key="item.id">`,
        '        <span class="name">{{ item.name }}</span>',
        `        <span class="cat">{{ item.category }}</span>`,
        '        <span class="price">￥{{ item.price }}</span>',
        '      </div>',
        '    </div>',
        `    <p v-if="filterGoods().length === 0" class="empty">没有找到符合条件的商品</p>`,
        '  </div>'
    ].join('\n');
    const script = [
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const goods = ref([',
        `      { id: 1, name: '蓝牙耳机', category: '数码', price: 129 },`,
        `      { id: 2, name: '机械键盘', category: '数码', price: 199 },`,
        `      { id: 3, name: '错题本', category: '文具', price: 12.5 },`,
        `      { id: 4, name: '中性笔', category: '文具', price: 3 },`,
        `      { id: 5, name: 'Vue 入门书', category: '图书', price: 45 },`,
        `      { id: 6, name: '帆布包', category: '文具', price: 39 }`,
        '    ]);',
        `    const keyword = ref('');`,
        `    const category = ref('全部');`,
        '    function filterGoods() {',
        '      const list = [];',
        '      for (let i = 0; i < goods.value.length; i++) {',
        '        const item = goods.value[i];',
        '        const matchKeyword = item.name.indexOf(keyword.value) >= 0;',
        `        const matchCategory = category.value === '全部' || item.category === category.value;`,
        '        if (matchKeyword && matchCategory) {',
        '          list.push(item);',
        '        }',
        '      }',
        '      return list;',
        '    }',
        '    return { keyword, category, filterGoods };',
        '  }',
        '}).mount("#app");'
    ].join('\n');
    return taoxuePage('淘学集市 · 搜索与筛选', body, script);
}

/* ---------- p2-1 v-for · 商品列表渲染 ---------- */
window.STUDY_SECTIONS['p2-1'] = {
    skills: [
        {
            id: 'p21-basic',
            name: 'v-for 基本写法 · 渲染商品列表',
            desc: 'goods 数组 → 一行 v-for 生成一列商品卡',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['v-for', 'item in goods', 'item.name', 'item.price', 'goods', '商品卡', 'return'],
                welcome: '导学里商品卡一件一件手写，商品一多就写不完。这一节学 **v-for**：数组里有几项，就自动生成几个元素。我们拿 setup 里的 goods 数组来试，一个商品卡标签写一次，商品列表自己长出来。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">商品列表 · v-for 基本写法</p>',
                        '  <div class="list">'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP21Demo1(); },
                runAfterStep: 1,
                steps: [
                    /* ---------- 第1步 · 商品数组 ---------- */
                    {
                        title: 'setup 里准备商品数组',
                        intro: '商品列表的数据来自一个数组，每件商品有 id、名字和价格。',
                        lines: [
                            { region: 'js', code: '    const goods = ref([', cls: 'i2', say: '商品列表用一个 ref 数组来存。数组里每一项是一个对象，代表一件商品。' },
                            { region: 'js', code: `      { id: 1, name: '保温杯', price: 59 },`, cls: 'i3', say: '第一件：保温杯 59 元。id 是商品的唯一编号，后面会用到。' },
                            { region: 'js', code: `      { id: 2, name: '帆布包', price: 39 },`, cls: 'i3', say: '第二件：帆布包 39 元。' },
                            { region: 'js', code: `      { id: 3, name: '错题本', price: 12.5 }`, cls: 'i3', say: '第三件：错题本 12.5 元。' },
                            { region: 'js', code: '    ]);', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { goods };', cls: 'i2', say: '数组要 return 出去，模板里的 v-for 才拿得到它。' }
                        ],
                        recap: ['goods 是 ref 数组，每项是商品对象', '每件商品有 id / name / price', 'goods 要 return'],
                        outro: '数据备好了。下一步用 v-for 让数组里的每一件商品自动变成一个商品卡，不用手写三遍。'
                    },
                    /* ---------- 第2步 · v-for 渲染 ---------- */
                    {
                        title: 'v-for：一个标签生成一列商品卡',
                        intro: '在商品卡外层写 v-for="item in goods"，数组有几项就生成几个卡片。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <div class="item" v-for="item in goods">`, cls: 'i1', ann: 'v-for="item in goods"：把 goods 的每一项依次取出来，叫 item', say: 'v-for="item in goods" 的意思是：把 goods 里的每一项依次取出来，临时起名叫 item；数组有几项，这个 div 就重复生成几次。不用手写三遍商品卡。' },
                            { region: 'tags', lang: 'html', code: `      <span class="name">{{ item.name }}</span>`, cls: 'i2', say: '在循环体里，用 item.xxx 取当前这一项的字段。item.name 就是这件商品的名字。' },
                            { region: 'tags', lang: 'html', code: `      <span class="price">￥{{ item.price }}</span>`, cls: 'i2', say: 'item.price 是这件商品的价格，前面加 ￥ 显示。' },
                            { region: 'tags', lang: 'html', code: '    </div>', cls: 'i1', say: '' }
                        ],
                        recap: ['v-for="item in goods" 按数组逐项生成元素', '循环变量 item 代表当前这一项', '在循环体里用 item.name、item.price 取值'],
                        outro: '点「运行看看」：数组里 3 件商品生成了 3 行商品卡。以后往 goods 里加一项，页面就自动多一行，模板一行都不用改。'
                    }
                ]
            }
        },
        {
            id: 'p21-index-key',
            name: 'index、key 与列表更新 · 上架新商品',
            desc: 'v-for 同时拿下标、绑定 key；push 新商品让列表自动更新',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['v-for', '(item, index)', 'index', ':key', 'key', 'item.id', 'index + 1', 'push', 'addGood', 'return'],
                welcome: '上一节用 v-for 把商品列出来了。这一节往前走两步：既要显示序号，又要在点按钮时往列表里加一件新商品。这里会碰到 v-for 的两个好搭档：index 和 key。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">商品列表 · index、key 与列表更新</p>',
                        '  <div class="list">'
                    ],
                    htmlBottom: '</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {',
                        '    const goods = ref([',
                        `      { id: 1, name: '保温杯', price: 59 },`,
                        `      { id: 2, name: '帆布包', price: 39 },`,
                        `      { id: 3, name: '错题本', price: 12.5 }`,
                        '    ]);'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP21Demo2(); },
                steps: [
                    /* ---------- 第1步 · index 与 key ---------- */
                    {
                        title: 'v-for 同时拿序号和 key',
                        intro: '在 v-for 里加上 (item, index) 拿到下标，再加 :key="item.id"，下面放一个上架按钮。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <div class="item" v-for="(item, index) in goods" :key="item.id">`, cls: 'i1', ann: 'v-for="(item, index) in goods"：同时拿项和下标；:key 给每项一个身份', say: '在 v-for 里加一对括号，就能同时拿到两项：item 是当前商品，index 是它的下标（从 0 开始）。后面再加 :key="item.id"——key 是这一项的身份，等会儿专门说它。' },
                            { region: 'tags', lang: 'html', code: `      <span class="no">{{ index + 1 }}</span>`, cls: 'i2', say: '下标从 0 开始，给人看的序号要从 1 开始，所以显示 index + 1。' },
                            { region: 'tags', lang: 'html', code: `      <span class="name">{{ item.name }}</span>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: `      <span class="price">￥{{ item.price }}</span>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: '    </div>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: '  </div>', say: '' },
                            { region: 'tags', lang: 'html', code: `  <button class="btn" @click="addGood">上架新商品</button>`, say: '列表下面放一个「上架新商品」按钮：点击时调用 addGood，往数组里 push 一项。addGood 下一步写。' }
                        ],
                        recap: ['v-for="(item, index) in goods" 同时拿到项和下标', 'index 从 0 开始，显示序号用 index + 1', ':key 给每一项一个唯一身份'],
                        outro: '模板里已经给每件商品排好序了。可按钮点下去还不会动——addGood 还没写。'
                    },
                    /* ---------- 第2步 · push 新商品 ---------- */
                    {
                        title: '写 addGood：往数组里 push',
                        intro: '点击按钮时，算出新 id，用 push 把新商品加到数组末尾。',
                        lines: [
                            { region: 'js', code: '    function addGood() {', cls: 'i2', say: '写一个函数：每次点击，往 goods 数组末尾加一件新商品。' },
                            { region: 'js', code: '      const id = goods.value.length + 1;', cls: 'i3', say: '先算一个不会重复的 id：当前数组长度加 1。goods 是 ref，在 JS 里要写 .value 才能拿到数组。' },
                            { region: 'js', code: `      goods.value.push({ id: id, name: '新品上架', price: 29 });`, cls: 'i3', say: '用 push 把新商品对象追加到数组末尾。数组一变，Vue 会自动重新渲染列表——页面上就多出一行，序号也接着排上。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' },
                            { region: 'js', code: '    return { goods, addGood };', cls: 'i2', say: '把 addGood 也 return 出去，模板里的 @click 才找得到它；goods 也要一起 return。' }
                        ],
                        recap: ['数组在 ref 里，push 要写 goods.value.push', '数组一变，v-for 列表自动更新', '事件处理函数也要 return'],
                        outro: '函数有了，按钮点下去就会往数组里加一项。最后说说那个 :key 到底干嘛用的。'
                    },
                    /* ---------- 第3步 · key 的作用 ---------- */
                    {
                        title: '为什么要有 key',
                        intro: 'key 是列表项的身份证，要用唯一且稳定的值。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '  <!-- :key 给每一项一个稳定身份：列表增删时 Vue 靠它认出谁是谁 -->', say: 'key 是列表项的身份证，要用唯一且稳定的值，比如商品的 id。为什么不能随便写？如果 key 用 index，列表前面插入或删除一项，后面每一项的下标都变了，Vue 会以为「人换了」，可能把内容错配；用 item.id 就稳定，新上架那项是一个新 id，前面几项 key 没变，Vue 直接复用原来的元素，只新增最后一行。所以 v-for 里习惯都写上 :key="item.id"。' }
                        ],
                        recap: ['key 必须唯一、稳定，优先用数据里的 id', '用 index 当 key，插入删除时容易错位', 'key 对了，列表更新只动变化的那几项'],
                        outro: '点「运行看看」：点一次「上架新商品」，列表末尾多一行「新品上架」，序号接着 4、5 往下排。前面几项原地不动——这就是 key 帮 Vue 认清身份的结果。'
                    }
                ]
            }
        }
    ]
};

/* ---------- p2-2 v-if / v-else · 商品在售状态 ---------- */
window.STUDY_SECTIONS['p2-2'] = {
    skills: [
        {
            id: 'p22-if-else',
            name: 'v-if 与 v-else · 在售状态切换',
            desc: '库存大于 0 显示在售按钮，否则显示已售罄标签',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['v-if', 'v-else', 'stock', '紧挨', '紧邻', '在售', '已售罄', '渲染', 'return'],
                welcome: '导学里你已经看到：商品有货和售罄，页面上显示的东西不一样。这一节学 **v-if** 和 **v-else**：条件成立显示一块，不成立显示另一块。还要记住一条硬规矩：v-else 必须紧挨着 v-if。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">商品在售状态 · v-if / v-else</p>',
                        '  <div class="card">',
                        '    <p class="pname">限量帆布包</p>',
                        '    <p class="stock">库存：{{ stock }} 件</p>'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP22Demo1(); },
                steps: [
                    /* ---------- 第1步 · 库存 ---------- */
                    {
                        title: 'setup 里准备库存',
                        intro: '库存 stock 初始给 0，先看售罄状态。',
                        lines: [
                            { region: 'js', code: '    const stock = ref(0);', cls: 'i2', say: '库存 stock 先用 ref 包一个 0——一打开页面就是售罄状态，正好先看到 v-else 的效果。' },
                            { region: 'js', code: '    return { stock };', cls: 'i2', say: 'return 出去，模板里的判断和插值才读得到它。' }
                        ],
                        recap: ['库存 stock 用 ref 存，初值 0', 'stock 要 return'],
                        outro: '库存有了，初始是 0。下一步用 v-if / v-else 让页面根据库存显示不同内容。'
                    },
                    /* ---------- 第2步 · v-if / v-else ---------- */
                    {
                        title: 'v-if 与 v-else：二选一',
                        intro: '库存大于 0 显示在售按钮，否则显示已售罄标签。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <button v-if="stock > 0" class="btn" @click="stock = stock - 1">在售 · 购买一件</button>`, cls: 'i1', ann: 'v-if 后面写条件：成立才渲染这个按钮', say: '库存大于 0 时，显示在售按钮：v-if 后面跟条件表达式 stock > 0，条件成立这个按钮才真正渲染到页面上。顺手给按钮绑了 @click，点一下库存减 1，方便看状态切换。' },
                            { region: 'tags', lang: 'html', code: `    <span v-else class="soldout">已售罄</span>`, cls: 'i1', ann: 'v-else 必须紧挨着 v-if，中间不能插别的元素', say: 'v-else 没有条件，意思是「上面那个不成立，就显示我」。重点：**v-else 必须紧挨着 v-if 的元素**，中间不能插别的标签或文字，不然 Vue 不知道它跟谁是一对，会报错。' }
                        ],
                        recap: ['v-if 条件成立才渲染元素', 'v-else 表示否则，必须紧跟在 v-if 后面', '两者是互斥的，同一时间只出现一个'],
                        outro: '初始库存 0，所以现在页面上只有「已售罄」。下一步加个补货按钮，看两种状态怎么来回切。'
                    },
                    /* ---------- 第3步 · 切换状态 ---------- */
                    {
                        title: '补货按钮：看元素进出页面',
                        intro: '加一个按钮把库存改回 3，再点购买把库存减到 0。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <button class="btn ghost" @click="stock = 3">补货 3 件</button>`, cls: 'i1', say: '加一个补货按钮，点击把 stock 改成 3。库存一变，v-if 重新判断：条件成立，在售按钮出现，已售罄消失；点「在售」把库存买到 0，又自动切回已售罄。注意 v-if 是真正把元素加进来、移出去，页面 DOM 里只会留其中一个。' }
                        ],
                        recap: ['数据变化，v-if / v-else 自动重新判断', '同一时间只渲染其中一个元素', 'v-if 会真正插入或移除元素'],
                        outro: '点「运行看看」：初始显示已售罄；点「补货 3 件」出现「在售」按钮；点三次「购买一件」，库存变 0，又变回已售罄。'
                    }
                ]
            }
        },
        {
            id: 'p22-elseif-show',
            name: 'v-else-if 多分支与 v-show · 库存状态',
            desc: '库存充足 / 仅剩少量 / 已售罄三分支；v-show 只切 display',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                highlights: ['v-else-if', 'v-else', 'v-show', 'display', 'DOM', 'stock', '库存充足', '仅剩少量', '已售罄'],
                welcome: '上一节是「有货 / 售罄」二选一。实际库存常常有三种情况：充足、仅剩少量、已售罄。这一节用 v-else-if 把多个条件串起来；再认识 v-show，看看它和 v-if 在 DOM 上的区别。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">商品在售状态 · v-else-if 与 v-show</p>',
                        '  <div class="card">',
                        '    <p class="pname">限量帆布包</p>',
                        '    <p class="stock">库存：{{ stock }} 件</p>'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP22Demo2(); },
                steps: [
                    /* ---------- 第1步 · 库存 ---------- */
                    {
                        title: 'setup 里准备库存',
                        intro: '这次库存给 15，先看库存充足的状态。',
                        lines: [
                            { region: 'js', code: '    const stock = ref(15);', cls: 'i2', say: '这次库存给 15，页面一打开就是「库存充足」，等会儿用按钮切到 5 和 0，三种状态都能看到。' },
                            { region: 'js', code: '    return { stock };', cls: 'i2', say: 'return 出去，模板里的判断和插值都读它。' }
                        ],
                        recap: ['stock 初始给 15', 'stock 要 return'],
                        outro: '库存有了。下一步用 v-else-if 写三层判断。'
                    },
                    /* ---------- 第2步 · v-else-if ---------- */
                    {
                        title: 'v-else-if：接着上一个条件往下判断',
                        intro: '库存大于 10 充足；1 到 10 仅剩少量；等于 0 已售罄。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <p v-if="stock > 10" class="tag ok">库存充足</p>`, cls: 'i1', say: '第一层：库存大于 10，显示「库存充足」。' },
                            { region: 'tags', lang: 'html', code: `    <p v-else-if="stock > 0" class="tag warn">仅剩少量</p>`, cls: 'i1', ann: 'v-else-if：上面的不成立，再判断这个条件', say: '第二层：v-else-if，表示「上面的不成立，再判断这个条件」。stock 不大于 10 但大于 0，也就是 1 到 10，显示「仅剩少量」。' },
                            { region: 'tags', lang: 'html', code: `    <p v-else class="tag bad">已售罄</p>`, cls: 'i1', say: '最后一层：前面都不成立，也就是库存为 0，显示「已售罄」。这几个分支从上往下依次判断，只要有一个成立，下面的就不再看了；v-else-if、v-else 都要紧跟着前一个分支。' }
                        ],
                        recap: ['v-if → v-else-if → v-else 从上往下判断', '只显示第一个成立的分支', 'v-else-if / v-else 必须紧挨在前一个分支后面'],
                        outro: '三种状态能按库存显示了，但还不会动。下一步加一个 v-show 的按钮做对比，再把切换库存的按钮补上。'
                    },
                    /* ---------- 第3步 · v-show + 切换 ---------- */
                    {
                        title: 'v-show 对比 + 切换库存',
                        intro: '购买按钮用 v-show 绑定 stock > 0；再放三个按钮切换库存。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <button v-show="stock > 0" class="btn" @click="stock = stock - 1">立即购买</button>`, cls: 'i1', ann: 'v-show 只切换 display: none，元素一直在 DOM 里', say: '这个按钮用 v-show 绑定 stock > 0。v-show 跟 v-if 不一样：元素一直留在页面里，条件不成立时只是给它加上 display: none 藏起来。你按 F12 打开 Elements 看，库存为 0 时这个按钮还在，只是被隐藏了。' },
                            { region: 'tags', lang: 'html', code: '    <div class="ops">', cls: 'i1', say: '最后放三个切换按钮：把库存分别改成 15、5、0，三种状态和 v-show 的显隐都能一次看全。' },
                            { region: 'tags', lang: 'html', code: `      <button class="btn ghost" @click="stock = 15">充足 15</button>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: `      <button class="btn ghost" @click="stock = 5">少量 5</button>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: `      <button class="btn ghost" @click="stock = 0">售罄 0</button>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: '    </div>', cls: 'i1', say: '' }
                        ],
                        recap: ['v-else-if 做多分支判断', 'v-show 只切 display，元素仍在 DOM 里', 'v-if 会真正添加/移除元素'],
                        outro: '点「运行看看」：点「少量 5」，标签变成「仅剩少量」；点「售罄 0」，标签变成「已售罄」，「立即购买」按钮看不见了——但 F12 里它还在 DOM 里，只是 display: none。这就是 v-show 和 v-if 的最大区别。'
                    }
                ]
            }
        }
    ]
};

/* ---------- p2-3 v-model · 搜索与分类筛选 ---------- */
window.STUDY_SECTIONS['p2-3'] = {
    skills: [
        {
            id: 'p23-model',
            name: 'v-model 双向绑定 · 输入框与下拉框',
            desc: 'input / select 用 v-model 绑定数据，两边同步更新',
            level: '重点',
            script: {
                fileTitle: 'index.html',
                highlights: ['v-model', 'keyword', 'category', '双向', '绑定值', '监听输入', 'input', 'select', 'return'],
                welcome: '导学里输入关键词、选分类，页面要马上跟着变。这一节学 **v-model**：它把「把值显示到输入框」和「监听输入改数据」两件事合成一条指令，输入框和下拉框都能用。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">搜索与分类筛选 · v-model 双向绑定</p>',
                        '  <div class="card">'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP23Demo1(); },
                steps: [
                    /* ---------- 第1步 · 数据 ---------- */
                    {
                        title: 'setup 里准备两个绑定值',
                        intro: 'keyword 存关键词，category 存分类，都用 ref 造出来。',
                        lines: [
                            { region: 'js', code: `    const keyword = ref('');`, cls: 'i2', say: 'keyword 存搜索关键词，初始空字符串——还没输入。' },
                            { region: 'js', code: `    const category = ref('全部');`, cls: 'i2', say: 'category 存选中的分类，初始「全部」，表示不限制分类。' },
                            { region: 'js', code: '    return { keyword, category };', cls: 'i2', say: '两个都 return 出去，输入框、下拉框和下面的显示都要用。' }
                        ],
                        recap: ['keyword 存关键词，初始空字符串', 'category 存分类，初始「全部」', '两个都要 return'],
                        outro: '数据准备好了。下一步给输入框绑 v-model。'
                    },
                    /* ---------- 第2步 · input ---------- */
                    {
                        title: 'input 用 v-model 双向绑定',
                        intro: '输入框绑 keyword，下面用插值把 keyword 显示出来。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <input v-model="keyword" placeholder="搜索商品名称" />`, cls: 'i1', ann: 'v-model="keyword"：输入框的值和 keyword 双向同步', say: '搜索框用 v-model 绑到 keyword。v-model 看起来像一条指令，其实是「绑定值 + 监听输入」的合成写法：一方面把 keyword 的值显示到输入框里，另一方面监听输入事件，用户一打字就把 keyword 改掉。两个方向都通，所以叫**双向绑定**。' },
                            { region: 'tags', lang: 'html', code: `    <p class="echo">关键词：<b>{{ keyword }}</b></p>`, cls: 'i1', say: '用插值把 keyword 显示出来。你在输入框里打字，下面这行立刻跟着变，不用写任何事件函数——这就是 v-model 帮你做的事：等价于给输入框绑上值，再监听输入事件手动改 keyword。' }
                        ],
                        recap: ['v-model="keyword" 把输入框和数据绑在一起', '输入 → 数据自动更新；数据 → 输入框自动更新', 'v-model = 绑定值 + 监听输入的合成写法'],
                        outro: '输入框双向通了。下拉框也一样，下一步用 v-model 绑分类。'
                    },
                    /* ---------- 第3步 · select ---------- */
                    {
                        title: 'select 用 v-model 绑定分类',
                        intro: '下拉框绑 category，选中的 option 的 value 会写进 category。',
                        lines: [
                            { region: 'tags', lang: 'html', code: `    <select v-model="category">`, cls: 'i1', say: '下拉框同样用 v-model，绑到 category。用户选了哪一项，这一项的 value 就会写进 category。' },
                            { region: 'tags', lang: 'html', code: `      <option value="全部">全部分类</option>`, cls: 'i2', say: '每个 option 的 value 是选中时要写进 category 的值；「全部」表示不筛选分类。' },
                            { region: 'tags', lang: 'html', code: `      <option value="数码">数码</option>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: `      <option value="图书">图书</option>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: `      <option value="文具">文具</option>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: '    </select>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: `    <p class="echo">分类：<b>{{ category }}</b></p>`, cls: 'i1', say: '同样把 category 显示出来。切换下拉框，这一行立刻跟着变；反过来 category 的值变了，下拉框也会自动选中对应的项。' }
                        ],
                        recap: ['select 也用 v-model 绑定选中的值', 'option 的 value 决定选中时写进数据的内容', '下拉框和 category 双向同步'],
                        outro: '点「运行看看」：在搜索框里打字，下面关键词同步显示；切换下拉框，分类同步显示。v-model 把绑值和听输入两步合成了一步，下一节就用它做真正的搜索和分类筛选。'
                    }
                ]
            }
        },
        {
            id: 'p23-filter',
            name: '搜索与分类筛选联动 · 组合过滤',
            desc: '普通 for 循环按关键词 + 分类筛商品，空结果给提示',
            level: '难点',
            script: {
                fileTitle: 'index.html',
                highlights: ['v-model', 'filterGoods', 'filterGoods()', 'for', 'indexOf', 'keyword', 'category', 'v-for', 'v-if', 'return', '空结果'],
                welcome: '单独输入关键词、单独选分类都会了。这一节把两个条件合起来用：写一个 filterGoods 函数，按关键词和分类一起过滤商品；模板里用 v-for 渲染函数返回的数组，一件都没筛出来时用 v-if 显示提示。',
                skeleton: {
                    htmlTop: [
                        '<div id="app">',
                        '  <h1>🛒 淘学集市</h1>',
                        '  <p class="sub">搜索与分类筛选 · 组合过滤</p>',
                        '  <div class="card">'
                    ],
                    htmlBottom: '  </div>\n</div>',
                    jsTop: [
                        '<script src="vue.global.js"></script>',
                        '<script>',
                        'const { createApp, ref } = Vue;',
                        'createApp({',
                        '  setup() {',
                        '    const goods = ref([',
                        `      { id: 1, name: '蓝牙耳机', category: '数码', price: 129 },`,
                        `      { id: 2, name: '机械键盘', category: '数码', price: 199 },`,
                        `      { id: 3, name: '错题本', category: '文具', price: 12.5 },`,
                        `      { id: 4, name: '中性笔', category: '文具', price: 3 },`,
                        `      { id: 5, name: 'Vue 入门书', category: '图书', price: 45 },`,
                        `      { id: 6, name: '帆布包', category: '文具', price: 39 }`,
                        '    ]);'
                    ],
                    jsBottom: '  }\n}).mount("#app");\n</script>'
                },
                buildDemo: function () { return buildP23Demo2(); },
                steps: [
                    /* ---------- 第1步 · 条件绑定 ---------- */
                    {
                        title: '把搜索条件绑到输入框和下拉框',
                        intro: 'keyword 和 category 两个数据用 v-model 绑到输入框和下拉框上。',
                        lines: [
                            { region: 'js', code: `    const keyword = ref('');`, cls: 'i2', say: 'keyword 存用户输入的关键词，初始空字符串；空字符串表示不按关键词过滤。' },
                            { region: 'js', code: `    const category = ref('全部');`, cls: 'i2', say: 'category 存选中的分类，初始「全部」，表示不限制分类。' },
                            { region: 'tags', lang: 'html', code: `    <input v-model="keyword" placeholder="搜索商品名称" />`, cls: 'i1', say: '搜索框用 v-model 绑 keyword，用户输入的字会自动写进 keyword。' },
                            { region: 'tags', lang: 'html', code: `    <select v-model="category">`, cls: 'i1', say: '下拉框用 v-model 绑 category，选中项的 value 会自动写进 category。' },
                            { region: 'tags', lang: 'html', code: `      <option value="全部">全部分类</option>`, cls: 'i2', say: 'option 的 value 会写进 category；「全部」表示不筛选分类。' },
                            { region: 'tags', lang: 'html', code: `      <option value="数码">数码</option>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: `      <option value="图书">图书</option>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: `      <option value="文具">文具</option>`, cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: '    </select>', cls: 'i1', say: '' }
                        ],
                        recap: ['keyword、category 两个条件用 v-model 绑定', '输入框和下拉框的值会实时写进数据', '「全部」和空关键词都表示不限'],
                        outro: '输入条件有了，商品数据也已经在骨架里备好。下一步写过滤函数：按关键词和分类的组合把商品筛出来。'
                    },
                    /* ---------- 第2步 · filterGoods ---------- */
                    {
                        title: '写 filterGoods：组合过滤',
                        intro: '用普通 for 循环逐个检查商品，关键词和分类都匹配才放进结果数组。',
                        lines: [
                            { region: 'js', code: '    function filterGoods() {', cls: 'i2', say: '写一个函数 filterGoods：根据当前的 keyword 和 category，把符合条件的商品挑出来，返回一个新数组。' },
                            { region: 'js', code: '      const list = [];', cls: 'i3', say: '先准备一个空数组 list，用来装筛选结果。' },
                            { region: 'js', code: '      for (let i = 0; i < goods.value.length; i++) {', cls: 'i3', say: '用普通 for 循环，一件一件检查 goods 里的商品。goods 是 ref，在 JS 里要用 goods.value 拿数组。' },
                            { region: 'js', code: '        const item = goods.value[i];', cls: 'i4', say: '把当前这一项取出来，起名叫 item。' },
                            { region: 'js', code: '        const matchKeyword = item.name.indexOf(keyword.value) >= 0;', cls: 'i4', ann: 'indexOf 找不到返回 -1；>= 0 说明名字里包含关键词', say: '检查关键词：indexOf 查找关键词在商品名里出现的位置，找不到返回 -1，大于等于 0 说明名字里包含关键词。关键词是空字符串时，任何名字都包含空字符串，所以这一条自动成立。keyword 是 ref，要写 keyword.value。' },
                            { region: 'js', code: `        const matchCategory = category.value === '全部' || item.category === category.value;`, cls: 'i4', say: '检查分类：选的是「全部」就直接放行，否则要求商品的 category 和选中的分类一样。中间用 || 连接——两个条件满足一个就行。' },
                            { region: 'js', code: '        if (matchKeyword && matchCategory) {', cls: 'i4', say: '关键词匹配而且分类也匹配（用 && 连接），两个条件都满足才要。' },
                            { region: 'js', code: '          list.push(item);', cls: 'i4', say: '把这一项放进结果数组。' },
                            { region: 'js', code: '        }', cls: 'i4', say: '' },
                            { region: 'js', code: '      }', cls: 'i3', say: '' },
                            { region: 'js', code: '      return list;', cls: 'i3', say: '循环结束，把装好的结果数组返回出去。' },
                            { region: 'js', code: '    }', cls: 'i2', say: '' }
                        ],
                        recap: ['用普通 for 循环逐个检查商品', '关键词用 indexOf 判断名字包不包含', '分类是「全部」就放行，否则要求相等', '两个条件用 && 组合，满足才 push'],
                        outro: '过滤函数写好了。最后回到模板：用 v-for 把函数返回的数组渲染出来，空结果给一句提示。'
                    },
                    /* ---------- 第3步 · 模板渲染与空结果 ---------- */
                    {
                        title: '模板：v-for 调用过滤函数，空结果给提示',
                        intro: 'v-for 的数据源直接写 filterGoods()；一件都没筛出来时用 v-if 显示提示。',
                        lines: [
                            { region: 'tags', lang: 'html', code: '    <div class="list">', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: `      <div class="item" v-for="item in filterGoods()" :key="item.id">`, cls: 'i2', ann: 'v-for 的数据源写 filterGoods()：函数返回什么数组，就循环渲染什么', say: 'v-for 的数据源不一定是现成数组，写成 filterGoods() 也行——函数返回筛选后的数组，有几项就渲染几行。注意有括号，是在调用函数。输入关键词或切换分类，函数重新执行，列表跟着更新。' },
                            { region: 'tags', lang: 'html', code: `        <span class="name">{{ item.name }}</span>`, cls: 'i3', say: '' },
                            { region: 'tags', lang: 'html', code: `        <span class="cat">{{ item.category }}</span>`, cls: 'i3', say: '' },
                            { region: 'tags', lang: 'html', code: `        <span class="price">￥{{ item.price }}</span>`, cls: 'i3', say: '' },
                            { region: 'tags', lang: 'html', code: '      </div>', cls: 'i2', say: '' },
                            { region: 'tags', lang: 'html', code: '    </div>', cls: 'i1', say: '' },
                            { region: 'tags', lang: 'html', code: `    <p v-if="filterGoods().length === 0" class="empty">没有找到符合条件的商品</p>`, cls: 'i1', ann: '过滤结果长度为 0 时，才显示空结果提示', say: '如果一件商品都没筛出来，就显示这行提示：v-if 的条件直接调用 filterGoods() 取长度，等于 0 时成立。' },
                            { region: 'js', code: '    return { keyword, category, filterGoods };', cls: 'i2', say: '最后记得 return：keyword、category 给 v-model 用，filterGoods 给模板调用。goods 不用交出去，它只在 filterGoods 里用，函数在 setup 里能直接访问到。' }
                        ],
                        recap: ['v-for="item in filterGoods()" 直接渲染函数返回的数组', '空结果用 v-if 显示提示', '模板调用的函数要 return，每次条件变化都会重新执行'],
                        outro: '点「运行看看」：输入「书」，只剩 Vue 入门书；分类选「数码」再输入「耳机」，只剩蓝牙耳机；输入一个不存在的词，出现「没有找到符合条件的商品」。筛选逻辑就是普通 for 循环 + if + &&，关键词和分类两个条件一起用。'
                    }
                ]
            }
        }
    ]
};
