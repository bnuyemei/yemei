/* ==================== 导学 · 生命周期函数 · 搜索框光标就位 ==================== */
const { createApp, reactive, ref, computed, nextTick } = window.Vue;

function readStudent() {
    try {
        return JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) {
        return null;
    }
}

function guideDoneKey(sectionId) {
    const stu = readStudent();
    return 'wb_guide_' + (stu && stu.id ? stu.id + '_' : '') + sectionId;
}

function esc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function fmt(s) {
    let t = esc(s);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\n/g, '<br>');
    return t;
}

function pad(n) { return n < 10 ? '0' + n : '' + n; }

/* ---------- 预览页样式 ---------- */
function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F2F4F7;display:flex;justify-content:center;padding:30px 12px}',
        '.box{width:100%;max-width:420px;background:#fff;border-radius:14px;padding:26px 24px;box-shadow:0 8px 24px rgba(40,60,90,.10)}',
        '.logo{font-size:22px;font-weight:800;color:#4A9BFF;text-align:center;letter-spacing:1px}',
        '.row{margin-top:18px;display:flex;gap:8px}',
        'input{flex:1;padding:11px 12px;border:1.5px solid #D9E2EC;border-radius:9px;font:inherit;font-size:14px;outline:none;background:#FBFDFF;color:#26364D}',
        'input::placeholder{color:#C2CDDA}',
        'input::-webkit-input-placeholder{color:#C2CDDA}',
        'input:focus{border-color:#4A9BFF;background:#fff;box-shadow:0 0 0 3px rgba(74,155,255,.18)}',
        'button{padding:11px 16px;border:none;border-radius:9px;background:#4A9BFF;color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer}',
        '.status{margin-top:12px;font-size:12.5px;text-align:center;color:#8A97A8}',
        '.status.on{color:#1F9D62}',
        '.status.off{color:#E8574F}'
    ].join('\n');
}

