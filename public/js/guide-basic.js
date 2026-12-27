/* ==================== 导学 · Vue 基础语法（通用引擎） ====================
 * 项目一 / 项目二共用本页：按 ?section= 读取 window.GUIDE_BASIC 里的场景配置，
 * 左侧小智按「段落制」推进讲解，右侧代码卡留空 + 运行预览 + 探针动态反馈。
 * 场景数据在 js/guide-basic-data.js，本文件只负责交互逻辑。
 */
import './guide-basic-data.js';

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

/* 把代码行里的 [[n]] 标记拆成「文字 / 空」两种片段 */
function parseLine(line) {
    const parts = String(line == null ? '' : line).split(/\[\[(\d+)\]\]/);
    const tokens = [];
    for (let i = 0; i < parts.length; i++) {
        if (i % 2 === 0) {
            if (parts[i] !== '') tokens.push({ type: 'text', text: parts[i] });
        } else {
            tokens.push({ type: 'hole', index: Number(parts[i]) });
        }
    }
    return tokens;
}

const qs = new URLSearchParams(location.search);
const sectionId = qs.get('section') || 'p1-1';
const cfg = (window.GUIDE_BASIC && window.GUIDE_BASIC[sectionId]) || window.GUIDE_BASIC['p1-1'];

/* 悬浮球：本页配置在 page-coach.js 执行前先放进 window.PAGE_COACH */
window.PAGE_COACH = {
    key: 'guide-' + sectionId,
    freeChat: true,
    trackScene: 'guide',
    placeholder: '问这一页怎么学，按回车发送',
    footNote: '自由提问 · 每天 40 次 · 小智能看到你进行到哪一步',
    getContext: function () {
        try { return window.__guideCoachContext ? window.__guideCoachContext() : null; } catch (e) { return null; }
    },
    hintTitle: '小智老师提示',
    hint: cfg.coachHint || '这一页是导学体验：先看效果图，再跟着小智动手填空、运行预览。',
    fabSub: '点我问导学怎么用',
    greeting: cfg.coachGreeting || '我是小智老师。先看右边的案例和效果图，跟着步骤填空，运行看看结果。',
    chips: cfg.chips || []
};

document.title = '导学 · ' + cfg.title;

