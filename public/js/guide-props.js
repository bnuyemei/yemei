/* ==================== 导学 · 父向子传值 · 运单列表 ==================== */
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

/* 学生填空里不能出现裸 </script>，否则截断脚本块；反引号保留（学生要写模板字符串） */
function safeHole(s) {
    return String(s == null ? '' : s).replace(/<\/script>/gi, '<\\/script>');
}

/* ==================== 预览页样式（与效果图一致） ==================== */
function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:linear-gradient(135deg,#eef3fb 0%,#f7f9fc 100%);display:flex;justify-content:center;padding:16px 12px;color:#2c3e50}',
        '#app{width:100%;max-width:360px;display:flex;flex-direction:column;gap:12px}',
        '#app h1{font-size:19px;text-align:center}',
        '#app .sub{font-size:12px;text-align:center;color:#7c8798;margin:-4px 0 4px}',
        '.wb{background:#fff;border-radius:12px;box-shadow:0 6px 20px rgba(64,92,140,.08);padding:14px 16px}',
        '.wb-top{display:flex;justify-content:space-between;align-items:center;gap:8px}',
        '.wb-no{font-size:13px;font-weight:700}',
        '.wb-status{font-size:11px;font-weight:700;padding:3px 9px;border-radius:20px;background:#eaf1ff;color:#3b74e0}',
        '.wb-route{font-size:12px;color:#7c8798;margin-top:10px;padding-top:10px;border-top:1px dashed #eef1f6}'
    ].join('\n');
}

/* ==================== 预览页：由学生填的代码拼出来 ==================== */
function buildPreview(holes) {
    const comp2 = safeHole(holes[0]);   // 第二份组件对象
    const reg2 = safeHole(holes[1]);    // 第二份注册
    const tag2 = safeHole(holes[2]) || '<waybill-card></waybill-card>';  // 第二张标签（空填时先沿用第一份）

    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>今日运单</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>今日运单</h1>',
        '  <p class="sub">两条运单，同一个卡片组件</p>',
        '  <waybill-card></waybill-card>',
        tag2,
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'const WaybillCard = {',
        "  template: '<div class=\"wb\"><div class=\"wb-top\"><div class=\"wb-no\">YT20251201001</div><span class=\"wb-status\">{{ status }}</span></div><div class=\"wb-route\">杭州西湖 → 北京朝阳</div></div>',",
        '  setup: function () {',
        "    const status = ref('运输中');",
        '    return { status: status };',
        '  }',
        '};',
        comp2,
        'const app = createApp({});',
        "app.component('waybill-card', WaybillCard);",
        reg2,
        'app.mount("#app");',
        '<\/script>',
        probeScript('pain-result'),
        '</body></html>'
    ].join('\n');
}

/* ---- 探针：读两张卡片的运单号，回传给父页 ---- */
function probeScript(type) {
    return [
        '<script>',
        'window.onerror = function (msg) {',
        '  window.parent.postMessage({ type: "' + type + '", ok: false, error: String(msg) }, "*");',
        '  return false;',
        '};',
        'setTimeout(function () {',
        '  try {',
        '    var cards = document.querySelectorAll("#app .wb");',
        '    var nos = [];',
        '    for (var i = 0; i < cards.length; i++) {',
        '      var n = cards[i].querySelector(".wb-no");',
        '      nos.push(n ? String(n.textContent).trim() : "");',
        '    }',
        '    window.parent.postMessage({ type: "' + type + '", ok: true, nos: nos }, "*");',
        '  } catch (e) {',
        '    window.parent.postMessage({ type: "' + type + '", ok: false, error: String(e) }, "*");',
        '  }',
        '}, 450);',
        '<\/script>'
    ].join('\n');
}

