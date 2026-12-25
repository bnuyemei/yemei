/* ==================== 导学 · 组件切换 · 运单详情两个选项卡 ==================== */
const { createApp, reactive, ref, computed, nextTick } = window.Vue;

function readStudent() {
    try {
        return JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) {
        return null;
    }
}

/* 导学完成标记按学生隔离 */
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
    return t.replace(/\n/g, '<br>');
}

/* 学生填空里不能出现裸 </script>，否则截断脚本块 */
function safeHole(s) {
    return String(s == null ? '' : s).replace(/<\/script>/gi, '<\\/script>');
}

/* ==================== 预览页样式（与效果图一致：浅蓝底 + 白卡片） ==================== */
function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eef3fb 0%,#f7f9fc 100%);display:flex;justify-content:center;padding:12px 10px;color:#2c3e50}',
        '#app{width:100%;max-width:330px}',
        'h1{font-size:16px;text-align:center}',
        '.sub{font-size:11px;text-align:center;color:#7c8798;margin:4px 0 8px}',
        '.card{background:#fff;border-radius:12px;box-shadow:0 6px 18px rgba(64,92,140,.1);overflow:hidden}',
        '.wb-head{display:flex;justify-content:space-between;align-items:center;padding:11px 13px;border-bottom:1px solid #eef1f6}',
        '.wb-no{font-size:10px;color:#7c8798}',
        '.wb-no b{display:block;font-size:13px;color:#2c3e50;margin-top:2px}',
        '.status{font-size:10px;color:#4f86f7;background:#eaf1ff;border-radius:20px;padding:3px 8px;font-weight:700}',
        '.tabs{display:flex;gap:6px;padding:9px 13px;border-bottom:1px solid #eef1f6}',
        '.tabs button{flex:1;padding:6px 0;border:none;border-radius:7px;background:#f2f5fa;color:#7c8798;font:inherit;font-size:11px;cursor:pointer;transition:.2s}',
        '.tabs button.active{background:#4f86f7;color:#fff;font-weight:700}',
        '.panel{padding:10px 13px 12px;min-height:150px}',
        '.row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed #eef1f6;font-size:11px}',
        '.row:last-child{border-bottom:none}',
        '.row span{color:#7c8798;flex-shrink:0}',
        '.row b{font-weight:600;text-align:right}',
        '.timeline{list-style:none}',
        '.timeline li{position:relative;padding:0 0 12px 17px;font-size:11px}',
        '.timeline li:last-child{padding-bottom:0}',
        '.timeline li:before{content:"";position:absolute;left:3px;top:4px;width:7px;height:7px;border-radius:50%;background:#c9d6ea}',
        '.timeline li:after{content:"";position:absolute;left:6px;top:12px;bottom:0;width:1px;background:#e3eaf5}',
        '.timeline li:last-child:after{display:none}',
        '.timeline li.on:before{background:#4f86f7;box-shadow:0 0 0 3px #eaf1ff}',
        '.timeline p{color:#2c3e50;font-weight:600;margin-bottom:2px}',
        '.timeline small{color:#7c8798;font-size:10px}'
    ].join('\n');
}

