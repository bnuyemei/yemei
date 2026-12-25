/* ==================== 导学 · 组件注册 · 打卡器案例 ==================== */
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

function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

/* 学生填空里不能出现裸 </script>，否则截断脚本块；模板字符串里的反引号也要转义 */
function safeHole(s) {
    return String(s == null ? '' : s)
        .replace(/<\/script>/gi, '<\\/script>')
        .replace(/`/g, '\\`');
}

/* ==================== 预览页公共样式（蓝色系，与快递寄件单一致） ==================== */
function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eef3fb 0%,#f7f9fc 100%);display:flex;justify-content:center;padding:24px 12px;color:#2c3e50}',
        '#app{width:100%;max-width:360px;display:flex;flex-direction:column;gap:14px}',
        '#app h1{font-size:19px;text-align:center}',
        '#app .sub{font-size:12px;text-align:center;color:#7c8798;margin:-6px 0 6px}',
        '.checkin{background:#fff;border-radius:12px;box-shadow:0 6px 20px rgba(64,92,140,.08);padding:18px 20px}',
        '.checkin h3{font-size:15px;color:#4f86f7;margin-bottom:8px;letter-spacing:1px}',
        '.checkin .num{font-size:13px;color:#7c8798;margin-bottom:12px}',
        '.checkin .num span{color:#2c3e50;font-size:18px;font-weight:700;margin:0 3px}',
        '.checkin button{width:100%;padding:11px;border:none;border-radius:9px;background:#4f86f7;color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer}',
        '.checkin button:active{background:#3b74e0}'
    ].join('\n');
}

/* ---- 探针：比较点击前后的增加次数，验证三块是否各管各的 ---- */
function probeScript(type) {
    return [
        '<script>',
        'window.onerror = function (msg, url, line) {',
        '  window.parent.postMessage({ type: "' + type + '", ok: false, error: String(msg) }, "*");',
        '  return false;',
        '};',
        'setTimeout(function () {',
        '  try {',
        '    var cards = document.querySelectorAll("#app .checkin");',
        '    if (cards.length < 3) {',
        '      window.parent.postMessage({ type: "' + type + '", ok: false, error: "no-cards" }, "*");',
        '      return;',
        '    }',
        '    function readCounts() {',
        '      var counts = [];',
        '      for (var i = 0; i < 3; i++) {',
        '        var num = cards[i].querySelector(".num");',
        '        var txt = num ? num.textContent : cards[i].textContent;',
        '        var m = String(txt).match(/\\d+/);',
        '        counts.push(m ? Number(m[0]) : 0);',
        '      }',
        '      return counts;',
        '    }',
        '    var before = readCounts();',
        '    for (var i = 0; i < 3; i++) {',
        '      var btn = cards[i].querySelector("button");',
        '      if (btn) {',
        '        if (i === 0) { btn.click(); btn.click(); }',
        '        if (i === 1) { btn.click(); }',
        '      }',
        '    }',
        '    setTimeout(function () {',
        '      try {',
        '        var after = readCounts();',
        '        var delta = [];',
        '        for (var i = 0; i < 3; i++) { delta.push(after[i] - before[i]); }',
        '        window.parent.postMessage({ type: "' + type + '", ok: true, before: before, counts: after, delta: delta }, "*");',
        '      } catch (e) {',
        '        window.parent.postMessage({ type: "' + type + '", ok: false, error: String(e) }, "*");',
        '      }',
        '    }, 50);',
        '  } catch (e) {',
        '    window.parent.postMessage({ type: "' + type + '", ok: false, error: String(e) }, "*");',
        '  }',
        '}, 450);',
        '<\/script>'
    ].join('\n');
}

/* ---- 预览 A：不用组件（学生照抄后两块，模板和 setup 都拼进来） ---- */
function buildPainPreview(holes) {
    const t2 = safeHole(holes[0]);  // 第二块卡片
    const t3 = safeHole(holes[1]);  // 第三块卡片
    const d2 = safeHole(holes[2]);  // count2 / count3
    const f2 = safeHole(holes[3]);  // add2 / add3

    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>打卡器 · 不用组件</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>学习打卡墙</h1>',
        '  <p class="sub">三块一模一样的卡片，代码写了三遍</p>',
        '  <div class="checkin"><h3>每日打卡</h3><p class="num">今日 <span>{{ count1 }}</span> 次</p><button @click="add1">打 卡</button></div>',
        t2,
        t3,
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const count1 = ref(0);',
        '    ' + d2,
        '    function add1() { count1.value++; }',
        '    ' + f2,
        '    return { count1, count2, count3, add1, add2, add3 };',
        '  }',
        '}).mount("#app");',
        '<\/script>',
        probeScript('pain-result'),
        '</body></html>'
    ].join('\n');
}