/* ==================== Vue 应用 ==================== */
createApp({
    setup() {
        const chatBody = ref(null);

        const state = reactive({
            student: readStudent(),
            sectionId: 'p4-3',
            step: 1,
            phase: 'intro',      // intro -> pain -> reflect -> concept
            messages: [],
            holes: ['', '', ''], // 0 第二份组件 / 1 第二份注册 / 2 第二张标签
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
        const workTip = computed(function () {
            switch (state.phase) {
                case 'intro': return '先看右边要做出来的样子';
                case 'pain': return '把第二张卡片改成 002，再点「运行预览」';
                case 'reflect': return '数一数你写了几个组件对象';
                case 'concept': return '你写的代码留在右边，对照着听';
                default: return '导学已完成';
            }
        });

        /* 悬浮球上下文 */
        window.__guideCoachContext = function () {
            return {
                page: 'guide-p4-3',
                step: state.step,
                phase: state.phase,
                holes: state.holes.map(function (h) { return h ? '已填' : '未填'; }),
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

        /* 效果图跟打字台词串行，不抢话 */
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

        /* 效果图暂时缺失时回退到已有的运单图，避免出现裂图 */
        function imgFallback(e) {
            const el = e && e.target;
            if (el && el.getAttribute('src') !== 'images/guide-waybill-info.png') {
                el.src = 'images/guide-waybill-info.png';
            }
        }

        /* ---------- 幕1：开场 ---------- */
        function startIntro() {
            state.phase = 'intro';
            state.step = 1;
            coachSay('同学你好，我是小V老师。上一节我们已经把一张运单做成了一个组件，页面上标签写几遍，就出几张卡片。')
                .then(function () {
                    return showImage('images/guide-waybill-list.png?v=1', '这是今天导学要做的页面：今日运单。两条运单，运单号和状态都不一样。');
                })
                .then(function () {
                    return coachSay('问题就在这里：**一个组件，怎么显示两条不一样的运单？**');
                })
                .then(function () {
                    return coachSay('右边我已经把组件和两个标签写好了。先别急着填，直接点下面的「运行预览」，看看现在是什么样子。');
                })
                .then(function () {
                    state.phase = 'pain';
                    state.step = 2;
                });
        }

        /* ---------- 运行预览 ---------- */
        function run() {
            if (!canWrite.value || state.running) return;
            if (window.track) window.track.action('run_preview', state.sectionId);

            const filled = state.holes.filter(function (h) { return String(h || '').trim(); }).length;
            if (filled > 0 && filled < 3) {
                coachSay('还差几个空没填：第二份组件、第二份注册、第二张标签，三个都要写。');
                return;
            }
            state.previewHtml = buildPreview(state.holes);
            state.running = true;
            setTimeout(function () { state.running = false; }, 300);
        }

        /* ---------- 探针回传 ---------- */
        function onPainResult(d) {
            if (state.phase !== 'pain') return;
            if (!d.ok) {
                coachSay('运行出错了：' + esc(String(d.error)) + '。多半是第二份组件没写完整，或者注册名、标签名对不上。');
                return;
            }
            const nos = d.nos || [];
            if (nos.length < 2) {
                coachSay('预览里只看到一张卡片。检查第三个空：第二张标签是不是写成了 `<waybill-card></waybill-card>` 或 `<waybill-card-2></waybill-card-2>`。');
                return;
            }
            const a = nos[0] || '';
            const b = nos[1] || '';
            const filled = state.holes.filter(function (h) { return String(h || '').trim(); }).length;

            /* 还没填：这是「先看现状」的运行 */
            if (filled === 0) {
                if (a === b) {
                    coachSay('看到了吧，两张卡片一模一样。标签写了两遍，可卡片认的永远是它自己肚子里那条 001。')
                        .then(function () {
                            return coachSay('现在用你会的办法，让**第二张**显示 002、状态「待取件」。右边三个空，旁边标了照抄哪、改哪。');
                        });
                } else {
                    coachSay('先别改代码：把三个空清空，再运行一次，看看组件原样是什么样子。');
                }
                return;
            }

            if (a.indexOf('001') >= 0 && b.indexOf('002') >= 0) {
                state.phase = 'reflect';
                state.step = 3;
                coachSay('成了：第一张 001，第二张 002，两张显示的是不同运单。')
                    .then(function () {
                        return coachSay('不过你回头看看自己刚做的事：为了让第二张显示 002，你是不是又造了一个组件对象 `WaybillCard2`，把整份模板和数据都抄了一遍？');
                    })
                    .then(startReflect);
                return;
            }

            if (b.indexOf('001') >= 0) {
                coachSay('第二张还是 001，说明它用的还是第一个组件。检查第三个空：第二张的标签是不是已经换成 `<waybill-card-2></waybill-card-2>`。');
                return;
            }

            coachSay('第二张现在显示的是「' + esc(b) + '」，还不是 002。检查第一个空：第二份组件模板里的运单号是不是改成了 YT20251201002。');
        }

        /* ---------- 幕3：反思（一轮问答） ---------- */
        function startReflect() {
            const askMsg = pushAsk('刚才为了让第二张卡片显示 002，你实际动了几处？', ['只改了运单号那一行', '复制了一整份组件，注册、标签也跟着重来一遍', '什么也没改，标签写两遍就行'], function (i) {
                if (i === 1) {
                    coachSay('对。你不是「把 002 递给卡片」，而是「再做一份只认 002 的卡片」。')
                        .then(function () {
                            return coachSay('那页面要是显示 20 条运单呢？总不能复制 20 份组件、再注册 20 次。');
                        })
                        .then(function () {
                            state.phase = 'concept';
                            state.step = 4;
                            startConcept();
                        });
                } else {
                    askMsg.answered = false;
                    askMsg.picked = -1;
                    coachSay('再看看右边代码：一个组件对象 + 一次注册 + 一个标签，才换来第二张卡片。你动的只有一行吗？');
                }
            });
        }

        /* ---------- 幕4：点破问题，不给语法 ---------- */
        function startConcept() {
            state.phase = 'concept';
            state.step = 4;
            coachSay('现在能说清楚问题在哪了：组件把运单数据写在了自己肚子里，所以它只认识那一条。')
                .then(function () {
                    return coachSay('一个组件要能被反复用在不同的运单上，得在它门口留一个**接收数据的位置**——使用它的人，把运单从这里递进去。谁用它、递给它什么，它就显示什么。');
                })
                .then(function () {
                    return coachSay('这个「数据入口」具体怎么写，下一节小V会一行一行写给你看。');
                })
                .then(finish);
        }

        function finish() {
            state.completed = true;
            state.replaying = false;
            localStorage.setItem(guideDoneKey(state.sectionId), 'done');
            coachSay('导学完成！你已经亲手体会到了：组件只认自己写死的那份数据。接下来要学的，就是怎么把数据从外面递给它。', { fast: true });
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
            if (state.phase === 'pain') state.holes = ['', '', ''];
            state.previewHtml = '';
        }

        function goCourse() { location.href = 'course.html'; }
        function goLogin() { location.href = 'index.html'; }

        /* ---------- 启动 ---------- */
        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p4-3';
            state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            if (qs.get('restart') === '1') {
                state.replaying = true;
                state.phase = 'pain';
                state.step = 2;
                history.replaceState(null, '', location.pathname + '?section=' + state.sectionId);
                coachSay('好，我们重新来一遍。右边还是那个组件和两个标签，把第二张卡片改成 002。');
                return;
            }
            startIntro();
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
            ask: ask,
            resetHoles: resetHoles,
            imgFallback: imgFallback,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
