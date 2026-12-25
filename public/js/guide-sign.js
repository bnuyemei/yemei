/* ==================== 导学 · 子向父通信 · 运单签收 ====================
 * 两张运单卡：学生先在子组件的 onSign 里凭直觉写（可三选一），运行后点签收，
 * 发现签收总数根本不增 —— 因为「今日已签收」是所有运单的合计，只属于持有列表的父组件。
 * 幕2：用一道归因题把结论落到「这个函数不该写在子组件里」，
 *      再点明分工：子组件管展示和动作，父组件管数据和汇总。
 * 具体怎么交给父组件，留到助学。
 */
const { createApp, reactive, ref, computed, nextTick } = window.Vue;

/* 候选写法：都会撞墙，但撞法不同 */
const CANDIDATES = [
    {
        label: 'A · 直接改数字：signedCount.value = signedCount.value + 1',
        code: 'signedCount.value = signedCount.value + 1;'
    },
    {
        label: "B · 改卡片显示：props.waybill.status = '已签收'",
        code: "props.waybill.status = '已签收';"
    },
    {
        label: "C · 写记录：log.value = '已签收'",
        code: "log.value = '已签收';"
    },
    {
        label: "D · 只打提示：console.log('已签收')",
        code: "console.log('已签收');"
    }
];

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

/* ==================== 预览页样式 ==================== */
function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA;display:flex;justify-content:center;padding:14px 10px;color:#3F4A4A}',
        '#app{width:100%;max-width:320px;display:flex;flex-direction:column;gap:10px}',
        '.kpi{padding:10px 12px;background:#fff;border:1px solid #DFEDE8;border-radius:8px;font-size:12px;color:#6B807B}',
        '.kpi b{font-size:16px;color:#3E8F83;margin:0 2px}',
        '.log{padding:10px 12px;background:#fff;border:1px dashed #DFEDE8;border-radius:8px;font-size:12px;color:#93A8A3;line-height:1.6}',
        '.wb{background:#FBFEFD;border:1px solid #DFEDE8;border-radius:10px;padding:12px 14px}',
        '.wb-no{font-size:11.5px;color:#93A8A3;margin-bottom:6px}',
        '.wb-name{font-size:13.5px;font-weight:700;color:#3F4A4A}',
        '.status{display:inline-block;margin-top:8px;font-size:11px;font-weight:700;padding:3px 9px;border-radius:20px;background:#FDEDEB;color:#E8574F}',
        '.status.done{background:#E4F4EF;color:#3E8F83}',
        '.sign-btn{margin-top:10px;padding:5px 14px;border:none;border-radius:7px;background:#3E8F83;color:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer}'
    ].join('\n');
}

/* ---- 监听器：学生点签收后，把预览状态回报给父页 ---- */
function monitorScript() {
    return [
        '<script>',
        'setTimeout(function () {',
        '  if (!document.querySelector("#app .kpi")) {',
        '    window.parent.postMessage({ type: "demo-error", ok: false, error: "预览没有渲染出来，检查 onSign 里的代码有没有写坏" }, "*");',
        '    return;',
        '  }',
        '  document.addEventListener("click", function (e) {',
        '    var t = e.target;',
        '    var hit = false;',
        '    while (t && t !== document) {',
        '      if (t.classList && t.classList.contains("sign-btn")) { hit = true; break; }',
        '      t = t.parentNode;',
        '    }',
        '    if (!hit) return;',
        '    setTimeout(function () {',
        '      var kpi = document.querySelector("#app .kpi");',
        '      var log = document.querySelector("#app .log");',
        '      var nodes = document.querySelectorAll("#app .status");',
        '      var statuses = [];',
        '      for (var i = 0; i < nodes.length; i++) statuses.push(String(nodes[i].textContent).trim());',
        '      window.parent.postMessage({',
        '        type: "demo-result", ok: true,',
        '        kpi: kpi ? String(kpi.textContent).trim() : "",',
        '        log: log ? String(log.textContent).trim() : "",',
        '        statuses: statuses,',
        '        errors: (window.__errs || []).slice()',
        '      }, "*");',
        '    }, 350);',
        '  }, true);',
        '}, 60);',
        '<\/script>'
    ].join('\n');
}

