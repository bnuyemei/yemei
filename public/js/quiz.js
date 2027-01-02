/* 助学页：① 技能学习（小智逐行写代码剧本） ② 知识测评 */
const { createApp, reactive, ref, computed, nextTick } = window.Vue;

const LETTERS = ['A', 'B', 'C', 'D'];

/* 各小节的页面文案与考点名称，按 ?section= 参数切换 */
const SECTION_META = {
    'p1-1': {
        title: '插值表达式',
        crumb: '项目1 Vue 初体验（「淘学集市」首页） › 任务1 用插值表达式渲染首页分类与在售数量 › 助学',
        tagline: '{{ }} 插值 · JS 表达式 · 三元运算专项'
    },
    'p1-2': {
        title: 'v-bind 属性绑定',
        crumb: '项目1 Vue 初体验（「淘学集市」首页） › 任务2 用 v-bind 绑定首页轮播与商品图 › 助学',
        tagline: 'v-bind 与 : 简写 · :class 对象语法 · :style 动态样式专项'
    },
    'p1-3': {
        title: 'v-on 事件绑定',
        crumb: '项目1 Vue 初体验（「淘学集市」首页） › 任务3 用事件绑定实现首页分类跳转 › 助学',
        tagline: '@click 简写 · 事件处理函数 · 传参与事件对象专项'
    },
    'p2-1': {
        title: 'v-for 列表渲染',
        crumb: '项目2 Vue 核心指令实战（「淘学集市」商品列表、购物车与订单） › 任务1 用 v-for 渲染商品列表 › 助学',
        tagline: 'v-for 基本写法 · index 下标 · :key 身份标识专项'
    },
    'p2-2': {
        title: 'v-if 与 v-show',
        crumb: '项目2 Vue 核心指令实战（「淘学集市」商品列表、购物车与订单） › 任务2 用 v-if / v-else 呈现商品在售状态 › 助学',
        tagline: 'v-if / v-else 条件渲染 · v-else-if 多分支 · v-show 专项'
    },
    'p2-3': {
        title: 'v-model 双向绑定',
        crumb: '项目2 Vue 核心指令实战（「淘学集市」商品列表、购物车与订单） › 任务3 用 v-model 实现搜索与分类筛选 › 助学',
        tagline: 'v-model 双向绑定 · 搜索与分类筛选联动专项'
    },
    'p3-1': {
        title: '计算属性',
        crumb: '项目3 计算属性、侦听器、生命周期（快递驿站寄件业务办理） › 任务1 计算属性（面单费用自动核算） › 助学',
        tagline: '只读计算属性专项'
    },
    'p3-2': {
        title: '侦听器',
        crumb: '项目3 计算属性、侦听器、生命周期（快递驿站寄件业务办理） › 任务2 侦听器（超重与保价实时提醒） › 助学',
        tagline: 'watch · immediate · deep · watchEffect 专项'
    },
    'p3-3': {
        title: '生命周期函数',
        crumb: '项目3 计算属性、侦听器、生命周期（快递驿站寄件业务办理） › 任务3 生命周期函数（寄件页初始化与营业时钟） › 助学',
        tagline: 'onMounted · onUpdated · onUnmounted · 定时器营业时钟专项'
    },
    'p4-1': {
        title: '组件注册',
        crumb: '项目4 组件（运单卡片组件封装） › 任务1 组件注册（运单卡片定义与注册） › 助学',
        tagline: '组件定义 · 全局注册 · 组件隔离专项'
    },
    'p4-2': {
        title: '组件切换',
        crumb: '项目4 组件（运单卡片组件封装） › 任务2 组件切换（运单详情标签切换） › 助学',
        tagline: '动态组件 · component :is · 固定位置切换专项'
    },
    'p4-3': {
        title: '父向子传值',
        crumb: '项目4 组件（运单卡片组件封装） › 任务3 父向子传值（运单列表渲染） › 助学',
        tagline: 'props 声明 · v-bind 传值 · 列表渲染专项'
    },
    'p4-4': {
        title: '子向父通信',
        crumb: '项目4 组件（运单卡片组件封装） › 任务4 子向父通信（签收状态上报） › 助学',
        tagline: '自定义事件 · 子组件上报 · 父组件记账专项'
    },
    'p4-5': {
        title: '双向通信',
        crumb: '项目4 组件（运单卡片组件封装） › 任务5 双向通信（面单备注同步） › 助学',
        tagline: '组件 v-model · modelValue · update:modelValue 专项'
    },
    'p4-6': {
        title: '组件插槽',
        crumb: '项目4 组件（运单卡片组件封装） › 任务6 组件插槽（弹窗内容与列表操作区定制） › 助学',
        tagline: '快递弹窗 · 运单列表 · 默认 / 具名 / 作用域插槽专项'
    },
    'p5-1': {
        title: '用 Node 搭建活动报名数据接口',
        crumb: '项目5 前端工程化 · 「拾光校园」活动报名与签到平台 › 任务1 用 Node 搭建活动报名数据接口 › 助学',
        tagline: 'Node.js 运行环境 · CommonJS 模块 · fs 读写 JSON 与 HTTP 接口专项'
    },
    'p5-2': {
        title: '用 Vue CLI 创建活动报名页面',
        crumb: '项目5 前端工程化 · 「拾光校园」活动报名与签到平台 › 任务2 用 Vue CLI 创建活动报名页面 › 助学',
        tagline: 'Vue CLI 工程创建 · SFC 单文件组件 · 入口启动与构建专项'
    },
    'p5-3': {
        title: '用 Vite 迁移并构建活动报名工程',
        crumb: '项目5 前端工程化 · 「拾光校园」活动报名与签到平台 › 任务3 用 Vite 迁移并构建活动报名工程 › 助学',
        tagline: 'Vite 配置 · 开发服务器 · 构建与环境变量迁移专项'
    },
    'p6-1': {
        title: '用路由跳转实现首页到菜单',
        crumb: '项目6 Vue Router 路由 · 智慧食堂扫码点餐导航 › 任务1 用路由跳转实现首页到菜单 › 助学',
        tagline: 'createRouter 创建挂载 · router-link 与 router-view 专项'
    },
    'p6-2': {
        title: '用动态路由按桌号进入菜单',
        crumb: '项目6 Vue Router 路由 · 智慧食堂扫码点餐导航 › 任务2 用动态路由按桌号进入菜单 › 助学',
        tagline: '动态路由 :tableNo · useRoute / useRouter · params 传参专项'
    },
    'p6-3': {
        title: '用 query 参数切换菜品分类',
        crumb: '项目6 Vue Router 路由 · 智慧食堂扫码点餐导航 › 任务3 用 query 参数切换菜品分类 › 助学',
        tagline: 'query 读写 · URL 驱动分类状态 · 刷新保留专项'
    },
    'p6-4': {
        title: '用路由守卫拦截未扫码访问',
        crumb: '项目6 Vue Router 路由 · 智慧食堂扫码点餐导航 › 任务4 用路由守卫拦截未扫码访问 › 助学',
        tagline: 'beforeEach 前置守卫 · meta 元信息 · 扫码状态访问控制专项'
    },
    'p7-1': {
        title: '用 axios 拉取菜单并渲染',
        crumb: '项目7 axios 接口请求 · 点餐菜单与订单接口对接 › 任务1 用 axios 拉取菜单并渲染 › 助学',
        tagline: 'axios.get · onMounted 请求 · ref 列表与 loading / error 专项'
    },
    'p7-2': {
        title: '用 axios 拦截器统一请求与错误提示',
        crumb: '项目7 axios 接口请求 · 点餐菜单与订单接口对接 › 任务2 用 axios 拦截器统一请求与错误提示 › 助学',
        tagline: 'axios.create 实例 · 请求拦截器 · 响应拦截器统一错误处理专项'
    },
    'p7-3': {
        title: '用 axios 提交订单并轮询状态',
        crumb: '项目7 axios 接口请求 · 点餐菜单与订单接口对接 › 任务3 用 axios 提交订单并轮询状态 › 助学',
        tagline: 'axios.post 提交订单 · 防重复提交 · 定时轮询与清理专项'
    },
    'p7-4': {
        title: '用 axios 并发请求菜单与桌台信息',
        crumb: '项目7 axios 接口请求 · 「智慧食堂」点餐菜单与订单接口对接 › 任务4 用 axios 并发请求菜单与桌台信息 › 助学',
        tagline: 'Promise.all 并发请求 · 结果顺序与耗时 · loading / error 合并渲染专项'
    }
};

