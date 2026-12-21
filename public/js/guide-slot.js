/* ==================== 导学 · 组件插槽 · 弹窗内容定制 ====================
 * 幕1：三个业务入口（删除订单 / 账号登录 / 课程通知）共用同一个弹窗外壳。
 *      学生逐个点击对比：外壳完全一样，装进去的内容不同。
 *      制造冲突：只用已学的 props 传数据，试试把三种内容都装进同一个外壳——
 *      删除订单、课程通知是「文字 + 按钮」，props 能传；
 *      账号登录要的是 label / input 这些标签元素，props 传进去只是文字，做不出输入框。
 *      学生自己发现：之前子组件是模板相同、只有 props 数据不同；
 *      这次模板里有部分页面元素本身就不同，props 只能传数据、传不了一整块标签结构。
 * 幕2：弹窗组件应在内容区留一个空位（插槽），让使用方填一整块标签内容；写法留到助学。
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

/* 三个业务弹窗：同一个外壳 base-modal，里面装的内容标签完全不同 */
const MODALS = {
    delete: {
        key: 'delete', label: '删除订单', desc: '提示文字 + 取消 / 删除', title: '确认删除',
        body: '<p class="msg">确定要删除这条订单吗？删除后无法恢复。</p>\n<div class="actions"><button class="btn ghost">取消</button><button class="btn danger">删除</button></div>'
    },
    login: {
        key: 'login', label: '账号登录', desc: '账号密码 + 登录', title: '账号登录',
        body: '<div class="field"><label>账号</label><input class="input" placeholder="请输入账号" /></div>\n<div class="field"><label>密码</label><input class="input" type="password" placeholder="请输入密码" /></div>\n<div class="actions"><button class="btn primary">登录</button></div>'
    },
    notice: {
        key: 'notice', label: '课程通知', desc: '通知正文 + 知道了', title: '课程通知',
        body: '<p class="msg">期末作业提交截止时间调整为本周五 18:00，请按时提交。</p>\n<div class="actions"><button class="btn primary">知道了</button></div>'
    }
};
const MODAL_ORDER = ['delete', 'login', 'notice'];

/* 用 props 试一试：只能传 title / text / btnText / btnText2 这些数据 */
const PROPS_TRIES = {
    delete: {
        key: 'delete', label: '删除订单', desc: '传 title、text 和两个按钮文字',
        title: '确认删除', text: '确定要删除这条订单吗？删除后无法恢复。', btnText: '删除', btnText2: '取消'
    },
    login: {
        key: 'login', label: '账号登录', desc: '传 title、text、按钮文字',
        title: '账号登录', text: '请输入账号和密码', btnText: '登录', btnText2: ''
    },
    notice: {
        key: 'notice', label: '课程通知', desc: '传 title、text、按钮文字',
        title: '课程通知', text: '期末作业提交截止时间调整为本周五 18:00，请按时提交。', btnText: '知道了', btnText2: ''
    }
};

function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA;padding:14px 10px;color:#3F4A4A}',
        '#app{width:100%;max-width:360px;margin:0 auto;display:flex;flex-direction:column;gap:10px}',
        '.props-line{font-size:10.5px;line-height:1.65;color:#93A8A3;background:#F1F7F4;border-radius:8px;padding:6px 9px;word-break:break-all}',
        '.props-line b{color:#3E8F83;font-weight:700}',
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

function monitorScript(key) {
    return [
        '<script>',
        'setTimeout(function () {',
        '  var card = document.querySelector("#app .modal-card");',
        '  var titleEl = card ? card.querySelector(".modal-head .title") : null;',
        '  var bodyEl = card ? card.querySelector(".modal-body") : null;',
        '  window.parent.postMessage({',
        '    type: "slot-demo-result", ok: true, active: "' + key + '",',
        '    count: document.querySelectorAll("#app .modal-card").length,',
        '    title: titleEl ? String(titleEl.textContent || "").trim() : "",',
        '    contentCount: bodyEl ? bodyEl.children.length : 0',
        '  }, "*");',
        '}, 90);',
        '<\/script>'
    ].join('\n');
}

function propsMonitorScript(key) {
    return [
        '<script>',
        'setTimeout(function () {',
        '  var card = document.querySelector("#app .modal-card");',
        '  var titleEl = card ? card.querySelector(".modal-head .title") : null;',
        '  var bodyEl = card ? card.querySelector(".modal-body") : null;',
        '  window.parent.postMessage({',
        '    type: "slot-props-result", ok: true, active: "' + key + '",',
        '    count: document.querySelectorAll("#app .modal-card").length,',
        '    title: titleEl ? String(titleEl.textContent || "").trim() : "",',
        '    inputs: bodyEl ? bodyEl.querySelectorAll("input, label, textarea, select").length : 0,',
        '    buttons: bodyEl ? bodyEl.querySelectorAll("button").length : 0',
        '  }, "*");',
        '}, 90);',
        '<\/script>'
    ].join('\n');
}