/* ==================== 预览页：由学生填的代码拼出来 ==================== */
function buildPreview(holes) {
    const btn2 = safeHole(holes[0]);
    const panel2 = safeHole(holes[1]);
    const tabVar = safeHole(holes[2]);
    const fnTab = safeHole(holes[3]);

    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>运单详情</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>运单详情</h1>',
        '  <p class="sub">同一块位置，点标签就能换内容</p>',
        '  <div class="card">',
        '    <div class="wb-head"><div class="wb-no">运单号<b>YT20251201001</b></div><span class="status">运输中</span></div>',
        '    <div class="tabs">',
        '      <button :class="{ active: tab === \'info\' }" @click="switchTab(\'info\')">基本信息</button>',
        btn2,
        '    </div>',
        '    <div class="panel">',
        '      <waybill-info v-if="tab === \'info\'"></waybill-info>',
        panel2,
        '    </div>',
        '  </div>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'const WaybillInfo = {',
        '  template: \'<div class="info">\' +',
        '    \'<div class="row"><span>寄件人</span><b>张伟 · 138****6621</b></div>\' +',
        '    \'<div class="row"><span>收件人</span><b>李娜 · 北京市朝阳区</b></div>\' +',
        '    \'<div class="row"><span>始发网点</span><b>杭州西湖揽收点</b></div>\' +',
        '    \'<div class="row"><span>目的网点</span><b>北京朝阳分部</b></div>\' +',
        '    \'<div class="row"><span>物品</span><b>文件资料</b></div>\' +',
        '    \'</div>\'',
        '};',
        'const TrackTimeline = {',
        '  template: \'<ul class="timeline">\' +',
        '    \'<li class="on"><p>已揽收</p><small>12-01 09:20 · 杭州西湖揽收点</small></li>\' +',
        '    \'<li class="on"><p>运输中</p><small>12-01 15:40 · 杭州转运中心</small></li>\' +',
        '    \'<li class="on"><p>运输中</p><small>12-02 03:10 · 已发往北京</small></li>\' +',
        '    \'<li><p>待派送</p><small>预计 12-02 18:00 送达</small></li>\' +',
        '    \'</ul>\'',
        '};',
        'const app = createApp({',
        '  setup: function () {',
        tabVar,
        fnTab,
        '    return { tab, switchTab };',
        '  }',
        '});',
        "app.component('waybill-info', WaybillInfo);",
        "app.component('track-timeline', TrackTimeline);",
        'app.mount("#app");',
        '<\/script>',
        probeScript('run-result'),
        '</body></html>'
    ].join('\n');
}

/* ---- 探针：自动点两个标签，看下面到底换没换 ---- */
function probeScript(type) {
    return [
        '<scr' + 'ipt>',
        'var failed = null;',
        'window.onerror = function (msg) {',
        '  failed = String(msg);',
        '  window.parent.postMessage({ type: "' + type + '", ok: false, error: failed }, "*");',
        '  return false;',
        '};',
        'setTimeout(function () {',
        '  if (failed) return;',
        '  function snap() {',
        '    return { info: !!document.querySelector(".panel .info"), track: !!document.querySelector(".panel .timeline") };',
        '  }',
        '  var btns = document.querySelectorAll(".tabs button");',
        '  if (btns.length < 2) {',
        '    window.parent.postMessage({ type: "' + type + '", ok: false, error: "no-btn", first: snap() }, "*");',
        '    return;',
        '  }',
        '  var first = snap();',
        '  btns[1].click();',
        '  setTimeout(function () {',
        '    var afterTrack = snap();',
        '    btns[0].click();',
        '    setTimeout(function () {',
        '      window.parent.postMessage({ type: "' + type + '", ok: true, first: first, afterTrack: afterTrack, afterInfo: snap() }, "*");',
        '    }, 170);',
        '  }, 170);',
        '}, 520);',
        '<\/scr' + 'ipt>'
    ].join('\n');
}