const TOPIC_NAMES = {
    'p1-1': {
        A: '插值表达式基本写法',
        B: '表达式与常见错误'
    },
    'p1-2': {
        A: 'v-bind 属性绑定基本写法',
        B: 'class 与 style 动态绑定'
    },
    'p1-3': {
        A: '@click 事件绑定基本写法',
        B: '事件处理函数与传参'
    },
    'p2-1': {
        A: 'v-for 基本写法',
        B: 'index、key 与列表更新'
    },
    'p2-2': {
        A: 'v-if 与 v-else 条件渲染',
        B: 'v-else-if 多分支与 v-show'
    },
    'p2-3': {
        A: 'v-model 双向绑定基本用法',
        B: '搜索与分类筛选联动'
    },
    'p3-1': {
        A: '基本写法与返回值',
        B: '缓存与依赖追踪',
        C: 'computed 与 methods',
        D: 'computed 与 ref、.value',
        E: '计算属性依赖计算属性',
        F: '模板绑定与常见错误'
    },
    'p3-2': {
        A: '基本写法与回调参数',
        B: '触发时机与执行规律',
        C: 'watch 与 computed 的分工',
        D: '侦听目标与 .value',
        E: 'immediate、deep 与多源侦听',
        F: 'watchEffect 与常见错误'
    },
    'p3-3': {
        A: '基本写法与回调函数',
        B: '执行时机与顺序',
        C: 'onMounted 与 DOM、初始化',
        D: '定时器与营业时钟',
        E: 'onUnmounted 与清理',
        F: '分工与常见错误'
    },
    'p4-1': {
        A: '组件是什么与为什么',
        B: '定义组件：template 与 setup',
        C: '全局注册 app.component',
        D: '使用组件标签',
        E: '组件隔离',
        F: '分工与常见错误',
        G: '全局注册与局部注册'
    },
    'p4-2': {
        A: '组件切换是什么与为什么',
        B: '标签数据与当前状态',
        C: 'component 占位与 :is',
        D: '常见错误与扩展',
        E: 'keep-alive 与状态缓存',
        F: '标签数据化与 v-for'
    },
    'p4-3': {
        A: '父向子传值是什么与为什么',
        B: 'props 的声明',
        C: '父组件用 v-bind 传值',
        D: '子组件模板里取 props',
        E: 'v-for 渲染运单列表与 :key'
    },
    'p4-4': {
        A: '子向父通信是什么与为什么',
        B: 'emits 声明事件名',
        C: '子组件用 context.emit 发事件',
        D: '父组件监听事件',
        E: '带参上报与父组件定位',
        F: '常见错误与数据所有权'
    },
    'p4-5': {
        A: '组件 v-model 的本质',
        B: '子组件里怎么接和回传',
        C: '父组件 v-model 绑定与双向同步',
        D: '列表里各自绑定与常见错误'
    },
    'p4-6': {
        A: '插槽是什么与默认插槽',
        B: '具名插槽',
        C: '作用域插槽'
    },
    'p5-1': {
        A: 'Node.js 与 CommonJS 模块基础',
        B: '用 Node 读写数据并提供接口'
    },
    'p5-2': {
        A: 'Vue CLI 工程创建与脚本',
        B: '单文件组件与入口启动'
    },
    'p5-3': {
        A: 'Vite 与 Vue CLI 的差异和配置',
        B: 'Vite 构建与环境变量'
    },
    'p6-1': {
        A: '创建路由与挂载',
        B: 'router-link 与 router-view'
    },
    'p6-2': {
        A: '动态路由参数定义',
        B: '读取与跳转动态参数'
    },
    'p6-3': {
        A: 'query 参数读写',
        B: 'query 驱动页面状态'
    },
    'p6-4': {
        A: '全局前置守卫 beforeEach',
        B: '扫码状态与访问控制'
    },
    'p7-1': {
        A: 'axios 基本请求',
        B: '挂载后请求并渲染列表'
    },
    'p7-2': {
        A: 'axios.create 实例与请求拦截器',
        B: '响应拦截器与统一错误处理'
    },
    'p7-3': {
        A: '提交订单请求',
        B: '轮询订单状态'
    },
    'p7-4': {
        A: 'Promise.all 并发请求',
        B: '并发加载的合并渲染与状态'
    }
};

