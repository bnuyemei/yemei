/* 知行智学 · 主界面逻辑 */
(function () {
    const { createApp, ref, reactive, computed, watch, nextTick } = Vue;

    /* 入口页与助训页分工：入口页只做登录，已登录就直接回课程地图；助训页没有登录信息则回登录页 */
    const isTrainPage = location.pathname.endsWith('train.html');
    /* 当前闯关归属的任务小节，来自 ?section= 参数（缺省 p3-1 计算属性） */
    const SECTION_ID = new URLSearchParams(location.search).get('section') || 'p3-1';
    /* 各任务小节的文案：助训页的标题、挖空说明都要跟着小节变，不能写死"计算属性" */
    const SECTION_UI = {
        'p5-1': {
            name: 'Node 活动报名接口', biz: '拾光校园 · 活动报名数据接口',
            propLabel: '本关要写的代码', propTip: '（Node / CommonJS / fs / 接口）', todoLabel: 'Node 代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会模块导出，再练读取数据并提供接口。'
        },
        'p5-2': {
            name: 'Vue CLI 工程', biz: '拾光校园 · 活动报名页面',
            propLabel: '本关要写的配置与代码', propTip: '（scripts / main.js / SFC）', todoLabel: '工程代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会启动脚本，再写单文件组件。'
        },
        'p5-3': {
            name: 'Vite 工程迁移', biz: '拾光校园 · 活动报名工程',
            propLabel: '本关要写的配置与代码', propTip: '（vite.config / scripts / 环境变量）', todoLabel: 'Vite 代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会配 Vite，再处理环境变量与构建。'
        },
        'p6-1': {
            name: 'Vue Router 路由', biz: '智慧食堂 · 首页到菜单',
            propLabel: '本关要写的路由代码', propTip: '（routes / use / router-link / router-view）', todoLabel: '路由代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会创建路由，再写导航与出口。'
        },
        'p6-2': {
            name: '动态路由', biz: '智慧食堂 · 按桌号进入菜单',
            propLabel: '本关要写的路由代码', propTip: '（:tableNo / params / push）', todoLabel: '动态路由代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先定义参数路由，再练习传参与读取。'
        },
        'p6-3': {
            name: 'query 参数', biz: '智慧食堂 · 切换菜品分类',
            propLabel: '本关要写的路由代码', propTip: '（query / route.query / 筛选）', todoLabel: 'query 代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会切换 query，再让列表跟着筛选。'
        },
        'p6-4': {
            name: '路由守卫', biz: '智慧食堂 · 拦截未扫码访问',
            propLabel: '本关要写的守卫代码', propTip: '（beforeEach / meta / 扫码状态）', todoLabel: '守卫代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会写前置守卫，再结合 meta 做扫码拦截。'
        },
        'p7-1': {
            name: 'axios 拉取菜单', biz: '智慧食堂 · 菜单接口对接',
            propLabel: '本关要写的请求代码', propTip: '（axios.get / onMounted / 渲染）', todoLabel: '请求代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会发请求，再挂载后加载并渲染。'
        },
        'p7-2': {
            name: 'axios 拦截器', biz: '智慧食堂 · 统一请求与错误提示',
            propLabel: '本关要写的拦截器代码', propTip: '（axios.create / 请求拦截器 / 响应拦截器）', todoLabel: '拦截器代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先配实例与请求拦截器，再统一处理错误。'
        },
        'p7-3': {
            name: 'axios 订单与轮询', biz: '智慧食堂 · 提交订单与状态轮询',
            propLabel: '本关要写的请求代码', propTip: '（axios.post / 轮询 / 清理定时器）', todoLabel: '订单代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会提交订单，再实现轮询与清理。'
        },
        'p7-4': {
            name: 'axios 并发请求', biz: '智慧食堂 · 并发拉取菜单与桌台信息',
            propLabel: '本关要写的请求代码', propTip: '（Promise.all / 合并数据 / try-catch-finally）', todoLabel: '并发请求代码',
            component: true, forceChallenge: true, forceChallengeNote: '必须使用闯关模式：先会并发发起请求，再统一 loading 与错误处理。'
        },
        'p1-1': {
            name: '插值表达式',
            biz: '首页在售看板',
            propLabel: '本关要写的代码',
            propTip: '（双大括号插值 / 表达式）',
            todoLabel: '插值代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先把数据放进页面，再练表达式。'
        },
        'p1-2': {
            name: 'v-bind 属性绑定',
            biz: '首页轮播与商品图',
            propLabel: '本关要写的代码',
            propTip: '（:src / :alt / :href / :class）',
            todoLabel: '绑定代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先绑属性，再绑动态 class 与 style。'
        },
        'p1-3': {
            name: '事件绑定',
            biz: '首页分类跳转',
            propLabel: '本关要写的代码',
            propTip: '（@click / select 传参）',
            todoLabel: '事件代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先会绑点击，再学会传参调用函数。'
        },
        'p2-1': {
            name: 'v-for 列表渲染',
            biz: '商品列表渲染',
            propLabel: '本关要写的代码',
            propTip: '（v-for / index / :key）',
            todoLabel: '列表代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先渲染列表，再补序号与 key。'
        },
        'p2-2': {
            name: '条件渲染',
            biz: '商品在售状态',
            propLabel: '本关要写的代码',
            propTip: '（v-if / v-else-if / v-else / v-show）',
            todoLabel: '条件代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先二选一，再练三态判断。'
        },
        'p2-3': {
            name: 'v-model 双向绑定',
            biz: '搜索与分类筛选',
            propLabel: '本关要写的代码',
            propTip: '（v-model / 组合筛选）',
            todoLabel: '双向绑定代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先把输入连到数据，再做组合筛选。'
        },
        'p3-1': {
            name: '计算属性',
            biz: '快递寄件单升级',
            propLabel: '要写的计算属性',
            propTip: '（用 computed 创建，script 里取值加 .value）',
            todoLabel: '计算属性'
        },
        'p3-3': {
            name: '生命周期',
            biz: '寄件页初始化与营业时钟',
            propLabel: '模板里要绑定的数据',
            propTip: '（用 ref 声明，script 里取值加 .value）',
            todoLabel: '生命周期钩子'
        },
        'p4-1': {
            name: '组件注册',
            biz: '运单卡片组件封装',
            propLabel: '本关要写的代码',
            propTip: '（组件对象 / 注册语句 / 局部注册）',
            todoLabel: '组件代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：代码有严格的前后逻辑，得按顺序一关一关来。'
        },
        'p4-2': {
            name: '组件切换',
            biz: '运单详情标签切换',
            propLabel: '本关要写的代码',
            propTip: '（切换变量 / 组件名换算 / 切换占位）',
            todoLabel: '切换代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先让标签切起来，再谈扩展。'
        },
        'p4-3': {
            name: '父向子传值',
            biz: '运单列表渲染',
            propLabel: '本关要写的代码',
            propTip: '（props 声明 / v-bind 传值 / 列表渲染）',
            todoLabel: '传值代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先把数据传进去，再渲染列表。'
        },
        'p4-4': {
            name: '子向父通信',
            biz: '签收状态上报',
            propLabel: '本关要写的代码',
            propTip: '（emits 声明 / emit 发事件 / @sign 监听 / 父组件记账）',
            todoLabel: '事件代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先会发事件，再让事件带上运单号，最后补齐业务账。'
        },
        'p4-5': {
            name: '双向通信',
            biz: '面单备注实时同步',
            propLabel: '本关要写的代码',
            propTip: '（modelValue 属性 / update:modelValue 事件 / v-model）',
            todoLabel: '双向通信代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先打通子→父回传，再补父→子刷新，最后做到列表各自绑定。'
        },
        'p4-6': {
            name: '组件插槽',
            biz: '弹窗与列表内容定制',
            propLabel: '本关要写的代码',
            propTip: '（默认插槽 / 具名插槽 #header #footer / 作用域插槽 #actions="{ item }"）',
            todoLabel: '插槽代码',
            component: true,
            forceChallenge: true,
            forceChallengeNote: '必须使用闯关模式：先学默认插槽让弹窗装内容，再学具名插槽分标题栏和按钮区，最后用作用域插槽把任务数据交给父组件决定操作区。'
        }
    };
    const SECTION_UI_CUR = SECTION_UI[SECTION_ID] || SECTION_UI['p3-1'];
    let savedStudent = null;
    try { savedStudent = JSON.parse(localStorage.getItem('wb_student') || 'null'); } catch (e) { savedStudent = null; }
    if (isTrainPage && !savedStudent) {
        location.replace('index.html');
        return;
    }
    if (!isTrainPage && savedStudent) {
        location.replace('course.html');
        return;
    }

    const COACH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M4 8h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>' +
        '<path d="M9 8V6a3 3 0 0 1 6 0v2"/>' +
        '<path d="M9 13h6"/></svg>';

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    /** 轻量语法着色：关键字、函数名、字符串、注释 */
    function hl(code) {
        const KW = ['const', 'let', 'var', 'function', 'return', 'for', 'in', 'of', 'if', 'else', 'new',
            'true', 'false', 'null', 'undefined', 'typeof', 'break', 'continue'];
        const out = [];
        let i = 0;
        const src = String(code || '');
        while (i < src.length) {
            const ch = src[i];
            if (ch === '/' && src[i + 1] === '/') {
                let j = src.indexOf('\n', i);
                if (j < 0) j = src.length;
                out.push('<span class="c">' + esc(src.slice(i, j)) + '</span>');
                i = j;
                continue;
            }
            if (ch === '"' || ch === "'") {
                let j = i + 1;
                while (j < src.length && src[j] !== ch) {
                    if (src[j] === '\\') j++;
                    j++;
                }
                j = Math.min(j + 1, src.length);
                out.push('<span class="s">' + esc(src.slice(i, j)) + '</span>');
                i = j;
                continue;
            }
            if (/[A-Za-z_$]/.test(ch)) {
                let j = i;
                while (j < src.length && /[A-Za-z0-9_$]/.test(src[j])) j++;
                const word = src.slice(i, j);
                if (KW.indexOf(word) >= 0) out.push('<span class="k">' + word + '</span>');
                else if (src[j] === '(') out.push('<span class="f">' + esc(word) + '</span>');
                else out.push(esc(word));
                i = j;
                continue;
            }
            out.push(esc(ch));
            i++;
        }
        return out.join('');
    }

    /* 代码编辑器语法高亮：HTML 标签 / 属性 / CSS 属性 / 字符串 / 注释 / 关键字 / 插值 / 数字 */
    function codeHighlight(code) {
        const KW = ['const', 'let', 'var', 'function', 'return', 'for', 'in', 'of', 'if', 'else', 'new',
            'true', 'false', 'null', 'undefined', 'typeof', 'break', 'continue', 'while', 'class',
            'import', 'export', 'await', 'async', 'this', 'try', 'catch', 'switch', 'case'];
        const src = String(code || '');
        const out = [];
        let i = 0;
        let inStyle = false;   // 是否位于 <style> 区块内，用于给 CSS 属性名着色

        function emit(cls, text) {
            if (!text) return;
            out.push(cls ? '<span class="h-' + cls + '">' + esc(text) + '</span>' : esc(text));
        }

        while (i < src.length) {
            const ch = src[i];
            const nx = src[i + 1] || '';

            // HTML 注释
            if (ch === '<' && src.substr(i, 4) === '<!--') {
                let end = src.indexOf('-->', i + 4);
                end = end === -1 ? src.length : end + 3;
                emit('cm', src.slice(i, end));
                i = end;
                continue;
            }

            // JS 单行注释
            if (ch === '/' && nx === '/') {
                let end = src.indexOf('\n', i);
                end = end === -1 ? src.length : end;
                emit('cm', src.slice(i, end));
                i = end;
                continue;
            }

            // JS 块注释
            if (ch === '/' && nx === '*') {
                let end = src.indexOf('*/', i + 2);
                end = end === -1 ? src.length : end + 2;
                emit('cm', src.slice(i, end));
                i = end;
                continue;
            }

            // 字符串（引号、单引号、反引号）
            if (ch === '"' || ch === "'" || ch === '`') {
                let j = i + 1;
                while (j < src.length && src[j] !== ch) {
                    if (src[j] === '\\') { j = j + 2; continue; }
                    if (ch !== '`' && src[j] === '\n') break;
                    j++;
                }
                j = Math.min(j + 1, src.length);
                emit('st', src.slice(i, j));
                i = j;
                continue;
            }

            // Vue 插值 {{ ... }}
            if (ch === '{' && nx === '{') {
                let end = src.indexOf('}}', i + 2);
                end = end === -1 ? src.length : end + 2;
                emit('mu', src.slice(i, end));
                i = end;
                continue;
            }

            // HTML 标签：<div ...> / </div> / <script ...>
            if (ch === '<' && /[A-Za-z\/]/.test(nx)) {
                const tagIsClose = nx === '/';
                let j = i + 1;
                if (tagIsClose) j++;
                let nameEnd = j;
                while (nameEnd < src.length && /[A-Za-z0-9-]/.test(src[nameEnd])) nameEnd++;
                const tagName = src.slice(j, nameEnd).toLowerCase();
                out.push('<span class="h-tg">' + esc(src.slice(i, nameEnd)) + '</span>');
                i = nameEnd;
                if (tagName === 'style') inStyle = !tagIsClose;
                // 标签内部的属性，直到遇到 > 或 />
                while (i < src.length) {
                    const c2 = src[i];
                    if (c2 === '"' || c2 === "'") {
                        let k = i + 1;
                        while (k < src.length && src[k] !== c2) k++;
                        k = Math.min(k + 1, src.length);
                        emit('st', src.slice(i, k));
                        i = k;
                        continue;
                    }
                    if (c2 === '/' && src[i + 1] === '>') { emit(null, '/>'); i = i + 2; break; }
                    if (c2 === '>') { emit(null, '>'); i++; break; }
                    if (/[A-Za-z_@:[\]]/.test(c2)) {
                        let k = i;
                        while (k < src.length && /[A-Za-z0-9_@:.[\]()-]/.test(src[k])) k++;
                        emit('at', src.slice(i, k));
                        i = k;
                        continue;
                    }
                    emit(null, c2);
                    i++;
                }
                continue;
            }

            // 数字
            if (/[0-9]/.test(ch)) {
                let j = i;
                while (j < src.length && /[0-9.]/.test(src[j])) j++;
                emit('nm', src.slice(i, j));
                i = j;
                continue;
            }

            // 标识符：关键字 / 函数名 / CSS 属性名
            if (/[A-Za-z_$]/.test(ch)) {
                let j = i;
                while (j < src.length && /[A-Za-z0-9_$-]/.test(src[j])) j++;
                const word = src.slice(i, j);
                let k = j;
                while (k < src.length && (src[k] === ' ' || src[k] === '\t')) k++;
                if (KW.indexOf(word) >= 0) emit('kw', word);
                else if (src[j] === '(') emit('fn', word);
                else if (inStyle && src[k] === ':' && src[k + 1] !== ':') emit('pr', word);
                else emit(null, word);
                i = j;
                continue;
            }

            emit(null, ch);
            i++;
        }
        return out.join('');
    }

    /* 学生新密码强度校验（与后端 lib/student-pwd.js 保持同一套规则） */
    const WEAK_PWDS = ['123456','1234567','12345678','123456789','1234567890','11111111','88888888','00000000','66666666','password','password1','password123','qwerty','qwerty123','abc123','abcd1234','abcdefgh','1q2w3e4r','1qaz2wsx','iloveyou','admin123','welcome','a123456','a12345678','student','teacher'];
    function pwdRuleError(pwd, stuNo) {
        const s = String(pwd || '').trim();
        if (s.length < 8 || s.length > 20) return '新密码长度需为 8~20 位';
        if (!/[A-Za-z]/.test(s) || !/[0-9]/.test(s)) return '新密码必须同时包含字母和数字';
        const low = s.toLowerCase();
        const no = String(stuNo || '').trim().toLowerCase();
        if (no) {
            const tail = no.slice(-6);
            if (low === no || low.indexOf(no) > -1 || (tail.length >= 6 && low.indexOf(tail) > -1)) return '新密码不能包含学号或学号后六位';
        }
        if (WEAK_PWDS.indexOf(low) > -1) return '新密码太常见，请换一个';
        if (/(.)\1\1/.test(low)) return '新密码不能包含连续重复的字符';
        const seq = '0123456789abcdefghijklmnopqrstuvwxyz';
        for (let i = 0; i + 4 <= low.length; i++) {
            const seg = low.slice(i, i + 4);
            const rev = seg.split('').reverse().join('');
            if (seq.indexOf(seg) > -1 || seq.indexOf(rev) > -1) return '新密码不能包含连续顺序的字符';
        }
        return '';
    }

    async function getJSON(url) {
        try {
            const r = await fetch(url);
            const data = await r.json();
            if (data && typeof data === 'object') data.status = r.status;
            return data;
        } catch (e) {
            // 页面跳转导致请求中断（net::ERR_ABORTED）也走这里，此时拿不到 status
            return { ok: false, status: 0, message: '服务没有响应' };
        }
    }

    async function postJSON(url, body) {
        try {
            const r = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body || {})
            });
            return await r.json();
        } catch (e) {
            return { ok: false, message: '服务没有响应' };
        }
    }

    createApp({
        setup() {
            // 按 section 取关卡组：LEVELS_BY_SECTION 不存在时回退到 window.LEVELS（旧版本兼容）
            const allLevels = (window.LEVELS_BY_SECTION && window.LEVELS_BY_SECTION[SECTION_ID]) || window.LEVELS || [];
            const coachSvg = COACH_SVG;
            // 只有助训页才覆盖标题，登录页保持「知行智学」
            if (isTrainPage) document.title = '助训 · ' + SECTION_UI_CUR.name + '编码闯关';

            /* ---------- 登录 ---------- */
            const student = ref(null);
            const loginPwd = ref('');
            const loginNo = ref('');
            const loginClass = ref('');
            const loginErr = ref('');
            const logging = ref(false);
            const canLogin = computed(() => !logging.value && loginPwd.value.trim() !== '' && loginNo.value.trim() !== '');
            /* 仍在使用初始密码（学号后六位）的学生：登录成功后先强制改密，未改密不进入系统 */
            const forcePwd = reactive({ open: false, studentId: 0, oldPwd: '', newPwd: '', confirm: '', err: '', saving: false });

            const saved = localStorage.getItem('wb_student');
            if (saved) {
                try { student.value = JSON.parse(saved); } catch (e) { student.value = null; }
            }

            /* ---------- 进度与关卡 ---------- */
            const progress = ref({ passedCount: 0, totalStars: 0, unlocked: 1, stars: {}, passedLevels: {}, attempts: {} });
            const currentNo = ref(1);

            /* ---------- 单关停留时长 ----------
               累计每个关卡真正停留的时间：切走时结算，切回继续累加；提交时上报并开始下一轮计时 */
            const dwellAcc = {};
            const dwellEnter = {};
            function flushDwell(no) {
                if (!no || !dwellEnter[no]) return;
                dwellAcc[no] = (dwellAcc[no] || 0) + Math.max(0, Date.now() - dwellEnter[no]);
                dwellEnter[no] = 0;
            }
            function currentDwell(no) {
                return (dwellAcc[no] || 0) + (dwellEnter[no] ? Math.max(0, Date.now() - dwellEnter[no]) : 0);
            }
            function resetDwell(no) {
                dwellAcc[no] = 0;
                dwellEnter[no] = Date.now();
            }
            const level = computed(() => allLevels[currentNo.value - 1]);
            const targetSrc = computed(() => {
                const lv = allLevels[currentNo.value - 1];
                return (lv && lv.targetSrc) ? lv.targetSrc : '';
            });

            function isUnlocked(no) {
                // 自由通关模式不锁关，任选挑战；闯关模式按连续通过位置解锁
                if (trainMode.value === 'free') return true;
                return no <= progress.value.unlocked;
            }
            /* 是否已通过：0 星也算通过（记 50 分），只是提醒重做刷星 */
            function isPassed(no) {
                return !!(progress.value.passedLevels && progress.value.passedLevels[no]) || !!progress.value.stars[no];
            }
            function levelIcon(no) {
                if (isPassed(no)) return '✅';
                if (no === currentNo.value) return '▶️';
                return isUnlocked(no) ? '📘' : '🔒';
            }
            function starText(no) {
                const s = progress.value.stars[no] || 0;
                if (s) return '⭐'.repeat(s);
                return isPassed(no) ? '0星' : '';
            }
            const totalLevels = computed(() => allLevels.length);
            const canNext = computed(() => currentNo.value < totalLevels.value && isPassed(currentNo.value));

            /* ---------- 助训模式：闯关 / 自由通关（按任务独立记忆，切换不动成绩） ---------- */
            const trainMode = ref('challenge');
            const modeConfirmOpen = ref(false);

            async function loadMode() {
                // 强制闯关的任务不看服务端记录，直接定死顺序模式
                if (SECTION_UI_CUR.forceChallenge) {
                    trainMode.value = 'challenge';
                    return;
                }
                const r = await getJSON('/api/train/mode?studentId=' + student.value.id + '&sectionId=' + SECTION_ID);
                if (r.ok) trainMode.value = r.mode === 'free' ? 'free' : 'challenge';
            }

            /* 是否存在跳关成果：后面的关过了、前面的关没过（切回闯关时这些关要重新上锁） */
            function hasSkipPass() {
                for (let i = 1; i <= allLevels.length; i++) {
                    if (!isPassed(i)) continue;
                    for (let j = 1; j < i; j++) {
                        if (!isPassed(j)) return true;
                    }
                }
                return false;
            }

            function setMode(mode) {
                // 强制闯关的任务不提供切换
                if (SECTION_UI_CUR.forceChallenge) return;
                if (trainMode.value === mode) return;
                // 切回闯关且有跳关成果时，先确认重新上锁，其余情况直接切
                if (mode === 'challenge' && hasSkipPass()) {
                    modeConfirmOpen.value = true;
                    return;
                }
                applyMode(mode);
            }

            async function applyMode(mode) {
                const r = await postJSON('/api/train/mode', {
                    studentId: student.value.id,
                    sectionId: SECTION_ID,
                    mode: mode
                });
                if (!r.ok) {
                    toast(r.message || '切换失败，稍后再试');
                    return;
                }
                trainMode.value = mode;
                modeConfirmOpen.value = false;
                if (mode === 'free') {
                    toast('已切换到自由通关，所有关卡都能挑战，成绩照常记录');
                } else {
                    toast('已切回闯关模式，未按顺序通过的关卡暂时上锁，星级保留');
                    // 当前正停在重新上锁的关卡时，退回到闯关模式下能进的关卡
                    if (!isUnlocked(currentNo.value)) openLevel(progress.value.unlocked, true);
                }
            }

            /* 服务端返回的是全部小节的汇总进度；助训页只认当前小节的星级与解锁 */
            function unlockedFromStars(stars, total, passedLevels) {
                let level = 1;
                const pm = passedLevels || {};
                while (level < total && (pm[level] || stars[level])) level++;
                return level;
            }
            function applyProgress(p) {
                const sec = p && p.attemptsBySection ? p.attemptsBySection[SECTION_ID] : null;
                if (!sec) {
                    progress.value = { unlocked: 1, stars: {}, passedLevels: {}, attempts: {}, passedCount: 0, totalStars: 0, totalLevels: allLevels.length };
                    return;
                }
                /* 关卡数以前端 levels.js 为准，避免服务端未重启时把 3 关显示成 6 关 */
                const total = allLevels.length || sec.totalLevels || 0;
                progress.value = {
                    unlocked: unlockedFromStars(sec.stars || {}, total, sec.passedLevels || {}),
                    stars: sec.stars || {},
                    passedLevels: sec.passedLevels || {},
                    attempts: sec.attempts || {},
                    passedCount: sec.passedCount || 0,
                    totalStars: sec.totalStars || 0,
                    totalLevels: total
                };
                // 把服务端记录的每关历史最高提示级别同步到前端，刷新后星级提示也准确
                const lvMap = sec.hintLevels || {};
                Object.keys(lvMap).forEach(function (k) {
                    const n = Number(k);
                    hintMaxByLevel[n] = Math.max(hintMaxByLevel[n] || 0, Number(lvMap[k]) || 0);
                });
                hintMax.value = hintMaxByLevel[currentNo.value] || 0;
            }

            /* ---------- 代码存储（整块完整代码 + 自动提取挖空） ---------- */
            const codeA = ref('');      // 自动从 fullCode 提取，不直接给学生编辑
            const codeB = ref('');      // 同上
            const codeC = ref('');      // 同上（组件关卡里 template 引用的 id）
            const codeD = ref('');      // 同上（组件关卡里根模板的组件标签）
            const codeE = ref('');      // 同上（组件关卡里的全局注册语句）
            const fullCode = ref('');   // 整块可运行 Vue setup 代码，学生直接编辑这一块
            let codeStore = {};
            const previewDot = ref(false);

            /* 代码高亮：编辑区文字透明，颜色由这一层负责显示 */
            const codeHtml = computed(() => codeHighlight(fullCode.value));

            function syncCodeScroll(e) {
                const el = e && e.target ? e.target : e;
                if (!el || !el.previousElementSibling) return;
                const pre = el.previousElementSibling;
                // 输入层有横向滚动条时会占掉一部分高度，可滚动范围比高亮层大；
                // 补一节等高内边距，让两层的最大滚动量一致，滚到底也不会错行
                const extra = el.offsetHeight - el.clientHeight;
                pre.style.paddingBottom = (48 + extra) + 'px';
                pre.scrollTop = el.scrollTop;
                pre.scrollLeft = el.scrollLeft;
            }

            /* ---------- 编辑区自动缩进（模仿 IDE） ---------- */
            const INDENT_UNIT = '    ';   // 4 个空格，与代码模板的缩进一致

            /* ---------- 粘贴管控：只允许粘贴到 TODO 挖空区 ---------- */
            /* 找出代码里所有允许填写的挖空区间 [起, 止)：
               // TODO_X ... // TODO_X_END  /  <!-- TODO_X --> ... <!-- TODO_X_END -->  /  {{ TODO_X }} */
            function holeRanges(code) {
                const ranges = [];
                const res = [
                    /\/\/\s*TODO_[A-Z][^\n]*\n[\s\S]*?\/\/\s*TODO_[A-Z]_END/g,
                    /<!--\s*TODO_[A-Z][\s\S]*?-->[\s\S]*?<!--\s*TODO_[A-Z]_END\s*-->/g,
                    /\{\{\s*TODO_[A-Z]\s*\}\}/g
                ];
                res.forEach(function (re) {
                    let m;
                    while ((m = re.exec(code)) !== null) {
                        ranges.push([m.index, m.index + m[0].length]);
                    }
                });
                return ranges;
            }

            /* 整块粘贴的特征：带页面骨架、样式或挖空结束标记 */
            function looksWholePage(text) {
                return /<!DOCTYPE|<html|<head|<style|TODO_[A-Z]_END/i.test(text);
            }

            /* 上报一次粘贴尝试（允许 / 拦截都记），失败静默不影响答题 */
            function logPaste(allowed, text, reason) {
                if (!student.value || !student.value.id) return;
                try {
                    fetch('/api/paste/log', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            studentId: student.value.id,
                            sectionId: SECTION_ID,
                            moduleNo: currentNo.value,
                            allowed: allowed,
                            reason: reason || '',
                            text: String(text || '').slice(0, 2000)
                        })
                    }).catch(function () {});
                } catch (e) { /* 埋点失败静默 */ }
            }

            /** 粘贴：只允许落在 TODO 挖空区；单行 ≤30 字符的小粘贴豁免。
                统一换行 + 按当前行缩进对齐整块代码 */
            function codePaste(e) {
                const clip = e.clipboardData || window.clipboardData;
                if (!clip) return;
                const raw = clip.getData('text');
                if (!raw) return;

                const el = e.target;
                const start = el.selectionStart;
                const end = el.selectionEnd;

                /* 小粘贴豁免：单行、去空白后不超过 30 字符（粘贴变量名、属性名等） */
                const singleLine = raw.indexOf('\n') === -1 && raw.indexOf('\r') === -1;
                const smallPaste = singleLine && raw.trim().length <= 30;

                /* 整块页面代码直接拦（小粘贴也不放行页面骨架片段） */
                if (looksWholePage(raw)) {
                    e.preventDefault();
                    logPaste(false, raw, 'whole');
                    toast('不能整块粘贴。只能把答案填进 TODO 挖空处');
                    return;
                }
                /* 非小粘贴时，粘贴点必须落在某个挖空区间内 */
                if (!smallPaste) {
                    const ranges = holeRanges(el.value);
                    const inHole = ranges.some(function (r) {
                        return start >= r[0] && start <= r[1] && end <= r[1];
                    });
                    if (!inHole) {
                        e.preventDefault();
                        logPaste(false, raw, 'outside');
                        toast('只能在 TODO 挖空处粘贴，其它代码请保持原样');
                        return;
                    }
                }
                logPaste(true, raw, smallPaste ? 'small' : '');

                let text = raw.replace(/\r\n?/g, '\n');

                if (text.indexOf('\n') !== -1) {
                    const lineStart = el.value.lastIndexOf('\n', start - 1) + 1;
                    const before = el.value.slice(lineStart, start);
                    const lead = (before.match(/^[ \t]*/) || [''])[0];

                    // 1. 先去掉粘贴块自身的公共缩进（常见于从别处带缩进复制）
                    let rows = text.split('\n');
                    let common = null;
                    rows.forEach(function (row) {
                        if (!row.trim()) return;
                        const m = (row.match(/^[ \t]*/) || [''])[0];
                        if (common === null || m.length < common.length) common = m;
                    });
                    if (common) {
                        text = rows.map(function (row) {
                            return row.trim() ? row.slice(common.length) : row;
                        }).join('\n');
                    }

                    // 2. 再按当前行的缩进补齐后面每一行，整块才会和所在层级对齐
                    if (lead) {
                        rows = text.split('\n');
                        for (let i = 1; i < rows.length; i++) {
                            if (rows[i].trim()) rows[i] = lead + rows[i];
                        }
                        text = rows.join('\n');
                    }
                }

                if (text === raw) return;   // 不需要调整就交给浏览器默认粘贴
                e.preventDefault();
                el.value = el.value.slice(0, start) + text + el.value.slice(end);
                el.dispatchEvent(new Event('input'));
                nextTick(function () {
                    const at = start + text.length;
                    el.setSelectionRange(at, at);
                    syncCodeScroll(el);
                });
            }

            function codeKeydown(e) {
                // 中文输入法组字期间不拦截按键
                if (e.isComposing || e.keyCode === 229) return;
                if (e.ctrlKey || e.altKey || e.metaKey) return;

                const el = e.target;
                const val = el.value;
                const start = el.selectionStart;
                const end = el.selectionEnd;
                const lineStart = val.lastIndexOf('\n', start - 1) + 1;
                const before = val.slice(lineStart, start);
                const lead = (before.match(/^[ \t]*/) || [''])[0];

                /** 替换文本并把光标落回指定位置 */
                function replace(newVal, caretAt) {
                    e.preventDefault();
                    el.value = newVal;
                    el.dispatchEvent(new Event('input'));
                    nextTick(function () {
                        el.setSelectionRange(caretAt, caretAt);
                        // 立刻同步高亮层滚动，避免它比输入层慢一帧导致光标和文字错行
                        syncCodeScroll(el);
                    });
                }

                // Tab 缩进 / Shift+Tab 反缩进
                if (e.key === 'Tab') {
                    e.preventDefault();
                    const selLineStart = lineStart;
                    let selEndPos = end;
                    if (end > start && val[end - 1] === '\n') selEndPos = end - 1;
                    const nl = val.indexOf('\n', selEndPos);
                    const blockStop = nl === -1 ? val.length : nl;
                    const lines = val.slice(selLineStart, blockStop).split('\n');
                    let firstDelta = 0;
                    let totalDelta = 0;
                    const out = lines.map(function (line, i) {
                        if (e.shiftKey) {
                            let cut = 0;
                            while (cut < INDENT_UNIT.length && line[cut] === ' ') cut++;
                            if (cut === 0 && line[0] === '\t') cut = 1;
                            if (cut > 0) {
                                line = line.slice(cut);
                                if (i === 0) firstDelta -= cut;
                                totalDelta -= cut;
                            }
                            return line;
                        }
                        if (line === '') return line;
                        if (i === 0) firstDelta += INDENT_UNIT.length;
                        totalDelta += INDENT_UNIT.length;
                        return INDENT_UNIT + line;
                    });
                    const newVal2 = val.slice(0, selLineStart) + out.join('\n') + val.slice(blockStop);
                    el.value = newVal2;
                    el.dispatchEvent(new Event('input'));
                    const ns = Math.max(selLineStart, start + firstDelta);
                    const ne = Math.max(ns, end + totalDelta);
                    nextTick(function () { el.setSelectionRange(ns, ne); });
                    return;
                }

                // Enter 自动缩进：上一行以 { ( [ => 结尾时进一级；下一行是右括号时退一级
                if (e.key === 'Enter') {
                    let indent = lead;
                    if (/(?:[{(\[]|=>)\s*$/.test(before)) indent += INDENT_UNIT;
                    const nextChar = (val.slice(end).match(/^\s*(.)/) || [])[1] || '';
                    if (nextChar && ')]}'.indexOf(nextChar) !== -1 && indent.length >= INDENT_UNIT.length) {
                        indent = indent.slice(0, indent.length - INDENT_UNIT.length);
                    }
                    replace(val.slice(0, start) + '\n' + indent + val.slice(end), start + 1 + indent.length);
                    return;
                }

                // 行首输入右大括号时自动退回一级
                if (e.key === '}' && start === end && before.trim() === '' && lead.length >= INDENT_UNIT.length) {
                    const newLead = lead.slice(0, lead.length - INDENT_UNIT.length);
                    replace(val.slice(0, lineStart) + newLead + '}' + val.slice(end), lineStart + newLead.length + 1);
                }
            }

            // 代码草稿按「学生 + 任务小节 + 模板版本」隔离：
            // 各 section 的关卡号都从 1 开始，只用学生 ID 做 key 会让 p3-3 第1关读到 p3-1 第1关的代码
            const CODE_TEMPLATE_VER = 6;
            function storeKey() {
                return 'wb_codes_' + SECTION_ID + '_v' + CODE_TEMPLATE_VER + '_' + (student.value ? student.value.id : 'guest');
            }

            function loadCodes() {
                try {
                    codeStore = JSON.parse(localStorage.getItem(storeKey()) || '{}');
                } catch (e) {
                    codeStore = {};
                }
            }

            /** 模板指纹：模板一改，学生上次保存的旧版代码就作废，避免沿用旧结构 */
            function tplStamp(tpl) {
                const s = String(tpl || '').replace(/\s+/g, '');
                let h = 0;
                for (let i = 0; i < s.length; i++) {
                    h = (h * 31 + s.charCodeAt(i)) | 0;
                }
                return s.length + ':' + h;
            }

            /** 从 position 处的左括号开始，按括号配平找配对的右括号，跳过字符串和注释内容 */
            function findClosingParen(text, start) {
                let depth = 0;
                let quote = '';
                for (let i = start; i < text.length; i++) {
                    const ch = text[i];
                    if (quote) {
                        if (ch === '\\') { i++; continue; }
                        if (ch === quote) quote = '';
                        continue;
                    }
                    // 注释里的括号不参与配平，否则注释写了「(」就会截断代码
                    if (ch === '/' && text[i + 1] === '/') {
                        const nl = text.indexOf('\n', i);
                        if (nl === -1) return -1;
                        i = nl;
                        continue;
                    }
                    if (ch === '/' && text[i + 1] === '*') {
                        const endC = text.indexOf('*/', i + 2);
                        if (endC === -1) return -1;
                        i = endC + 1;
                        continue;
                    }
                    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
                    if (ch === '(') depth++;
                    else if (ch === ')') {
                        depth--;
                        if (depth === 0) return i;
                    }
                }
                return -1;
            }

            /** 去掉代码里的注释（字符串里的 // 和 /* 不算注释） */
            function stripComments(text) {
                let out = '';
                let quote = '';
                for (let i = 0; i < text.length; i++) {
                    const ch = text[i];
                    if (quote) {
                        out += ch;
                        if (ch === '\\') { out += text[i + 1] || ''; i++; continue; }
                        if (ch === quote) quote = '';
                        continue;
                    }
                    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; out += ch; continue; }
                    if (ch === '/' && text[i + 1] === '/') {
                        const nl = text.indexOf('\n', i);
                        if (nl === -1) break;
                        out += '\n';
                        i = nl;
                        continue;
                    }
                    if (ch === '/' && text[i + 1] === '*') {
                        const endC = text.indexOf('*/', i + 2);
                        if (endC === -1) break;
                        i = endC + 1;
                        continue;
                    }
                    out += ch;
                }
                return out;
            }

            /** 组件关卡里 template: '#xxx' 的 id，学生没填时返回空 */
            function findTemplateId(full) {
                const m = String(full || '').match(/template:\s*'#([^']*)'/);
                if (!m) return '';
                const v = m[1].trim();
                if (!v || v.indexOf('TODO') !== -1) return '';
                return v;
            }

            /** 组件关卡里根模板的组件标签：<!-- TODO_X --> ... <!-- TODO_X_END -->，字母由关卡配置 */
            function findTagHole(full, key) {
                const k = key || 'D';
                const re = new RegExp('<!--\\s*TODO_' + k + '[^\\n]*-->([\\s\\S]*?)<!--\\s*TODO_' + k + '_END\\s*-->');
                const m = String(full || '').match(re);
                return m ? m[1].trim() : '';
            }

            /** 组件关卡里的注册语句：// TODO_X ... // TODO_X_END，字母由关卡配置 */
            function findRegHole(full, key) {
                const k = key || 'E';
                const text = String(full || '');
                const m = text.match(new RegExp('\\/\\/\\s*TODO_' + k + '[^\\n]*\\n([\\s\\S]*?)\\/\\/\\s*TODO_' + k + '_END'));
                if (m) {
                    const raw = m[1];
                    // 区间里只剩注释时视为没写
                    return stripComments(raw).trim() ? raw.trim() : '';
                }
                // 兜底：学生把 TODO_E 注释删了，就在代码里找注册语句
                const line = text.split('\n').find(function (l) {
                    return /\.component\s*\(/.test(l) && l.trim().indexOf('//') !== 0;
                });
                return line ? line.trim() : '';
            }

            /** 从完整 Vue 代码里自动提取 codeA（JS 挖空）和 codeB（模板属性名） */
            function extractHoles(full, propName, level) {
                // 组件关卡里注册 / 标签用的 TODO 字母，默认 E / D，个别关卡可以按自然顺序改成 B / C
                const regKey = (level && level.regKey) || 'E';
                const tagKey = (level && level.tagKey) || 'D';
                const blockKey = (level && level.blockKey) || 'B';
                // 1. codeA：优先取 TODO_A ... TODO_A_END 之间的代码
                let holeA = '';
                const aMatch = full.match(/\/\/ TODO_A[^\n]*\n([\s\S]*?)\/\/ TODO_A_END/);
                if (aMatch) {
                    const raw = aMatch[1].trim();
                    // 区间里只剩注释（例如旧版被注释掉了）时视为没写，交给下面的名字兜底
                    if (raw && stripComments(raw).trim()) holeA = raw;
                }

                // 组件关卡：模板挖空是一个 HTML 区块 <!-- TODO_X --> ... <!-- TODO_X_END -->，字母由关卡配置
                const bBlock = full.match(new RegExp('<!--\\s*TODO_' + blockKey + '[^\\n]*-->([\\s\\S]*?)<!--\\s*TODO_' + blockKey + '_END\\s*-->'));
                if (bBlock) {
                    return {
                        codeA: holeA,
                        codeB: bBlock[1].trim(),
                        codeC: findTemplateId(full),
                        codeD: findTagHole(full, tagKey),
                        codeE: findRegHole(full, regKey)
                    };
                }

                // 兜底：学生把 TODO 注释删了，就按属性名找 X = computed(...) 整段
                // 声明关键字 const / let / var 都算；先剔掉注释，避免抓到注释掉的旧版
                if (!holeA && propName) {
                    const clean = stripComments(full);
                    const re = new RegExp('(?:const|let|var)\\s+' + propName + '\\s*=\\s*computed(?:\\s*<[^>]*>)?\\s*\\(');
                    const m = clean.match(re);
                    if (m) {
                        const openIdx = m.index + m[0].length - 1; // 指向 computed 后面的左括号
                        const closeIdx = findClosingParen(clean, openIdx);
                        if (closeIdx !== -1) {
                            let end = closeIdx + 1;
                            if (clean[end] === ';') end++;
                            holeA = clean.slice(m.index, end).trim();
                        }
                    }
                }

                // 2. codeB：优先取 data-check 元素里的插值内容
                //    学生写成表达式（如 {{ destAddress || '未填写' }}）也能取对，
                //    不会误抓 v-for 的循环变量（如 {{ p }}）
                let holeB = '';
                const bTodo = /\{\{\s*TODO_B\s*\}\}/.test(full);
                if (bTodo) {
                    holeB = '';
                } else if (propName) {
                    // a) data-check="属性名" 元素里的 {{ ... }}（前面可能有 ¥ 等文字）
                    const dcRe = new RegExp('data-check="' + propName + '"[^>]*>([^<]*?)\\{\\{([\\s\\S]*?)\\}\\}');
                    const dcMatch = full.match(dcRe);
                    if (dcMatch) {
                        const inner = dcMatch[2].trim();
                        if (inner && inner.indexOf('TODO') === -1) holeB = inner;
                    }
                    // b) 页面上任意位置出现 {{ 属性名 }}
                    if (!holeB) {
                        const bRe = new RegExp('\\{\\{\\s*' + propName + '\\s*\\}\\}');
                        if (bRe.test(full)) holeB = propName;
                    }
                }
                if (!holeB && !bTodo) {
                    // 兜底：学生给属性改了别的名字，从后往前取最后一个纯标识符插值
                    // 排除 v-for 的循环变量，避免抓成 {{ p }}
                    const loopVars = [];
                    const forRe = /v-for\s*=\s*"\s*(\w+)\s+in\s+/g;
                    let fm;
                    while ((fm = forRe.exec(full)) !== null) loopVars.push(fm[1]);
                    const allMustache = full.match(/\{\{\s*(\w+)\s*\}\}/g) || [];
                    for (let i = allMustache.length - 1; i >= 0; i--) {
                        const name = allMustache[i].replace(/[{}]/g, '').trim();
                        if (name.indexOf('TODO') === -1 &&
                            /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name) &&
                            loopVars.indexOf(name) === -1) {
                            holeB = name;
                            break;
                        }
                    }
                }
                return { codeA: holeA, codeB: holeB, codeC: findTemplateId(full), codeD: findTagHole(full, tagKey), codeE: findRegHole(full, regKey) };
            }

            function resetCode() {
                // 恢复到关卡原始模板（TODO 占位）
                fullCode.value = level.value.codeTemplate || '';
                const holes = extractHoles(fullCode.value, level.value.prop, level.value);
                codeA.value = holes.codeA;
                codeB.value = holes.codeB;
                codeC.value = holes.codeC;
                codeD.value = holes.codeD;
                codeE.value = holes.codeE;
                codeStore[currentNo.value] = { tv: tplStamp(level.value.codeTemplate), full: fullCode.value, a: codeA.value, b: codeB.value, c: codeC.value, d: codeD.value, e: codeE.value };
                localStorage.setItem(storeKey(), JSON.stringify(codeStore));
                // 重新来过 = 新一轮：AI 补全次数重新计算；看过的 2/3 级提示仍永久计入本关星级封顶
                hintMax.value = hintMaxByLevel[currentNo.value] || 0;
                // 对话也回到本关最初状态
                messages.value.forEach(function (m) { if (m.timer) clearInterval(m.timer); });
                messages.value = [];
                question.value = '';
                thinking.value = false;
                lastResultText = '';
                hintOpen.value = false;
                maxHint.value = null;
                talked[currentNo.value] = true;
                enterLevel(currentNo.value);
                postJSON('/api/train/round', {
                    studentId: student.value ? student.value.id : 0,
                    sectionId: SECTION_ID,
                    moduleNo: currentNo.value
                });
                toast('已恢复到关卡原始代码模板；看过的 2/3 级提示仍计入本关星级');
                schedulePreview();
            }

            /* ---------- 对话 ---------- */
            const messages = ref([]);
            const question = ref('');
            const chatBody = ref(null);
            const thinking = ref(false);
            const talked = {};

            function scrollBottom() {
                nextTick(function () {
                    if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight;
                });
            }

            function coachSay(text, instant) {
                // 埋点：小智每说一个气泡记 1 次对话（预设台词统一 origin=preset）
                if (window.track) window.track.dialogue('train', 'preset', SECTION_ID);
                // 必须是响应式对象，否则打字机改 shown 不会触发重新渲染，最后一条会一直空白
                const m = reactive({ role: 'coach', type: 'text', full: String(text), shown: instant ? String(text) : '' });
                messages.value.push(m);
                if (instant) {
                    scrollBottom();
                    return;
                }
                let i = 0;
                m.timer = setInterval(function () {
                    i += 1;
                    m.shown = m.full.slice(0, i);
                    scrollBottom();
                    if (i >= m.full.length) clearInterval(m.timer);
                }, 22);
            }

            function pushCard(title, items) {
                messages.value.push({ role: 'coach', type: 'card', title: title, items: items || [] });
                scrollBottom();
            }

            function pushTip(title, text) {
                messages.value.push({ role: 'coach', type: 'tip', title: title, text: text });
                scrollBottom();
            }

            function enterLevel(no) {
                const lv = allLevels[no - 1];
                const talks = (window.LEVEL_TALK && window.LEVEL_TALK[SECTION_ID]) || [];
                coachSay(talks[no - 1] || ('第 ' + no + ' 关：' + lv.goal + '。'));
                const comp = !!SECTION_UI_CUR.component;
                const items = ['🎯 目标：' + lv.goal];
                // 通关要点已显示在代码编辑区上方的任务卡里，小智不再重复
                items.push(comp
                    ? '🛠 本关要写：' + (lv.holeTip || '按代码里的 TODO 注释填写')
                    : SECTION_UI_CUR.propLabel + '：' + (lv.bAnswer || lv.prop) + SECTION_UI_CUR.propTip);
                items.push(comp
                    ? '写完后点「提交评价」，小智会真实运行你的代码来批改'
                    : (SECTION_ID === 'p3-3'
                        ? '模板绑定处写要显示的数据，比如 sender.name，不用写双大括号'
                        : '模板绑定处只写名字，不用写双大括号'));
                pushCard('📋 第 ' + no + ' 关任务', items);
                // 生命周期第 2 关：onUpdated 死循环是难点，布置任务后单独高亮提示
                if (SECTION_ID === 'p3-3' && no === 2) {
                    pushTip('🔥 本关难点提示：lastCount 不能省', '这一关最容易踩的坑：在 onUpdated 里直接给 updateCount 加 1，会把你自己的这次更新再次触发，形成死循环，计数器一下子跳到 100。\n\n破解办法：在 onUpdated 外面用 let 记住「上一次的件数」lastCount。每次进来先判断件数有没有真的变化——没变就直接 return，变了才更新记事本并 +1。\n\n一句话：lastCount 是拿来「对暗号」的记事本，删掉它就会死循环，所以不能省。');
                }
                // 子向父第 2 关：带参 emit 是本节的难点，布置任务后单独高亮提示
                if (SECTION_ID === 'p4-4' && no === 2) {
                    pushTip('🔥 本关难点提示：emit 的第二个参数', '两张卡摆在页面上，子组件如果只报「有人签收了」，父组件根本不知道改哪一张。\n\n关键写法：子组件发事件时把运单号一起带上——context.emit("sign", props.waybill.no)；父组件的处理函数写成 onSign(no) 接住这个号，再用 for 循环一条一条比对 waybills.value[i].no === no，找到那一条才改它的状态。\n\n判分会真的点第一张、再点第二张：只改被点的那一张、另一张不动，才算过。只改状态不计数也过不了。');
                }
            }

            function openLevel(no, silent) {
                if (!isUnlocked(no)) {
                    toast('先通过第 ' + (no - 1) + ' 关，这一关才会解锁');
                    return;
                }
                // 切关前先结算上一关的停留时间，再开始本关计时
                const prevNo = currentNo.value;
                flushDwell(currentNo.value);
                currentNo.value = no;
                maxHint.value = null;
                if (!dwellEnter[no]) dwellEnter[no] = Date.now();
                // 记录学习位置，供课程地图的「继续学习」使用
                localStorage.setItem('wb_last_pos', JSON.stringify({ section: SECTION_ID, module: 'train', level: no }));
                // 提示级别按关卡各自记忆，避免上一关的提示把这一关的星级也压下去
                hintMax.value = hintMaxByLevel[no] || 0;
                // 优先用学生上次保存的完整代码；没有就用关卡原始模板
                const saved = codeStore[no];
                const tpl = (allLevels[no - 1].codeTemplate || '').trim();
                // 旧版模板只有 script 片段，没有完整页面结构，直接丢弃换新模板；
                // 模板指纹对不上（老师改过模板）也丢弃，避免沿用旧结构
                const savedOk = saved && saved.full && saved.full.indexOf('<!DOCTYPE') !== -1
                    && saved.tv === tplStamp(tpl);
                fullCode.value = (savedOk ? saved.full : tpl).replace(/\r\n?/g, '\n');
                const holes = extractHoles(fullCode.value, allLevels[no - 1].prop, allLevels[no - 1]);
                codeA.value = holes.codeA;
                codeB.value = holes.codeB;
                codeC.value = holes.codeC;
                codeD.value = holes.codeD;
                codeE.value = holes.codeE;
                previewDot.value = false;
                // 手动切到另一关时，对话回到该关的初始状态，避免上一关的提示/答案串进来
                const switched = !silent && prevNo !== no;
                if (switched) {
                    messages.value.forEach(function (m) { if (m.timer) clearInterval(m.timer); });
                    messages.value = [];
                    question.value = '';
                    thinking.value = false;
                    lastResultText = '';
                    hintOpen.value = false;
                }
                if (!silent) scrollBottom();
                if (switched || !talked[no]) {
                    talked[no] = true;
                    enterLevel(no);
                }
                schedulePreview();
                // 切换关卡时两层都回到顶部，保证光标和文字从第一行就对齐
                nextTick(function () {
                    if (!codeFrame.value) return;
                    codeFrame.value.scrollTop = 0;
                    codeFrame.value.scrollLeft = 0;
                    syncCodeScroll(codeFrame.value);
                });
            }

            /* ---------- 提示 ---------- */
            const hintOpen = ref(false);
            const maxHint = ref(null);   // 放大编辑窗时左栏当前展示的提示
            // 每关本会话内用过的最高提示级别：只用于界面提示"本关最高几星"，
            // 真正的星级封顶由后端按本轮 hint_logs 计算
            const hintMax = ref(0);
            const hintMaxByLevel = {};
            /* 小智答案是否允许复制：默认关闭，由教师端开关控制 */
            const answerCopyAllowed = ref(false);

            function hintCopyGuard(e) {
                if (!answerCopyAllowed.value) {
                    e.preventDefault();
                    toast('小智的答案默认不可复制');
                }
            }

            function hintContext(e) {
                if (!answerCopyAllowed.value) e.preventDefault();
            }

            function hintName(lv) {
                return lv === 1 ? '思路提示' : (lv === 2 ? '代码框架' : '完整参考');
            }

            async function takeHint(lv, origin) {
                hintOpen.value = false;
                const r = await postJSON('/api/hint', {
                    studentId: student.value.id,
                    sectionId: SECTION_ID,
                    moduleNo: currentNo.value,
                    level: lv,
                    origin: origin || 'self'
                });
                if (r.ok) {
                    hintMaxByLevel[currentNo.value] = Math.max(hintMaxByLevel[currentNo.value] || 0, lv);
                    hintMax.value = hintMaxByLevel[currentNo.value];
                }
                messages.value.push({
                    role: 'coach',
                    type: 'hint',
                    title: lv + ' 级提示 · ' + hintName(lv),
                    text: level.value.hints[lv]
                });
                maxHint.value = { level: lv, name: hintName(lv), text: level.value.hints[lv] };
                // 本轮星级封顶看用过的最高提示级别，避免先看 3 级再点 2 级时提示成"最高 2 星"
                const usedMaxLv = hintMaxByLevel[currentNo.value] || 0;
                if (usedMaxLv >= 2) toast('本轮已用最高 ' + usedMaxLv + ' 级提示，本关最高 ' + (usedMaxLv === 2 ? 2 : 1) + ' 星');
                scrollBottom();
            }

            /* ---------- 提问 ---------- */
            let lastResultText = '';

            async function ask() {
                const text = question.value.trim();
                if (!text) return;
                messages.value.push({ role: 'me', type: 'text', shown: text });
                question.value = '';
                // 先放一个“正在思考”占位，避免等模型时看起来没反应
                const waiting = reactive({ role: 'coach', type: 'text', full: '正在思考…', shown: '正在思考…' });
                messages.value.push(waiting);
                scrollBottom();
                const r = await postJSON('/api/chat', {
                    studentId: student.value.id,
                    sectionId: SECTION_ID,
                    moduleNo: currentNo.value,
                    message: text,
                    codeA: codeA.value,
                    codeB: codeB.value,
                    lastResult: lastResultText,
                    hintLevel: hintMax.value
                });
                // 模型回复通常较长，直接整段显示，不再逐字打
                if (window.track) window.track.dialogue('train', r.source === 'llm' ? 'llm' : 'rule', SECTION_ID);
                waiting.full = String(r.reply || '我这边没听清，你再说一遍？');
                waiting.shown = waiting.full;
                scrollBottom();
            }

            /* ---------- 预览 ---------- */
            const previewFrame = ref(null);
            const codeFrame = ref(null);
            let previewTimer = null;

            function schedulePreview() {
                clearTimeout(previewTimer);
                previewTimer = setTimeout(renderPreview, 700);
            }

            async function renderPreview() {
                if (!previewFrame.value) return;
                clearRuntimeDiag();
                const r = await window.Runner.renderInto(level.value, codeA.value, codeB.value, codeC.value, codeD.value, codeE.value, fullCode.value);
                if (!r.ok) toast('代码暂时跑不起来：' + r.message);
            }

            /* ---------- 代码诊断：本地规则 + 运行期错误 ---------- */
            const diagList = ref([]);
            const diagOpen = ref(false);
            let diagTimer = null;

            function pickDiag(items) {
                const seen = {};
                const out = [];
                items.forEach(function (d) {
                    const k = d.kind + '|' + d.message;
                    if (seen[k]) return;
                    seen[k] = 1;
                    out.push(d);
                });
                return out.sort(function (a, b) { return (a.line || 9999) - (b.line || 9999); }).slice(0, 5);
            }

            function clearRuntimeDiag() {
                diagList.value = diagList.value.filter(function (d) { return d.kind !== 'runtime'; });
            }

            function runDiag() {
                const local = window.CodeDiag ? window.CodeDiag.analyze(fullCode.value || '') : [];
                const keep = diagList.value.filter(function (d) { return d.kind === 'runtime'; });
                diagList.value = pickDiag(keep.concat(local));
            }

            function scheduleDiag() {
                clearTimeout(diagTimer);
                diagTimer = setTimeout(runDiag, 350);
            }

            function onDiagMessage(e) {
                const d = e.data;
                if (!d || d.__coachDiag !== 1) return;
                const whole = (fullCode.value || '').indexOf('<html') !== -1;
                diagList.value = pickDiag(diagList.value.concat([{
                    kind: 'runtime',
                    line: whole ? (Number(d.line) || 0) : 0,
                    message: String(d.message || '运行出错').slice(0, 120)
                }]));
                diagOpen.value = true;
            }
            window.addEventListener('message', onDiagMessage);

            function jumpToLine(n) {
                const ta = codeFrame.value;
                if (!ta || !n) return;
                const rows = (fullCode.value || '').split('\n');
                let pos = 0;
                for (let i = 0; i < n - 1 && i < rows.length; i++) pos += rows[i].length + 1;
                ta.focus();
                ta.setSelectionRange(pos, pos + (rows[n - 1] || '').length);
                ta.scrollTop = Math.max(0, (n - 3) * 21);
                if (ta.previousElementSibling) ta.previousElementSibling.scrollTop = ta.scrollTop;
            }

            /* ---------- AI 补全：只补光标所在的那一处挖空 ---------- */
            const aiBusy = ref(false);
            const aiCompleteAllowed = ref(true);
            const aiConfirmOpen = ref(false);
            let pendingAi = null;

            /** 通关要点等文案里的 TODO_A / TODO_B 标签高亮（先转义再包一层标签） */
            function hlTodo(s) {
                const escaped = String(s == null ? '' : s)
                    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                return escaped.replace(/TODO_([A-Z])(?![A-Z0-9_])/g, '<span class="todo-mark">TODO_$1</span>');
            }

            /** 行首缩进（返回 TODO 标记所在行前面的空白） */
            function lineIndentAt(code, idx) {
                const ls = code.lastIndexOf('\n', idx - 1) + 1;
                const prefix = code.slice(ls, idx);
                const m = prefix.match(/^[ \t]*/);
                return m ? m[0] : '';
            }

            function holeSpans(code) {
                const out = [];
                let m;
                const re1 = /\/\/\s*TODO_([A-Z])[^\n]*\n([\s\S]*?)([^\S\n]*\/\/\s*TODO_\1_END)/g;
                while ((m = re1.exec(code)) !== null) {
                    const bodyStart = m.index + m[0].indexOf('\n') + 1;
                    const endInMatch = m[0].lastIndexOf('//');
                    const endStart = m.index + endInMatch;
                    const lineStartInMatch = m[0].lastIndexOf('\n') + 1;
                    out.push({
                        key: m[1], kind: 'js',
                        start: m.index, end: m.index + m[0].length,
                        bodyStart: bodyStart, bodyEnd: bodyStart + m[2].length,
                        endStart: endStart,
                        endIndent: m[0].slice(lineStartInMatch, endInMatch),
                        indent: lineIndentAt(code, m.index)
                    });
                }
                const re2 = /(<!--\s*TODO_([A-Z])(?:\s*_START)?[\s\S]*?-->)([\s\S]*?)([^\S\n]*<!--\s*TODO_\2_END\s*-->)/g;
                while ((m = re2.exec(code)) !== null) {
                    const bodyStart = m.index + m[1].length;
                    const endInMatch = m[0].lastIndexOf('<!--');
                    const endStart = m.index + endInMatch;
                    const lineStartInMatch = m[0].lastIndexOf('\n') + 1;
                    out.push({
                        key: m[2], kind: 'html',
                        start: m.index, end: m.index + m[0].length,
                        bodyStart: bodyStart, bodyEnd: bodyStart + m[3].length,
                        endStart: endStart,
                        endIndent: m[0].slice(lineStartInMatch, endInMatch),
                        indent: lineIndentAt(code, m.index)
                    });
                }
                const re3 = /\{\{\s*TODO_([A-Z])\s*\}\}/g;
                while ((m = re3.exec(code)) !== null) {
                    /* 只替换花括号里的 TODO_X 占位符，保留外面的 {{ }} */
                    const tkStart = m.index + m[0].indexOf('TODO_');
                    const tkEnd = tkStart + ('TODO_' + m[1]).length;
                    out.push({ key: m[1], kind: 'bind', start: m.index, end: m.index + m[0].length, bodyStart: tkStart, bodyEnd: tkEnd, endStart: tkEnd, endIndent: '', indent: '' });
                }
                return out.sort(function (a, b) { return a.start - b.start; });
            }

            /** 把 AI 返回的代码片段规整后写进挖空标记内部：去围栏/去标记行/按 TODO 行缩进对齐/补足换行 */
            function applyAiFill(code, hit, raw) {
                let text = String(raw == null ? '' : raw).replace(/\r\n?/g, '\n');
                // 模型前后若带说明文字，优先只取代码块里的内容
                const fenced = /```[a-zA-Z0-9_-]*\s*\n([\s\S]*?)\n?```/.exec(text);
                if (fenced) text = fenced[1];
                // 去掉模型照抄的 TODO 标记（整行，或粘在代码行尾的 _END 标记）
                text = text.split('\n').map(function (ln) {
                    return ln
                        .replace(/\s*\/\/\s*TODO_[A-Z](?:_END)?\s*$/, '')
                        .replace(/\s*<!--\s*TODO_[A-Z](?:_END)?\s*-->\s*$/, '');
                }).filter(function (ln) {
                    return !/^\s*(\/\/|<!--)\s*TODO_[A-Z][^\n]*$/.test(ln);
                }).join('\n');
                text = text.replace(/^\n+|\n+$/g, '');
                if (!text.trim()) return code;

                if (hit.kind === 'bind') {
                    let token = text.trim().replace(/^\{\{\s*/, '').replace(/\s*\}\}$/, '').trim();
                    token = token.split('\n')[0].trim();
                    token = token.replace(/[^\w$.]/g, '');
                    if (!token) return code;
                    return code.slice(0, hit.bodyStart) + token + code.slice(hit.bodyEnd);
                }

                // 去掉片段自带的公共缩进，再统一按 TODO 标记所在行的缩进补齐
                let rows = text.split('\n');
                let minIndent = null;
                rows.forEach(function (row) {
                    if (!row.trim()) return;
                    const m = (row.match(/^[ \t]*/) || [''])[0];
                    if (minIndent === null || m.length < minIndent) minIndent = m.length;
                });
                if (minIndent) {
                    rows = rows.map(function (row) { return row.trim() ? row.slice(minIndent) : ''; });
                }
                const base = hit.indent || '';
                const body = rows.map(function (row) { return row.trim() ? base + row : ''; }).join('\n');
                // 直接把「开始标记行之后」到「END 标记本身之前」的整段区域重写，
                // 保证多行代码全部落在标记中间，END 标记单独一行、缩进与原标记一致
                const cutEnd = (hit.endStart != null ? hit.endStart : hit.bodyEnd);
                const endIndent = hit.endIndent || '';
                const wrapped = hit.kind === 'js'
                    ? (body + '\n' + endIndent)
                    : ('\n' + body + '\n' + endIndent);
                return code.slice(0, hit.bodyStart) + wrapped + code.slice(cutEnd);
            }

            /** 本关一共有几处挖空（按原始模板里的 TODO 字母去重统计） */
            function holeKeyCount(template) {
                const keys = {};
                const re = /TODO_([A-Z])(?![A-Z_])/g;
                let m;
                while ((m = re.exec(String(template || ''))) !== null) keys[m[1]] = 1;
                return Object.keys(keys).length;
            }

            function aiCompleteOne() {
                if (aiBusy.value) return;
                if (!student.value || !student.value.id) { toast('请先登录'); return; }
                if (!aiCompleteAllowed.value) { toast('老师暂时关闭了 AI 补全'); return; }
                const ta = codeFrame.value;
                if (!ta) return;
                const code = fullCode.value || '';
                const spans = holeSpans(code);
                if (!spans.length) { toast('这一关没有待补的挖空'); return; }
                const pos = ta.selectionStart;
                const hit = spans.filter(function (s) { return pos >= s.start && pos <= s.end; })[0];
                if (!hit) { toast('先把光标放进 TODO 挖空里，再点 AI 补全'); return; }
                // 先用弹窗明确告知 AI 补全会降星，避免学生以为只是普通功能
                pendingAi = { hit: hit, code: code, no: currentNo.value, lv: level.value };
                aiConfirmOpen.value = true;
            }

            async function aiConfirmGo() {
                aiConfirmOpen.value = false;
                if (!pendingAi || aiBusy.value) return;
                const job = pendingAi;
                pendingAi = null;
                const hit = job.hit;
                aiBusy.value = true;
                try {
                    const r = await postJSON('/api/train/complete', {
                        studentId: student.value.id,
                        sectionId: SECTION_ID,
                        moduleNo: job.no,
                        holeKey: hit.key,
                        code: job.code,
                        prop: job.lv.prop || '',
                        hint: [job.lv.holeTip, job.lv.goal].filter(function (v) { return !!v; }).join('；')
                    });
                    if (!r || !r.ok) { toast((r && r.message) || '补全失败，稍后再试'); return; }
                    const filled = applyAiFill(job.code, hit, r.code);
                    if (filled === job.code) { toast('AI 这次没给出能用的代码，稍后再试或自己写一下'); return; }
                    fullCode.value = filled;
                    clearRuntimeDiag();
                    if (r.support) {
                        toast('已补全 TODO_' + hit.key + '：本关已用 AI 补全 ' + r.support.aiUses + ' 次（每次降 1 星），当前最高可得 ' + r.support.potentialStars + ' 星');
                    } else {
                        toast('已补全 TODO_' + hit.key + '，先看懂再改成自己的写法');
                    }
                } catch (e) {
                    toast('补全失败，检查一下网络');
                } finally {
                    aiBusy.value = false;
                }
            }

            /* ---------- 提交 ---------- */
            const failCount = {};
            const tab = ref('code');
            const taskCardOpen = ref(true);   // 任务描述卡展开/收起，收起后给代码区让出空间
            const editorMax = ref(false);     // 代码编辑窗放大（左栏提示/补全/错误，右栏大代码区）

            function toggleEditorMax() {
                editorMax.value = !editorMax.value;
                if (editorMax.value) {
                    tab.value = 'code';
                    taskCardOpen.value = true;
                }
            }

            function switchTab(t) {
                tab.value = t;
                if (t !== 'code' && editorMax.value) editorMax.value = false;
                if (t === 'preview') {
                    previewDot.value = false;
                    renderPreview();
                }
            }

            async function submit() {
                if (thinking.value) return;
                if (window.track) window.track.action('submit_attempt', SECTION_ID);
                // 提交前先从完整代码里抠出各处理挖空
                const holes = extractHoles(fullCode.value, level.value.prop, level.value);
                codeA.value = holes.codeA;
                codeB.value = holes.codeB;
                codeC.value = holes.codeC;
                codeD.value = holes.codeD;
                codeE.value = holes.codeE;

                thinking.value = true;
                scrollBottom();
                const started = Date.now();
                const lv = level.value;
                let result;
                try {
                    result = await window.Runner.evaluate(lv, codeA.value, codeB.value, codeC.value, codeD.value, codeE.value, fullCode.value);
                } catch (e) {
                    result = { passed: false, checks: [], cases: [], failReason: '评测出错：' + e.message };
                }
                const wait = 1200 - (Date.now() - started);
                if (wait > 0) await sleep(wait);

                // 先出成绩单：批改结果不依赖后端保存，数据库慢或网络卡时学生也能马上看到反馈
                const dwellMs = Math.round(currentDwell(lv.no));
                const msg = reactive({
                    role: 'coach',
                    type: 'result',
                    title: result.passed ? '📮 成绩单 · 第 ' + lv.no + ' 关通过' : '📮 成绩单 · 第 ' + lv.no + ' 关还没过',
                    passed: result.passed,
                    stars: null,
                    attemptStars: null,
                    starDetail: '',
                    checks: result.checks || [],
                    cases: result.cases || [],
                    failReason: result.failReason || '',
                    diagnosed: false,
                    diagnosing: false
                });
                messages.value.push(msg);
                scrollBottom();

                // 再保存成绩：最多等 15 秒，避免数据库慢时按钮一直转圈
                let resp;
                try {
                    resp = await Promise.race([
                        postJSON('/api/submit', {
                            studentId: student.value.id,
                            sectionId: SECTION_ID,
                            moduleNo: lv.no,
                            passed: result.passed,
                            codeA: codeA.value,
                            codeB: codeB.value,
                            holeTotal: holeKeyCount(lv.codeTemplate),
                            resultDetail: { checks: result.checks, cases: result.cases },
                            failReason: result.failReason || '',
                            dwellMs: dwellMs
                        }),
                        new Promise(function (resolve) {
                            setTimeout(function () {
                                resolve({ ok: false, message: '成绩保存超时，刷新后可在成绩里查看' });
                            }, 15000);
                        })
                    ]);
                } catch (e) {
                    resp = { ok: false, message: '成绩保存失败，请检查网络' };
                }
                resetDwell(lv.no);

                if (resp.ok) {
                    msg.attemptStars = Number(resp.stars) || 0;
                    msg.starDetail = resp.starDetail || '';
                    applyProgress(resp.progress);
                    // 关卡星级按历史最高记录：重做时本次星级较低，不能把成绩单显示成降星
                    const best = (progress.value.stars && progress.value.stars[lv.no] != null)
                        ? Number(progress.value.stars[lv.no]) : msg.attemptStars;
                    msg.stars = Math.max(msg.attemptStars, best);
                } else if (resp.message) {
                    // 闯关模式下提交了还没解锁的关卡等后端拦截，提示原因
                    toast(resp.message);
                }
                thinking.value = false;
                scrollBottom();

                if (result.passed) {
                    lastResultText = '已通过';
                    failCount[lv.no] = 0;
                    const zeroStarTip = (msg.stars === 0)
                        ? '注意：这次是 0 星，0 星只有 50 分，建议点右上角「重新来过」重做一次，把星级刷上去。'
                        : '';
                    const lowerNote = (msg.attemptStars != null && msg.stars != null && msg.attemptStars < msg.stars)
                        ? '本次提交是 ' + msg.attemptStars + ' 星，本关按历史最高 ' + msg.stars + ' 星记录。'
                        : '';
                    coachSay('漂亮！这一关过了，' + (lv.no < totalLevels.value
                        ? '第 ' + (lv.no + 1) + ' 关已经解锁，点"下一关"继续。'
                        : SECTION_ID === 'p3-3'
                            ? '恭喜！生命周期三个钩子你都用明白了，onMounted 做事、onUpdated 记变化、onUnmounted 清尾巴！'
                            : SECTION_ID === 'p3-2'
                                ? '全部通关，侦听器的变化追踪已经掌握了！'
                                : '全部通关！「' + SECTION_UI_CUR.name + '」这几关你都掌握了。')
                        + (lowerNote ? '\n' + lowerNote : '')
                        + (zeroStarTip ? '\n' + zeroStarTip : ''));
                } else {
                    lastResultText = result.failReason || '未通过';
                    failCount[lv.no] = (failCount[lv.no] || 0) + 1;
                    const n = failCount[lv.no];
                    let extra = '';
                    if (n === 1) {
                        extra = '先别急着改代码，回到题目想一想：这一步到底要算什么？';
                    } else if (n === 2) {
                        extra = '你的框架部分都没问题，重点看你自己填的这两处，是不是漏了某种情况。';
                    } else {
                        extra = '要不点一下"提示"，我给你个思路，1 级提示不降星。';
                        if (n === 3) takeHint(1, 'auto');
                    }
                    coachSay((result.failReason || '这次还没过。') + '\n' + extra);
                }
            }

            /* ---------- 错因诊断：失败后让小智定位（1 级梯度，只给方向不给答案） ---------- */
            async function diagnose(m) {
                if (!m || m.diagnosed || m.diagnosing) return;
                m.diagnosing = true;
                let r;
                try {
                    r = await postJSON('/api/train/diagnose', {
                        studentId: student.value.id,
                        sectionId: SECTION_ID,
                        moduleNo: currentNo.value,
                        failReason: m.failReason || lastResultText,
                        checks: (m.checks || []).concat(m.cases || []),
                        code: {
                            a: codeA.value, b: codeB.value, c: codeC.value,
                            d: codeD.value, e: codeE.value
                        }
                    });
                } catch (e) {
                    r = { ok: false, message: '网络不太顺，稍后再试' };
                }
                m.diagnosing = false;
                if (!r || !r.ok) {
                    toast((r && r.message) || '小智暂时没空，先按成绩单自己排一遍');
                    return;
                }
                m.diagnosed = true;
                if (window.track) window.track.action('train_diagnose', SECTION_ID);
                const msg = reactive({ role: 'coach', type: 'text', full: String(r.reply || '按失败项一条条对，改完再提交。'), shown: '' });
                messages.value.push(msg);
                msg.shown = msg.full;
                scrollBottom();
            }

            function nextLevel() {
                if (canNext.value) openLevel(currentNo.value + 1);
            }

            /* ---------- 教师入口 ---------- */
            const teacherOpen = ref(false);
            const teacherPwd = ref('');
            const teacherPwdShow = ref(false);
            const teacherErr = ref('');
            const teacherCaptchaNeeded = ref(false);
            const teacherCaptchaSvg = ref('');
            const teacherCaptchaToken = ref('');
            const teacherCaptchaCode = ref('');

            async function loadTeacherCaptcha() {
                const r = await getJSON('/api/teacher/captcha');
                if (r && r.ok) {
                    teacherCaptchaSvg.value = r.svg || '';
                    teacherCaptchaToken.value = r.token || '';
                    teacherCaptchaCode.value = '';
                }
            }

            async function teacherLogin() {
                teacherErr.value = '';
                // 去掉首尾空格，避免复制粘贴带空格导致口令对不上
                const pwdText = String(teacherPwd.value || '').trim();
                if (!pwdText) {
                    teacherErr.value = '请输入教师口令';
                    return;
                }
                const body = { pwd: pwdText };
                if (teacherCaptchaNeeded.value) {
                    const code = String(teacherCaptchaCode.value || '').trim();
                    if (!code) {
                        teacherErr.value = '请输入图片中的验证码';
                        return;
                    }
                    body.captchaToken = teacherCaptchaToken.value;
                    body.captchaCode = code;
                }
                const r = await postJSON('/api/teacher/login', body);
                if (r.ok) {
                    try {
                        localStorage.setItem('teacherToken', r.token || '');
                        sessionStorage.removeItem('teacherPwd');
                        sessionStorage.setItem('teacherToken', r.token || '');
                    } catch (e) { }
                    location.href = '/teacher';
                } else {
                    teacherErr.value = r.message || '口令不正确';
                    if (r.captchaRequired) {
                        teacherCaptchaNeeded.value = true;
                        await loadTeacherCaptcha();
                    }
                }
            }

            /* ---------- 布局 ---------- */
            const menuCollapsed = ref(localStorage.getItem('wb_menu') === '1');
            const chatCollapsed = ref(localStorage.getItem('wb_chatc') === '1');
            const chatWidth = ref(Number(localStorage.getItem('wb_chatw') || 430));

            watch(menuCollapsed, function (v) { localStorage.setItem('wb_menu', v ? '1' : '0'); });
            watch(chatCollapsed, function (v) { localStorage.setItem('wb_chatc', v ? '1' : '0'); });
            watch(chatWidth, function (v) { localStorage.setItem('wb_chatw', String(v)); });

            function toggleMenu() { menuCollapsed.value = !menuCollapsed.value; }

            let dragging = false, startX = 0, startW = 0;
            function startDrag(e) {
                if (chatCollapsed.value) return;
                dragging = true;
                startX = e.clientX;
                startW = chatWidth.value;
                document.body.style.cursor = 'col-resize';
                document.body.style.userSelect = 'none';
            }
            function onMove(e) {
                if (!dragging) return;
                let w = startW + (e.clientX - startX);
                if (w < 360) w = 360;
                if (w > 560) w = 560;
                chatWidth.value = w;
            }
            function onUp() {
                if (!dragging) return;
                dragging = false;
                document.body.style.cursor = '';
                document.body.style.userSelect = '';
            }
            function resetChatWidth() {
                chatWidth.value = 430;
                chatCollapsed.value = false;
                toast('已恢复默认宽度 430px');
            }

            document.addEventListener('mousemove', onMove);
            document.addEventListener('mouseup', onUp);

            /* ---------- 弹提示 ---------- */
            const toastText = ref('');
            const toastShow = ref(false);
            let toastTimer = null;
            function toast(text) {
                toastText.value = text;
                toastShow.value = true;
                clearTimeout(toastTimer);
                toastTimer = setTimeout(function () { toastShow.value = false; }, 1600);
            }

            /* ---------- 登录 / 进度 ---------- */
            async function doLogin() {
                if (!canLogin.value) return;
                logging.value = true;
                loginErr.value = '';
                const r = await postJSON('/api/login', {
                    stu_no: loginNo.value.trim(),
                    pwd: loginPwd.value.trim()
                });
                logging.value = false;
                if (!r.ok) {
                    loginErr.value = r.message || '登录失败，稍后再试';
                    return;
                }
                student.value = r.student;
                progress.value = r.progress;
                if (r.student && r.student.mustChangePwd) {
                    // 初始密码：不写入登录态，必须改密后才能进入系统
                    forcePwd.open = true;
                    forcePwd.studentId = r.student.id;
                    forcePwd.oldPwd = loginPwd.value.trim();
                    forcePwd.newPwd = '';
                    forcePwd.confirm = '';
                    forcePwd.err = '';
                    forcePwd.saving = false;
                    return;
                }
                localStorage.setItem('wb_student', JSON.stringify(r.student));
                // 登录成功后先进入课程地图
                location.href = 'course.html';
            }

            async function submitForcePwd() {
                if (forcePwd.saving) return;
                forcePwd.err = '';
                const np = forcePwd.newPwd.trim();
                const ruleErr = pwdRuleError(np, student.value && student.value.stuNo);
                if (ruleErr) {
                    forcePwd.err = ruleErr;
                    return;
                }
                if (np !== forcePwd.confirm.trim()) {
                    forcePwd.err = '两次输入的新密码不一致';
                    return;
                }
                if (np === forcePwd.oldPwd) {
                    forcePwd.err = '新密码不能与当前密码相同';
                    return;
                }
                forcePwd.saving = true;
                const r = await postJSON('/api/student/change-pwd', {
                    studentId: forcePwd.studentId,
                    oldPwd: forcePwd.oldPwd,
                    newPwd: np
                });
                forcePwd.saving = false;
                if (!r.ok) {
                    forcePwd.err = r.message || '修改失败，请重试';
                    return;
                }
                forcePwd.open = false;
                student.value = r.student;
                localStorage.setItem('wb_student', JSON.stringify(r.student));
                location.href = 'course.html';
            }

            function cancelForcePwd() {
                forcePwd.open = false;
                forcePwd.newPwd = '';
                forcePwd.confirm = '';
                forcePwd.err = '';
            }

            async function refreshProgress() {
                const r = await getJSON('/api/progress?studentId=' + student.value.id);
                if (!r.ok) {
                    // 只有 401（学生确实不存在）才清除登录态。
                    // 刚登录就跳转课程地图时，这个请求会被跳转中断（net::ERR_ABORTED），
                    // 若当作未登录处理会把刚写入的登录态删掉，导致线上反复被踢回登录页。
                    if (r.status === 401) {
                        student.value = null;
                        localStorage.removeItem('wb_student');
                        return false;
                    }
                    return true;
                }
                applyProgress(r.progress);
                return true;
            }

            function switchAccount() {
                localStorage.removeItem('wb_student');
                student.value = null;
                loginPwd.value = '';
                loginNo.value = '';
                loginClass.value = '';
                loginErr.value = '';
                messages.value = [];
            }

            /* ---------- 初始化 ---------- */
            // 学生编辑完整代码时：自动提取挖空 → 持久化 → 触发预览
            watch(fullCode, function (val) {
                const holes = extractHoles(val || '', level.value.prop, level.value);
                codeA.value = holes.codeA;
                codeB.value = holes.codeB;
                codeC.value = holes.codeC;
                codeD.value = holes.codeD;
                codeE.value = holes.codeE;
                if (student.value) {
                    codeStore[currentNo.value] = { tv: tplStamp(level.value.codeTemplate), full: val, a: codeA.value, b: codeB.value, c: codeC.value, d: codeD.value, e: codeE.value };
                    localStorage.setItem(storeKey(), JSON.stringify(codeStore));
                }
                previewDot.value = true;
                schedulePreview();
                scheduleDiag();
            });

            watch(student, async function (v) {
                if (!v) {
                    if (isTrainPage) location.href = 'index.html';
                    return;
                }
                await nextTick();
                if (previewFrame.value) window.Runner.bind(previewFrame.value);
                loadCodes();
                const ok = await refreshProgress();
                if (!ok) return;
                await loadMode();
                // 读取教师端的「答案是否允许复制」与 AI 补全开关
                getJSON('/api/train/settings').then(function (r) {
                    if (r && r.ok) {
                        answerCopyAllowed.value = !!r.answerCopy;
                        aiCompleteAllowed.value = r.aiComplete !== false;
                    }
                });
                messages.value = [];
                const passed = progress.value.passedCount;
                let target = progress.value.unlocked;
                try {
                    const pos = JSON.parse(localStorage.getItem('wb_last_pos') || 'null');
                    const lv = pos && pos.section === SECTION_ID ? Number(pos.level) : 0;
                    if (lv && (trainMode.value === 'free' || lv <= progress.value.unlocked)) target = lv;
                } catch (e) { /* 位置记录损坏时忽略 */ }
                // 学情报告的行动项深链：?level=N 优先打开指定关卡（未解锁则停在当前可学关卡）
                const qLevel = Number(new URLSearchParams(location.search).get('level')) || 0;
                if (qLevel && (trainMode.value === 'free' || qLevel <= progress.value.unlocked)) target = qLevel;
                coachSay('欢迎回来，' + v.name + '！' +
                    (trainMode.value === 'free'
                        ? '自由通关模式进行中，全部关卡任你挑战。'
                        : passed
                            ? '你已经通关 ' + passed + ' 关，今天从第 ' + target + ' 关继续。'
                            : '这是你的第一关，我们一步步来。'), true);
                openLevel(target, true);
            }, { immediate: true });

            if (window.innerWidth < 1180) menuCollapsed.value = true;
            if (window.innerWidth < 980) chatCollapsed.value = true;
            window.addEventListener('resize', function () {
                if (window.innerWidth < 980) chatCollapsed.value = true;
            });
            window.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && editorMax.value) editorMax.value = false;
            });
            // 教师端随时可能切换「答案可复制」，学生页重新获得焦点时同步一次，不用刷新整页
            window.addEventListener('focus', function () {
                if (!student.value || !student.value.id) return;
                getJSON('/api/train/settings').then(function (r) {
                    if (r && r.ok) {
                        answerCopyAllowed.value = !!r.answerCopy;
                        aiCompleteAllowed.value = r.aiComplete !== false;
                    }
                });
            });

            return {
                allLevels, totalLevels, coachSvg, sectionUi: SECTION_UI_CUR,
                student, loginPwd, loginNo, loginClass, loginErr, logging, canLogin, doLogin, switchAccount,
                forcePwd, submitForcePwd, cancelForcePwd,
                progress, currentNo, level, targetSrc, isUnlocked, levelIcon, starText, canNext,
                trainMode, setMode, modeConfirmOpen, applyMode,
                codeA, codeB, codeC, codeD, codeE, fullCode, previewFrame, codeFrame, previewDot, resetCode,
                codeHtml, syncCodeScroll, codeKeydown, codePaste, hlTodo,
                diagList, diagOpen, jumpToLine, aiBusy, aiCompleteOne, aiConfirmOpen, aiConfirmGo,
                messages, question, chatBody, thinking, ask,
                hintOpen, takeHint, hintName, maxHint, answerCopyAllowed, hintCopyGuard, hintContext,
                tab, submit, diagnose, nextLevel, switchTab, taskCardOpen,
                editorMax, toggleEditorMax,
                teacherOpen, teacherPwd, teacherPwdShow, teacherErr, teacherLogin,
                teacherCaptchaNeeded, teacherCaptchaSvg, teacherCaptchaCode, loadTeacherCaptcha,
                menuCollapsed, chatCollapsed, chatWidth, toggleMenu,
                startDrag, resetChatWidth,
                toastText, toastShow, hl, openLevel
            };
        }
    }).mount('#app');
})();