/* ==================== 预览：学生写的 onSign 直接塞进子组件 ==================== */
function buildPreview(hole, pickedLines) {
    const body = safeHole(hole || '').trim();
    let inner;
    if (pickedLines && pickedLines.length > 1) {
        inner = pickedLines.map(function (line) {
            return '      try { ' + safeHole(line) + ' } catch (e) { window.__errs.push(String(e)); }';
        }).join('\n');
    } else {
        inner = [
            '      try {',
            (body ? '        ' + body : '        // 这里还空着'),
            '      } catch (e) {',
            '        window.__errs.push(String(e));',
            '      }'
        ].join('\n');
    }
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>运单签收</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <p class="kpi">今日已签收：<b>{{ signedCount }}</b> 单</p>',
        "  <p class=\"log\">操作记录：{{ log || '（还没有操作）' }}</p>",
        '  <waybill-card v-for="item in waybills" :key="item.no" :waybill="item"></waybill-card>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'const WaybillCard = {',
        "  props: ['waybill'],",
        '  template: `',
        '    <div class="wb">',
        '      <div class="wb-no">运单号 {{ waybill.no }}</div>',
        '      <div class="wb-name">收件人 {{ waybill.name }}</div>',
        "      <span class=\"status\" :class=\"{ done: waybill.status === '已签收' }\">{{ waybill.status }}</span>",
        '      <button class="sign-btn" @click="onSign">签收</button>',
        '    </div>',
        '  `,',
        '  setup: function (props) {',
        '    function onSign() {',
        '      window.__errs = [];',
        inner,
        '    }',
        '    return { onSign: onSign };',
        '  }',
        '};',
        'const app = createApp({',
        '  setup: function () {',
        '    const waybills = ref([',
        "      { no: 'WX20261201001', name: '张明', status: '待签收' },",
        "      { no: 'WX20261201002', name: '李娜', status: '待签收' }",
        '    ]);',
        '    const signedCount = ref(0);',
        "    const log = ref('');",
        '    return { waybills: waybills, signedCount: signedCount, log: log };',
        '  }',
        '});',
        "app.component('waybill-card', WaybillCard);",
        'app.mount("#app");',
        '<\/script>',
        monitorScript(),
        '</body></html>'
    ].join('\n');
}