function readStudent() {
    try {
        return JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) {
        return null;
    }
}

function esc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function fmt(s) {
    let t = esc(s);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return t.replace(/\n/g, '<br>');
}

/* 打字机未完成时，避免把半截 ** 显示出来 */
function fmtPlain(s) {
    return esc(s).replace(/\n/g, '<br>');
}

/* 技能学习台词重点高亮：
   1) **……** 包住的内容整段强调（打字未闭合时，半截也先强调，不露星号）；
   2) 技能点 highlights 声明的关键词自动强调，代码类词用等宽底色样式。 */
function sayHl(s, words) {
    const raw = String(s == null ? '' : s);
    const keys = (words || []).map(function (w) { return esc(w); }).filter(Boolean)
        .sort(function (a, b) { return b.length - a.length; });
    let re = null;
    if (keys.length) {
        re = new RegExp(keys.map(function (w) {
            return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }).join('|'), 'g');
    }
    function markKeywords(text) {
        if (!re) return text;
        return text.replace(re, function (m) {
            const code = /&lt;|&gt;|&quot;/.test(m) || /[#:"=]/.test(m) || /^[A-Za-z][A-Za-z0-9_$-]*$/.test(m);
            return '<strong class="say-hl' + (code ? ' say-code' : '') + '">' + m + '</strong>';
        });
    }
    const parts = raw.split('**');
    let out = '';
    for (let i = 0; i < parts.length; i++) {
        if (i % 2 === 1) {
            out += '<strong class="say-hl">' + esc(parts[i]) + '</strong>';
        } else {
            out += markKeywords(esc(parts[i]));
        }
    }
    return out;
}

async function postJSON(url, body) {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
    });
    let data = {};
    try {
        data = await res.json();
    } catch (e) {
        data = { ok: false, message: '服务返回异常（' + res.status + '）' };
    }
    return data;
}

