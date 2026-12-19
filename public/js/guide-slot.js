/* ==================== 导学 · 组件插槽 · 弹窗内容定制 ====================
 * 幕1：弹窗外壳已经用 base-modal 组件 + props（标题）做好了。
 *      不同弹窗要装不同内容：确认删除的提示+按钮、账号登录的表单。
 *      学生按直觉把内容写进两个 base-modal 标签中间，运行后发现一个都没显示——
 *      组件模板里只有标题栏和关闭按钮，没有位置放内容。
 * 幕2：引出思路——给弹窗在内容区留一个空位（插槽），父组件把内容写进空位。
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

function safeFragment(s) {
    return String(s == null ? '' : s).replace(/<\/?script[^>]*>/gi, '');
}

function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA;padding:14px 10px;color:#3F4A4A}',
        '#app{width:100%;max-width:360px;margin:0 auto;display:flex;flex-direction:column;gap:10px}',
        '.modal-card{background:#fff;border:1px solid #DFEDE8;border-radius:12px;overflow:hidden;box-shadow:0 4px 14px rgba(63,120,110,.08)}',
        '.modal-head{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#F3FAF7;border-bottom:1px solid #DFEDE8}',
        '.modal-head .title{font-size:13px;font-weight:700;color:#3E8F83}',
        '.modal-head .close{font-size:15px;color:#93A8A3;line-height:1}',
        '.modal-body{padding:14px 16px}',
        '.msg{margin:3px 0;font-size:13px;color:#3F4A4A;line-height:1.7}',
        '.field{display:flex;align-items:center;gap:8px;margin:8px 0}',
        '.field label{font-size:12px;color:#6B807B;width:38px;flex:0 0 auto}',
        '.input{flex:1;padding:7px 9px;border:1px solid #CFE3DD;border-radius:8px;font:inherit;font-size:12px;outline:none}',
        '.actions{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}',
        '.btn{padding:5px 13px;border:1px solid #CFE3DD;border-radius:8px;font:inherit;font-size:12px;background:#F5FAF8;color:#3E8F83}',
        '.btn.primary{background:#3E8F83;border-color:#3E8F83;color:#fff}',
        '.btn.ghost{background:#fff;color:#6B807B}',
        '.btn.danger{background:#FDEDEC;border-color:#F3C4C0;color:#C0504A}'
    ].join('\n');
}

function monitorScript() {
    return [
        '<script>',
        'setTimeout(function () {',
        '  var modals = document.querySelectorAll("#app .modal-card");',
        '  var info = [];',
        '  for (var i = 0; i < modals.length; i++) {',
        '    var c = modals[i];',
        '    var title = c.querySelector(".modal-head .title");',
        '    info.push({ title: title ? String(title.textContent || "").trim() : "" });',
        '  }',
        '  var content = document.querySelectorAll("#app .msg, #app .field, #app .actions, #app .btn, #app .input");',
        '  var extraText = 0;',
        '  var bodyEls = document.querySelectorAll("#app .modal-body");',
        '  for (var k = 0; k < bodyEls.length; k++) {',
        '    if (String(bodyEls[k].textContent || "").replace(/\\s+/g, "") !== "") extraText = extraText + 1;',
        '  }',
        '  window.parent.postMessage({',
        '    type: "slot-demo-result", ok: true,',
        '    count: modals.length, modals: info,',
        '    contentCount: content.length, extraBody: extraText',
        '  }, "*");',
        '}, 110);',
        '<\/script>'
    ].join('\n');
}

function buildPreview(hole1, hole2) {
    const c1 = safeFragment(hole1);
    const c2 = safeFragment(hole2);
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>弹窗预览</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <base-modal title="确认删除">',
        c1,
        '  </base-modal>',
        '  <base-modal title="账号登录">',
        c2,
        '  </base-modal>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref } = Vue;',
        'const BaseModal = {',
        "  props: ['title'],",
        '  template: `',
        '    <div class="modal-card">',
        '      <div class="modal-head">',
        '        <span class="title">{{ title }}</span>',
        '        <span class="close">×</span>',
        '      </div>',
        '    </div>',
        '  `',
        '};',
        'const app = createApp({',
        '  setup() {',
        '    return {};',
        '  }',
        '});',
        "app.component('base-modal', BaseModal);",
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
            if (state.ran) return '看预览里内容有没有出现';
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
            coachSay('同学你好，我是小智老师。前面我们已经把弹窗的外壳做成了组件：传一个 `title` prop，标题栏和关闭按钮都会显示，外壳只写一次。')
                .then(function () {
                    return showImage('images/guide-slot-before.svg?v=3', '今天要做的效果：同一个弹窗外壳，第一张是「确认删除」弹窗（提示文字 + 取消/删除按钮），第二张是「账号登录」弹窗（账号、密码输入框 + 登录按钮）。');
                })
                .then(function () {
                    return coachSay('问题来了：`props` 能传标题文字，但两个弹窗里面要装的内容完全不一样——一个是提示和按钮，一个是输入框表单。你先按直觉试试：把这两块内容分别写进两个 `base-modal` 标签中间（空①和空②）。');
                })
                .then(function () {
                    return coachSay('空①写提示段落和「取消 / 删除」按钮；空②写账号、密码两个输入框和「登录」按钮。写完点「提交并运行」，看看写在标签中间的内容能不能显示出来。');
                });
        }

        function runCode() {
            if (!canRun.value) {
                coachSay('空①和空②都写上再运行：空①是确认删除弹窗的提示和按钮，空②是账号登录弹窗的表单和登录按钮。');
                return;
            }
            state.ran = true;
            state.previewHtml = buildPreview(state.holes[0], state.holes[1]);
            coachSay('运行好了。看预览里两个弹窗：标题和关闭按钮在不在？你写的内容显示出来了吗？');
        }

        function hitWall() {
            if (state.discovered) return;
            state.discovered = true;
            coachSay('两个弹窗的外壳都出来了：白底卡片、标题「确认删除」和「账号登录」、右上角关闭按钮——标题是用 `props` 传进去的，外壳只写了一次。')
                .then(function () {
                    return coachSay('但是你看预览：你写在两个 `base-modal` 标签中间的提示文字、输入框、按钮，一个都没显示出来。');
                })
                .then(function () {
                    return coachSay('组件标签不像 `div`。`props` 能传标题这种文字，但登录表单、按钮区这种结构不同的内容，组件模板里没有位置放它，写了也进不去。');
                })
                .then(function () {
                    pushAsk('怎样让同一个弹窗外壳，在不同弹窗里装进不同的内容？', [
                        '给弹窗组件加很多 props，把提示文字、输入框、按钮都传进去，让子组件里写一堆 v-if',
                        '让弹窗组件在内容区的位置留一个空位，父组件把要显示的内容写进这个空位',
                        '不用弹窗组件了，每个弹窗都重新写一遍 HTML'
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
                            coachSay('再想想：提示文字、表单、按钮在预览里根本没出现，说明组件模板里缺的是一个「能放内容的位置」，而不是再多传几个数据。');
                        }
                    });
                });
        }

        function onDemoResult(d) {
            if (state.stage !== 1 || !state.ran || state.discovered) return;
            const modals = Array.isArray(d.modals) ? d.modals : [];
            if (Number(d.count) < 2) {
                coachSay('预览里弹窗外壳没有正常渲染：检查空①和空②里的标签有没有成对闭合。');
                return;
            }
            const t0 = String((modals[0] || {}).title || '');
            const t1 = String((modals[1] || {}).title || '');
            if (t0.indexOf('确认删除') === -1 || t1.indexOf('账号登录') === -1) {
                coachSay('弹窗标题没显示出来：标题是通过 props 传进 base-modal 的，这部分已经写好了，检查空里不要误删标签。');
                return;
            }
            hitWall();
        }

        function startStage2() {
            state.stage = 2;
            state.step = 2;
            showImage('images/guide-slot-after.svg?v=3', '思路图：弹窗组件把标题栏和关闭按钮固定好，在内容区留一个空位；父组件把提示和按钮、或者登录表单写进这个空位。')
                .then(function () {
                    return coachSay('看这张图：弹窗组件在内容区的位置留一个空位，父组件把「确认删除」的提示和按钮，或「账号登录」的表单写进这个空位，它就会显示在弹窗里。');
                })
                .then(function () {
                    return coachSay('这个空位就叫**插槽**。`props` 负责传数据（标题），插槽负责传内容（表单、提示、按钮）；外壳只写一次，变化的内容留给使用弹窗的人来填。');
                })
                .then(function () {
                    return coachSay('插槽还能给空位起名字，把标题栏、底部按钮区分开；也可以把子组件的数据从插槽传出来交给父组件决定怎么显示——这些写法下一节助学一步一步讲。导学到这里完成。');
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
            coachSay('导学完成！记住一句话：props 传数据，插槽传内容；外壳只写一次，内容区留给父组件填。', { fast: true });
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