/* ==================== 导学 · 双向通信 · 面单备注同步 ====================
 * 输入框在子组件、面单预览在父组件。学生先补完「子组件回传新值 + 父组件写回 remark」，
 * 打字后看到面单预览能同步（子→父通了）；再点预览里的「套用：放快递柜」按钮，
 * 发现面单预览变了、输入框却没变 —— 缺的是「父→子」这一半。
 * 幕2：把「一个值、两条线；两头都接上才叫双向同步」说清楚；具体 v-model 写法留到助学。
 */
const { createApp, reactive, ref, computed, nextTick } = window.Vue;

/* 空①候选写法：都会进入预览运行，结果各不相同 */
const CANDIDATES = [
    {
        label: "A · 用事件把新值发出去：context.emit('change', event.target.value)",
        code: "context.emit('change', event.target.value);"
    },
    {
        label: 'B · 直接把新值赋给 props：props.text = event.target.value',
        code: 'props.text = event.target.value;'
    },
    {
        label: 'C · 只在控制台打印：console.log(event.target.value)',
        code: 'console.log(event.target.value);'
    },
    {
        label: "D · 只发事件不带值：context.emit('change')",
        code: "context.emit('change');"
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
        '#app{width:100%;max-width:340px;display:flex;flex-direction:column;gap:10px}',
        '.kpi{padding:10px 12px;background:#fff;border:1px solid #DFEDE8;border-radius:8px;font-size:12px;color:#6B807B}',
        '.kpi b{font-size:15px;color:#3E8F83;margin:0 2px}',
        '.quick-row{display:flex;gap:8px;flex-wrap:wrap}',
        '.quick-btn{padding:6px 12px;border:1px solid #CFE3DD;background:#F5FAF8;color:#3E8F83;border-radius:8px;font:inherit;font-size:12px;cursor:pointer}',
        '.quick-btn:hover{background:#E4F4EF}',
        '.remark-box{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #DFEDE8;border-radius:10px;padding:12px 14px}',
        '.rb-label{font-size:12px;color:#6B807B;white-space:nowrap}',
        '.remark-input{flex:1;padding:8px 10px;border:1px solid #CFE3DD;border-radius:8px;font:inherit;font-size:12.5px;color:#3F4A4A;outline:none}'
    ].join('\n');
}

/* ---- 监听器：学生输入或点快捷按钮后，把预览状态回报给父页 ---- */
function monitorScript() {
    return [
        '<script>',
        'setTimeout(function () {',
        '  if (!document.querySelector("#app .kpi")) {',
        '    window.parent.postMessage({ type: "demo-error", ok: false, error: "预览没有渲染出来，检查空①和空②的代码有没有写坏" }, "*");',
        '    return;',
        '  }',
        '  function snap(trigger, label) {',
        '    var kpi = document.querySelector("#app .kpi");',
        '    var inp = document.querySelector("#app .remark-input");',
        '    window.parent.postMessage({',
        '      type: "demo-result", ok: true,',
        '      trigger: trigger, quickLabel: label || "",',
        '      preview: kpi ? String(kpi.textContent).trim() : "",',
        '      inputValue: inp ? String(inp.value) : "",',
        '      errors: (window.__errs || []).slice()',
        '    }, "*");',
        '  }',
        '  document.addEventListener("input", function (e) {',
        '    var t = e.target;',
        '    if (!t || !t.classList || !t.classList.contains("remark-input")) return;',
        '    window.__errs = [];',
        '    setTimeout(function () { snap("input"); }, 220);',
        '  }, true);',
        '  document.addEventListener("click", function (e) {',
        '    var t = e.target;',
        '    var btn = null;',
        '    while (t && t !== document) {',
        '      if (t.classList && t.classList.contains("quick-btn")) { btn = t; break; }',
        '      t = t.parentNode;',
        '    }',
        '    if (!btn) return;',
        '    window.__errs = [];',
        '    var label = String(btn.textContent || "").trim();',
        '    setTimeout(function () { snap("quick", label); }, 220);',
        '  }, true);',
        '}, 60);',
        '<\/script>'
    ].join('\n');
}