/* ==================== Vue 应用 ==================== */
createApp({
    setup() {
        const chatBody = ref(null);

        const state = reactive({
            student: readStudent(),
            sectionId: 'p4-2',
            step: 1,
            phase: 'intro',     // intro -> pain -> reflect -> concept
            messages: [],
            painHoles: ['', '', '', ''],
            draft: '',
            sending: false,
            running: false,
            previewHtml: '',
            completed: false,
            replaying: false,
            pending: 0,
            seq: 0
        });

        const canFill = computed(function () {
            return !!state.student && state.phase === 'pain';
        });
        const canWrite = computed(function () {
            return !!state.student && state.phase === 'pain';
        });
        const showCodeCard = computed(function () {
            return true;
        });
        const workTip = computed(function () {
            switch (state.phase) {
                case 'intro': return '先看效果图，再看右边代码';
                case 'pain': return '照抄第一块，补齐四个空，再点「运行预览」';
                case 'reflect': return '想想再加一个标签要改几处';
                case 'concept': return '导学马上结束';
                default: return '导学已完成';
            }
        });

        /* 悬浮球上下文 */
        window.__guideCoachContext = function () {
            return {
                page: 'guide-p4-2',
                step: state.step,
                phase: state.phase,
                holes: state.painHoles.map(function (h) { return h ? '已填' : '未填'; }),
                completed: state.completed
            };
        };

        function scrollBottom() {
            nextTick(function () {
                if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight;
            });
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

        /* 小智发一张效果图，跟台词一起排队 */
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

        function pick(m, i) {
            if (m.answered) return;
            m.answered = true;
            m.picked = i;
            if (typeof m._onPick === 'function') m._onPick(i);
        }

        /* ---------- 幕1：开场（先发两张效果图） ---------- */
        function startIntro() {
            state.phase = 'intro';
            state.step = 1;
            coachSay('同学你好，我是小智老师。');
            coachSay('今天不急着记新语法，先看一个页面。');
            showImage('images/guide-waybill-info.png?v=1', '今天要做的案例：一个运单详情页。');
            stepBreak();
            coachSay('再用你已经会的东西，把它做出来。');
            coachSay('上面是运单号和状态，下面两个标签：基本信息、物流轨迹。');
            coachSay('先看「基本信息」这一屏。');
            coachSay('寄件人、收件人、网点、物品，一块内容占满下面的位置。');
            stepBreak();
            showImage('images/guide-waybill-track.png?v=1', '再看点过「物流轨迹」之后的样子。');
            coachSay('运单号还在，标签栏还在。');
            coachSay('只有下面这块位置，换成了时间轴。');
            stepBreak();
            coachSay('难点就在这里：同一块位置，按你点的标签换内容。');
            coachSay('两套内容不能一起挤在下面，也不能点完没反应。');
            stepBreak();
            coachSay('好消息是，这些你现在就会。');
            coachSay('`ref` 存当前选中谁，`@click` 接点击，`v-if` / `v-else` 决定显示哪块。');
            state.phase = 'pain';
            state.step = 2;
            coachSay('右边第一个标签按钮和第一块面板，我已经写好了。');
            coachSay('剩下四个空照抄补齐：第二个按钮、第二块面板、`tab` 变量、`switchTab` 函数。');
            coachSay('填完点「运行预览」。');
            coachSay('我这边会自动点两个标签，看是不是真的换过去了。');
        }

        /* ---------- 幕2：学生填完运行，探针回传后分支反馈 ---------- */
        function onRunResult(d) {
            if (state.phase !== 'pain') return;
            if (!d.ok) {
                if (d.error === 'no-btn') {
                    coachReply('预览里只找到 1 个标签按钮。检查第二个空：照抄第一个按钮那一行，`info` 换成 `track`，文字换成「物流轨迹」。');
                } else {
                    coachReply('运行出错了：' + esc(String(d.error)) + '。多半是 `tab` 或 `switchTab` 没补全，或者引号、括号被截断了。');
                }
                return;
            }
            const first = d.first || {};
            if (!first.info && !first.track) {
                coachReply('预览里没有渲染出内容。检查 `tab` 和 `switchTab` 是不是写完整了，`ref` 前面有没有漏掉 `const`。');
                return;
            }
            if (first.info && first.track) {
                coachReply('刚打开预览，两块内容就一起显示在下面了。第二块面板要用 `v-else`，不是 `v-if`。');
                return;
            }
            if (first.track) {
                coachReply('刚打开预览就显示了物流轨迹。检查第一块面板上的 `v-if="tab === \'info\'"`，以及 `tab` 的初始值是不是 `info`。');
                return;
            }
            const at = d.afterTrack || {};
            if (at.info && at.track) {
                coachReply('点了标签，两块内容同时挤在下面了。第二块面板要用 `v-else`，不是 `v-if`。');
                return;
            }
            if (!at.info && !at.track) {
                coachReply('点了「物流轨迹」，下面两块都不见了。`v-else` 要紧跟在 `v-if` 后面，中间不能夹别的东西。');
                return;
            }
            if (at.info) {
                coachReply('点了「物流轨迹」，下面还停在基本信息——`tab` 没被改掉。检查按钮上的 `@click`，以及 `switchTab` 里有没有 `tab.value = t`。');
                return;
            }
            const back = d.afterInfo || {};
            if (!back.info) {
                coachReply('切到轨迹后，再点「基本信息」没能切回去。检查 `tab` 在 `switchTab` 里是怎么赋值的。');
                return;
            }
            state.phase = 'reflect';
            state.step = 3;
            coachReply('跑通了：一开始是基本信息，点「物流轨迹」换成时间轴，再点回去又变回基本信息。');
            coachSay('你写的这套切换已经能用了。');
            coachSay('不过你注意到没有：这两块内容是你照着第一块、又补了一遍写出来的。');
            startReflect();
        }

        /* ---------- 幕3：反思扩展成本 ---------- */
        function startReflect() {
            const askMsg = pushAsk('现在老师要求再加第三个标签「费用明细」。照你刚写的这套，总共得动几处？',
                ['只加一个标签按钮', '按钮 + 新组件 + 面板里的组件标签和条件，三处都要加', '什么都不用动，它会自己出现'],
                function (i) {
                    if (i === 1) {
                        coachReply('对，至少三处。');
                        coachSay('标签栏要多一个按钮。');
                        coachSay('`<div class="panel">` 里要多一对组件标签，还要多一个 `v-else-if` 条件。');
                        coachSay('另外这个新组件本身，也得先定义、注册。');
                        stepBreak();
                        coachSay('两个标签还行，标签一多就热闹了。');
                        coachSay('`<div class="panel">` 里会挤着一长串「谁该显示、谁该藏起来」的判断。');
                        coachSay('加一个标签，就要改一圈。');
                        startConcept();
                        return;
                    }
                    askMsg.answered = false;
                    askMsg.picked = -1;
                    if (i === 0) {
                        coachReply('只加按钮的话，点它下面换什么？现在 `<div class="panel">` 里只有写好的两对组件标签和两个条件，第三对还没有。');
                    } else {
                        coachReply('你刚才是照着第一块补出第二块的：组件定义、组件标签、显示条件都补了一遍。第三块同样不会自己长出来。');
                    }
                });
        }

        /* ---------- 幕4：点破组件切换 ---------- */
        function startConcept() {
            state.phase = 'concept';
            state.step = 4;
            coachSay('换个思路：`<div class="panel">` 这块位置固定不动。');
            coachSay('只用一个变量记住「现在选的是谁」，选中谁就把谁放进来。');
            stepBreak();
            coachSay('不用再把三个组件标签和条件判断都塞进去。');
            coachSay('这就是组件切换。');
            stepBreak();
            finish();
        }

        function finish() {
            coachSay('导学完成！组件切换是什么、为什么好用，你现在心里有数了。');
            coachSay('接下来去「助学 · 技能学习」，小智会一行一行写给你看。');
            queueFn(function () {
                state.completed = true;
                state.replaying = false;
                localStorage.setItem(guideDoneKey(state.sectionId), 'done');
                if (window.track) window.track.action('guide_done', state.sectionId);
            });
        }

        /* ---------- 学生自由提问 ---------- */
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

        function resetHoles() {
            if (state.phase === 'pain') state.painHoles = ['', '', '', ''];
            state.previewHtml = '';
        }

        function run() {
            if (!canWrite.value || state.running) return;
            if (window.track) window.track.action('run_preview', state.sectionId);
            const empty = state.painHoles.some(function (h) { return !String(h || '').trim(); });
            if (empty) {
                coachReply('还有空没填：第二个标签按钮、第二块面板、`tab` 变量、`switchTab` 函数，四个都要写。');
                return;
            }
            state.previewHtml = buildPreview(state.painHoles);
            state.running = true;
            setTimeout(function () { state.running = false; }, 300);
        }

        function goCourse() { location.href = 'course.html'; }
        function goLogin() { location.href = 'index.html'; }

        /* ---------- 启动 ---------- */
        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p4-2';
            state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
            if (state.completed && window.track) window.track.action('guide_done', state.sectionId);
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            if (qs.get('restart') === '1') {
                state.replaying = true;
                state.phase = 'pain';
                state.step = 2;
                history.replaceState(null, '', location.pathname + '?section=' + state.sectionId);
                coachSay('好，我们重新来一遍。');
                coachSay('右边代码卡第一块已给出，把四个空照抄补齐，再点「运行预览」。');
                playNext();
                return;
            }
            startIntro();
            playNext();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'run-result') onRunResult(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            canFill: canFill,
            canWrite: canWrite,
            showCodeCard: showCodeCard,
            workTip: workTip,
            run: run,
            pick: pick,
            playNext: playNext,
            ask: ask,
            resetHoles: resetHoles,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
