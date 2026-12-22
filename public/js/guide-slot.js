/* ==================== 导学 · 组件插槽 · 弹窗内容定制 ====================
 * 纯话术导学（不写代码、不做选择题），一句一句显示：默认显示第一句 + 效果图，
 * 学生点「下一句」才出下一句，避免一次性倒出大段文字。
 * 幕1：先认识弹窗——右边三个快递业务入口（取消寄件 / 修改收件信息 / 超重提醒），
 *      学生点开、关闭，感受三种弹窗的外壳（遮罩、白色盒子、标题栏、关闭按钮）完全一样，只有内容不同。
 * 幕2：拆开外壳讲结构——遮罩（解释：半透明黑幕，压暗页面并挡住点击）+ 白色盒子 + 标题栏 + 关闭按钮 +
 *      内容区 + 底部按钮；内容区放文字、输入框还是按钮都是标签元素，写外壳时定不下来，
 *      必须等使用这个弹窗组件时才确定；props 只能传数据、传不了一整块标签结构，
 *      所以内容区留一个空位（插槽）由使用方填。具体写法留到助学。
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

/* 三个快递业务弹窗：同一个外壳 base-modal，内容区装的东西完全不同 */
const MODALS = {
    cancel: {
        key: 'cancel', label: '取消寄件', desc: '确认类 · 提示 + 两个按钮', title: '取消寄件',
        body: '<p class="msg">确定要取消这个寄件订单吗？取消后需要重新下单。</p>\n<div class="actions"><button class="btn ghost" @click="open = false">再想想</button><button class="btn danger" @click="open = false">取消寄件</button></div>'
    },
    edit: {
        key: 'edit', label: '修改收件信息', desc: '表单类 · 输入框 + 按钮', title: '修改收件信息',
        body: '<div class="field"><label>收件人</label><input class="input" placeholder="请输入收件人姓名" /></div>\n<div class="field"><label>手机号</label><input class="input" placeholder="请输入手机号" /></div>\n<div class="actions"><button class="btn primary" @click="open = false">保存</button></div>'
    },
    notice: {
        key: 'notice', label: '超重提醒', desc: '通知类 · 正文 + 知道了', title: '超重提醒',
        body: '<p class="msg">包裹称重 5.2kg，超出首重 1kg，需要补收运费 12 元。</p>\n<div class="actions"><button class="btn primary" @click="open = false">知道了</button></div>'
    }
};
const MODAL_ORDER = ['cancel', 'edit', 'notice'];

function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'html,body{height:100%}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA;color:#3F4A4A}',
        '#app{position:relative;width:100%;height:100%;overflow:hidden}',
        '.page{padding:14px 16px}',
        '.page-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}',
        '.page-title{font-size:13px;font-weight:700;color:#2F4F49}',
        '.page-sub{font-size:10.5px;color:#93A8A3}',
        '.row{display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border:1px solid #E4F0EC;border-radius:8px;background:#fff;margin-bottom:6px;font-size:11.5px;color:#586B68}',
        '.row b{font-size:11.5px;color:#3E8F83;font-weight:700}',
        '.open-btn{display:block;margin:12px auto 0;padding:7px 16px;border:1px solid #3E8F83;border-radius:8px;background:#3E8F83;color:#fff;font:inherit;font-size:12px;cursor:pointer}',
        '.mask{position:absolute;inset:0;background:rgba(31,45,42,.45);display:flex;align-items:center;justify-content:center;padding:14px}',
        '.modal-card{width:100%;max-width:300px;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 10px 26px rgba(31,45,42,.25)}',
        '.modal-head{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#F0F9F5;border-bottom:1px solid #DFEDE8}',
        '.modal-head .title{font-size:13px;font-weight:700;color:#3E8F83}',
        '.modal-head .close{border:none;background:transparent;font:inherit;font-size:16px;color:#93A8A3;line-height:1;cursor:pointer;padding:0 2px}',
        '.modal-body{padding:14px 16px}',
        '.msg{margin:3px 0;font-size:13px;color:#3F4A4A;line-height:1.7}',
        '.field{display:flex;align-items:center;gap:8px;margin:8px 0}',
        '.field label{font-size:12px;color:#647875;width:48px;flex:0 0 auto}',
        '.input{flex:1;padding:7px 9px;border:1px solid #CDEAE0;border-radius:8px;font:inherit;font-size:12px;outline:none}',
        '.actions{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}',
        '.btn{padding:5px 13px;border:1px solid #CDEAE0;border-radius:8px;font:inherit;font-size:12px;background:#F3FAF7;color:#3E8F83;cursor:pointer}',
        '.btn.primary{background:#3E8F83;border-color:#3E8F83;color:#fff}',
        '.btn.ghost{background:#fff;color:#647875}',
        '.btn.danger{background:#FDEDEC;border-color:#F3C4C0;color:#C0504A}'
    ].join('\n');
}

