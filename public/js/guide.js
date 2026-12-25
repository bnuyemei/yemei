/* ==================== 导学 · 买苹果案例 ==================== */
const { createApp, reactive, ref, computed, nextTick } = window.Vue;

function readStudent() {
    try {
        return JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) {
        return null;
    }
}

/* 导学完成标记按学生隔离，避免同一台设备换账号后沿用上一位学生的进度 */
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

function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

function normalize(raw) {
    let s = String(raw == null ? '' : raw).trim();
    s = s.replace(/^\{\{\s*/, '').replace(/\s*\}\}$/, '').trim();
    return s;
}

function evaluate(expr, price, count, freight) {
    try {
        const fn = new Function('price', 'count', 'freight', 'return (' + expr + ')');
        const v = fn(price, count, freight);
        const n = typeof v === 'number' ? v : Number(v);
        return isFinite(n) ? Math.round(n * 100) / 100 : null;
    } catch (e) {
        return null;
    }
}

function sameValues(vals) {
    if (vals.some(function (v) { return v === null; })) return false;
    for (let i = 1; i < vals.length; i++) {
        if (Math.abs(vals[i] - vals[0]) > 0.011) return false;
    }
    return true;
}

function near(v, target) {
    return v !== null && Math.abs(v - target) <= 0.011;
}

/* ==================== 案例预览：真实的 Vue 单页 ==================== */
function buildPreview(exprs, price, count) {
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>买苹果</title>',
        '<script src="vue.global.js"><\/script>',
        '<style>',
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F2F4F7;padding:16px;display:flex;justify-content:center}',
        '#app{width:100%;max-width:430px;background:#fff;border-radius:14px;padding:22px 26px;box-shadow:0 8px 24px rgba(40,60,90,.10)}',
        'h1{font-size:20px;color:#1F2937;text-align:center}',
        '.sub{font-size:12px;color:#8A97A8;margin-top:5px;text-align:center}',
        '.field{margin-top:12px}',
        '.field label{display:block;font-size:12.5px;color:#5C6B68;margin-bottom:5px}',
        '.field input{width:100%;padding:9px 11px;border:1px solid #D9E2EC;border-radius:7px;font:inherit;font-size:13px;color:#26364D;outline:none;background:#FBFDFF}',
        '.subtotal{margin-top:14px;padding:9px 11px;background:#F5F8FF;border-radius:8px;font-size:13px;color:#3B4A63}',
        '.result{margin-top:9px;font-size:13.5px;color:#26364D}',
        '.money{color:#E8574F;font-size:16px;font-weight:700}',
        '.freight{margin-top:6px;font-size:12px;color:#8A97A8}',
        '.pay-btn{margin-top:16px;width:100%;padding:12px;border:none;border-radius:9px;background:#4A9BFF;color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}',
        '</style></head><body>',
        '<div id="app">',
        '<h1>买苹果</h1>',
        '<p class="sub">只用响应式数据 + 插值表达式</p>',
        '<div class="field"><label>单价（元 / 斤）</label><input type="number" v-model.number="price" min="0" step="0.5"></div>',
        '<div class="field"><label>数量（斤）</label><input type="number" v-model.number="count" min="0" step="0.5"></div>',
        '<p class="subtotal">小计：¥{{ ' + exprs[0] + ' }}</p>',
        '<p class="result">应付金额：<span class="money">¥{{ ' + exprs[1] + ' }}</span></p>',
        '<p class="freight">已含运费 ¥{{ freight.toFixed(2) }}</p>',
        '<button class="pay-btn" type="button">去支付 ¥{{ ' + exprs[2] + ' }}</button>',
        '</div>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'createApp({',
        '  setup() {',
        '    const price = ref(' + price + ');',
        '    const count = ref(' + count + ');',
        '    const freight = 6;',
        '    return { price, count, freight };',
        '  }',
        '}).mount("#app");',
        'var els = [document.querySelector(".subtotal"), document.querySelector(".result .money"), document.querySelector(".pay-btn")];',
        'function num(el) { return Number(String(el.textContent).replace(/[^0-9.\\-]/g, "")); }',
        'els[2].addEventListener("click", function () {',
        '  var inputs = document.querySelectorAll(".field input");',
        '  var p = Number(inputs[0].value) || 0;',
        '  var c = Number(inputs[1].value) || 0;',
        '  window.parent.postMessage({ type: "guide-pay", amounts: els.map(num), price: p, count: c }, "*");',
        '});',
        'document.querySelectorAll(".field input").forEach(function (el) {',
        '  el.addEventListener("input", function () {',
        '    var inputs = document.querySelectorAll(".field input");',
        '    window.parent.postMessage({ type: "guide-input", price: Number(inputs[0].value) || 0, count: Number(inputs[1].value) || 0 }, "*");',
        '  });',
        '});',
        '<\/script></body></html>'
    ].join('\n');
}

