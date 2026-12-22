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
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F5F8FE;display:flex;justify-content:center;padding:14px 10px;color:#14233C}',
        '#app{width:100%;max-width:320px;display:flex;flex-direction:column;gap:10px}',
        '#app h1{font-size:18px;text-align:center;letter-spacing:2px;color:#162B4A}',
        '#app .sub{font-size:11px;text-align:center;color:#7A8BA8;margin:-4px 0 2px}',
        '.wb{background:#FBFDFF;border:1px solid #E3EAF6;border-radius:9px;padding:10px 12px}',
        '.wb-no{font-size:11.5px;color:#7A8BA8;margin-bottom:5px}',
        '.wb-name{font-size:13.5px;font-weight:700;color:#14233C}'
    ].join('\n');
}

/* ==================== 第一阶段预览：一份组件 + 三个标签 ==================== */
function buildEditPreview(holes) {
    const no = safeHole(holes[0]) || 'WX20261201001';
    const name = safeHole(holes[1]) || '张明';

    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>今日运单</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>今日运单</h1>',
        '  <p class="sub">三条运单，同一个卡片组件</p>',
        '  <waybill-card></waybill-card>',
        '  <waybill-card></waybill-card>',
        '  <waybill-card></waybill-card>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp } = Vue;',
        'const WaybillCard = {',
        '  template: \'<div class="wb"><div class="wb-no">运单号 ' + no + '</div><div class="wb-name">收件人 ' + name + '</div></div>\',',
        '};',
        'const app = createApp({});',
        "app.component('waybill-card', WaybillCard);",
        'app.mount("#app");',
        '<\/script>',
        probeScript('edit-result'),
        '</body></html>'
    ].join('\n');
}

/* ==================== 第二阶段预览：三份组件各写死一条数据 ==================== */
function buildCopyPreview(holes) {
    const comp2 = safeHole(holes[2]);
    const comp3 = safeHole(holes[3]);
    const reg2 = safeHole(holes[4]);
    const reg3 = safeHole(holes[5]);

    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>今日运单</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <h1>今日运单</h1>',
        '  <p class="sub">三条运单，三份卡片组件</p>',
        '  <waybill-card-one></waybill-card-one>',
        '  <waybill-card-two></waybill-card-two>',
        '  <waybill-card-three></waybill-card-three>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp } = Vue;',
        'const WaybillCardOne = {',
        '  template: \'<div class="wb"><div class="wb-no">运单号 WX20261201001</div><div class="wb-name">收件人 张明</div></div>\',',
        '};',
        comp2,
        comp3,
        'const app = createApp({});',
        "app.component('waybill-card-one', WaybillCardOne);",
        reg2,
        reg3,
        'app.mount("#app");',
        '<\/script>',
        probeScript('copy-result'),
        '</body></html>'
    ].join('\n');
}