function monitorScript(key) {
    return [
        '<script>',
        'setTimeout(function () {',
        '  var card = document.querySelector("#app .modal-card");',
        '  var titleEl = card ? card.querySelector(".modal-head .title") : null;',
        '  var bodyEl = card ? card.querySelector(".modal-body") : null;',
        '  window.parent.postMessage({',
        '    type: "slot-demo-result", ok: true, active: "' + key + '", closed: false,',
        '    count: document.querySelectorAll("#app .modal-card").length,',
        '    mask: document.querySelectorAll("#app .mask").length,',
        '    title: titleEl ? String(titleEl.textContent || "").trim() : "",',
        '    contentCount: bodyEl ? bodyEl.children.length : 0',
        '  }, "*");',
        '}, 100);',
        '<\/script>'
    ].join('\n');
}

function buildPlaceholder() {
    return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>弹窗预览</title><style>body{margin:0;padding:46px 18px;font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA}.tip{padding:36px 14px;text-align:center;border:1px dashed #BFDCD4;border-radius:12px;color:#93A8A3;font-size:12.5px;line-height:1.9;background:#fff}</style></head><body><div class="tip">点上面任意一个业务入口<br>这里会弹出一个真实的弹窗</div></body></html>';
}

function buildPreview(key) {
    const m = MODALS[key] || MODALS.cancel;
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>弹窗预览</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <div class="page">',
        '    <div class="page-head"><span class="page-title">快递工作台</span><span class="page-sub">模拟业务页面</span></div>',
        '    <div class="row"><span>运单 SF20260612001</span><b>待揽收</b></div>',
        '    <div class="row"><span>运单 SF20260612002</span><b>运输中</b></div>',
        '    <button class="open-btn" v-if="!open" @click="open = true">打开弹窗</button>',
        '  </div>',
        '  <div class="mask" v-if="open" @click.self="open = false">',
        '    <base-modal title="' + m.title + '" @close="open = false">',
        m.body,
        '    </base-modal>',
        '  </div>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp, ref, watch } = Vue;',
        'const BaseModal = {',
        "  props: ['title'],",
        "  emits: ['close'],",
        '  template: `',
        '    <div class="modal-card">',
        '      <div class="modal-head">',
        '        <span class="title">{{ title }}</span>',
        '        <button class="close" @click="$emit(\'close\')">×</button>',
        '      </div>',
        '      <div class="modal-body">',
        '        <slot></slot>',
        '      </div>',
        '    </div>',
        '  `',
        '};',
        'const app = createApp({',
        '  setup() {',
        '    const open = ref(true);',
        '    watch(open, function (v) {',
        '      if (!v) window.parent.postMessage({ type: "slot-demo-result", ok: true, active: "' + m.key + '", closed: true }, "*");',
        '    });',
        '    return { open: open };',
        '  }',
        '});',
        "app.component('base-modal', BaseModal);",
        'app.mount("#app");',
        '<\/script>',
        monitorScript(m.key),
        '</body></html>'
    ].join('\n');
}

