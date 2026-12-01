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

/* ---- 预览 B：用组件的版本（小V写好的成品代码，学生只看不写，并埋探针检验隔离） ---- */
function buildCompPreview() {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>打卡器 · 用组件</title>',
        '<style>' + previewStyle() + '</style></head><body>',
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
        '    <div class="checkin">',
        '      <h3>每日打卡</h3>',
        '      <p class="num">今日 <span>{{ count }}</span> 次</p>',
        '      <button @click="add">打 卡</button>',
        '    </div>',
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
        probeScript('comp-result'),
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
            phase: 'intro',     // intro -> pain -> reflect -> concept -> wrap
            messages: [],
            painHoles: ['', '', '', ''],
            draft: '',
            sending: false,
            running: false,
            previewHtml: '',
            completed: false,
            replaying: false,
            seq: 0
        });

        const canWrite = computed(function () {
            return !!state.student && state.phase === 'pain';
        });
        const canFill = computed(function () {
            return !!state.student && state.phase === 'pain';
        });
        const showPainCard = computed(function () {
            return state.phase === 'intro' || state.phase === 'pain' || state.phase === 'reflect';
        });
        const showCompCard = computed(function () {
            return state.phase === 'concept' || state.phase === 'wrap';
        });
        const workTip = computed(function () {
            switch (state.phase) {
                case 'intro': return '先看右边要做出来的样子';
                case 'pain': return '照着第一块补齐后两块，再点「运行预览」';
                case 'reflect': return '数一数右边代码里 count 重复了几套';
                case 'concept': return '右边是小V写好的组件版，会自动跑给你看';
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

        let chain = Promise.resolve();
        let compRetry = 0;

        function scrollBottom() {
            nextTick(function () {
                if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight;
            });
        }

        function typeText(text, opts) {
            return new Promise(function (resolve) {
                state.messages.push({ id: ++state.seq, role: 'coach', kind: 'text', shown: '', html: '' });
                const m = state.messages[state.messages.length - 1];
                const chars = Array.from(String(text));
                let i = 0;
                const stepSize = (opts && opts.fast) ? 4 : 2;
                const delay = (opts && opts.fast) ? 16 : 22;
                const timer = setInterval(function () {
                    i += stepSize;
                    m.shown = chars.slice(0, i).join('');
                    scrollBottom();
                    if (i >= chars.length) {
                        clearInterval(timer);
                        m.html = fmt(String(text));
                        m.shown = '';
                        scrollBottom();
                        resolve();
                    }
                }, delay);
            });
        }

        function coachSay(text, opts) {
            if (window.track) window.track.dialogue('guide', (opts && opts.origin) || 'preset', state.sectionId);
            chain = chain.then(function () { return typeText(text, opts); });
            return chain;
        }

        /* 小V发一张任务效果图，跟打字台词串行，不抢话 */
        function showImage(src, caption) {
            chain = chain.then(function () {
                state.messages.push({
                    id: ++state.seq, role: 'coach', kind: 'image',
                    src: src, caption: caption ? fmt(caption) : ''
                });
                scrollBottom();
            });
            return chain;
        }

        function pushAsk(q, options, onPick) {
            const m = {
                id: ++state.seq, role: 'coach', kind: 'ask', q: q,
                options: options, answered: false, picked: -1, _onPick: onPick
            };
            state.messages.push(m);
            scrollBottom();
            return m;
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
            coachSay('同学你好，我是小V老师。先不急着记语法，我们从一个小案例入手，边做边体会。')
                .then(function () {
                    return showImage('images/guide-checkin-comp.png?v=1', '这是我们今天导学要做的案例：一个「学习打卡墙」，三块打卡卡片，每块一个按钮 + 今日已打卡几次。');
                })
                .then(function () {
                    return coachSay('三块卡片长得一模一样，但难点在这里：每块要各管各的次数——你点第一块，第二、第三块不能跟着变。');
                })
                .then(function () {
                    return coachSay('先用你已经会的知识做：响应式数据 `ref`、插值表达式 `{{ }}`、点击事件 `@click`。右边第一块卡片我写好了，第二、第三块留给你照着写——一共四个空。');
                })
                .then(function () {
                    return coachSay('照着抄一遍就知道了：填完点「运行预览」，看看三块是不是各点各的。');
                })
                .then(function () {
                    state.phase = 'pain';
                    state.step = 2;
                });
        }

        /* ---------- 运行预览（痛点版：学生补齐后两块） ---------- */
        function run() {
            if (!canWrite.value || state.running) return;
            if (window.track) window.track.action('run_preview', state.sectionId);

            const empty = state.painHoles.some(function (h) { return !String(h || '').trim(); });
            if (empty) {
                coachSay('还有空没填：第二块卡片、第三块卡片、`count2/count3`、`add2/add3`，四个都要写。');
                return;
            }
            state.previewHtml = buildPainPreview(state.painHoles);
            state.running = true;
            setTimeout(function () { state.running = false; }, 300);
            /* 结果由 iframe 探针通过 postMessage 回传，在 onPainResult 里处理 */
        }

        /* ---------- 组件版演示：代码是小V写好的，学生只看不写 ---------- */
        function runCompDemo() {
            if (state.phase !== 'concept' || state.running) return;
            state.previewHtml = buildCompPreview();
            state.running = true;
            setTimeout(function () { state.running = false; }, 300);
            /* 结果由 iframe 探针通过 postMessage 回传，在 onCompResult 里处理 */
        }

        /* ---------- 幕3：反思重复 ---------- */
        function startReflect() {
            const askMsg = pushAsk('刚才你已经抄了两遍。现在数数右边代码里，`count` 这个变量一共出现了几套？', ['1 套', '2 套', '3 套'], function (i) {
                if (i === 2) {
                    coachSay('对，三套。再加三个 `add` 点击函数，也是三套——同样的结构复制了三遍。')
                        .then(function () {
                            const ask2 = pushAsk('如果老师让你再加一个「跳绳」打卡器，你大概要复制几段？',
                                ['1 段就够', '模板 + 数据 + 函数，约 3 段', '一段都不用复制'],
                                function (j) {
                                    if (j === 1) {
                                        coachSay('对。写一遍还好，改一遍、加一遍就要处处跟着动——这就是同样的东西写三遍的麻烦。')
                                            .then(function () {
                                                state.phase = 'concept';
                                                state.step = 4;
                                                startConcept();
                                            });
                                    } else {
                                        ask2.answered = false;
                                        ask2.picked = -1;
                                        coachSay('再看看右边：一个打卡器有一块模板、一个 count 数据、一个 add 函数。加第四个，这三块都得再来一份。');
                                    }
                                });
                        });
                } else {
                    askMsg.answered = false;
                    askMsg.picked = -1;
                    coachSay('再数一遍：第一个打卡器用 count1，第二个 count2，第三个 count3——这是几套？');
                }
            });
        }

        /* ---------- 幕4：认识组件（小V演示，学生只看不写） ---------- */
        function startConcept() {
            state.phase = 'concept';
            state.step = 4;
            compRetry = 0;
            coachSay('组件就是来解决这个的。把「一个打卡器」做成一个模具：模具里自带一份 count 和一个 +1 函数，定义一次就好。')
                .then(function () {
                    return coachSay('右边是小V写好的组件版代码，你只管看形状，不用动手：上面定义了一个 `CheckinCard` 模具，下面只要写三个 `<checkin-card>` 标签，页面上就有三个打卡器了。');
                })
                .then(function () {
                    return coachSay('我先跑一遍给你看。注意看两件事：`count` 只在模具里写了一次，页面却有三个打卡器；三个打卡器各有各的次数。');
                })
                .then(function () {
                    runCompDemo();
                });
        }

        /* ---------- 探针回传：检查「不用组件」三块是不是真的各管各的 ---------- */
        function onPainResult(d) {
            if (state.phase !== 'pain') return;
            if (!d.ok) {
                if (d.error === 'no-cards') {
                    coachSay('预览里没找到 3 张打卡卡片。检查第二、三块：最外层是不是 `<div class="checkin">`，结构和第一块一样。');
                } else {
                    coachSay('运行出错了：' + esc(String(d.error)) + '。多半是第二、三块用了 `count2`、`count3`，但 setup 里没补对应的 `ref` 或 `add` 函数。');
                }
                return;
            }
            const before = d.before || [0, 0, 0];
            if (before[0] !== 0 || before[1] !== 0 || before[2] !== 0) {
                coachSay('刚打开预览时，三块次数都应该是 0，现在的初始值是 ' + before.join('、') + '。检查 `count2`、`count3` 是否都用 `ref(0)`。');
                return;
            }
            const delta = d.delta || [0, 0, 0];
            if (delta[0] === 2 && delta[1] === 1 && delta[2] === 0) {
                state.phase = 'reflect';
                state.step = 3;
                coachSay('跑通了：三块一开始都是 0。我自动在第 1 块点了两次、第 2 块点了一次，第 3 块没点。前两块只更新了自己的次数，第 3 块保持不变，各管各的。')
                    .then(function () {
                        return coachSay('不过你刚才写的时候，是不是把同一块结构照抄了两遍？数据、函数也各来一套。三块长得一样，代码就写了三套——这就是把同样的东西写三遍的麻烦。');
                    })
                    .then(startReflect);
                return;
            }
            coachSay('我自动在第 1 块点了两次、第 2 块点了一次，第 3 块没点，但三块实际增加的次数是 ' + delta.join('、') + '，没有做到点哪块就只更新哪块。检查第二、三块：显示的是不是各自的 `count2`、`count3`，按钮绑的是不是各自的 `add2`、`add3`。');
        }

        /* ---------- 探针回传：检验组件版是否做到隔离（演示代码由小V预置，失败只重跑一次） ---------- */
        function onCompResult(d) {
            if (state.phase !== 'concept') return;
            if (!d.ok) {
                if (compRetry < 1) {
                    compRetry++;
                    coachSay('这次预览没跑起来，我再跑一遍。')
                        .then(runCompDemo);
                } else {
                    coachSay('预览有点问题，你可以点下面「再跑一次」自己看看效果。不影响结论：组件版里 `count` 只写了一次，三个打卡器却各有各的次数。')
                        .then(startWrap);
                    state.phase = 'wrap';
                    state.step = 5;
                }
                return;
            }
            const before = d.before || [0, 0, 0];
            if (before[0] !== 0 || before[1] !== 0 || before[2] !== 0) {
                coachSay('刚打开预览时，三个打卡器的次数都是 0，现在是 ' + before.join('、') + '——每个组件实例都从自己的一份 `ref(0)` 开始。');
            }
            const delta = d.delta || [0, 0, 0];
            const perfect = delta[0] === 2 && delta[1] === 1 && delta[2] === 0;
            if (perfect) {
                state.phase = 'wrap';
                state.step = 5;
                coachSay('看到了吧：三个打卡器一开始都是 0。我在第一个点了 2 次、第二个点了 1 次，第三个没点。前两个只更新了自己的次数，第三个保持不变，各管各的，这就是「隔离」。')
                    .then(function () {
                        return coachSay('而且整个 count 只在模具里写了一次，却用在三个打卡器上——这就是「复用」。组件的两大好处，你刚刚亲眼看到了。');
                    })
                    .then(startWrap);
                return;
            }
            coachSay('我自动在第一个点了 2 次、第二个点了 1 次，第三个没点，但三块实际增加的次数是 ' + delta.join('、') + '。这套代码是本该各管各的，可能是预览加载慢了一下，你点「再跑一次」看看。');
        }

        /* ---------- 幕5：收束 + 钩子 ---------- */
        function startWrap() {
            const askMsg = pushAsk('组件给你带来的两个核心好处是？',
                ['复用（定义一次用多次）+ 隔离（每个实例各管各的数据）', '跑得更快 + 页面更美观', '代码更少 + 再也不会有 bug'],
                function (i) {
                    if (i === 0) {
                        coachSay('没错。复用让你少写重复代码，隔离让每个实例的数据互不干扰——这就是组件存在的意义。')
                            .then(finish);
                    } else {
                        askMsg.answered = false;
                        askMsg.picked = -1;
                        coachSay('再想想：刚才三个打卡器，count 只写了一次却用了三次（这是？），而且点第一个不影响第二个（这是？）。');
                    }
                });
        }

        function finish() {
            state.completed = true;
            state.replaying = false;
            localStorage.setItem(guideDoneKey(state.sectionId), 'done');
            coachSay('导学完成！你已经认识了组件：一个模具、注册一下、写几个标签，就能复用出多个互不干扰的实例。具体怎么写代码不在这里动手——「助学」里的技能点学习，小V会一行一行写给你看。', { fast: true });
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
            coachSay(reply, { origin: origin });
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
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            if (qs.get('restart') === '1') {
                state.replaying = true;
                state.phase = 'pain';
                state.step = 2;
                history.replaceState(null, '', location.pathname + '?section=' + state.sectionId);
                coachSay('好，我们重新来一遍。右边还是第一幕那份打卡墙代码，第一块已给出，把第二、三块照着补齐，再点「运行预览」。');
                return;
            }
            startIntro();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'pain-result') onPainResult(d);
            if (d.type === 'comp-result') onCompResult(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            canWrite: canWrite,
            canFill: canFill,
            showPainCard: showPainCard,
            showCompCard: showCompCard,
            workTip: workTip,
            run: run,
            runCompDemo: runCompDemo,
            pick: pick,
            ask: ask,
            resetHoles: resetHoles,
            goQuiz: goQuiz,
            goTrain: goTrain,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
