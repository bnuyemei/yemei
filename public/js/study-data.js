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
