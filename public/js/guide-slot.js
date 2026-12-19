/* ==================== 导学 · 组件插槽 · 运单卡片操作区定制 ====================
 * 幕1：卡片已经用组件 + props 做好了（外壳只写一次，运单号/收件人/状态用 props 传）。
 *      但每张卡片的操作区不一样：学生按直觉把按钮/标签写进 waybill-card 标签中间，
 *      运行后发现一个都没显示——组件模板里没有位置放这些内容。
 * 幕2：引出思路——给组件在变化的位置留一个空位（插槽），父组件把内容写进空位。
 *      具体写法留到助学。
 */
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
    return t.replace(/\n/g, '<br>');
}

/* 学生写的片段只当普通 HTML 塞进预览，避免把 </script> 之类的标签带进 iframe 脚本 */
function safeFragment(s) {
    return String(s == null ? '' : s).replace(/<\/?script[^>]*>/gi, '');
}

function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA;padding:14px 10px;color:#3F4A4A}',
        '#app{width:100%;max-width:360px;margin:0 auto}',
        '.panel{background:#fff;border:1px solid #DFEDE8;border-radius:12px;padding:12px 14px}',
        '.panel h3{font-size:12px;color:#3E8F83;letter-spacing:1px;margin-bottom:10px}',
        '.cards{display:flex;flex-direction:column;gap:10px}',
        '.card{background:#fff;border:1px solid #DFEDE8;border-radius:12px;overflow:hidden}',
        '.card-head{padding:9px 13px;background:#F3FAF7;border-bottom:1px solid #DFEDE8;font-size:12px;color:#3E8F83;font-weight:700}',
        '.card-body{padding:10px 13px}',
        '.card-body p{margin:3px 0;font-size:12.5px;color:#6B807B}',
        '.card-body .no{font-size:11.5px;color:#93A8A3}',
        '.card-body .name{font-size:14px;font-weight:700;color:#2F3F3B}',
        '.card-body .show{color:#3E8F83}',
        '.card-foot{padding:9px 13px;border-top:1px solid #EEF5F2;display:flex;justify-content:flex-end;gap:8px}',
        '.act-btn{padding:5px 12px;border:1px solid #CFE3DD;background:#F5FAF8;color:#3E8F83;border-radius:8px;font:inherit;font-size:12px}',
        '.done-tag{padding:4px 10px;border-radius:999px;background:#E4F4EF;color:#2F7D6E;font-size:11.5px;font-weight:700}'
    ].join('\n');
}

function monitorScript() {
    return [
        '<script>',
        'setTimeout(function () {',
        '  var cards = document.querySelectorAll("#app .card");',
        '  var info = [];',
        '  for (var i = 0; i < cards.length; i++) {',
        '    var c = cards[i];',
        '    info.push({',
        '      text: String(c.textContent || "").replace(/\\s+/g, " ").trim(),',
        '      hasBtn: !!c.querySelector(".act-btn"),',
        '      hasTag: !!c.querySelector(".done-tag")',
        '    });',
        '  }',
        '  var ops = document.querySelectorAll("#app .act-btn, #app .done-tag");',
        '  var opsInside = 0;',
        '  for (var j = 0; j < ops.length; j++) {',
        '    var p = ops[j].parentNode;',
        '    while (p && p !== document) {',
        '      if (p.classList && p.classList.contains("card")) { opsInside = opsInside + 1; break; }',
        '      p = p.parentNode;',
        '    }',
        '  }',
        '  window.parent.postMessage({',
        '    type: "slot-demo-result", ok: true,',
        '    count: cards.length, cards: info,',
        '    opCount: ops.length, opsInside: opsInside',
        '  }, "*");',
        '}, 110);',
        '<\/script>'
    ].join('\n');
}