/* 把学生写的代码塞进 try/catch，运行报错能回传给父页 */
function wrapTry(code, indent) {
    const body = safeHole(code || '').trim();
    const lines = body ? body.split('\n') : ['// 这里还空着'];
    const out = [indent + 'try {'];
    lines.forEach(function (line) { out.push(indent + '  ' + line); });
    out.push(indent + '} catch (e) {');
    out.push(indent + '  window.__errs = window.__errs || [];');
    out.push(indent + '  window.__errs.push(String(e));');
    out.push(indent + '}');
    return out.join('\n');
}

/* ==================== 预览：学生写的两处代码直接塞进页面 ==================== */
function buildPreview(hole1, hole2) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>面单备注同步</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        "  <p class=\"kpi\">面单备注：<b class=\"remark-text\">{{ remark || '无' }}</b></p>",
        '  <div class="quick-row">',
        '    <button class="quick-btn" @click="useQuick">套用：放快递柜</button>',
        '    <button class="quick-btn" @click="useQuick2">套用：轻拿轻放</button>',
        '  </div>',
        '  <waybill-remark :text="remark" @change="onRemarkChange"></waybill-remark>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'const WaybillRemark = {',
        "  props: ['text'],",
        "  emits: ['change'],",
        '  template: `',
        '    <div class="remark-box">',
        '      <span class="rb-label">备注</span>',
        '      <input class="remark-input" @input="onInput" placeholder="在这里输入备注">',
        '    </div>',
        '  `,',
        '  setup: function (props, context) {',
        '    function onInput(event) {',
        '      window.__errs = window.__errs || [];',
        wrapTry(hole1, '      '),
        '    }',
        '    return { onInput: onInput };',
        '  }',
        '};',
        'const app = createApp({',
        '  setup: function () {',
        "    const remark = ref('');",
        '    function onRemarkChange(value) {',
        '      window.__errs = window.__errs || [];',
        wrapTry(hole2, '      '),
        '    }',
        "    function useQuick() { remark.value = '放快递柜'; }",
        "    function useQuick2() { remark.value = '轻拿轻放'; }",
        '    return { remark: remark, onRemarkChange: onRemarkChange, useQuick: useQuick, useQuick2: useQuick2 };',
        '  }',
        '});',
        "app.component('waybill-remark', WaybillRemark);",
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
            sectionId: 'p4-5',
            step: 1,
            /* stage 1 动手发现缺父→子 / 2 破局 */
            stage: 1,
            holes: ['', ''],
            picked: -1,
            ran: false,
            praised: false,
            discovered: false,
            messages: [],
            draft: '',
            sending: false,
            previewHtml: '',
            completed: false,
            replaying: false,
            seq: 0
        });

        const workTip = computed(function () {
            if (state.completed) return '导学已完成';
            if (state.stage === 2 || state.discovered) return '看结论';
            if (state.ran && state.praised) return '点预览里的「套用：放快递柜」';
            if (state.ran) return '在预览输入框里打几个字';
            const h1 = String(state.holes[0] || '').trim();
            const h2 = String(state.holes[1] || '').trim();
            if (h1 && h2) return '点「提交并运行」';
            return '补完空①和空②';
        });

        const canRun = computed(function () {
            return !!state.student &&
                String(state.holes[0] || '').trim() !== '' &&
                String(state.holes[1] || '').trim() !== '';
        });

        /* 悬浮球上下文 */
        window.__guideCoachContext = function () {
            return {
                page: 'guide-p4-5',
                step: state.step,
                stage: state.stage,
                ran: state.ran,
                picked: state.picked,
                discovered: state.discovered,
                completed: state.completed
            };
        };

        let chain = Promise.resolve();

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

        /* ---------- 幕1：先补完子→父，再点快捷按钮发现父→子断了 ---------- */
        function startStage1() {
            state.stage = 1;
            state.step = 1;
            state.holes = ['', ''];
            state.picked = -1;
            state.ran = false;
            state.praised = false;
            state.discovered = false;
            state.completed = false;
            state.previewHtml = buildPreview('', '');
            coachSay('同学你好，我是小智老师。今天我们看寄件单上的「面单备注」：面单要打印备注，输入框在另一个备注栏里。')
                .then(function () {
                    return showImage('images/guide-remark-before.svg?v=2', '页面分两层：上方「面单备注」预览属于父组件；下方带输入框的备注栏是子组件；旁边的「套用：放快递柜」按钮改的是父组件的 remark。');
                })
                .then(function () {
                    return coachSay('换句话说：上面这一层就是**父组件**，它持有 `remark`；输入框是**子组件**，只拿到父组件递下来的 `text`。');
                })
                .then(function () {
                    return coachSay('在输入框里打字时，子组件要把新值报给父组件，面单预览才会变——这一步上一节学过：子组件用 `emit` 发事件，父组件用 `@事件名` 接住。');
                })
                .then(function () {
                    return coachSay('右边代码卡留了两处空：空①子组件输入时把新值发出去；空②父组件收到后把 `remark` 改成新值。先自己写，空①没思路就从下面候选里挑一个。');
                })
                .then(function () {
                    return coachSay('补完点「提交并运行」，然后在预览的输入框里打几个字，看面单预览会不会跟着变。');
                });
        }

        /* ---------- 候选：点一下填进空① ---------- */
        function choose(i) {
            if (state.discovered) return;
            state.picked = i;
            state.holes[0] = CANDIDATES[i].code;
            if (window.track) window.track.action('pick_candidate_' + i, state.sectionId);
        }
        function clearPick() {
            state.picked = -1;
        }

        /* ---------- 运行预览 ---------- */
        function runCode() {
            if (!canRun.value) {
                coachSay('空①和空②都写上再运行：空①把输入值报给父组件，空②把 remark 改成收到的值。');
                return;
            }
            state.ran = true;
            state.praised = false;
            state.previewHtml = buildPreview(state.holes[0], state.holes[1]);
            coachSay('运行好了。现在到预览的输入框里打几个字，看面单备注有没有跟着变。');
        }

        /* ---------- 撞墙：先别下结论，交给学生归因 ---------- */
        function hitWall(reason) {
            if (state.discovered) return;
            state.discovered = true;
            coachSay(reason)
                .then(function () {
                    return coachSay('先别急着改写法。你想想：为什么面单预览变了，输入框却没变？');
                })
                .then(function () {
                    pushAttribution();
                });
        }

        function pushAttribution() {
            const m = pushAsk('点了「套用：放快递柜」后，面单预览变了、输入框还停在旧值。问题出在哪？', [
                '按钮的事件绑错了',
                '子组件的输入框只把新值往外报，没有把父组件后来改的值接回来显示',
                '父组件的 remark 不能改'
            ], function (i) {
                if (i === 1) {
                    coachSay('对，缺的是「父→子」这一半：打字时子组件把新值报给父组件（子→父）已经通了；但父组件自己改了 remark 后，子组件的输入框没有跟着传下来的值刷新。')
                        .then(function () {
                            return coachSay('父组件把值传下来给子组件显示（父→子），子组件改值时再把新值报回去（子→父）——两条线都接上，才叫**双向同步**。');
                        })
                        .then(function () {
                            return coachSay('点对话里的「下一步」，我们把这两条线说清楚。');
                        })
                        .then(pushNext);
                } else {
                    m.answered = false;
                    m.picked = -1;
                    coachSay('再想想：按钮确实改了父组件的 remark（面单预览都变了），那为什么输入框没跟着变？输入框里的值平时是从哪里来的？');
                }
            });
        }

        /* ---------- 学生输入/点按钮后：按真实结果给反馈 ---------- */
        function onDemoResult(d) {
            if (state.stage !== 1) return;
            if (!state.ran) {
                coachSay('先补完两处空，点「提交并运行」，再在预览里操作。');
                return;
            }
            if (state.discovered) return;

            const trigger = String(d.trigger || '');
            const preview = String(d.preview || '');
            const inputValue = String(d.inputValue || '');
            const errors = Array.isArray(d.errors) ? d.errors : [];

            if (errors.length) {
                const msg = String(errors[0] || '');
                if (preview.indexOf(inputValue) !== -1 && inputValue) {
                    coachSay('有一行报错了：' + msg + '。不过面单预览已经跟着输入变成「' + inputValue + '」了，说明子→父那条线是通的。先检查报错来自哪一处空。');
                } else {
                    coachSay('运行报错了：' + msg + '。检查空①和空②有没有写完整，括号、引号有没有配对，`.value` 有没有漏。');
                }
                return;
            }

            if (trigger === 'input') {
                if (inputValue && preview.indexOf(inputValue) !== -1) {
                    if (!state.praised) {
                        state.praised = true;
                        coachSay('你在输入框里打了「' + inputValue + '」，面单预览也跟着变成「' + inputValue + '」——子组件→父组件这条线通了。')
                            .then(function () {
                                return coachSay('但先别急着说完成：现在点一下预览里的「套用：放快递柜」按钮，看看输入框会不会跟着变。');
                            });
                        if (window.PageCoach && window.PageCoach.nudge) {
                            window.PageCoach.nudge('点预览里的「套用：放快递柜」，注意输入框有没有跟着变。');
                        }
                    }
                    return;
                }
                coachSay('打字了，面单预览却还是「' + (preview.replace('面单备注：', '') || '空') + '」：检查空①是不是把新值通过 change 事件发出去了、空②有没有把收到的值写回 remark。');
                return;
            }

            if (trigger === 'quick') {
                const label = String(d.quickLabel || '');
                const quickValue = label.indexOf('放快递柜') !== -1 ? '放快递柜' : (label.indexOf('轻拿轻放') !== -1 ? '轻拿轻放' : '');
                if (!quickValue) return;
                const previewChanged = preview.indexOf(quickValue) !== -1;
                const inputSynced = inputValue === quickValue;
                if (previewChanged && inputSynced) {
                    hitWall('面单预览和输入框都变成「' + quickValue + '」了——你已经把子→父和父→子两头都接上了。');
                    return;
                }
                if (previewChanged && !inputSynced) {
                    hitWall('面单预览变成「' + quickValue + '」了，可输入框里还是「' + (inputValue || '空') + '」。父组件把 remark 改了，子组件的输入框却没跟着变——你只接通了「子→父」这一半，还差「父→子」这一半。');
                    return;
                }
                coachSay('按钮点了，面单预览却还是「' + (preview.replace('面单备注：', '') || '空') + '」：先把空①、空②写对，让在输入框打字时面单预览能同步，再来点这个按钮。');
            }
        }

        function onDemoError(d) {
            if (state.stage !== 1 || state.discovered) return;
            const msg = esc(String(d.error));
            if (msg.indexOf('没有渲染') >= 0) {
                hitWall('预览白屏了。先看看空①和空②里的代码有没有写坏（括号、引号、分号）。');
                return;
            }
            hitWall('运行报错了：' + msg + '。检查空①、空②的写法，`.value` 有没有漏。');
        }

        /* ---------- 幕2：把双向同步说清楚 ---------- */
        function startStage2() {
            state.stage = 2;
            state.step = 2;
            showImage('images/guide-remark-after.svg?v=2', '双向同步好的效果：点「套用：放快递柜」，面单预览和输入框同时变成「放快递柜」。')
                .then(function () {
                    return coachSay('再看一眼数据流：父组件持有 `remark`。往下传给子组件，子组件用它来显示（父→子）；子组件里改了值，再用事件把新值报回父组件（子→父）。');
                })
                .then(function () {
                    return coachSay('只写一头都不算双向同步：只写子→父，打字能更新预览，但父组件改值时输入框不会变；只写父→子，输入框能显示旧值，但打字改不了父组件的数据。');
                })
                .then(function () {
                    return coachSay('所以真正要接的是两条线：父传子的值 + 子报父的事件。Vue 给这种「两头都接上」准备了更省事的简写，下一节助学揭晓。');
                })
                .then(function () {
                    return coachSay('一句话：一个值、两条线；两头都接上，才算双向同步。具体怎么写，下一节助学见。');
                })
                .then(finish);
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
            state.completed = true;
            state.replaying = false;
            localStorage.setItem(guideDoneKey(state.sectionId), 'done');
            if (window.track) window.track.action('guide_done', state.sectionId);
            coachSay('导学完成！你亲手证明了：只接通一头，是同步不起来的；父传子的值 + 子报父的事件，两条线都接上才叫双向同步。具体写法，下一节见。', { fast: true });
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
                        sectionId: state.sectionId,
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

        function goCourse() { location.href = 'course.html'; }
        function goLogin() { location.href = 'index.html'; }

        /* ---------- 启动 ---------- */
        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p4-5';
            state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
            if (state.completed && window.track) window.track.action('guide_done', state.sectionId);
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            if (qs.get('restart') === '1') {
                history.replaceState(null, '', location.pathname + '?section=' + state.sectionId);
            }
            startStage1();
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
            clearPick: clearPick,
            runCode: runCode,
            pick: pick,
            next: next,
            ask: ask,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