/* ---- 探针：读每张卡的运单号和收件人，回传给父页 ---- */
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
        '    var nos = [], names = [];',
        '    for (var i = 0; i < cards.length; i++) {',
        '      var n = cards[i].querySelector(".wb-no");',
        '      var m = cards[i].querySelector(".wb-name");',
        '      nos.push(n ? String(n.textContent).trim() : "");',
        '      names.push(m ? String(m.textContent).trim() : "");',
        '    }',
        '    window.parent.postMessage({ type: "' + type + '", ok: true, nos: nos, names: names }, "*");',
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
            /* intro -> edit（改模板）-> copy（复制组件）-> reflect -> concept */
            phase: 'intro',
            messages: [],
            holes: ['WX20261201001', '张明', '', '', '', ''],
            draft: '',
            sending: false,
            running: false,
            previewHtml: '',
            completed: false,
            replaying: false,
            seq: 0
        });

        const canWrite = computed(function () {
            return !!state.student && (state.phase === 'edit' || state.phase === 'copy');
        });
        const canFill = computed(function () {
            return !!state.student && (state.phase === 'edit' || state.phase === 'copy');
        });
        const workTip = computed(function () {
            switch (state.phase) {
                case 'intro': return '先看右边要做出来的样子';
                case 'edit': return '把空①空②改成 002 / 李娜，再运行';
                case 'copy': return '照抄第一份，补齐第二、第三份组件';
                case 'reflect': return '数一数你写了几份组件';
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

        /* ---------- 幕1：开场（先发效果图） ---------- */
        function startIntro() {
            state.phase = 'intro';
            state.step = 1;
            coachSay('同学你好，我是小智老师。上一节我们把一张运单做成了一个组件。用组件图什么？就图这套卡片结构**只写一次**——以后样式想改，改一处，三张卡一起变。')
                .then(function () {
                    return showImage('images/guide-waybill-list.png?v=2', '这是今天导学要做的页面：今日运单。三条运单，只有运单号和收件人不一样。');
                })
                .then(function () {
                    return coachSay('问题就在这里：**同一套结构，怎么让三张卡显示三条不同的运单？**');
                })
                .then(function () {
                    return coachSay('右边组件和三个标签已经写好了。先别急着改，直接点「运行预览」，看看现在是什么样子。');
                })
                .then(function () {
                    state.phase = 'edit';
                    state.step = 2;
                });
        }

        /* ---------- 运行预览 ---------- */
        function run() {
            if (!canWrite.value || state.running) return;
            if (window.track) window.track.action('run_preview', state.sectionId);

            if (state.phase === 'edit') {
                if (!String(state.holes[0] || '').trim() || !String(state.holes[1] || '').trim()) {
                    coachSay('空①空②都要填：运单号写 WX20261201002，收件人写 李娜。');
                    return;
                }
                state.previewHtml = buildEditPreview(state.holes);
            } else {
                for (let i = 2; i <= 5; i++) {
                    if (!String(state.holes[i] || '').trim()) {
                        coachSay('空③到空⑥都要填：第二份组件、第三份组件，还有两次注册。旁边标了照抄哪、改哪。');
                        return;
                    }
                }
                state.previewHtml = buildCopyPreview(state.holes);
            }

            state.running = true;
            setTimeout(function () { state.running = false; }, 300);
        }

        /* ---------- 探针回传：改了模板之后 ---------- */
        function onEditResult(d) {
            if (state.phase !== 'edit') return;
            if (!d.ok) {
                coachSay('运行出错了：' + esc(String(d.error)) + '。检查空①空②里是不是只写了运单号和收件人，别把标签写坏。');
                return;
            }
            const nos = d.nos || [];
            const names = d.names || [];
            if (nos.length < 3) {
                coachSay('预览里没看到三张卡片。检查一下代码，三个 `<waybill-card>` 标签是不是都在。');
                return;
            }

            let sameNo = true;
            let sameName = true;
            for (let i = 1; i < nos.length; i++) {
                if (nos[i] !== nos[0]) sameNo = false;
                if (names[i] !== names[0]) sameName = false;
            }
            const changed = (String(nos[0]).indexOf('002') >= 0) || (String(names[0]).indexOf('李娜') >= 0);

            if (sameNo && sameName && changed) {
                state.phase = 'copy';
                state.step = 3;
                coachSay('看到了吧：你只改了模板里的两处，三张卡一起变成了「' + esc(nos[0]) + ' / ' + esc(names[0]) + '」。')
                    .then(function () {
                        return coachSay('这不是坏事——恰恰说明这套结构确实只有一份，改一次，三张全跟着动。');
                    })
                    .then(function () {
                        return coachSay('可三张要显示的内容不一样，总不能都一样。那只能给每张卡各做一份只认自己数据的组件。右边已经换成第二步：第一份是样板，空③空④照抄两份，空⑤空⑥把两份注册上。');
                    });
                return;
            }

            if (sameNo && sameName && !changed) {
                coachSay('三张还是一模一样的 001 / 张明。动手改一下：空①填 WX20261201002，空②填 李娜，再运行。');
                return;
            }

            coachSay('三张卡现在并不完全一样，说明改到别处了。先把空①空②按提示改成 002 / 李娜，再运行。');
        }

        /* ---------- 探针回传：复制组件之后 ---------- */
        function onCopyResult(d) {
            if (state.phase !== 'copy') return;
            if (!d.ok) {
                coachSay('运行出错了：' + esc(String(d.error)) + '。多半是空③空④里的组件块没写完整，或者空⑤空⑥的注册名、标签名对不上。');
                return;
            }
            const nos = d.nos || [];
            if (nos.length < 3) {
                coachSay('预览里没看到三张卡。检查三个标签是不是 waybill-card-one、waybill-card-two、waybill-card-three。');
                return;
            }

            const a = String(nos[0] || '');
            const b = String(nos[1] || '');
            const c = String(nos[2] || '');

            if (a.indexOf('001') < 0) {
                coachSay('第一张不是 001 了。第一份组件是样板，不用改，先把它恢复成 001 / 张明。');
                return;
            }
            if (b.indexOf('002') < 0) {
                coachSay('第二张现在显示「' + esc(b) + '」，还不是 002。检查空③：整份组件复制过来后，运单号要改成 WX20261201002。');
                return;
            }
            if (c.indexOf('003') < 0) {
                coachSay('第三张现在显示「' + esc(c) + '」，还不是 003。检查空④：运单号要改成 WX20261201003。');
                return;
            }

            state.phase = 'reflect';
            state.step = 4;
            coachSay('成了：001、002、003，三张终于各不相同。不过先别急着高兴，我们来算笔账——')
                .then(function () {
                    return coachSay('模板：抄了 **三遍**。');
                })
                .then(function () {
                    return coachSay('组件对象：写了 **三个**；注册：写了 **三次**；标签：还是 **三个**。');
                })
                .then(function () {
                    return coachSay('可我们当初用组件，图的就是同一套结构只写一次。现在结构没省下来，还额外背上三个组件对象、三次注册。');
                })
                .then(function () {
                    return coachSay('说白了：为了显示不同的数据，组件绕了一圈，**反倒比不用组件、直接写三段 HTML 还麻烦**。');
                })
                .then(startReflect);
        }

        /* ---------- 幕4：反思（一轮问答） ---------- */
        function startReflect() {
            const askMsg = pushAsk('那你觉得，问题到底出在哪？', ['组件这玩意儿不好用，不如不用', '组件收不到外面的数据，只能各写各的', '我刚才注册写错了'], function (i) {
                if (i === 1) {
                    coachSay('对，问题不在组件，在于它只认自己肚子里写死的那条数据。')
                        .then(function () {
                            return coachSay('那页面要是显示 20 条运单呢？照这个写法，就得复制 20 份组件、注册 20 次。');
                        })
                        .then(function () {
                            state.phase = 'concept';
                            state.step = 5;
                            startConcept();
                        });
                } else if (i === 0) {
                    askMsg.answered = false;
                    askMsg.picked = -1;
                    coachSay('先别急着怪组件。上一节它就是靠「结构只写一次」帮你省事的，只是现在这条运单数据它收不到。再选一次。');
                } else {
                    askMsg.answered = false;
                    askMsg.picked = -1;
                    coachSay('注册没写错，三张卡都出来了。再想想：为什么必须写三份组件，才能显示出三条不同的运单？');
                }
            });
        }

        /* ---------- 幕5：点破问题，不给语法 ---------- */
        function startConcept() {
            state.phase = 'concept';
            state.step = 5;
            coachSay('所以刚才这一圈不是白折腾：组件本身没问题，卡点在——模板是共用的，数据却进不来。')
                .then(function () {
                    return coachSay('正确方向：模板只留一份，在组件门口留一个**接收数据的位置**。谁用它，就把哪条运单递进去；递给它什么，它就显示什么。这样模板才真的只写一次，组件的初衷才算成立。');
                })
                .then(function () {
                    return coachSay('这个「数据入口」具体怎么写，下一节小智会一行一行写给你看。');
                })
                .then(finish);
        }

        function finish() {
            state.completed = true;
            state.replaying = false;
            localStorage.setItem(guideDoneKey(state.sectionId), 'done');
            if (window.track) window.track.action('guide_done', state.sectionId);
            coachSay('导学完成！你刚才亲手证明了一件事：数据写死在组件里，模板就省不下来，甚至比不用组件还麻烦。接下来要学的，就是怎么把数据从外面递进去。', { fast: true });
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
            if (state.phase === 'edit') {
                state.holes[0] = 'WX20261201001';
                state.holes[1] = '张明';
            } else if (state.phase === 'copy') {
                for (let i = 2; i <= 5; i++) state.holes[i] = '';
            }
            state.previewHtml = '';
        }

        function goCourse() { location.href = 'course.html'; }
        function goLogin() { location.href = 'index.html'; }

        /* ---------- 启动 ---------- */
        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p4-3';
            state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
            if (state.completed && window.track) window.track.action('guide_done', state.sectionId);
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            if (qs.get('restart') === '1') {
                state.replaying = true;
                state.phase = 'edit';
                state.step = 2;
                state.holes = ['WX20261201001', '张明', '', '', '', ''];
                history.replaceState(null, '', location.pathname + '?section=' + state.sectionId);
                coachSay('好，我们重新来一遍。右边还是那个组件和三个标签，先把空①空②改成 002 / 李娜，再运行。');
                return;
            }
            startIntro();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'edit-result') onEditResult(d);
            else if (d.type === 'copy-result') onCopyResult(d);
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
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