function buildPreview(hole1, hole2) {
    const op1 = safeFragment(hole1);
    const op2 = safeFragment(hole2);
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>运单卡片预览</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <div class="panel">',
        '    <h3>今日运单</h3>',
        '    <div class="cards">',
        '      <waybill-card :waybill="cards[0]">',
        op1,
        '      </waybill-card>',
        '      <waybill-card :waybill="cards[1]">',
        op2,
        '      </waybill-card>',
        '    </div>',
        '  </div>',
        '</div>',
        '<template id="card-tpl">',
        '  <div class="card">',
        '    <div class="card-head">运单卡片</div>',
        '    <div class="card-body">',
        '      <p class="no">运单号 {{ waybill.no }}</p>',
        '      <p class="name">收件人：{{ waybill.name }}</p>',
        '      <p class="show">状态：{{ waybill.status }}</p>',
        '    </div>',
        '  </div>',
        '</template>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'const WaybillCard = {',
        "  template: '#card-tpl',",
        "  props: ['waybill']",
        '};',
        'const app = createApp({',
        '  setup() {',
        '    const cards = ref([',
        "      { no: 'WX20261201001', name: '张明', status: '待派送' },",
        "      { no: 'WX20261201002', name: '李娜', status: '已签收' }",
        '    ]);',
        '    return { cards: cards };',
        '  }',
        '});',
        "app.component('waybill-card', WaybillCard);",
        'app.mount("#app");',
        '<\/script>',
        monitorScript(),
        '</body></html>'
    ].join('\n');
}