/* ==================== 逐句脚本：一次只出一句，学生点「下一句」出下一句 ==================== */
const SCRIPT = [
    {
        stage: 1,
        bubbles: [
            { kind: 'text', text: '同学你好，我是小智老师。今天先认识一种网页上很常见的界面——**弹窗**。' },
            { kind: 'image', src: 'images/guide-slot-before.svg?v=7', caption: '快递业务里的三种弹窗：取消寄件（确认类）、修改收件信息（表单类）、超重提醒（通知类）。' }
        ]
    },
    {
        stage: 1,
        bubbles: [{ kind: 'text', text: '在网页上点取消寄件、改地址时，屏幕会突然压暗一层，中间弹出一个白色小窗口，提醒你确认或者让你填信息。这种浮在页面上方、要你先处理它的小窗口，就叫**弹窗**。' }]
    },
    {
        stage: 1,
        explores: true,
        bubbles: [{ kind: 'text', text: '右边有三个快递业务入口，正好对应三种常见类型：确认类、表单类、通知类。点一个试试，弹窗会从页面上弹出来；点右上角 × 还能关掉。三个都点开看看。' }]
    },
    {
        stage: 1,
        bubbles: [{ kind: 'text', text: '对比这三个弹窗：把页面压暗的那层黑幕（遮罩）、中间的白色盒子、标题栏、右上角关闭按钮，完全一样；不一样的只有盒子中间装的内容。' }]
    },
    {
        stage: 2,
        bubbles: [
            { kind: 'text', text: '三个弹窗的外壳完全一样，装进去的内容各不相同。我们把弹窗外壳拆开看。' },
            { kind: 'image', src: 'images/guide-slot-after.svg?v=7', caption: '弹窗外壳的组成：遮罩 + 白色盒子 + 标题栏 + 关闭按钮 + 内容区 + 底部按钮，内容区放什么由使用弹窗的业务决定。' }
        ]
    },
    {
        stage: 2,
        bubbles: [{ kind: 'text', text: '先看外壳的每一块：**遮罩**是盖在整个页面上的一层半透明黑幕——它把后面的页面压暗，同时挡住点击，让你只能先处理弹窗里的事。' }]
    },
    {
        stage: 2,
        bubbles: [{ kind: 'text', text: '**白色盒子**是浮在遮罩正中间的白色卡片；盒子最上面是**标题栏**和右上角的**关闭按钮** ×；下面还有**内容区**和**底部按钮**。' }]
    },
    {
        stage: 2,
        bubbles: [{ kind: 'text', text: '三个弹窗的遮罩、白色盒子、标题栏、关闭按钮完全一样，底部按钮的位置也一样。那它们看起来为什么不同？因为**内容区里放的控件不同**。' }]
    },
    {
        stage: 2,
        bubbles: [{ kind: 'text', text: '一个是提示文字 +「再想想 / 取消寄件」两个按钮，一个是收件人、手机号两个输入框 +「保存」按钮，一个是超重提醒正文 +「知道了」按钮。' }]
    },
    {
        stage: 2,
        bubbles: [{ kind: 'text', text: '关键在这里：内容区里放的是文字、输入框还是按钮，这些都是**标签元素**。写弹窗外壳的时候，还不知道以后谁来用、要放什么，**必须等到使用这个弹窗组件的时候，由使用方来确定**。' }]
    },
    {
        stage: 2,
        bubbles: [{ kind: 'text', text: '前面用组件做运单卡片时，组件模板是同一套，只是 `props` 传进去的运单号、收件人这些**数据不同**；这次内容区里的标签元素本身就不同，`props` 只能传数据，传不了一整块标签结构。' }]
    },
    {
        stage: 2,
        bubbles: [{ kind: 'text', text: '所以弹窗外壳要在内容区留一个**空位**：外壳只写一次，空位里放什么标签，由使用弹窗的人自己填。这个空位就叫**插槽**。具体写法下一节助学一步一步讲。导学到这里完成。' }]
    }
];