createApp({
    setup() {
        const params = new URLSearchParams(location.search);
        const sectionId = params.get('section') || 'p3-1';

        /* 两段式模式：默认落在技能学习 */
        const mode = ref('learn');
        const modeTitle = ref('技能学习');
        window.__assistMode = 'learn';
        const studyMod = window.StudyModule ? window.StudyModule.create(sectionId) : null;

        function switchMode(m) {
            if (mode.value === m) return;
            mode.value = m;
            modeTitle.value = m === 'learn' ? '技能学习' : '知识测评';
            document.title = modeTitle.value + ' · ' + (SECTION_META[sectionId] || SECTION_META['p3-1']).title;
            window.__assistMode = m;
            window.dispatchEvent(new CustomEvent('assist:mode', { detail: { mode: m } }));
            if (window.track) window.track.action('assist_mode_' + m, sectionId);
            if (m === 'learn' && studyMod) studyMod.begin();
            if (m === 'quiz' && !state.started && state.student) start();
        }

        const flowEl = ref(null);
        let msgSeq = 0;
        let runId = 0;

        const state = reactive({
            student: readStudent(),
            sectionId,
            sectionMeta: SECTION_META[sectionId] || SECTION_META['p3-1'],
            started: false,
            finished: false,
            busy: false,
            index: 0,
            total: 10,
            answeredCount: 0,
            score: 0,
            quizId: '',
            messages: [],
            questions: [],
            errorText: '',
            letters: LETTERS,
            wrongCount: 0,
            tab: '',
            tabs: []
        });

        /* 分选项卡测评（如 p4-6 默认/具名/作用域插槽）：拉取各 tab 最高分与次数 */
        async function loadQuizHistory() {
            if (!state.student) return;
            try {
                const res = await fetch('/api/quiz/history?studentId=' + state.student.id + '&sectionId=' + sectionId);
                const data = await res.json();
                if (!data.ok) return;
                state.tabs = data.tabs || [];
                if (state.tabs.length && !state.tabs.some(function (t) { return t.key === state.tab; })) {
                    state.tab = state.tabs[0].key;
                }
            } catch (e) {
                /* 历史成绩加载失败不影响答题 */
            }
        }

        async function loadWrongCount() {
            if (!state.student) return;
            try {
                const res = await fetch('/api/wrong/list?studentId=' + state.student.id);
                const data = await res.json();
                if (!data.ok) return;
                const sec = (data.sections || []).find(function (s) { return s.sectionId === sectionId; });
                state.wrongCount = sec ? sec.count : 0;
            } catch (e) {
                state.wrongCount = 0;
            }
        }

        function wait(ms) {
            return new Promise(function (resolve) {
                setTimeout(resolve, ms);
            });
        }

        function scrollBottom() {
            nextTick(function () {
                const el = flowEl.value;
                if (el) el.scrollTop = el.scrollHeight;
            });
        }

        function findMsg(id) {
            return state.messages.find(function (x) { return x.id === id; });
        }

        /* 教练侧逐字输出 */
        function typeText(text) {
            // 埋点：小智每说一个气泡记 1 次对话（助学页台词均为预设）
            if (window.track) window.track.dialogue('assist', 'preset', sectionId);
            const rid = runId;
            const msg = { id: ++msgSeq, kind: 'text', text: '', typing: true };
            state.messages.push(msg);
            scrollBottom();
            return new Promise(function (resolve) {
                let shown = 0;
                const total = text.length;
                const timer = setInterval(function () {
                    if (rid !== runId) {
                        clearInterval(timer);
                        resolve();
                        return;
                    }
                    const m = findMsg(msg.id);
                    if (!m) {
                        clearInterval(timer);
                        resolve();
                        return;
                    }
                    shown = Math.min(total, shown + 2);
                    m.text = text.slice(0, shown);
                    scrollBottom();
                    if (shown >= total) {
                        m.text = text;
                        m.typing = false;
                        clearInterval(timer);
                        resolve();
                    }
                }, 16);
            });
        }

        /* 学生侧气泡：把选择"说出来" */
        function pushStudent(text) {
            state.messages.push({ id: ++msgSeq, kind: 'student', text: text });
            scrollBottom();
        }

        /* 教练思考中的占位气泡 */
        function pushTyping(text) {
            const id = ++msgSeq;
            state.messages.push({ id: id, kind: 'typing', text: text || '正在处理…' });
            scrollBottom();
            return id;
        }

        function removeMsg(id) {
            const i = state.messages.findIndex(function (x) { return x.id === id; });
            if (i >= 0) state.messages.splice(i, 1);
        }

        function pushQuestion(q, idx) {
            state.messages.push({
                id: ++msgSeq,
                kind: 'question',
                qid: q.qid,
                idx: idx,
                stem: q.stem,
                options: q.options,
                topicName: (TOPIC_NAMES[sectionId] || {})[q.topic] || '',
                chosen: -1,
                answered: false,
                correct: false,
                correctIndex: -1,
                explain: '',
                hint: '',
                inBank: false
            });
            scrollBottom();
            syncQuizContext();
        }

        /* 把当前题目上下文同步给悬浮球（小智答疑）读取；未作答时不暴露正确答案 */
        function syncQuizContext() {
            const cur = state.messages.find(function (x) {
                return x.kind === 'question' && x.idx === state.index;
            });
            const ctx = {
                hasQuestion: false,
                idx: state.index,
                total: state.total,
                finished: state.finished,
                sectionId: sectionId,
                topicName: '',
                stem: '',
                options: [],
                answered: false,
                correct: false,
                chosenIndex: -1
            };
            if (cur) {
                ctx.hasQuestion = true;
                ctx.topicName = cur.topicName || '';
                ctx.stem = cur.stem || '';
                ctx.options = cur.options || [];
                ctx.answered = !!cur.answered;
                ctx.correct = !!cur.correct;
                ctx.chosenIndex = cur.chosen;
                if (cur.answered) {
                    ctx.correctIndex = cur.correctIndex;
                    ctx.explain = cur.explain || '';
                }
            }
            window.__quizContext = ctx;
        }

        async function start() {
            runId++;
            const rid = runId;
            if (window.track) window.track.action('start_quiz', sectionId);
            state.started = true;
            state.finished = false;
            state.busy = true;
            state.index = 0;
            state.answeredCount = 0;
            state.score = 0;
            state.errorText = '';
            state.messages = [];
            state.questions = [];
            msgSeq = 0;
            syncQuizContext();

            localStorage.setItem('wb_last_pos', JSON.stringify({ section: sectionId, module: 'assist' }));

            const tipId = pushTyping('正在为你抽题…');
            const res = await postJSON('/api/quiz/start', {
                studentId: state.student.id,
                sectionId: sectionId,
                tab: state.tab || undefined
            });
            removeMsg(tipId);
            if (rid !== runId) return;

            if (!res.ok) {
                state.errorText = res.message || '测评启动失败，请稍后重试';
                state.busy = false;
                return;
            }

            state.quizId = res.quizId;
            state.total = res.total;
            state.questions = res.questions;
            if (res.tab) state.tab = res.tab;

            const tabLabel = res.tabLabel || '';
            const per = 100 / res.total;
            const perTxt = Math.round(per) === per ? ('每题 ' + per + ' 分，') : '';
            const profile = res.profile || { best: 0, attemptCount: 0, weak: [] };
            let welcome = '';
            if (!profile.attemptCount) {
                welcome = '同学你好，我是**小智老师**，你的理论教练。这是你第一次做' + state.sectionMeta.title +
                    '的测评' + (tabLabel ? '（**' + tabLabel + '**）' : '') + '，一共 **' + res.total +
                    ' 题**，' + perTxt + '满分 **100 分**。\n点选项我就判对错、讲清为什么；每题答完点「下一题 →」我们再继续。';
            } else {
                welcome = '又见面啦，我是**小智老师**。' + (tabLabel ? '「**' + tabLabel + '**」这一项：' : '') +
                    '你之前最高拿过 **' + profile.best + ' 分**，一共做过 **' + profile.attemptCount + ' 次**。这次还是 ' +
                    res.total + ' 题，' + perTxt + '满分 **100 分**，题目会重新抽一遍。';
                if (profile.weak && profile.weak.length) {
                    welcome += '\n上次在「' + profile.weak[0].name + '」这类题上错得比较多，这次帮你重点练一下。';
                } else if (profile.best >= 100) {
                    welcome += '\n上次全对，这次我换个组合再考考你。';
                }
            }

            await typeText(welcome);
            if (rid !== runId) return;
            pushQuestion(state.questions[0], 0);
            state.busy = false;
        }

        function optClass(m, i) {
            if (!m.answered) return '';
            if (i === m.correctIndex) return 'right';
            if (i === m.chosen) return 'wrong';
            return 'dim';
        }

        async function answer(m, i) {
            if (m.answered || state.busy || m.idx !== state.index) return;
            runId++;
            const rid = runId;
            state.busy = true;
            state.errorText = '';

            pushStudent('我选 ' + LETTERS[i]);
            const tipId = pushTyping('正在批改…');
            const t0 = Date.now();
            const res = await postJSON('/api/quiz/answer', {
                quizId: state.quizId,
                qid: m.qid,
                choice: i
            });
            const left = 600 - (Date.now() - t0);
            if (left > 0) await wait(left);
            if (rid !== runId) return;
            removeMsg(tipId);

            if (!res.ok) {
                state.busy = false;
                state.errorText = res.message || '提交失败，请重新开始测评';
                return;
            }

            m.chosen = i;
            m.answered = true;
            m.correct = !!res.correct;
            m.correctIndex = res.correctIndex;
            m.explain = res.explain || '';
            m.hint = res.hint || '';
            m.inBank = !!res.inBank;
            if (!m.correct) loadWrongCount();
            state.answeredCount++;
            if (m.correct) state.score += Math.round(100 / state.total);
            scrollBottom();
            syncQuizContext();

            if (!res.finished) {
                state.busy = false;
                scrollBottom();
                return;
            }

            const statId = pushTyping('正在统计本次成绩…');
            await wait(700);
            if (rid !== runId) return;
            removeMsg(statId);
            state.messages.push({ id: ++msgSeq, kind: 'summary', summary: res.summary });
            state.finished = true;
            state.busy = false;
            scrollBottom();
            syncQuizContext();
            loadQuizHistory();
        }

        /* 切换知识测评选项卡（默认插槽 / 具名插槽 / 作用域插槽）：切过去就开始该 tab 的测评 */
        function switchTab(key) {
            if (state.busy || !state.student || key === state.tab) return;
            state.tab = key;
            if (window.track) window.track.action('quiz_tab_' + key, sectionId);
            start();
        }

        /* 学生自主把「答对但没把握」的题加入巩固题库 */
        async function addToBank(m) {
            if (!state.student || state.busy || m.inBank || !m.answered || !m.correct) return;
            state.busy = true;
            const res = await postJSON('/api/wrong/add', {
                studentId: state.student.id,
                sectionId: sectionId,
                qid: m.qid
            });
            state.busy = false;
            if (!res.ok) {
                state.errorText = res.message || '加入巩固题库失败，请稍后重试';
                return;
            }
            m.inBank = true;
            loadWrongCount();
            if (window.track) window.track.action('add_to_bank', sectionId);
        }

        async function nextQuestion() {
            if (state.busy) return;
            runId++;
            const rid = runId;
            state.busy = true;
            const tipId = pushTyping('正在出题…');
            await wait(650);
            if (rid !== runId) return;
            removeMsg(tipId);

            if (state.index + 1 < state.total) {
                state.index++;
                pushQuestion(state.questions[state.index], state.index);
            }
            state.busy = false;
            scrollBottom();
        }

        function restart() {
            if (!state.student) return;
            start();
        }

        function goCourse() { location.href = 'course.html'; }
        function goTrain() { location.href = 'train.html?section=' + sectionId + '&module=train'; }
        function goWrong() {
            location.href = state.wrongCount ? 'wrong.html?section=' + sectionId : 'wrong.html';
        }
        function goLogin() { location.href = 'index.html'; }

        if (state.student) {
            loadWrongCount();
            loadQuizHistory();
        }
        syncQuizContext();

        document.title = '技能学习 · ' + state.sectionMeta.title;

        /* 知识卡放大后可点遮罩、关闭按钮或按 ESC 退出 */
        window.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && studyMod && studyMod.state.cardOpen) studyMod.closeCard();
        });

        /* 进页面直接开演，学生不用为进入正题连点好几次 */
        nextTick(function () {
            if (studyMod && mode.value === 'learn') studyMod.begin();
        });

        /* 顶栏副标题：从长面包屑里只取业务场景，例如「面单费用自动核算」，避免顶栏文字挤压 */
        const crumbShort = computed(function () {
            const meta = state.sectionMeta || {};
            const segs = String(meta.crumb || '').split('›');
            const task = segs.length >= 3 ? segs[segs.length - 2].trim() : '';
            const m = task.match(/（(.+?)）/);
            return (m ? m[1] : task).trim() || (meta.tagline || '');
        });

        return Object.assign(state, {
            flow: flowEl,
            mode: mode,
            modeTitle: modeTitle,
            crumbShort: crumbShort,
            switchMode: switchMode,
            study: studyMod ? studyMod.state : { has: false, menuOpen: false, skills: [], skillIndex: 0, skillName: '', feed: [], htmlLines: [], jsLines: [], busy: false, finished: false, auto: false, stepIdx: 0, stepCount: 0, fileTitle: '', previewHtml: '', demoEnabled: false, demoHtml: '', hlWords: [], kc: null, cardOpen: false },
            studyChat: studyMod ? studyMod.chatBody : null,
            studyHtml: studyMod ? studyMod.htmlBody : null,
            studyCode: studyMod ? studyMod.codeBody : null,
            studyNext: studyMod ? studyMod.next : function () {},
            studyPrev: studyMod ? studyMod.prev : function () {},
            studyJump: studyMod ? studyMod.jump : function () {},
            studyToggleAuto: studyMod ? studyMod.toggleAuto : function () {},
            studyReset: studyMod ? studyMod.reset : function () {},
            studyRun: studyMod ? studyMod.run : function () {},
            studyToggleDemo: studyMod ? studyMod.toggleDemo : function () {},
            studyDownload: studyMod ? studyMod.download : function () {},
            studyToggleMenu: studyMod ? studyMod.toggleMenu : function () {},
            studySwitchSkill: studyMod ? studyMod.switchSkill : function () {},
            studyOpenCard: studyMod ? studyMod.openCard : function () {},
            studyCloseCard: studyMod ? studyMod.closeCard : function () {},
            fmtSay: function (s) { return sayHl(s, (state.study && state.study.hlWords) || []); },
            switchTab: switchTab,
            answer: answer,
            addToBank: addToBank,
            nextQuestion: nextQuestion,
            optClass: optClass,
            fmt: fmt,
            fmtPlain: fmtPlain,
            restart: restart,
            goCourse: goCourse,
            goTrain: goTrain,
            goWrong: goWrong,
            goLogin: goLogin
        });
    }
}).mount('#app');