createApp({
    setup() {
        const chatBody = ref(null);
        const state = reactive({
            student: readStudent(),
            sectionId: 'p4-6',
            step: 1,
            stage: 1,
            holes: ['', ''],
            ran: false,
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
            if (state.ran) return '看预览里操作区有没有出现';
            if (String(state.holes[0] || '').trim() && String(state.holes[1] || '').trim()) return '点「提交并运行」';
            return '补完空①和空②';
        });

        const canRun = computed(function () {
            return !!state.student &&
                String(state.holes[0] || '').trim() !== '' &&
                String(state.holes[1] || '').trim() !== '';
        });

        window.__guideCoachContext = function () {
            return {
                page: 'guide-p4-6',
                step: state.step,
                stage: state.stage,
                ran: state.ran,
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

        function startStage1() {
            state.stage = 1;
            state.step = 1;
            state.holes = ['', ''];
            state.ran = false;
            state.discovered = false;
            state.completed = false;
            state.previewHtml = buildPreview('', '');
            coachSay('同学你好，我是小智老师。上一节我们已经把运单卡片做成了组件：传一个 `waybill` prop，卡片外壳只写一次，运单号、收件人、状态都会显示出来。')
                .then(function () {
                    return showImage('images/guide-slot-before.svg?v=2', '今天要做的效果：同一个运单卡片组件，第一张卡的操作区放「打印面单」按钮，第二张卡的操作区放「已完成」标签。');
                })
                .then(function () {
                    return coachSay('问题来了：`props` 能传运单号、收件人这种数据，但每张卡片的操作区不一样——有的是按钮，有的是标签。你先按直觉试试：把按钮和标签分别写进两个 `waybill-card` 标签中间（空①和空②）。');
                })
                .then(function () {
                    return coachSay('写完点「提交并运行」，看看写在标签中间的内容能不能显示出来。');
                });
        }

        function runCode() {
            if (!canRun.value) {
                coachSay('空①和空②都写上再运行：空①写第一张卡的按钮，空②写第二张卡的标签。');
                return;
            }
            state.ran = true;
            state.previewHtml = buildPreview(state.holes[0], state.holes[1]);
            coachSay('运行好了。看预览里两张卡片的操作区：按钮和标签出现了吗？');
        }

        function hitWall() {
            if (state.discovered) return;
            state.discovered = true;
            coachSay('两张卡的运单信息都出来了：运单号、收件人、状态用 `props` 传进了 `waybill-card`，外壳只写了一次。')
                .then(function () {
                    return coachSay('但是你看预览：你写在 `waybill-card` 标签中间的「打印面单」按钮和「已完成」标签，一个都没显示出来。');
                })
                .then(function () {
                    return coachSay('组件标签不像 `div`。`props` 能传运单号这种数据，但按钮、标签这种结构不同的内容，组件模板里没有位置放它，写了也进不去。');
                })
                .then(function () {
                    pushAsk('怎样让同一个卡片组件，在不同卡片里显示不同的操作区？', [
                        '给卡片组件加很多 props，把按钮文字、标签文字都传进去，让子组件里写一堆 v-if',
                        '让卡片组件在操作区的位置留一个空位，父组件把要显示的内容写进这个空位',
                        '不用组件了，每张卡都重新写一遍 HTML'
                    ], function (i) {
                        if (i === 1) {
                            coachSay('对，这个空位就是**插槽**：组件模板里留出一个位置，父组件写在组件标签中间的内容，就会填进这个空位。')
                                .then(function () {
                                    return coachSay('点对话里的「下一步」，看看这个空位长什么样。');
                                })
                                .then(function () {
                                    state.messages.push({ id: ++state.seq, role: 'coach', kind: 'next', used: false });
                                    scrollBottom();
                                });
                        } else {
                            const last = state.messages[state.messages.length - 1];
                            if (last && last.kind === 'ask') { last.answered = false; last.picked = -1; }
                            coachSay('再想想：按钮和标签在预览里根本没出现，说明组件模板里缺的是一个「能放内容的位置」，而不是再多传几个数据。');
                        }
                    });
                });
        }

        function onDemoResult(d) {
            if (state.stage !== 1 || !state.ran || state.discovered) return;
            const cards = Array.isArray(d.cards) ? d.cards : [];
            if (cards.length < 2) {
                coachSay('预览里卡片没有正常渲染：检查空①和空②里的写法，标签要成对闭合，别把卡片信息弄坏。');
                return;
            }
            const t0 = String((cards[0] || {}).text || '');
            const t1 = String((cards[1] || {}).text || '');
            if (t0.indexOf('张明') === -1 || t0.indexOf('待派送') === -1 || t1.indexOf('李娜') === -1 || t1.indexOf('已签收') === -1) {
                coachSay('两张卡的运单信息没显示全：卡片组件用 `props` 接收 `waybill`，这部分已经写好了，检查空里不要误删标签。');
                return;
            }
            if (Number(d.opsInside) > 0) {
                hitWall();
                return;
            }
            if (Number(d.opCount) > 0) {
                coachSay('按钮或标签虽然出现了，但没在卡片里：它们要放进卡片组件内部的操作区位置，下一节我们学具体写法。');
                hitWall();
                return;
            }
            hitWall();
        }

        function startStage2() {
            state.stage = 2;
            state.step = 2;
            showImage('images/guide-slot-after.svg?v=2', '思路图：卡片组件里固定的部分照常显示（运单号、收件人、状态由 props 传进来）；需要变化的操作区留一个空位，父组件放什么，空位里就显示什么。')
                .then(function () {
                    return coachSay('看这张图：卡片组件在操作区的位置留一个空位，父组件把「打印面单」按钮或「已完成」标签写进这个空位，它就会显示在卡片底部。');
                })
                .then(function () {
                    return coachSay('这个空位就叫**插槽**。`props` 负责传数据（运单号、收件人、状态），插槽负责传内容（按钮、标签、一整段 HTML）；外壳只写一次，变化的位置留给使用组件的人来填。');
                })
                .then(function () {
                    return coachSay('插槽还能给空位起名字，或者在空位里把子组件的数据交给父组件决定怎么显示——这些具体写法，下一节助学一步一步讲。导学到这里完成。');
                })
                .then(finish);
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
            coachSay('导学完成！记住一句话：props 传数据，插槽传内容；外壳只写一次，变化的位置留给父组件填。', { fast: true });
        }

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

        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p4-6';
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
            if (d.type === 'slot-demo-result') onDemoResult(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            workTip: workTip,
            canRun: canRun,
            runCode: runCode,
            pick: pick,
            next: next,
            ask: ask,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');