createApp({
    setup() {
        const chatBody = ref(null);
        const state = reactive({
            student: readStudent(),
            sectionId: 'p4-6',
            step: 1,
            stage: 1,
            entries: MODAL_ORDER.map(function (k) { return { key: k, label: MODALS[k].label, desc: MODALS[k].desc }; }),
            active: '',
            viewed: [],
            narrated: [],
            exploreReady: false,
            activeChecked: false,
            nudgeAt: -1,
            played: 0,
            messages: [],
            draft: '',
            sending: false,
            previewHtml: buildPlaceholder(),
            completed: false,
            replaying: false,
            seq: 0
        });

        const total = SCRIPT.length;

        const workTip = computed(function () {
            if (state.completed) return '导学已完成';
            if (!state.exploreReady) return '先听小智介绍，点「下一句」继续';
            if (state.viewed.length === 0) return '点一个业务入口，看看弹窗';
            if (state.viewed.length < 3) return '已体验 ' + state.viewed.length + ' / 3，三个都点开再看';
            return '三个都体验过了，继续点「下一句」';
        });

        window.__guideCoachContext = function () {
            return {
                page: 'guide-p4-6',
                step: state.step,
                stage: state.stage,
                played: state.played,
                total: total,
                active: state.active || 'none',
                viewed: state.viewed.slice(),
                completed: state.completed
            };
        };

        function scrollBottom() {
            nextTick(function () {
                if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight;
            });
        }

        function pushLine(text) {
            state.messages.push({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(text) });
            scrollBottom();
        }

        function pushImage(src, caption) {
            state.messages.push({
                id: ++state.seq, role: 'coach', kind: 'image',
                src: src, caption: caption ? fmt(caption) : ''
            });
            scrollBottom();
        }

        function renderStep(i) {
            const step = SCRIPT[i];
            if (!step) return;
            state.stage = step.stage;
            state.step = step.stage;
            if (step.explores) state.exploreReady = true;
            if (window.track) window.track.dialogue('guide', 'preset', state.sectionId);
            step.bubbles.forEach(function (b) {
                if (b.kind === 'text') pushLine(b.text);
                else if (b.kind === 'image') pushImage(b.src, b.caption);
            });
            if (i === SCRIPT.length - 1) finish();
        }

        function playNext() {
            if (!state.student || state.played >= total) return;
            if (state.exploreReady && state.viewed.length < 3) {
                if (state.nudgeAt !== state.viewed.length) {
                    state.nudgeAt = state.viewed.length;
                    if (state.viewed.length === 0) {
                        pushLine('先别急着往下看：点一下右边任意一个业务入口（取消寄件 / 修改收件信息 / 超重提醒），看看弹窗弹出来长什么样，再点「下一句」继续。');
                    } else {
                        const left = MODAL_ORDER.filter(function (k) { return state.viewed.indexOf(k) === -1; })
                            .map(function (k) { return '「' + MODALS[k].label + '」'; }).join('、');
                        pushLine('还有' + left + '没点开：把三个弹窗都点开看过，再点「下一句」继续。');
                    }
                    if (window.track) window.track.action('guide_nudge_click', state.sectionId + ':' + state.viewed.length);
                }
                return;
            }
            const i = state.played;
            state.played = i + 1;
            renderStep(i);
            if (window.track) window.track.action('guide_play', state.sectionId + ':' + state.played);
        }

        function startPlayback() {
            state.stage = 1;
            state.step = 1;
            state.active = '';
            state.viewed = [];
            state.narrated = [];
            state.exploreReady = false;
            state.activeChecked = false;
            state.nudgeAt = -1;
            state.completed = false;
            state.played = 0;
            state.messages = [];
            state.previewHtml = buildPlaceholder();
            playNext();
        }

        function openModal(key) {
            if (!state.student || !state.exploreReady || !MODALS[key]) return;
            state.active = key;
            state.activeChecked = false;
            state.previewHtml = buildPreview(key);
            if (window.track) window.track.action('guide_demo', state.sectionId + ':' + key);
        }

        function onDemoResult(d) {
            if (!state.exploreReady) return;
            if (d.closed) {
                state.active = '';
                return;
            }
            if (d.active !== state.active || state.activeChecked) return;
            const m = MODALS[d.active];
            if (!m) return;
            if (Number(d.count) !== 1 || Number(d.mask) < 1 || String(d.title || '').indexOf(m.title) === -1) {
                pushLine('预览里的弹窗没有正常弹出来，稍等片刻再点一次入口试试。');
                return;
            }
            if (Number(d.contentCount) < 1) {
                pushLine('弹窗内容区是空的，等预览加载完成后再点一次入口。');
                return;
            }
            state.activeChecked = true;
            if (state.viewed.indexOf(d.active) === -1) {
                state.viewed.push(d.active);
                if (window.track) window.track.action('guide_view_modal', state.sectionId + ':' + d.active);
            }
            if (state.narrated.indexOf(d.active) !== -1) return;
            state.narrated.push(d.active);
            const lines = {
                cancel: '你点开了「取消寄件」弹窗：白色盒子里是提示文字和「再想想 / 取消寄件」两个按钮。',
                edit: '你点开了「修改收件信息」弹窗：白色盒子里是收件人、手机号两个输入框和「保存」按钮。',
                notice: '你点开了「超重提醒」弹窗：白色盒子里是超重提醒正文和「知道了」按钮。'
            };
            if (lines[d.active]) pushLine(lines[d.active]);
        }

        function finish() {
            state.completed = true;
            state.replaying = false;
            localStorage.setItem(guideDoneKey(state.sectionId), 'done');
            if (window.track) window.track.action('guide_done', state.sectionId);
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
            if (window.track) window.track.dialogue('guide', origin || 'preset', state.sectionId);
            pushLine(reply);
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
            startPlayback();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'slot-demo-result') onDemoResult(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            workTip: workTip,
            total: total,
            playNext: playNext,
            openModal: openModal,
            ask: ask,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