/* ---------- 把学生写的代码注入 iframe，并埋探针收集 console / 报错 / 焦点状态 ---------- */
function buildPreview(holeSetup, holeMounted, showMounted) {
    /* 学生代码里不能出现裸 </script>，否则会截断脚本块，这里转义掉 */
    const safeSetup = String(holeSetup == null ? '' : holeSetup).replace(/<\/script>/gi, '<\\/script>');
    const safeMounted = String(holeMounted == null ? '' : holeMounted).replace(/<\/script>/gi, '<\\/script>');
    /* 只要 onMounted 的框里有内容，就必须生成 onMounted 段——不依赖外部传入的开关，避免状态没同步时悄悄丢掉这段代码 */
    const mountedActive = !!showMounted || String(holeMounted == null ? '' : holeMounted).trim() !== '';
    const codeLines = [
        'const { createApp, ref' + (mountedActive ? ', onMounted' : '') + ' } = Vue;',
        '',
        'createApp({',
        '  setup: function () {',
        '    const searchRef = ref(null);',
        '    console.log("setup 时 searchRef.value =", searchRef.value);',
        '    /* 学生这行在 setup 里会因为元素还没渲染而报错：兜住它，让页面照常显示，只丢光标 */',
        '    try {',
        '      ' + safeSetup,
        '    } catch (e) {',
        '      console.error("setup 里执行出错：", e);',
        '    }'
    ];
    if (mountedActive) {
        codeLines.push('    onMounted(function () {');
        codeLines.push('      try {');
        codeLines.push('        ' + safeMounted);
        codeLines.push('      } catch (e) {');
        codeLines.push('        console.error("onMounted 里执行出错：", e);');
        codeLines.push('      }');
        codeLines.push('    });');
    }
    codeLines.push('    return { searchRef: searchRef };');
    codeLines.push('  }');
    codeLines.push('}).mount("#app");');
    const userCode = codeLines.join('\n');

    const probe = [
        'var __logs = [];',
        'function __capture(level, args) {',
        '  var parts = [];',
        '  for (var i = 0; i < args.length; i++) {',
        '    var a = args[i];',
        '    parts.push(a === null ? "null" : (a === undefined ? "undefined" : (a && a.nodeName ? "<input>" : String(a))));',
        '  }',
        '  __logs.push("[" + level + "] " + parts.join(" "));',
        '}',
        'var __oLog = console.log, __oErr = console.error, __oWarn = console.warn;',
        'console.log = function () { __capture("log", arguments); __oLog.apply(console, arguments); };',
        'console.error = function () { __capture("error", arguments); __oErr.apply(console, arguments); };',
        'console.warn = function () { __capture("warn", arguments); __oWarn.apply(console, arguments); };',
        'window.onerror = function (msg) {',
        '  window.parent.postMessage({ type: "life-result", ok: false, error: String(msg), logs: __logs, focused: false }, "*");',
        '  return false;',
        '};'
    ].join('\n');

    const tail = [
        'setTimeout(function () {',
        '  try { window.focus(); } catch (e) {}',
        '  var inp = document.querySelector("#app input");',
        '  var focused = !!(inp && document.activeElement === inp);',
        '  var st = document.getElementById("focusStatus");',
        '  if (st) {',
        '    st.className = "status " + (focused ? "on" : "off");',
        '    st.textContent = focused ? "光标已就位 ✅ 直接打字就能搜" : "光标不在框内 ⚠️ 得先拿鼠标点一下";',
        '  }',
        '  window.parent.postMessage({ type: "life-result", ok: true, error: "", logs: __logs, focused: focused }, "*");',
        '}, 180);'
    ].join('\n');

    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>搜索</title>',
        '<style>', previewStyle(), '</style>',
        '<script src="vue.global.js"><\/script>',
        '</head><body>',
        '<div class="box">',
        '  <div class="logo">搜一搜</div>',
        '  <div id="app">',
        '    <div class="row">',
        '      <input ref="searchRef" placeholder="搜索 Vue 教程...">',
        '      <button type="button">搜索</button>',
        '    </div>',
        '  </div>',
        '  <div id="focusStatus" class="status">正在运行…</div>',
        '</div>',
        '<script>', probe, '<\/script>',
        '<script>', userCode, '\n', tail, '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* ==================== Vue 应用 ==================== */
createApp({
    setup() {
        const chatBody = ref(null);
        const previewFrame = ref(null);

        const state = reactive({
            student: readStudent(),
            sectionId: 'p3-3',
            step: 1,
            phase: 'intro',
            messages: [],
            holes: ['', ''],
            showMounted: false,
            draft: '',
            sending: false,
            running: false,
            previewHtml: '',
            execLog: [],
            completed: false,
            currentAsk: null,
            pending: 0,
            seq: 0
        });

        const canWrite = computed(function () { return !!state.student; });

        /* 悬浮球上下文：告诉小智学生导学进行到哪一步 */
        window.__guideCoachContext = function () {
            return {
                page: 'guide-p3-3',
                step: state.step,
                phase: state.phase,
                holes: state.holes.map(function (h) { return h ? '已填' : '未填'; }),
                showMounted: state.showMounted,
                completed: state.completed
            };
        };

        function scrollBottom() {
            nextTick(function () {
                if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight;
            });
        }

        /* 把右侧「执行记录」滚到屏幕中央——代码区较高时它常被挤在视口外，小智查案前先让它露出来 */
        function scrollToExecLog() {
            nextTick(function () {
                const el = document.querySelector('.exec-card');
                if (el && typeof el.scrollIntoView === 'function') {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        }

        /* 把执行记录作为一张卡片直接贴进对话，学生眼睛在左边也能看到 */
        function pushExecCard(lines) {
            state.messages.push({ id: ++state.seq, role: 'coach', kind: 'exec', lines: lines });
            scrollBottom();
        }

        /* ==================== 分步播放：一段内容一次显示，学生点「下一步」才进下一段 ==================== */
        let queue = [];

        function pushMsg(m) {
            state.messages.push(m);
            scrollBottom();
        }

        function coachSay(text, opts) {
            if (window.track) window.track.dialogue('guide', (opts && opts.origin) || 'preset', state.sectionId);
            queue.push({ kind: 'text', text: String(text == null ? '' : text), stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return Promise.resolve();
        }

        /* 学生做完动作后的即时反馈：不排队，马上显示 */
        function coachReply(text) {
            if (window.track) window.track.dialogue('guide', 'feedback', state.sectionId);
            pushMsg({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(String(text == null ? '' : text)) });
        }

        /* 小智发一张运行效果图，跟台词一起排队 */
        function showImage(src, caption) {
            queue.push({ kind: 'image', src: src, caption: caption || '', stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return Promise.resolve();
        }

        function pushAsk(q, options, onPick) {
            const m = {
                id: ++state.seq, role: 'coach', kind: 'ask', q: q,
                options: options, answered: false, picked: -1, _onPick: onPick
            };
            queue.push({ kind: 'ask', msg: m, stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return m;
        }

        function queueFn(fn) {
            queue.push({ kind: 'fn', fn: fn, stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return Promise.resolve();
        }

                /* 段落分隔：同一段的台词一次显示完，学生点「下一步」才进下一段 */
        function stepBreak() {
            queue.push({ kind: 'break', stage: state.step });
            state.pending = countSteps();
        }

        function countSteps() {
            let n = 0, lastKey = null;
            for (let i = 0; i < queue.length; i++) {
                const it = queue[i];
                if (it.kind === 'break') { lastKey = null; continue; }
                const key = it.stage + '|' + it.phaseAt;
                if (key !== lastKey) { n++; lastKey = key; }
            }
            return n;
        }

        function renderItem(item) {
            if (item.stage) state.step = item.stage;
            if (item.kind === 'image') {
                pushMsg({ id: ++state.seq, role: 'coach', kind: 'image', src: item.src, caption: item.caption ? fmt(item.caption) : '' });
            } else if (item.kind === 'ask') {
                state.messages.push(item.msg);
                if ('currentAsk' in state) state.currentAsk = item.msg;
                scrollBottom();
            } else if (item.kind === 'fn') {
                item.fn();
            } else {
                pushMsg({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(item.text) });
            }
        }

        function playNext() {
            if (!state.student) return;
            while (queue.length && queue[0].kind === 'break') queue.shift();
            if (!queue.length) { state.pending = 0; return; }
            const key = queue[0].stage + '|' + queue[0].phaseAt;
            while (queue.length) {
                const item = queue[0];
                if (item.kind === 'break') { queue.shift(); break; }
                if (item.stage + '|' + item.phaseAt !== key) break;
                queue.shift();
                renderItem(item);
            }
            state.pending = countSteps();
            scrollBottom();
        }

        function resetCurrentAsk() {
            const m = state.currentAsk;
            if (m) { m.answered = false; m.picked = -1; }
        }

        function pick(m, i) {
            if (m.answered) return;
            m.answered = true;
            m.picked = i;
            if (typeof m._onPick === 'function') m._onPick(i);
        }

        /* ---------- 开场 ---------- */
        function startIntro() {
            state.phase = 'intro';
            state.step = 1;
            coachSay('同学你好，我是小智老师。');
            coachSay('今天这一节不学新语法，先做一件你天天都在做的事。');
            showImage('images/guide-search-case.png?v=1', '目标效果：页面一打开，光标就在搜索框里，直接打字就能搜。今天我们就让右边这个搜索页也变成这样。');
            stepBreak();
            coachSay('打开百度、淘宝，页面一出来，光标是不是已经在搜索框里闪了？');
            coachSay('你直接打字就能搜，根本不用先拿鼠标点一下。');
            coachSay('要做到这个效果，只需要写一行：`searchRef.value.focus()`。');
            stepBreak();
            coachSay('先看右边已经帮你写好的两行。');
            coachSay('模板上是 `<input ref="searchRef">`，setup 里是 `const searchRef = ref(null)`。');
            coachSay('你之前用 `ref` 存的是数字、字符串这种数据。');
            stepBreak();
            coachSay('这次给元素写个 `ref`，意思是要那个输入框元素本身。');
            coachSay('Vue 渲染完后，会把元素交到 `searchRef.value` 手里。');
            coachSay('两个 `searchRef` 名字要写得一模一样，它才能接得住。');
            stepBreak();
            coachSay('注意它一开始是空的。');
            coachSay('`ref(null)` 里那个 `null` 就是「还没拿到」的意思。');
            coachSay('setup 跑的时候页面还没画出来。');
            stepBreak();
            coachSay('得等渲染完，`searchRef.value` 才会变成真正的输入框。');
            coachSay('`.focus()` 就是让光标进去。');
            state.phase = 'tryA';
            state.step = 2;
            coachSay('先按最直觉的想法来：把这行写在 setup 里。');
            coachSay('右边代码区有个带边框的空框，就在 `console.log` 下面。');
            coachSay('把 `searchRef.value.focus()` 填进去。');
            coachSay('写完点「运行预览」。');
        }

        /* ---------- 运行预览 ---------- */
        function run() {
            if (state.running) return;
            if (window.track) window.track.action('run_preview', state.sectionId);
            state.running = true;
            state.previewHtml = buildPreview(state.holes[0], state.holes[1], state.showMounted);
            setTimeout(function () { state.running = false; }, 260);
            focusPreview();
            /* 不在这里下结论，等 iframe 把执行结果 postMessage 回来，小智 再根据真实结果介入 */
        }

        /* 让预览 iframe 真正拿到焦点：否则里面的 focus() 只是「逻辑上」生效，光标不会真的出现 */
        function focusPreview() {
            nextTick(function () {
                const f = previewFrame.value;
                if (!f) return;
                function grab() {
                    try { f.focus(); } catch (e) {}
                    try { if (f.contentWindow) f.contentWindow.focus(); } catch (e) {}
                }
                f.addEventListener('load', grab, { once: true });
                grab();
                setTimeout(grab, 150);
                setTimeout(grab, 320);
            });
        }

        function resetCode() {
            state.holes = ['', ''];
            state.previewHtml = '';
            state.execLog = [];
            coachReply('空框已清空，重新来：先在 setup 的空框里写 `searchRef.value.focus()`。');
        }

        /* 学生两个空框里有没有写 focus */
        function wroteFocus() {
            for (let i = 0; i < state.holes.length; i++) {
                if (/focus/i.test(String(state.holes[i] || ''))) return true;
            }
            return false;
        }

        /* ---------- 从执行记录里找探针打出的 ref 值（给小智判断用） ---------- */
        function findRefValue(logs) {
            for (let i = 0; i < logs.length; i++) {
                const line = String(logs[i] || '');
                if (line.indexOf('searchRef.value') !== -1) {
                    if (line.indexOf('null') !== -1) return 'null';
                    if (line.indexOf('<input>') !== -1) return 'input';
                    if (line.indexOf('undefined') !== -1) return 'undefined';
                }
            }
            return '';
        }

        /* ---------- 收到 iframe 的执行结果：小智 据此介入 ---------- */
        function onResult(data) {
            const now = new Date();
            const time = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
            const lines = [];
            const logs = data.logs || [];
            for (let i = 0; i < logs.length; i++) {
                const raw = String(logs[i] || '');
                let kind = '';
                if (raw.indexOf('[error]') === 0) kind = 'err';
                else if (raw.indexOf('[warn]') === 0) kind = 'warn';
                lines.push({ kind: kind, text: raw });
            }
            if (data.error) {
                lines.push({ kind: 'err', text: '报错：' + data.error });
            }
            lines.push({
                kind: data.focused ? 'ok' : 'warn',
                text: data.focused ? '光标结果：✅ 已进入搜索框' : '光标结果：⚠️ 没进去'
            });
            state.execLog.unshift({ time: time, lines: lines });

            if (state.phase === 'tryA') {
                if (!wroteFocus()) {
                    coachReply('你还没在空框里写代码呢。');
                    coachReply('在 setup 那个带边框的空框里写 `searchRef.value.focus()`，写完再运行。');
                    return;
                }
                if (data.focused) {
                    /* 学生第一次跑就已经放对位置了，直接收束 */
                    goWrap('哟，你直接把 focus 放对位置了！光标唰就进去了。');
                    return;
                }
                coachReply('咦？光标没进去吧：预览右下角写着「光标不在框内」，你直接敲键盘也打不进去。');
                coachReply('别急着改，先查案——我把刚才的「执行记录」贴到下面了。');
                scrollToExecLog();
                pushExecCard(lines);
                stepBreak();
                coachSay('就这张：是不是冒出一条红报错？');
                coachSay('还有一行 `setup 时 searchRef.value = ...`。');
                coachSay('那是我加的一句打印语句打的。');
                pushAsk('setup 这一刻，`searchRef.value` 打印出来的值是？',
                    ['那个搜索框元素', 'null', 'undefined'],
                    function (i) {
                        if (i === 1) {
                            state.phase = 'reveal';
                            state.step = 3;
                            state.showMounted = true;
                            coachReply('对，是 `null`。');
                            coachSay('因为 setup 跑的时候，页面上的 `<input>` 还没渲染出来。');
                            coachSay('Vue 还没把元素交到 `searchRef` 手里。');
                            coachSay('你让一个还不存在的东西 `focus`，当然不灵，还报了红错。');
                            stepBreak();
                            coachSay('现在动手：看右边——`onMounted` 的框刚刚出现了。');
                            coachSay('把 setup 里那行删掉，写进 `onMounted` 的框里。');
                            coachSay('改完点「运行预览」。');
                        } else {
                            resetCurrentAsk();
                            coachReply('再看执行记录里那行 `console.log`——打印出来的就是 `null`，不是输入框，也不是 undefined。');
                        }
                    });
                return;
            }

            if (state.phase === 'reveal') {
                const inMounted = /focus/i.test(String(state.holes[1] || ''));
                const stillInSetup = /focus/i.test(String(state.holes[0] || ''));
                if (data.focused) {
                    goWrap('看到没？光标「唰」就进去了！预览右下角也亮成了「光标已就位」。');
                } else if (!inMounted) {
                    coachReply('`onMounted` 的框还是空的。');
                    coachReply('把 `searchRef.value.focus()` 写进 onMounted 那个空框里，再点「运行预览」。');
                } else if (stillInSetup) {
                    coachReply('onMounted 里已经写好了，但 setup 里那行还在。');
                    coachReply('把 setup 里那行删掉，再运行一次。');
                } else if (data.error) {
                    coachReply('onMounted 里这行报错了：`' + data.error + '`。');
                    coachReply('检查它是不是真的写在 onMounted 的花括号 `{ }` 里面，拼写有没有问题。');
                } else {
                    coachReply('代码位置没问题，但没检测到光标进去。');
                    coachReply('看一眼执行记录最后那条有没有红字；没有的话点一下预览区，再点一次「运行预览」。');
                }
                return;
            }
        }

        /* ---------- 成功收束：命名 onMounted ---------- */
        function goWrap(lead) {
            state.phase = 'wrap';
            state.step = 4;
            if (lead) coachSay(lead);
            coachSay('最关键的一点：`searchRef.value.focus()` 这行代码**一个字都没改**。');
            coachSay('只是挪了个位置——从 setup 里，挪到了 onMounted 里。');
            stepBreak();
            coachSay('setup 跑的时候元素还没出生，所以是 `null`。');
            coachSay('等页面挂载完成、元素真正长出来了，Vue 才把它交到 `searchRef` 手里。');
            coachSay('这时候再 `focus`，就灵了。');
            stepBreak();
            coachSay('这个等页面挂载完成再执行的位置，有个名字，叫 **onMounted**。');
            coachSay('它是 Vue 生命周期里的第一个钩子。');
            coachSay('今天记住这一下就够了：**想操作页面元素，得等 onMounted 之后**。');
            pushAsk('为什么 setup 里拿不到页面元素？',
                ['因为页面还没渲染出来', '因为 ref 写错了'],
                function (i) {
                    if (i === 0) {
                        finish();
                    } else {
                        resetCurrentAsk();
                        coachReply('再想想：搬位置前后 ref 写得一模一样，之前拿不到、现在拿得到。');
                        coachReply('变的不是 ref，是时机——setup 跑的时候页面还没长出来。');
                    }
                });
        }

        function finish() {
            coachSay('导学完成！你已经亲手把一行代码从 setup 搬到了 onMounted。');
            coachSay('也体会到「放的位置不对就不灵」。');
            coachSay('接下来去助学看看生命周期的完整规则。');
            queueFn(function () {
                state.completed = true;
                localStorage.setItem(guideDoneKey(state.sectionId), 'done');
                if (window.track) window.track.action('guide_done', state.sectionId);
            });
        }

        /* ---------- 学生自由提问（走大模型） ---------- */
        async function ask() {
            const text = state.draft.trim();
            if (!text || !state.student || state.sending) return;
            state.draft = '';
            state.messages.push({ id: ++state.seq, role: 'student', kind: 'text', html: esc(text) });
            scrollBottom();
            state.sending = true;
            let reply = '我这边有点卡住了，你再问一次试试。';
            let origin = '';
            try {
                const res = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        studentId: state.student.id,
                        stage: 'guide',
                        step: state.step,
                        message: text
                    })
                });
                const r = await res.json();
                if (r && r.ok) { reply = r.reply; origin = r.source === 'llm' ? 'llm' : 'rule'; }
            } catch (e) {
                reply = '网络好像断了一下，你稍后再问一次。';
            }
            state.sending = false;
            coachReply(reply);
        }

        function goQuiz() {
            location.href = 'quiz.html?section=' + state.sectionId;
        }
        function goCourse() {
            location.href = 'course.html';
        }
        function goLogin() {
            location.href = 'index.html';
        }

        /* ---------- 启动 ---------- */
        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p3-3';
            state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
            if (state.completed && window.track) window.track.action('guide_done', state.sectionId);
            /* 预览一开始就渲染出和代码区一致的搜索页框架，而不是空白 */
            state.previewHtml = buildPreview(state.holes[0], state.holes[1], state.showMounted);
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            startIntro();
            playNext();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'life-result') onResult(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            previewFrame: previewFrame,
            canWrite: canWrite,
            run: run,
            pick: pick,
            playNext: playNext,
            resetCode: resetCode,
            ask: ask,
            goQuiz: goQuiz,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
