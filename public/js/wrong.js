/* 助学 · 个人巩固题库：错题沉淀、自主加入、连续答对出库、再错自动回流 */
const { createApp, reactive, computed } = window.Vue;

const LETTERS = ['A', 'B', 'C', 'D'];

function readStudent() {
    try {
        return JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) {
        return null;
    }
}

async function getJSON(url) {
    const res = await fetch(url);
    let data = {};
    try {
        data = await res.json();
    } catch (e) {
        data = { ok: false, message: '服务返回异常（' + res.status + '）' };
    }
    return data;
}

async function postJSON(url, body) {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
    });
    let data = {};
    try {
        data = await res.json();
    } catch (e) {
        data = { ok: false, message: '服务返回异常（' + res.status + '）' };
    }
    return data;
}

createApp({
    setup() {
        const params = new URLSearchParams(location.search);

        const state = reactive({
            student: readStudent(),
            loading: false,
            busy: false,
            errorText: '',
            view: 'list',
            tab: 'active',
            sectionFilter: params.get('section') || 'all',
            fromSection: params.get('section') || '',
            target: 2,
            counts: { active: 0, removed: 0, sections: 0, manual: 0 },
            sections: [],
            activeItems: [],
            removedItems: [],
            letters: LETTERS,

            // 练习态
            practiceId: '',
            questions: [],
            index: 0,
            total: 0,
            answered: false,
            chosen: -1,
            correct: false,
            correctIndex: -1,
            explain: '',
            streak: 0,
            rightCount: 0,
            removedCount: 0,

            modal: { show: false, id: 0, stem: '' },

            // AI 同类题（不计分）：sim.id 为空表示还没生成过
            sim: {
                loading: false, busy: false, error: '',
                id: '', stem: '', options: [],
                answered: false, chosen: -1, correct: false, correctIndex: -1, explain: ''
            }
        });

        const visibleItems = computed(function () {
            const list = state.tab === 'removed' ? state.removedItems : state.activeItems;
            if (state.sectionFilter === 'all') return list;
            return list.filter(function (it) { return it.sectionId === state.sectionFilter; });
        });

        const current = computed(function () {
            return state.questions[state.index] || null;
        });

        const practiceCount = computed(function () {
            if (state.sectionFilter === 'all') return Math.min(state.counts.active, 20);
            const sec = state.sections.find(function (s) { return s.sectionId === state.sectionFilter; });
            return Math.min(sec ? sec.count : 0, 20);
        });

        async function loadList() {
            if (!state.student) return;
            state.loading = true;
            const res = await getJSON('/api/wrong/list?studentId=' + state.student.id);
            state.loading = false;
            if (!res.ok) {
                state.errorText = res.message || '巩固题库加载失败';
                return;
            }
            state.errorText = '';
            state.target = res.target || 2;
            state.counts = res.counts || { active: 0, removed: 0, sections: 0, manual: 0 };
            state.sections = res.sections || [];
            state.activeItems = res.active || [];
            state.removedItems = res.removed || [];

            // 从测评页带过来的小节筛选，若该小节已无错题则回到全部
            if (state.sectionFilter !== 'all' &&
                !state.sections.some(function (s) { return s.sectionId === state.sectionFilter; })) {
                state.sectionFilter = 'all';
            }
        }

        function switchTab(tab) {
            state.tab = tab;
        }

        async function startPractice() {
            if (!state.student || state.busy) return;
            state.busy = true;
            const res = await postJSON('/api/wrong/practice/start', {
                studentId: state.student.id,
                sectionId: state.sectionFilter
            });
            state.busy = false;
            if (!res.ok) {
                state.errorText = res.message || '练习启动失败，请稍后重试';
                return;
            }
            if (!res.total) {
                state.errorText = '当前筛选下没有待巩固的题目';
                return;
            }
            state.errorText = '';
            state.practiceId = res.practiceId;
            state.target = res.target || 2;
            state.questions = res.questions;
            state.total = res.total;
            state.index = 0;
            state.rightCount = 0;
            state.removedCount = 0;
            resetQuestion();
            state.view = 'practice';
        }

        function resetQuestion() {
            state.answered = false;
            state.chosen = -1;
            state.correct = false;
            state.correctIndex = -1;
            state.explain = '';
            state.streak = 0;
            resetSimilar();
        }

        function resetSimilar() {
            state.sim = {
                loading: false, busy: false, error: '',
                id: '', stem: '', options: [],
                answered: false, chosen: -1, correct: false, correctIndex: -1, explain: ''
            };
        }

        /* AI 同类题：生成时后端只下发题干和选项文本，正确答案留在服务端，作答后才返回对错与解析 */
        async function genSimilar() {
            if (!state.student || state.sim.loading || state.sim.busy) return;
            const q = current.value;
            if (!q) return;
            state.sim.loading = true;
            state.sim.error = '';
            const res = await postJSON('/api/wrong/similar', {
                studentId: state.student.id,
                wrongId: q.wrongId
            });
            state.sim.loading = false;
            if (!res.ok) {
                state.sim.error = res.message || 'AI 出题失败，请稍后再试';
                return;
            }
            state.sim.id = res.simId;
            state.sim.stem = res.stem;
            state.sim.options = res.options;
            state.sim.answered = false;
            state.sim.chosen = -1;
            state.sim.correct = false;
            state.sim.correctIndex = -1;
            state.sim.explain = '';
        }

        async function answerSimilar(i) {
            if (!state.sim.id || state.sim.answered || state.sim.busy) return;
            state.sim.busy = true;
            const res = await postJSON('/api/wrong/similar/answer', {
                studentId: state.student.id,
                simId: state.sim.id,
                choice: i
            });
            state.sim.busy = false;
            if (!res.ok) {
                state.sim.error = res.message || '提交失败，请重新生成一道';
                state.sim.id = '';
                return;
            }
            state.sim.chosen = i;
            state.sim.answered = true;
            state.sim.correct = !!res.correct;
            state.sim.correctIndex = res.correctIndex;
            state.sim.explain = res.explain || '';
            // 同类题不计分：不更新连对计数、不累加错次、答错也不触发回流
        }

        function simOptClass(i) {
            if (!state.sim.answered) return '';
            if (i === state.sim.correctIndex) return 'right';
            if (i === state.sim.chosen) return 'wrong';
            return 'dim';
        }

        function optClass(i) {
            if (!state.answered) return '';
            if (i === state.correctIndex) return 'right';
            if (i === state.chosen) return 'wrong';
            return 'dim';
        }

        async function answer(i) {
            if (!current.value || state.answered || state.busy) return;
            state.busy = true;
            const q = current.value;
            const res = await postJSON('/api/wrong/practice/answer', {
                practiceId: state.practiceId,
                qid: q.qid,
                choice: i
            });
            state.busy = false;
            if (!res.ok) {
                state.errorText = res.message || '提交失败，请重新开始练习';
                return;
            }

            state.chosen = i;
            state.answered = true;
            state.correct = !!res.correct;
            state.correctIndex = res.correctIndex;
            state.explain = res.explain || '';
            state.streak = res.streak || 0;
            if (res.correct) state.rightCount++;

            if (res.readyToRemove) {
                state.modal = { show: true, id: res.wrongId, stem: q.stem };
            }
        }

        async function removeFromBank() {
            if (state.busy) return;
            state.busy = true;
            const res = await postJSON('/api/wrong/remove', {
                studentId: state.student.id,
                ids: [state.modal.id],
                action: 'remove'
            });
            state.busy = false;
            if (res.ok) state.removedCount++;
            state.modal = { show: false, id: 0, stem: '' };
        }

        async function keepInBank() {
            if (state.busy) return;
            state.busy = true;
            await postJSON('/api/wrong/remove', {
                studentId: state.student.id,
                ids: [state.modal.id],
                action: 'keep'
            });
            state.busy = false;
            state.streak = 0;
            state.modal = { show: false, id: 0, stem: '' };
        }

        function next() {
            if (state.busy) return;
            if (state.index + 1 < state.total) {
                state.index++;
                resetQuestion();
                return;
            }
            state.view = 'done';
            loadList();
        }

        function exitPractice() {
            state.view = 'list';
            resetQuestion();
            loadList();
        }

        function backToList() {
            state.view = 'list';
            loadList();
        }

        function goLogin() { location.href = 'index.html'; }

        if (state.student) loadList();

        /* 悬浮球上下文：告诉小V学生当前在巩固题库做什么 */
        window.__wrongCoachContext = function () {
            const ctx = {
                page: 'wrong',
                view: state.view,
                tab: state.tab,
                sectionFilter: state.sectionFilter,
                counts: state.counts
            };
            if (state.view === 'practice' && current.value) {
                const q = current.value;
                ctx.practicing = {
                    topicName: q.topicName || '',
                    stem: String(q.stem || '').slice(0, 120),
                    answered: state.answered
                };
                if (state.sim && state.sim.stem) {
                    ctx.similarQuestion = { stem: String(state.sim.stem).slice(0, 120), answered: state.sim.answered };
                }
            }
            return ctx;
        };

        return Object.assign(state, {
            visibleItems: visibleItems,
            current: current,
            practiceCount: practiceCount,
            switchTab: switchTab,
            startPractice: startPractice,
            optClass: optClass,
            answer: answer,
            next: next,
            removeFromBank: removeFromBank,
            keepInBank: keepInBank,
            exitPractice: exitPractice,
            backToList: backToList,
            goLogin: goLogin,
            genSimilar: genSimilar,
            answerSimilar: answerSimilar,
            simOptClass: simOptClass
        });
    }
}).mount('#app');