/* ==================== Vue 应用 ==================== */
createApp({
    setup() {
        const chatBody = ref(null);

        const state = reactive({
            student: readStudent(),
            sectionId: 'p3-1',
            step: 1,
            phase: 'intro',
            messages: [],
            holes: ['', '', ''],
            price: 3.5,
            count: 2,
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
            return !!state.student;
        });

        /* 悬浮球上下文：告诉小智学生导学进行到哪一步 */
        window.__guideCoachContext = function () {
            return {
                page: 'guide-p3-1',
                step: state.step,
                phase: state.phase,
                holes: state.holes.map(function (h) { return h ? '已填' : '未填'; }),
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
            // 埋点：小智每说一个气泡记 1 次对话；提问回复由 ask 传入真实 origin
            if (window.track) window.track.dialogue('guide', (opts && opts.origin) || 'preset', state.sectionId);
            queue.push({ kind: 'text', text: String(text == null ? '' : text), stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return Promise.resolve();
        }

        /* 学生做完动作后的即时反馈：不排队，马上显示 */
        function coachReply(text) {
            if (window.track) window.track.dialogue('guide', 'feedback', state.sectionId);
            state.messages.push({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(String(text == null ? '' : text)) });
            scrollBottom();
        }

        function showImage() {
            queue.push({ kind: 'image', stage: state.step, phaseAt: state.phase });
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
            queue.push({ kind: 'break', stage: state.step, phaseAt: state.phase });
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
                pushMsg({ id: ++state.seq, role: 'coach', kind: 'image' });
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

        /* ---------- 开场 ---------- */
        function startIntro() {
            state.phase = 'intro';
            state.step = 1;
            coachSay('同学你好，我是小智老师。');
            coachSay('这一节不学新语法，只用你已经会的响应式数据 + 插值表达式，做一个小案例。');
            showImage();
            coachSay('案例是买苹果：单价 3.5 元一斤，买 2 斤，运费固定 6 元。');
            state.phase = 'write';
            state.step = 2;
            stepBreak();
            coachSay('页面上有三个位置，都要显示「应付金额」。');
            coachSay('右边是一份能直接运行的完整代码，我只在三个位置留了空。');
            coachSay('空里填插值表达式，记得把 `.toFixed(2)` 一起写上。');
            coachSay('规则只有一条：每一处都完整写一遍。填完点「运行预览」。');
        }

        /* ---------- 运行预览 ---------- */
        function run() {
            if (!canWrite.value || state.running) return;
            if (window.track) window.track.action('run_preview', state.sectionId);
            const exprs = state.holes.map(normalize);
            if (exprs.some(function (e) { return !e; })) {
                coachReply('还有空没填呢。三个位置都要写，缺一个就不算跑通。');
                return;
            }
            const price = state.price;
            const count = state.count;
            const base = Math.round((price * count + 6) * 100) / 100;
            const targetNew = Math.round((base + count * 3) * 100) / 100;
            const f2 = function (v) { return Number(v).toFixed(2); };

            const vals = exprs.map(function (e) { return evaluate(e, price, count, 6); });
            if (vals.some(function (v) { return v === null; })) {
                coachReply('有个表达式没算出数字。先查三件事：括号配平、乘号写的是 `*`、`.toFixed(2)` 有没有带在括号外面。');
                return;
            }

            state.previewHtml = buildPreview(exprs, price, count);
            state.running = true;
            setTimeout(function () { state.running = false; }, 260);

            const allSame = sameValues(vals);
            const isBase = allSame && near(vals[0], base);
            const isNew = allSame && near(vals[0], targetNew);

            if (state.phase === 'write') {
                if (isBase) {
                    state.phase = 'count';
                    state.step = 3;
                    coachReply('跑通了！三处金额都是 ¥' + f2(base) + '。');
                    coachSay('顺手数一数：这个算价算式，在这一页上一共出现了几次？');
                    const askMsg = pushAsk('同一个算式出现了几次？', ['1 次', '2 次', '3 次'], function (i) {
                        if (i === 2) {
                            state.phase = 'change';
                            state.step = 4;
                            coachReply('对，三次。');
                            coachSay('临时通知：运费规则改了。');
                            coachSay('固定 6 元不变，另外按每斤加收 3 元。');
                            stepBreak();
                            coachSay('你现在是 ' + count + ' 斤，运费就是 6 + ' + count + ' × 3 = ' + f2(6 + count * 3) + ' 元。');
                            coachSay('把右边三个空都改一下，改完点「运行预览」。');
                        } else {
                            askMsg.answered = false;
                            askMsg.picked = -1;
                            coachReply('再看看右边骨架——三个位置都在显示「应付金额」，每个位置都各写了一遍算式。');
                        }
                    });
                } else if (isNew) {
                    coachReply('金额能算对，但这版用的是新规则吧？先按现在的规则来：' + f2(base) + '。');
                } else {
                    coachReply('三处金额还没对上。按现在的单价和数量，应该是 ' + f2(base) + '，再看看表达式差在哪。');
                }
                return;
            }

            if (state.phase === 'change') {
                if (isNew) {
                    state.phase = 'pay';
                    state.step = 5;
                    coachReply('改齐了，三处都是 ¥' + f2(targetNew) + '。现在点一下预览里的「去支付」按钮。');
                } else if (isBase) {
                    coachReply('还是 ¥' + f2(base) + '——每斤加收 3 元那部分还没加进去，回去把三个空都改一遍。');
                } else {
                    state.phase = 'pay';
                    state.step = 5;
                    coachReply('先看一眼预览，三处的金额好像不一样。点一下「去支付」，看看会发生什么。');
                }
            }
        }

        /* ---------- 支付结果 ---------- */
        function askReflect() {
            const hadMismatch = arguments.length > 0 ? !!arguments[0] : false;
            const question = hadMismatch
                ? '刚才支付失败，是因为有一处没跟上。如果这段算价逻辑全页只写一次，还会出现这种不一致吗？'
                : '这次你三处都写对了，所以没出错。但如果哪天漏改或写错一处，会出现什么？';
            const options = hadMismatch
                ? ['还会不一致', '不会不一致']
                : ['三处金额不一致', '不会有任何影响'];
            const rightIndex = hadMismatch ? 1 : 0;
            const askMsg = pushAsk(question, options, function (i) {
                if (i === rightIndex) {
                    state.phase = 'wrap';
                    state.step = 6;
                    coachReply('对。');
                    coachSay('把这段算式收成一份、给它起个名字，页面三处只写这个名字。');
                    coachSay('改的时候只改一处，就不会漏了。');
                    stepBreak();
                    coachSay('这正是「计算属性」要解决的问题：原理去助学讲，动手放助训。');
                    coachSay('这里你先把这份麻烦的体感记住。');
                    startGuideQuestions();
                } else {
                    askMsg.answered = false;
                    askMsg.picked = -1;
                    coachReply(hadMismatch
                        ? '再想一想：如果只写一处，改规则的时候还有没有"另外两处忘了改"的机会？'
                        : '再想一想：漏掉一处，页面显示的金额和支付按钮的金额就会对不上，支付时会被拦下来。');
                }
            });
        }

        function onPay(amounts, price, count) {
            if (state.phase === 'reflect' || state.phase === 'wrap') return;
            if (state.phase !== 'pay' && state.phase !== 'change') {
                coachReply('先把三个空填好、点「运行预览」，再来支付。');
                return;
            }
            const p = typeof price === 'number' ? price : state.price;
            const c = typeof count === 'number' ? count : state.count;
            const expected = Math.round((p * c + 6 + c * 3) * 100) / 100;
            const f2 = function (v) { return Number(v).toFixed(2); };
            const vals = (amounts || []).map(function (v) { return typeof v === 'number' ? v : null; });
            if (vals.length !== 3 || vals.some(function (v) { return v === null; })) {
                coachReply('有个金额没算出来，先检查右边三个表达式。');
                return;
            }
            if (!sameValues(vals)) {
                state.phase = 'reflect';
                state.step = 5;
                coachReply('支付失败：页面显示的金额和支付按钮的金额不一致，系统不敢扣钱。');
                askReflect(true);
                return;
            }
            if (!near(vals[0], expected)) {
                coachReply('三处金额是一致的，但按当前的单价和数量，应该是 ¥' + f2(expected) + ' —— 每斤加收 3 元那部分还没改全。');
                return;
            }
            state.phase = 'reflect';
            coachReply('这次支付成功：三处都是 ¥' + f2(vals[0]) + '。');
            askReflect(false);
        }

        /* ---------- 引导题收束 ---------- */
        function startGuideQuestions() {
            pushAsk('刚才运费规则变了，你实际动了几处表达式？', ['1 处', '2 处', '3 处'], function () {
                coachReply('记住这个手感就好——重复的代码，代价不在写，而在改。');
                const askMsg = pushAsk('要让全页只维护一处，最合适的做法是？',
                    ['在 data 里把算式写三次', '给算式起个名字，三处只写名字', '每次改完手动核对三处'],
                    function (i) {
                        if (i === 1) {
                            coachReply('没错。一个名字背后只维护一份逻辑，页面各处写这个名字——这就是计算属性。');
                            finish();
                        } else {
                            askMsg.answered = false;
                            askMsg.picked = -1;
                            coachReply('再想想：哪种做法能让"改规则"只发生在一个地方？');
                        }
                    });
            });
        }

        function finish() {
            coachSay('导学完成！你已经亲手体会到"同一段算价写三遍"的麻烦。');
            coachSay('接下来去助学看看计算属性的规则，再去助训亲手写一个。');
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
            const qs = new URLSearchParams(location.search);
            qs.set('restart', '1');
            location.search = qs.toString();
        }

        function goQuiz() {
            location.href = 'quiz.html?section=' + state.sectionId;
        }
        function goTrain() {
            location.href = 'train.html?section=' + state.sectionId + '&module=train';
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
            state.sectionId = qs.get('section') || 'p3-1';
            state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
            if (state.completed && window.track) window.track.action('guide_done', state.sectionId);
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            if (qs.get('restart') === '1') {
                state.replaying = true;
                state.phase = 'write';
                state.step = 2;
                history.replaceState(null, '', location.pathname + '?section=' + state.sectionId);
                coachSay('好，我们重新来一遍。');
                coachSay('右边骨架还是那三个空，规则不变：每处都完整写一遍，填完点「运行预览」。');
                playNext();
                return;
            }
            startIntro();
            playNext();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'guide-pay') onPay(d.amounts, d.price, d.count);
            if (d.type === 'guide-input') {
                if (typeof d.price === 'number') state.price = d.price;
                if (typeof d.count === 'number') state.count = d.count;
            }
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            canWrite: canWrite,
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