/* ==================== Vue 应用 ==================== */
createApp({
    setup() {
        const chatBody = ref(null);

        const state = reactive({
            student: readStudent(),
            sectionId: 'p4-4',
            step: 1,
            /* stage 1 亲手写函数发现无效 / 2 破局 */
            stage: 1,
            holes: [''],
            picked: [],
            ran: false,
            discovered: false,
            messages: [],
            draft: '',
            sending: false,
            previewHtml: '',
            completed: false,
            replaying: false,
            pending: 0,
            seq: 0
        });

        const workTip = computed(function () {
            if (state.completed) return '导学已完成';
            if (state.stage === 2 || state.discovered) return '看结论';
            if (state.ran) return '点预览里的「签收」';
            if (String(state.holes[0] || '').trim()) return '点「提交并运行」';
            return '自己写，或挑一个候选';
        });

        const canRun = computed(function () {
            return !!state.student && String(state.holes[0] || '').trim() !== '';
        });

        /* 悬浮球上下文 */
        window.__guideCoachContext = function () {
            return {
                page: 'guide-p4-4',
                step: state.step,
                stage: state.stage,
                ran: state.ran,
                picked: state.picked,
                discovered: state.discovered,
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

        /* ---------- 幕1：在子组件里写函数，亲眼看它没效果 ---------- */
        function startStage1() {
            state.stage = 1;
            state.step = 1;
            state.holes = [''];
            state.picked = [];
            state.ran = false;
            state.discovered = false;
            state.completed = false;
            state.previewHtml = buildPreview('');
            coachSay('同学你好，我是小智老师。');
            coachSay('今天看快递驿站交接班对账，先看清页面上谁管什么。');
            showImage('images/guide-sign-before.png?v=2', '页面分两层：顶部是父组件，下面两张运单卡是同一个卡片组件的两个实例。');
            stepBreak();
            coachSay('换句话说，顶部这一层就是**父组件**。');
            coachSay('它持有 `waybills`、`signedCount`、`log`，是这两张卡的共同上层。');
            coachSay('两张卡是**子组件**，各自只拿到自己那一条 `waybill`。');
            stepBreak();
            coachSay('签收按钮做在运单卡（子组件）里。');
            coachSay('按组件分工，点击就该由**这张卡自己的函数**来处理。');
            stepBreak();
            coachSay('右边代码卡里，子组件的 `onSign` 留了空。');
            coachSay('**先凭直觉**写：让这一单签收后，父组件记上账。');
            coachSay('没思路就从下面候选里选，可以多选。');
            stepBreak();
            coachSay('选好（或写完）点「提交并运行」。');
            coachSay('再到预览里点一次「签收」，看父组件那本账会不会动。');
        }

        /* ---------- 三选一：点了就把写法填进空① ---------- */
        function choose(i) {
            if (state.discovered) return;
            const at = state.picked.indexOf(i);
            if (at >= 0) state.picked.splice(at, 1);
            else state.picked.push(i);
            state.picked.sort(function (a, b) { return a - b; });
            state.holes[0] = state.picked.map(function (k) { return CANDIDATES[k].code; }).join('\n');
            if (window.track) window.track.action('pick_candidate_' + i, state.sectionId);
        }

        /* ---------- 运行预览 ---------- */
        function runCode() {
            if (!canRun.value) {
                coachReply('先在 `onSign` 里写上一种做法。');
                coachReply('或者从下面候选里选一个。');
                return;
            }
            state.ran = true;
            const code = state.holes[0];
            const pickedCode = state.picked.map(function (k) { return CANDIDATES[k].code; }).join('\n');
            const pickedLines = (state.picked.length > 0 && code === pickedCode)
                ? state.picked.map(function (k) { return CANDIDATES[k].code; })
                : null;
            state.previewHtml = buildPreview(code, pickedLines);
            coachReply('运行好了，现在到预览里点一下「签收」。');
        }

        /* ---------- 撞墙：先别下结论，交给学生归因 ---------- */
        function hitWall(reason) {
            if (state.discovered) return;
            state.discovered = true;
            const parts = Array.isArray(reason) ? reason : [reason];
            parts.forEach(function (t) { coachReply(t); });
            coachSay('先别急着改写法。');
            coachSay('你想想：问题到底出在哪？');
            pushAttribution();
        }

        function pushAttribution() {
            const m = pushAsk('撞墙了。你觉得问题出在哪？', ['我不会写这个函数', '签收总数是所有运单的合计，这个值在父组件那里，子组件不能直接修改'], function (i) {
                if (i === 1) {
                    coachReply('对，问题不在写法，在**归属**。');
                    coachSay('签收总数是所有运单的合计。');
                    coachSay('这个值在父组件那里，子组件不能直接修改。');
                    stepBreak();
                    coachSay('它不属于任何一张卡，只属于持有整个列表的父组件。');
                    coachSay('子组件的函数既拿不到它，也不应该直接改它。');
                    coachSay('点对话里的「下一步」，我们把这件事说清楚。');
                    queueFn(function () { pushNext(); });
                } else {
                    m.answered = false;
                    m.picked = -1;
                    coachSay('再想想：顶部的「今日已签收」是谁在维护？');
                    coachSay('它要统计几张卡？');
                    coachSay('一张卡自己能算出总数吗？');
                }
            });
        }

        /* ---------- 学生点签收后：按真实结果给反馈 ---------- */
        function onDemoResult(d) {
            if (state.stage !== 1) return;
            if (!state.ran) {
                coachReply('先写好 `onSign`、点「运行预览」，再到预览里点「签收」。');
                return;
            }
            if (state.discovered) return;

            const kpi = String(d.kpi || '');
            const log = String(d.log || '');
            const statuses = Array.isArray(d.statuses) ? d.statuses : [];
            const errors = Array.isArray(d.errors) ? d.errors : [];
            const signedSome = statuses.some(function (s) { return s.indexOf('已签收') >= 0; });

            if (errors.length) {
                const msg = String(errors[0] || '');
                if (signedSome) {
                    hitWall(['有一行报错了：' + msg + '。', '另一行确实把这张卡改成了「已签收」。', '可顶部「今日已签收」还是 0、记录空着。', '卡片变了，账没记上。']);
                } else {
                    hitWall(['运行报错了：' + msg + '。', '`signedCount`、`log` 定义在父组件里。', '子组件的函数找不到它们。']);
                }
                return;
            }

            if (kpi.indexOf('1') >= 0 && log.indexOf('WX2026') >= 0) {
                hitWall(['父组件的账确实记上了。', '不过正常分工下，子组件的函数不该直接去改父组件的账。']);
                return;
            }
            if (signedSome) {
                hitWall(['你点的这张卡变成「已签收」了。', '可顶部「今日已签收」是父组件的，还是 0，记录空着。', '另一张卡也没动。', '你改的只是这一个子组件自己的显示。']);
                return;
            }
            hitWall(['点了签收，父组件那本账一点变化都没有。', '数字还是 0，记录还是空的。']);
        }

        function onDemoError(d) {
            if (state.stage !== 1 || state.discovered) return;
            const msg = esc(String(d.error));
            if (msg.indexOf('没有渲染') >= 0) {
                hitWall(['预览白屏了。', '先看看 `onSign` 里那行代码有没有写坏（括号、引号）。']);
                return;
            }
            hitWall(['运行报错了：' + msg + '。', '`signedCount`、`log` 定义在父组件里。', '子组件的函数找不到它们。']);
        }

        /* ---------- 幕2：把分工说清楚 ---------- */
        function startStage2() {
            state.stage = 2;
            state.step = 2;
            showImage('images/guide-sign-after.png?v=2', '账记对了应该是这样：点一张，总数加一，并留一条记录。');
            coachSay('再看一眼层级。');
            coachSay('顶部这块属于父组件，两张卡是它的两个子组件。');
            stepBreak();
            coachSay('子组件各自只拿到自己那一条运单，父组件才拿着整个列表和总数。');
            coachSay('关键就在这：「今日已签收」是所有运单加起来的总数。');
            coachSay('这个值在父组件那里，子组件不能直接修改。');
            stepBreak();
            coachSay('它不属于任何一张卡，只属于看得见整个列表的父组件。');
            coachSay('所以这个处理函数不该写在子组件里。');
            stepBreak();
            coachSay('子组件只负责把「这一单签收了」这件事报给父组件，由父组件统一累加、记录。');
            coachSay('一句话：子组件管展示和动作，父组件管数据和汇总。');
            coachSay('具体怎么报，下一节助学讲。');
            finish();
        }

        /* ---------- 下一步 ---------- */
        function pushNext() {
            state.messages.push({ id: ++state.seq, role: 'coach', kind: 'next', used: false });
            scrollBottom();
        }

        function next(m) {
            if (!m || m.used || state.completed) return;
            m.used = true;
            if (state.stage === 1) startStage2();
        }

        function finish() {
            stepBreak();
            coachSay('导学完成！你亲手证明了：签收总数是所有运单的合计。');
            coachSay('它只能由父组件来记，子组件的函数够不着。');
            coachSay('具体写法，下一节见。');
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

        function goCourse() { location.href = 'course.html'; }
        function goLogin() { location.href = 'index.html'; }

        /* ---------- 启动 ---------- */
        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p4-4';
            state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
            if (state.completed && window.track) window.track.action('guide_done', state.sectionId);
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            if (qs.get('restart') === '1') {
                history.replaceState(null, '', location.pathname + '?section=' + state.sectionId);
            }
            startStage1();
            playNext();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'demo-result') onDemoResult(d);
            else if (d.type === 'demo-error') onDemoError(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            candidates: CANDIDATES,
            workTip: workTip,
            canRun: canRun,
            choose: choose,
            runCode: runCode,
            pick: pick,
            playNext: playNext,
            next: next,
            ask: ask,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