/* ==================== Vue 应用 ==================== */
createApp({
    setup() {
        const chatBody = ref(null);

        const state = reactive({
            student: readStudent(),
            sectionId: 'p4-1',
            step: 1,
            phase: 'intro',     // intro -> pain -> reflect -> concept（讲完概念和好处就结束）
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

        const canWrite = computed(function () {
            return !!state.student && state.phase === 'pain';
        });
        const canFill = computed(function () {
            return !!state.student && state.phase === 'pain';
        });
        const workTip = computed(function () {
            switch (state.phase) {
                case 'intro': return '先看右边要做出来的样子';
                case 'pain': return '照着第一块补齐后两块，再点「运行预览」';
                case 'reflect': return '数一数右边代码里 count 重复了几套';
                case 'concept': return '你写的代码留在右边，对照着听';
                default: return '导学已完成';
            }
        });

        /* 悬浮球上下文 */
        window.__guideCoachContext = function () {
            return {
                page: 'guide-p4-1',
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

        /* 小智发一张任务效果图，跟台词一起排队 */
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

        /* ---------- 幕1：开场（先发任务效果图） ---------- */
        function startIntro() {
            state.phase = 'intro';
            state.step = 1;
            coachSay('同学你好，我是小智老师。');
            coachSay('先不急着记语法，我们从一个小案例入手，边做边体会。');
            showImage('images/guide-checkin-comp.png?v=1', '今天要做的案例：一个「学习打卡墙」，三块打卡卡片。');
            stepBreak();
            coachSay('每块卡片一个按钮，再加一句「今日已打卡几次」。');
            coachSay('三块卡片长得一模一样。');
            coachSay('难点在次数上：每块要各管各的。');
            stepBreak();
            coachSay('你点第一块，第二、第三块不能跟着变。');
            coachSay('先用你已经会的：`ref` 存次数、`{{ }}` 显示次数、`@click` 接点击。');
            state.phase = 'pain';
            state.step = 2;
            coachSay('右边第一块卡片我写好了，第二、第三块留给你照着写，一共四个空。');
            coachSay('填完点「运行预览」。');
            coachSay('看看三块是不是各点各的。');
        }

        /* ---------- 运行预览（痛点版：学生补齐后两块） ---------- */
        function run() {
            if (!canWrite.value || state.running) return;
            if (window.track) window.track.action('run_preview', state.sectionId);

            const empty = state.painHoles.some(function (h) { return !String(h || '').trim(); });
            if (empty) {
                coachReply('还有空没填：第二块、第三块卡片，`count2/count3`，`add2/add3`，四个都要写。');
                return;
            }
            state.previewHtml = buildPainPreview(state.painHoles);
            state.running = true;
            setTimeout(function () { state.running = false; }, 300);
            /* 结果由 iframe 探针通过 postMessage 回传，在 onPainResult 里处理 */
        }

        /* ---------- 幕3：反思重复 ---------- */
        function startReflect() {
            const askMsg = pushAsk('刚才你已经抄了两遍。现在数数右边代码里，`count` 这个变量一共出现了几套？', ['1 套', '2 套', '3 套'], function (i) {
                if (i === 2) {
                    coachReply('对，三套。');
                    coachSay('再加三个 `add` 点击函数，也是三套。');
                    coachSay('同样的结构，复制了三遍。');
                    const ask2 = pushAsk('如果老师让你再加一个「跳绳」打卡器，你大概要复制几段？',
                        ['1 段就够', '模板 + 数据 + 函数，约 3 段', '一段都不用复制'],
                        function (j) {
                            if (j === 1) {
                                coachReply('对。');
                                coachSay('写一遍还好，改一遍、加一遍就要处处跟着动。');
                                coachSay('这就是同样的东西写三遍的麻烦。');
                                state.phase = 'concept';
                                state.step = 4;
                                startConcept();
                            } else {
                                ask2.answered = false;
                                ask2.picked = -1;
                                coachReply('再看看右边：一个打卡器有一块模板、一个 count 数据、一个 add 函数，加第四个这三块都得再来一份。');
                            }
                        });
                } else {
                    askMsg.answered = false;
                    askMsg.picked = -1;
                    coachReply('再数一遍：第一个打卡器用 count1，第二个 count2，第三个 count3——这是几套？');
                }
            });
        }

        /* ---------- 幕4：引出组件（只讲概念与好处，不讲语法） ---------- */
        function startConcept() {
            state.phase = 'concept';
            state.step = 4;
            coachSay('你现在应该体会到了：三块卡片长得一样，结构、数据、函数还得各写一份。');
            coachSay('重复的其实是「一整块东西」。');
            coachSay('把这一整块打包起来，写一次、到处用，这种可以反复使用的整体就叫**组件**。');
            stepBreak();
            coachSay('好处一：**复用**——写好一次，页面里想用几处就用几处。');
            coachSay('好处二：**隔离**——每一处各带一份数据，点这个不影响那个。');
            stepBreak();
            finish();
        }

        /* ---------- 探针回传：检查「不用组件」三块是不是真的各管各的 ---------- */
        function onPainResult(d) {
            if (state.phase !== 'pain') return;
            if (!d.ok) {
                if (d.error === 'no-cards') {
                    coachReply('预览里没找到 3 张打卡卡片。检查第二、三块：最外层是不是 `<div class="checkin">`，和第一块一样。');
                } else {
                    coachReply('运行出错了：' + esc(String(d.error)) + '。多半是第二、三块用了 `count2`、`count3`，但 setup 里没补对应的 `ref` 或 `add` 函数。');
                }
                return;
            }
            const before = d.before || [0, 0, 0];
            if (before[0] !== 0 || before[1] !== 0 || before[2] !== 0) {
                coachReply('刚打开预览时三块次数都应该是 0，现在初始值是 ' + before.join('、') + '。检查 `count2`、`count3` 是否都用 `ref(0)`。');
                return;
            }
            const delta = d.delta || [0, 0, 0];
            if (delta[0] === 2 && delta[1] === 1 && delta[2] === 0) {
                state.phase = 'reflect';
                state.step = 3;
                coachReply('跑通了：三块一开始都是 0。');
                coachSay('我自动在第 1 块点了两次、第 2 块点了一次，第 3 块没点。');
                coachSay('前两块只更新了自己的次数，第 3 块保持不变，各管各的。');
                stepBreak();
                coachSay('不过你刚才写的时候，是不是把同一块结构照抄了两遍？');
                coachSay('数据、函数也各来一套。');
                coachSay('三块长得一样，代码就写了三套——这就是把同样的东西写三遍的麻烦。');
                startReflect();
                return;
            }
            coachReply('三块实际增加的次数是 ' + delta.join('、') + '，没做到点哪块只更新哪块。检查第二、三块的 `count`、`add` 是不是各自一套。');
        }

        function finish() {
            coachSay('导学完成！组件是什么、有什么好处，你现在已经清楚了。');
            coachSay('至于怎么写、怎么注册、怎么用标签，属于语法和用法——去「助学 · 技能学习」看。');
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

        function goQuiz() { location.href = 'quiz.html?section=' + state.sectionId; }
        function goTrain() { location.href = 'train.html?section=' + state.sectionId + '&module=train'; }
        function goCourse() { location.href = 'course.html'; }
        function goLogin() { location.href = 'index.html'; }

        /* ---------- 启动 ---------- */
        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p4-1';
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
                coachSay('右边还是那份打卡墙代码，第一块已给出。');
                coachSay('把第二、三块照着补齐，再点「运行预览」。');
                playNext();
                return;
            }
            startIntro();
            playNext();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'pain-result') onPainResult(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            canWrite: canWrite,
            canFill: canFill,
            workTip: workTip,
            run: run,
            pick: pick,
            playNext: playNext,
            ask: ask,
            resetHoles: resetHoles,
            goQuiz: goQuiz,
            goTrain: goTrain,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