createApp({
    setup() {
        const chatBody = ref(null);

        const state = reactive({
            student: readStudent(),
            sectionId: sectionId,
            title: cfg.title,
            subtitle: cfg.subtitle || '',
            codeTitle: cfg.codeTitle || 'index.html',
            chatPlaceholder: cfg.chatPlaceholder || '有疑问随时问，例如：这个空怎么填？',
            messages: [],
            draft: '',
            sending: false,
            holes: [],
            previewHtml: '',
            awaiting: false,
            running: false,
            passed: false,
            completed: false,
            actNo: 1,
            seq: 0
        });

        const holeDefs = cfg.holes || [];
        function initHoles() {
            const arr = [];
            for (let i = 0; i < holeDefs.length; i++) {
                arr.push(holeDefs[i].def || '');
            }
            state.holes = arr;
        }
        initHoles();

        const codeLines = (cfg.codeLines || []).map(function (line) {
            return { tokens: parseLine(line) };
        });

        function holeDef(i) {
            return holeDefs[i] || { placeholder: '', width: '260px' };
        }

        /* ---------- 讲解计划：每一幕先发效果图，再按段落推进 ---------- */
        const plan = [];
        const acts = cfg.acts || [];
        acts.forEach(function (act) {
            if (act.image) {
                plan.push({ kind: 'image', step: act.step, src: act.image, caption: act.caption || '' });
            }
            (act.paragraphs || []).forEach(function (lines) {
                plan.push({ kind: 'text', step: act.step, lines: lines });
            });
        });
        let cursor = 0;

        const pending = computed(function () {
            return Math.max(0, plan.length - cursor);
        });

        const totalActs = acts.length || 1;
        const actNo = computed(function () { return state.actNo; });

        const workTip = computed(function () {
            if (state.completed) return '导学已完成';
            if (state.running) return '看预览里的运行结果';
            if (state.previewHtml) return '看反馈，对就继续，错就再改';
            let filled = 0;
            for (let i = 0; i < state.holes.length; i++) {
                if (String(state.holes[i] || '').trim() !== '') filled++;
            }
            if (filled === state.holes.length && state.holes.length > 0) return '点「运行预览」看结果';
            return '边听小智讲，边把空填上';
        });

        function scrollBottom() {
            nextTick(function () {
                if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight;
            });
        }

        function pushMsg(m) {
            state.messages.push(m);
            scrollBottom();
        }

        function coachReply(text) {
            if (window.track) window.track.dialogue('guide', 'feedback', state.sectionId);
            pushMsg({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(String(text == null ? '' : text)) });
        }

        function reveal(item) {
            if (!item) return;
            state.actNo = item.step || state.actNo;
            if (window.track) window.track.dialogue('guide', 'preset', state.sectionId);
            if (item.kind === 'image') {
                pushMsg({ id: ++state.seq, role: 'coach', kind: 'image', src: item.src, caption: item.caption ? fmt(item.caption) : '' });
            } else {
                pushMsg({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt((item.lines || []).join('\n')) });
            }
        }

        function playNext() {
            if (!state.student) return;
            if (cursor >= plan.length) {
                if (!state.completed) coachReply('讲解都看完了。现在到右边把空填完，点「运行预览」检查结果。');
                return;
            }
            const item = plan[cursor];
            cursor++;
            reveal(item);
        }

        function startup() {
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            /* 页面一进来就自动展示效果图（放在第 3 个气泡位置）和第一段讲解，不需要点按钮 */
            pushMsg({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(cfg.coachGreeting || '我是小智老师，今天我们一起完成这一页的导学。') });
            pushMsg({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(cfg.leadIn || '先看这一页的效果图，再跟着我一步步动手。') });
            if (cursor < plan.length) {
                const first = plan[cursor];
                cursor++;
                reveal(first);
            }
            if (cursor < plan.length) {
                const second = plan[cursor];
                cursor++;
                reveal(second);
            }
            if (state.completed) {
                coachReply('这一页已经完成过。想再练一遍的话，先点「清空重填」，再把空填好运行。');
            }
        }

        function finishPass(lines) {
            state.passed = true;
            state.completed = true;
            localStorage.setItem(guideDoneKey(state.sectionId), 'done');
            if (window.track) window.track.action('guide_done', state.sectionId);
            const texts = (lines && lines.length) ? lines : (cfg.passLines || ['全部对了，导学完成！']);
            for (let i = 0; i < texts.length; i++) coachReply(texts[i]);
        }

        function run() {
            if (!state.student || state.running) return;
            for (let i = 0; i < state.holes.length; i++) {
                if (String(state.holes[i] || '').trim() === '') {
                    coachReply('空' + (i + 1) + ' 还没填。' + (holeDef(i).tip || '看代码注释提示，填好再运行。'));
                    return;
                }
            }
            let html = '';
            try {
                html = cfg.buildPreview(state.holes.slice());
            } catch (e) {
                coachReply('预览没生成出来：' + (e && e.message ? e.message : e));
                return;
            }
            if (window.track) window.track.action('run_preview', state.sectionId);
            state.running = true;
            state.awaiting = true;
            state.previewHtml = '<!-- run:' + Date.now() + ' -->\n' + html;
            setTimeout(function () {
                if (state.awaiting) {
                    state.awaiting = false;
                    state.running = false;
                    coachReply('预览好像没有回应，检查一下填空里有没有写坏的符号，再点「运行预览」试一次。');
                }
            }, 2600);
        }

        function handleResult(d) {
            if (!state.awaiting) return;
            state.awaiting = false;
            state.running = false;
            if (!d.ok) {
                coachReply('预览运行出错：' + (d.error || '未知错误') + '\n先检查填空里的引号、括号有没有配对，改完再运行。');
                return;
            }
            let res = { pass: false, lines: [] };
            try {
                res = cfg.judge(d.data || {}, state.holes) || res;
            } catch (e) {
                coachReply('结果判断出错了：' + (e && e.message ? e.message : e));
                return;
            }
            if (res.pass) {
                state.running = false;
                if (state.passed) {
                    coachReply((res.lines || ['全部通过，保持住。']).join('\n'));
                } else {
                    finishPass(res.lines);
                }
            } else {
                const lines = res.lines && res.lines.length ? res.lines : ['结果还不太对，对照代码注释再检查一下填空。'];
                coachReply(lines.join('\n'));
            }
        }

        function resetHoles() {
            initHoles();
            state.previewHtml = '';
            state.running = false;
            state.awaiting = false;
            coachReply('空已清空（保留第一个样板）。重新填好，再点「运行预览」。');
        }

        async function ask() {
            const text = state.draft.trim();
            if (!text || !state.student || state.sending) return;
            state.draft = '';
            pushMsg({ id: ++state.seq, role: 'student', kind: 'text', html: esc(text) });
            state.sending = true;
            let reply = '我这边有点卡住了，你再问一次试试。';
            try {
                const res = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        studentId: state.student.id,
                        stage: 'guide',
                        sectionId: state.sectionId,
                        step: state.actNo,
                        message: text
                    })
                });
                const r = await res.json();
                if (r && r.ok) reply = r.reply;
            } catch (e) {
                reply = '网络好像断了一下，你稍后再问一次。';
            }
            state.sending = false;
            coachReply(reply);
        }

        function goLogin() { location.href = '/'; }

        window.__guideCoachContext = function () {
            return {
                page: 'guide-' + state.sectionId,
                step: state.actNo,
                holes: state.holes,
                passed: state.passed,
                completed: state.completed
            };
        };

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'gb-result') handleResult(d);
        });

        state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
        if (state.completed) state.passed = true;

        startup();

        return Object.assign(state, {
            chatBody: chatBody,
            codeLines: codeLines,
            holeDefs: holeDefs,
            holeDef: holeDef,
            pending: pending,
            totalActs: totalActs,
            workTip: workTip,
            playNext: playNext,
            run: run,
            resetHoles: resetHoles,
            ask: ask,
            goLogin: goLogin
        });
    }
}).mount('#app');