function buildPlaceholder() {
    return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>弹窗预览</title><style>body{margin:0;padding:46px 18px;font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F7FCFA}.tip{padding:36px 14px;text-align:center;border:1px dashed #BFDCD4;border-radius:12px;color:#93A8A3;font-size:12.5px;line-height:1.9;background:#fff}</style></head><body><div class="tip">点上面任意一个业务入口<br>这里会出现对应的弹窗</div></body></html>';
}

function buildPreview(key) {
    const m = MODALS[key] || MODALS.delete;
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>弹窗预览</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <base-modal title="' + m.title + '">',
        m.body,
        '  </base-modal>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp } = Vue;',
        'const BaseModal = {',
        "  props: ['title'],",
        '  template: `',
        '    <div class="modal-card">',
        '      <div class="modal-head">',
        '        <span class="title">{{ title }}</span>',
        '        <span class="close">×</span>',
        '      </div>',
        '      <div class="modal-body">',
        '        <slot></slot>',
        '      </div>',
        '    </div>',
        '  `',
        '};',
        'const app = createApp({});',
        "app.component('base-modal', BaseModal);",
        'app.mount("#app");',
        '<\/script>',
        monitorScript(m.key),
        '</body></html>'
    ].join('\n');
}

/* 只用 props 的弹窗外壳：模板里只有文字段落和按钮，没有放输入框等标签的地方 */
function buildPropsPreview(key) {
    const t = PROPS_TRIES[key] || PROPS_TRIES.delete;
    const propsText = 'props：title="' + esc(t.title) + '" · text="' + esc(t.text) +
        '" · btnText="' + esc(t.btnText) + '"' + (t.btnText2 ? ' · btnText2="' + esc(t.btnText2) + '"' : '');
    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>props 试验预览</title>',
        '<style>' + previewStyle() + '</style></head><body>',
        '<div id="app">',
        '  <div class="props-line"><b>用 props 传进去的数据：</b>' + propsText + '</div>',
        '  <base-modal title="' + esc(t.title) + '" text="' + esc(t.text) + '" btn-text="' + esc(t.btnText) +
            '" btn-text2="' + esc(t.btnText2) + '"></base-modal>',
        '</div>',
        '<script src="vue.global.js"><\/script>',
        '<script>',
        'const { createApp } = Vue;',
        'const BaseModal = {',
        "  props: ['title', 'text', 'btnText', 'btnText2'],",
        '  template: `',
        '    <div class="modal-card">',
        '      <div class="modal-head">',
        '        <span class="title">{{ title }}</span>',
        '        <span class="close">×</span>',
        '      </div>',
        '      <div class="modal-body">',
        '        <p class="msg">{{ text }}</p>',
        '        <div class="actions">',
        '          <button class="btn ghost" v-if="btnText2">{{ btnText2 }}</button>',
        '          <button class="btn primary">{{ btnText }}</button>',
        '        </div>',
        '      </div>',
        '    </div>',
        '  `',
        '};',
        'const app = createApp({});',
        "app.component('base-modal', BaseModal);",
        'app.mount("#app");',
        '<\/script>',
        propsMonitorScript(t.key),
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
            entries: MODAL_ORDER.map(function (k) { return { key: k, label: MODALS[k].label, desc: MODALS[k].desc }; }),
            propsTries: MODAL_ORDER.map(function (k) { return { key: k, label: PROPS_TRIES[k].label, desc: PROPS_TRIES[k].desc }; }),
            active: '',
            viewed: [],
            exploreReady: false,
            activeChecked: false,
            promptedTwo: false,
            tryReady: false,
            trying: '',
            tried: [],
            propsChecked: false,
            askedWhy: false,
            messages: [],
            draft: '',
            sending: false,
            previewHtml: buildPlaceholder(),
            completed: false,
            replaying: false,
            seq: 0
        });

        const workTip = computed(function () {
            if (state.completed) return '导学已完成';
            if (state.stage === 2) return '看结论';
            if (!state.exploreReady) return '先听小智介绍';
            if (state.viewed.length === 0) return '点一个业务入口开始体验';
            if (state.viewed.length < 3) return '已体验 ' + state.viewed.length + ' / 3，换个入口对比';
            if (state.askedWhy) return '看结论';
            if (state.tried.length === 0) return '用 props 试着把三种内容装进同一个外壳';
            return '特别试一下「账号登录」';
        });

        window.__guideCoachContext = function () {
            return {
                page: 'guide-p4-6',
                step: state.step,
                stage: state.stage,
                active: state.active || 'none',
                viewed: state.viewed.slice(),
                trying: state.trying || 'none',
                tried: state.tried.slice(),
                askedWhy: state.askedWhy,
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
            state.active = '';
            state.viewed = [];
            state.exploreReady = false;
            state.activeChecked = false;
            state.promptedTwo = false;
            state.tryReady = false;
            state.trying = '';
            state.tried = [];
            state.propsChecked = false;
            state.askedWhy = false;
            state.completed = false;
            state.previewHtml = buildPlaceholder();
            coachSay('同学你好，我是小智老师。前面我们把弹窗的外壳做成了组件：传一个 `title` prop，标题栏和关闭按钮都会显示，外壳只写一次。')
                .then(function () {
                    return showImage('images/guide-slot-before.svg?v=5', '今天要体验的案例：同一个系统的弹窗外壳，装着三种不同的业务内容——确认删除、账号登录、课程通知。');
                })
                .then(function () {
                    return coachSay('先看右边：三个业务入口用的是同一个弹窗外壳。你依次点一遍「删除订单」「账号登录」「课程通知」，注意看弹窗哪里没变、哪里变了。');
                })
                .then(function () {
                    state.exploreReady = true;
                    checkExplore();
                });
        }

        function openModal(key) {
            if (!state.student || state.stage !== 1 || !state.exploreReady || !MODALS[key]) return;
            state.active = key;
            state.activeChecked = false;
            state.previewHtml = buildPreview(key);
            if (window.track) window.track.action('guide_demo', state.sectionId + ':' + key);
        }

        function checkExplore() {
            if (state.stage !== 1 || !state.exploreReady) return;
            const n = state.viewed.length;
            if (n >= 2 && !state.promptedTwo) {
                state.promptedTwo = true;
                coachSay('对比一下你点过的弹窗：边框、标题栏、右上角的关闭按钮完全一样，是同一个外壳；中间的内容不一样——不只是文字不同，里面用的标签元素也不一样。再把剩下的入口也点一下。');
            }
            if (n >= 3 && !state.tryReady) {
                state.tryReady = true;
                coachSay('三个都点过了：外壳完全一样，装进去的内容各不相同。现在轮到你用已学的知识试试——只用 `props` 把数据传进这个外壳，能把三种内容都做出来吗？看右边「你来试」。');
            }
        }

        function tryProps(key) {
            if (!state.student || state.stage !== 1 || !state.tryReady || !PROPS_TRIES[key]) return;
            state.trying = key;
            state.propsChecked = false;
            state.previewHtml = buildPropsPreview(key);
            if (window.track) window.track.action('guide_try_props', state.sectionId + ':' + key);
        }

        function onDemoResult(d) {
            if (state.stage !== 1 || !state.exploreReady || d.active !== state.active || state.activeChecked) return;
            const m = MODALS[d.active];
            if (!m) return;
            if (Number(d.count) !== 1 || String(d.title || '').indexOf(m.title) === -1) {
                coachSay('预览里的弹窗没有正常渲染，稍等片刻再点一次入口试试。');
                return;
            }
            if (Number(d.contentCount) < 1) {
                coachSay('弹窗内容区是空的，等预览加载完成后再点一次入口。');
                return;
            }
            state.activeChecked = true;
            if (state.viewed.indexOf(d.active) !== -1) return;
            state.viewed.push(d.active);
            if (window.track) window.track.action('guide_view_modal', state.sectionId + ':' + d.active);
            const lines = {
                delete: '你点开了「删除订单」弹窗：标题栏和关闭按钮都在，中间是提示文字和「取消 / 删除」按钮。',
                login: '你点开了「账号登录」弹窗：外壳和刚才一样，中间换成了账号、密码两个输入框和「登录」按钮。',
                notice: '你点开了「课程通知」弹窗：外壳还是同一个，中间换成通知正文和「知道了」按钮。'
            };
            const line = lines[d.active] || '';
            if (state.viewed.length === 1) coachSay(line + '再点另一个入口，对比一下哪里一样、哪里不一样。');
            else coachSay(line);
            checkExplore();
        }

        function onPropsResult(d) {
            if (state.stage !== 1 || !state.tryReady || d.active !== state.trying || state.propsChecked) return;
            const t = PROPS_TRIES[d.active];
            if (!t) return;
            if (Number(d.count) !== 1 || String(d.title || '').indexOf(t.title) === -1) {
                coachSay('预览里的弹窗没有正常渲染，稍等片刻再点一次入口试试。');
                return;
            }
            state.propsChecked = true;
            if (state.tried.indexOf(d.active) === -1) {
                state.tried.push(d.active);
                if (window.track) window.track.action('guide_try_props_view', state.sectionId + ':' + d.active);
            }
            if (state.askedWhy) return;
            if (d.active === 'login') {
                if (Number(d.inputs) > 0) {
                    coachSay('咦，输入框出现了？刷新页面，再用 props 试一次「账号登录」，看看输入框还会不会出现。');
                    return;
                }
                state.askedWhy = true;
                coachSay('看预览：「账号登录」的标题、正文和「登录」按钮都出来了，但账号、密码两个输入框没有出来——你传给 `text` 的「请输入账号和密码」只是文字。')
                    .then(function () {
                        return coachSay('你传给 `props` 的 `title`、`text`、`btnText` 全是**数据**；而账号登录弹窗里面要的是 `<label>` 标签和 `<input>` 输入框这些**标签元素**。');
                    })
                    .then(function () {
                        askWhy();
                    });
                return;
            }
            coachSay('「' + t.label + '」看起来用 props 做出来了：它需要的内容正好是一段文字 + 按钮，文字和按钮文字都能当数据传。再点「账号登录」，看看 props 还能不能做出来。');
        }

        function askWhy() {
            chain = chain.then(function () {
                return pushAsk('和之前做过的运单卡片比一比：为什么 props 做不出账号登录弹窗？', [
                    '账号登录弹窗里的输入框、标签元素本身就不同——props 只能传数据，传不了一整块标签结构',
                    '只是 props 名字起得不对，把 text 改成 inputs 就能变出输入框',
                    '只是少了 CSS 样式，样式补上输入框就出来了'
                ], function (i) {
                    if (i !== 0) {
                        const last = state.messages[state.messages.length - 1];
                        if (last && last.kind === 'ask') { last.answered = false; last.picked = -1; }
                        if (i === 1) {
                            coachSay('你刚才传的 `text` 值是「请输入账号和密码」这几个字，它只能是文字。就算改名叫 `inputs`，传进去的还是字符串，`<input>`、`<label>` 这些标签不会自己冒出来。再想想：props 传的是数据，还是标签？');
                        } else {
                            coachSay('样式只管好不好看。预览里连输入框这个标签都没有，补样式也变不出来。再想想：props 传进去的是数据，还是标签？');
                        }
                        return;
                    }
                    concludeWhy();
                });
            });
        }

        function concludeWhy() {
            coachSay('对。之前做运单卡片、运单列表的时候，子组件的**模板是同一套**——标题、单号、状态这些标签都写好了，只是 `props` 传进去的运单号、收件人、状态这些**数据不同**。')
                .then(function () {
                    return coachSay('这次不一样：三个弹窗的**模板里有部分页面元素本身就不同**——一个要放提示段落 + 两个按钮，一个要放两个输入框 + 按钮，一个要放正文 + 按钮。`props` 只能传数据，传不了一整块标签结构。');
                })
                .then(function () {
                    return coachSay('所以弹窗外壳要在内容区留一个**空位**：边框、标题栏、关闭按钮这些固定的外壳照旧只写一次，空位里放什么标签，由使用弹窗的业务自己填。点「下一步」，看看这个空位怎么留。');
                })
                .then(function () {
                    state.messages.push({ id: ++state.seq, role: 'coach', kind: 'next', used: false });
                    scrollBottom();
                });
        }

        function startStage2() {
            state.stage = 2;
            state.step = 2;
            showImage('images/guide-slot-after.svg?v=5', '思路图：弹窗组件把标题栏和关闭按钮固定好，在内容区留一个空位；三种业务弹窗各自把内容填进这个空位。')
                .then(function () {
                    return coachSay('看这张图：弹窗组件只在标题栏下面留一个空位，至于空位里放「提示文字 + 两个按钮」、还是「输入框 + 登录按钮」、还是「通知正文 + 知道了按钮」，由使用弹窗的业务自己决定。');
                })
                .then(function () {
                    return coachSay('再对照一次：之前运单卡片是「模板相同、只是 props 数据不同」；这次是「模板里有部分标签元素不同」——`props` 只能传数据，管不了标签结构。');
                })
                .then(function () {
                    return coachSay('这个空位就叫**插槽**。`props` 负责传数据（比如标题），插槽负责把一整块标签内容交给使用方填；外壳只写一次，内容区留给使用方。');
                })
                .then(function () {
                    return coachSay('真实的组件库也是这么做的：弹窗、卡片、表格都留了插槽，比如 `el-dialog`、`el-card`、`el-table`；表格还会把每一行的数据交给使用方，由使用方决定这一行显示「继续学习」还是「已完成」。具体写法下一节助学一步一步讲。导学到这里完成。');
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
            coachSay('导学完成！记住一句话：props 只能传数据，插槽放的是整块标签内容；外壳只写一次，内容区留给使用方填。', { fast: true });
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
            else if (d.type === 'slot-props-result') onPropsResult(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            workTip: workTip,
            openModal: openModal,
            tryProps: tryProps,
            pick: pick,
            next: next,
            ask: ask,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
