/* ==================== 导学 · 组件插槽 · 运单卡片操作区定制 ====================
 * 幕1：按已学的普通 HTML「照抄」第 1 张运单卡，写出第 2 张（内容/操作区不同），
 *      亲手体验「外壳重复写两遍」的麻烦；
 * 幕2：引出解决办法的念头——把不变的外壳抽成组件，在外壳里留一个空位，
 *      父组件往空位里填内容；这个空位叫「插槽」，具体写法留到助学。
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

function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA;padding:14px 10px;color:#3F4A4A}',
        '#app{width:100%;max-width:360px;margin:0 auto;display:flex;flex-direction:column;gap:10px}',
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
        '    var tag = c.querySelector(".done-tag");',
        '    var btn = c.querySelector(".act-btn");',
        '    info.push({',
        '      text: String(c.textContent || "").replace(/\\s+/g, " ").trim(),',
        '      hasTag: !!tag, tagText: tag ? String(tag.textContent || "").trim() : "",',
        '      hasBtn: !!btn, btnText: btn ? String(btn.textContent || "").trim() : ""',
        '    });',
        '  }',
        '  window.parent.postMessage({ type: "slot-result", ok: true, count: cards.length, cards: info }, "*");',
        '}, 90);',
        '<\/script>'
    ].join('\n');
}

function firstCardHtml() {
    return [
        '<div class="card">',
        '  <div class="card-head">运单卡片</div>',
        '  <div class="card-body">',
        '    <p class="no">运单号 WX20261201001</p>',
        '    <p class="name">收件人：张明</p>',
        '    <p class="show">状态：待派送</p>',
        '  </div>',
        '  <div class="card-foot">',
        '    <button class="act-btn">打印面单</button>',
        '  </div>',
        '</div>'
    ].join('\n');
}

function buildPreview(hole) {
    const extra = String(hole || '').replace(/<template/gi, '&lt;template').replace(/<\/template>/gi, '&lt;/template&gt;');
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>运单卡片预览</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        firstCardHtml(),
        extra,
        '</div>',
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
            hole: '',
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
            if (state.ran) return '看预览里第二张卡';
            if (String(state.hole || '').trim()) return '点「提交并运行」';
            return '把第 2 张卡写进空①';
        });

        const canRun = computed(function () {
            return !!state.student && String(state.hole || '').trim() !== '';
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
            state.hole = '';
            state.ran = false;
            state.discovered = false;
            state.completed = false;
            state.previewHtml = buildPreview('');
            coachSay('同学你好，我是小智老师。今天我们看「运单卡片」：两张卡的框架长得一模一样，但内容不一样。')
                .then(function () {
                    return showImage('images/guide-slot-before.svg?v=1', '两张运单卡共用同一种外壳：卡片标题、运单信息区、底部操作区。第一张待派送配「打印面单」按钮，第二张已签收配「已完成」标签。');
                })
                .then(function () {
                    return coachSay('右边代码卡里，第 1 张卡已经写好了。请你照着它，把第 2 张卡写进空①：外壳结构不变，只改运单号、收件人、状态，底部按钮换成 `<span class="done-tag">已完成</span>`。');
                })
                .then(function () {
                    return coachSay('写完点「提交并运行」，看看预览里两张卡有没有都出来。');
                });
        }

        function runCode() {
            if (!canRun.value) {
                coachSay('空①还没写：照着第 1 张卡抄整段 `<div class="card">...</div>`，把内容换成第二张的。');
                return;
            }
            state.ran = true;
            state.previewHtml = buildPreview(state.hole);
            coachSay('运行好了。看预览里第二张卡出来没有，内容是不是李娜、已签收、已完成。');
        }

        function hitWallSuccess() {
            if (state.discovered) return;
            state.discovered = true;
            coachSay('两张卡都出来了：第一张待派送配「打印面单」按钮，第二张已签收配「已完成」标签，内容确实不一样。')
                .then(function () {
                    return coachSay('但你有没有发现：外层的卡片外壳一模一样，你刚才把它抄了两遍。如果有 10 张运单，外壳样式想改一处就要改 10 处——这正是组件插槽要解决的问题。');
                })
                .then(function () {
                    pushAsk('怎样既能只写一次外壳，又能让每张卡放不同内容？', [
                        '把卡片的样式删掉，每张卡自己写一套样式',
                        '把不变的外壳抽成子组件，在外壳里留一个空位，让父组件往里填内容',
                        '把两张卡的内容都放到同一个变量里，用 if 判断显示哪张'
                    ], function (i) {
                        if (i === 1) {
                            coachSay('对，这个思路就是**插槽**：外壳交给子组件只写一次，外壳里留出空位；父组件想放什么，就写在组件标签里送到空位里。')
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
                            coachSay('再想想：问题的根子是「外壳写了两遍」。如果外壳只写一次，而每张卡不同的部分由使用外壳的人来填，是不是就不会重复了？');
                        }
                    });
                });
        }

        function onSlotResult(d) {
            if (state.stage !== 1 || !state.ran || state.discovered) return;
            const cards = Array.isArray(d.cards) ? d.cards : [];
            if (cards.length < 2) {
                coachSay('预览里还是只有一张卡：空①里要写完整的一整张卡，从 `<div class="card">` 到它的结束标签都要有，不能只写里面几行。');
                return;
            }
            const c1 = cards[1] || {};
            const text = String(c1.text || '');
            const missing = [];
            if (text.indexOf('WX20261201002') === -1) missing.push('运单号 WX20261201002');
            if (text.indexOf('李娜') === -1) missing.push('收件人：李娜');
            if (text.indexOf('已签收') === -1) missing.push('状态：已签收');
            if (missing.length) {
                coachSay('第二张卡还缺：' + missing.join('、') + '。照第 1 张卡把内容换成第二张的就行。');
                return;
            }
            if (!c1.hasTag || String(c1.tagText || '').indexOf('已完成') === -1) {
                coachSay('第二张卡底部操作区还不对：已签收的卡不放按钮，换成 `<span class="done-tag">已完成</span>` 标签。');
                return;
            }
            if (c1.hasBtn) {
                coachSay('第二张卡底部还留着按钮：第 2 张是已签收，操作区只保留「已完成」标签，不要再放「打印面单」按钮。');
                return;
            }
            hitWallSuccess();
        }

        function startStage2() {
            state.stage = 2;
            state.step = 2;
            showImage('images/guide-slot-after.svg?v=1', '思路图：把不变的外壳交给通用组件，外壳里留出空位；父组件在组件标签中间写什么，空位里就显示什么。')
                .then(function () {
                    return coachSay('看这张图：外壳组件只写一次，留出头部、中间、底部几个空位；父组件用内容把空位填上，每张卡就能长得不一样。');
                })
                .then(function () {
                    return coachSay('这些空位就叫**插槽**：默认插槽放中间内容；给空位起名字（头部、底部、操作区）叫**具名插槽**；子组件还能把数据从插槽传出来，让父组件决定怎么显示，叫**作用域插槽**。');
                })
                .then(function () {
                    return coachSay('具体怎么写，下一节助学一步一步讲。导学到这里完成，你已经知道插槽是为了解决什么问题了。');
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
            coachSay('导学完成！记住一句话：外壳只写一次，变化的内容填进空位——这就是插槽要干的事。', { fast: true });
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
            if (d.type === 'slot-result') onSlotResult(d);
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
