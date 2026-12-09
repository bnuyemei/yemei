/* 思政小课堂 · 计算属性：每层若干套素材，每套 = 真实事件 → 情境故事 → 3 道题 */
const { createApp, reactive, computed } = window.Vue;

const LETTERS = ['A', 'B', 'C', 'D'];

function readStudent() {
    try {
        return JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) {
        return null;
    }
}

function esc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

async function postJSON(url, body) {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
    });
    try {
        return await res.json();
    } catch (e) {
        return { ok: false, message: '服务返回异常（' + res.status + '）' };
    }
}

createApp({
    setup() {
        const params = new URLSearchParams(location.search);
        const sectionId = params.get('section') || 'p3-1';

        const state = reactive({
            student: readStudent(),
            sectionId: sectionId,
            title: '计算属性',
            quote: '',
            layers: [],
            layer: '',
            unitIndex: {},
            step: 0,
            chosen: {},
            results: {},
            texts: {},
            submitting: false,
            submitMessage: '',
            generating: false,
            genHint: '',
            genNote: '',
            errorText: ''
        });

        // 当前层面
        const current = computed(function () {
            return state.layers.find(function (l) { return l.key === state.layer; }) || null;
        });

        // 当前那一套素材
        const currentUnit = computed(function () {
            if (!current.value) return null;
            const units = current.value.units || [];
            const i = state.unitIndex[state.layer] || 0;
            return units[i] || null;
        });

        const unitIndex = computed(function () {
            return state.unitIndex[state.layer] || 0;
        });

        const hasReal = computed(function () {
            return !!(currentUnit.value && currentUnit.value.real);
        });

        // 按空行/换行拆段，供逐段首行缩进
        function paragraphsOf(text) {
            return String(text == null ? '' : text)
                .split(/\n+/)
                .map(function (x) { return x.trim(); })
                .filter(function (x) { return x.length > 0; });
        }

        // 主观题题干：首行或换行处的「① xxx：」小标题加粗，其余保持常规字重
        function textStemHtml(text) {
            return String(text == null ? '' : text)
                .split('\n')
                .map(function (line) {
                    var safe = esc(line);
                    return safe.replace(/^((?:①|②|③|④|⑤)\s*[^：:]{2,12}[：:])/, function (m0) {
                        return '<b class="eth-stem-label">' + m0 + '</b>';
                    });
                })
                .join('<br>');
        }

        // 转义后把引号里的重点词（≤12 字）标成高亮
        function richHtml(text) {
            var s = String(text == null ? '' : text);
            var re = /“([^”]{1,12})”|"([^"]{1,12})"/g;
            var out = '';
            var last = 0;
            var m;
            while ((m = re.exec(s))) {
                out += esc(s.slice(last, m.index));
                out += '<b class="eth-key">' + esc(m[0]) + '</b>';
                last = re.lastIndex;
            }
            out += esc(s.slice(last));
            return out;
        }

        function unitKey() {
            return currentUnit.value ? currentUnit.value.id : '';
        }

        // 整道题组（含主观题情境块），用于按顺序渲染
        function quizAll() {
            return (currentUnit.value && currentUnit.value.quiz) || [];
        }

        // 需要作答的题目（客观题 + 主观小题），情境块不参与作答
        function questionsOf() {
            return quizAll().filter(function (q) { return q && q.type !== 'intro'; });
        }

        // 题号：跳过情境块，从 1 连续编号
        function qNumber(q) {
            return questionsOf().indexOf(q) + 1;
        }

        function chosenMap() {
            const k = unitKey();
            if (!state.chosen[k]) state.chosen[k] = {};
            return state.chosen[k];
        }

        function textMap() {
            const k = unitKey();
            if (!state.texts[k]) state.texts[k] = {};
            return state.texts[k];
        }

        function textOf(q) {
            return textMap()[q.id] || '';
        }

        function setTextAnswer(q, val) {
            if (resultOf()) return;
            textMap()[q.id] = String(val || '').slice(0, 500);
        }

        function resultOf() {
            return state.results[unitKey()] || null;
        }

        function questionResult(q) {
            const r = resultOf();
            if (!r) return null;
            return (r.results || []).find(function (x) { return x.qid === q.id; }) || null;
        }

        function subResult(q) {
            const r = resultOf();
            if (!r) return null;
            return (r.textResults || []).find(function (x) { return x.qid === q.id; }) || null;
        }

        function chosenOf(q) {
            const m = chosenMap();
            return m[q.id] === undefined ? -1 : m[q.id];
        }

        function answerIndexOf(q) {
            const r = questionResult(q);
            return r ? r.correctIndex : -1;
        }

        function isCorrect(q) {
            const r = questionResult(q);
            return !!(r && r.correct);
        }

        function resultExplain(q) {
            const r = questionResult(q);
            return r ? r.explain : '';
        }

        function optClass(q, i) {
            const r = questionResult(q);
            const chosen = chosenOf(q);
            if (!r) return chosen === i ? 'picked' : '';
            if (i === r.correctIndex) return 'right';
            if (i === chosen) return 'wrong';
            return 'dim';
        }

        function allAnswered() {
            const qs = questionsOf();
            const m = chosenMap();
            return qs.length > 0 && qs.every(function (q) {
                if (q.type === 'text') return textOf(q).trim().length > 0;
                return m[q.id] !== undefined;
            });
        }

        function resetUnitState() {
            state.step = hasReal.value ? 0 : 1;
        }

        async function load() {
            state.errorText = '';
            if (!state.student) return;
            try {
                const res = await fetch('/api/ethics/status?studentId=' + state.student.id + '&sectionId=' + sectionId);
                const r = await res.json();
                if (!r.ok) {
                    state.errorText = r.message || '思政内容加载失败';
                    return;
                }
                state.title = r.title || state.title;
                state.quote = r.quote || '';
                state.layers = r.layers || [];
                if (!state.layer || !state.layers.some(function (l) { return l.key === state.layer; })) {
                    state.layer = state.layers.length ? state.layers[0].key : '';
                }
                if (!state.unitIndex[state.layer]) state.unitIndex[state.layer] = 0;
                resetUnitState();
            } catch (e) {
                state.errorText = '网络异常，暂时加载不到思政内容';
            }
        }

        function selectLayer(layerKey) {
            state.layer = layerKey;
            state.generating = false;
            state.genHint = '';
            state.genNote = '';
            if (!state.unitIndex[layerKey]) state.unitIndex[layerKey] = 0;
            resetUnitState();
        }

        function flashNote(text, ms) {
            state.genNote = text;
            setTimeout(function () {
                if (state.genNote === text) state.genNote = '';
            }, ms);
        }

        // 模拟 AI 生成：动画在前端，内容由后端从教师已审核素材库里随机抽取
        async function generateStory() {
            if (state.generating || !current.value) return;
            const targetLayer = state.layer;
            const hints = [
                '正在检索已审核素材库…',
                '正在匹配教学任务与思政元素…',
                '正在校验素材来源…',
                '正在组织情境故事…',
                '正在生成闯关题目…'
            ];
            let hi = 0;
            state.generating = true;
            state.genNote = '';
            state.genHint = hints[0];
            const hintTimer = setInterval(function () {
                hi = (hi + 1) % hints.length;
                state.genHint = hints[hi];
            }, 420);
            const started = Date.now();
            try {
                const res = await fetch('/api/ethics/generate?studentId=' + state.student.id +
                    '&sectionId=' + sectionId +
                    '&layer=' + encodeURIComponent(targetLayer) +
                    '&exclude=' + encodeURIComponent(unitKey()));
                const r = await res.json();
                // 至少让生成动画完整播放一次，避免一闪而过
                await new Promise(function (ok) { setTimeout(ok, Math.max(0, 1200 - (Date.now() - started))); });
                if (state.layer !== targetLayer) return;
                if (!r.ok || !r.unit) {
                    flashNote(r.message || '暂时生成不了新故事', 3000);
                    return;
                }
                const l = current.value;
                if (!l) return;
                const idx = state.unitIndex[state.layer] || 0;
                l.units[idx] = r.unit;
                resetUnitState();
                flashNote(r.reused ? '素材库暂时只有这一篇，已重新呈现' : '新故事已生成', r.reused ? 3500 : 2000);
            } catch (e) {
                flashNote('网络异常，生成故事失败，请稍后再试', 3000);
            } finally {
                clearInterval(hintTimer);
                if (state.layer === targetLayer) {
                    state.genHint = '';
                    state.generating = false;
                }
            }
        }

        function selectUnit(i) {
            if (!current.value) return;
            const total = (current.value.units || []).length;
            if (i < 0 || i >= total) return;
            state.unitIndex[state.layer] = i;
            resetUnitState();
        }

        function nextStep() {
            if (state.step < 2) state.step += 1;
        }

        function prevStep() {
            if (state.step > (hasReal.value ? 0 : 1)) state.step -= 1;
        }

        function goStep(s) {
            if (s === 0 && !hasReal.value) return;
            if (s < 0 || s > 2) return;
            state.step = s;
        }

        function choose(q, choice) {
            if (resultOf()) return;
            chosenMap()[q.id] = choice;
        }

        async function submit() {
            if (state.submitting || !allAnswered()) return;
            state.submitting = true;
            state.submitMessage = '正在评阅，主观题由 AI 初评，请稍候…';
            try {
                const qs = questionsOf();
                const m = chosenMap();
                const answers = qs.map(function (q) {
                    if (q.type === 'text') return { qid: q.id, text: textOf(q) };
                    return { qid: q.id, choice: m[q.id] === undefined ? -1 : m[q.id] };
                });
                const r = await postJSON('/api/ethics/submit', {
                    studentId: state.student.id,
                    sectionId: sectionId,
                    layer: state.layer,
                    unitId: unitKey(),
                    answers: answers
                });
                if (r.ok) {
                    state.submitMessage = '';
                    state.results[unitKey()] = r;
                    const l = state.layers.find(function (x) { return x.key === state.layer; });
                    if (l) {
                        l.best = Math.max(l.best || 0, r.score);
                        l.count = (l.count || 0) + 1;
                    }
                } else {
                    state.submitMessage = r.message || '提交失败，请稍后再试';
                }
            } catch (e) {
                state.submitMessage = '网络异常，提交失败';
            } finally {
                state.submitting = false;
            }
        }

        function retry() {
            delete state.results[unitKey()];
            state.chosen[unitKey()] = {};
            state.texts[unitKey()] = {};
        }

        function goCourse() {
            location.href = 'course.html';
        }

        function goLogin() {
            location.href = 'index.html';
        }

        // 页面助手（小智老师）读取的上下文：只放学生此刻在页面上看得到的内容
        function buildCoachContext() {
            const unit = currentUnit.value;
            const layer = current.value;
            const r = resultOf();
            const qs = questionsOf();
            const m = chosenMap();
            const stepName = state.step === 0 ? '读真实故事' : (state.step === 1 ? '读情境故事' : '回答问题');

            const ctx = {
                sectionId: sectionId,
                sectionTitle: state.title,
                step: stepName,
                layer: layer ? { key: layer.key, name: layer.name, point: layer.point, value: layer.value } : null,
                submitted: !!r,
                totalQuestions: qs.length,
                answeredCount: qs.filter(function (q) {
                    return q.type === 'text' ? textOf(q).trim().length > 0 : m[q.id] !== undefined;
                }).length
            };

            if (unit) {
                ctx.materialTitle = unit.title || '';
                ctx.realStory = {
                    title: (unit.real && unit.real.title) || '',
                    sourceOrg: (unit.real && unit.real.source && unit.real.source.org) || '',
                    sourceTitle: (unit.real && unit.real.source && unit.real.source.title) || '',
                    sourceDate: (unit.real && unit.real.source && unit.real.source.date) || '',
                    body: String((unit.real && unit.real.body) || '').slice(0, 700)
                };
                ctx.situationStory = {
                    title: (unit.story && unit.story.title) || '',
                    body: String((unit.story && unit.story.body) || '').slice(0, 600)
                };
                ctx.questions = qs.map(function (q, i) {
                    const item = { no: i + 1, type: q.type === 'text' ? '主观题' : '客观题', stem: String(q.stem || '').slice(0, 240), points: q.points };
                    if (Array.isArray(q.options)) item.options = q.options;
                    if (q.type === 'text') item.studentText = textOf(q).slice(0, 200);
                    else item.studentChoice = m[q.id] === undefined ? '未选' : LETTERS[m[q.id]];
                    return item;
                });
            }

            // 已提交：把页面上已经展示给学生的解析也带上，方便他问「为什么错」
            if (r) {
                ctx.score = r.score;
                ctx.objectiveScore = r.objectiveScore;
                ctx.subjectiveScore = r.subjectiveScore;
                ctx.subjectiveTotal = r.subjectiveTotal;
                ctx.gradeComment = r.gradeComment || '';
                ctx.objectiveResults = (r.results || []).map(function (x) {
                    return { qid: x.qid, correct: !!x.correct, correctAnswer: LETTERS[x.correctIndex], explain: String(x.explain || '').slice(0, 160) };
                });
                ctx.subjectiveResults = (r.textResults || []).map(function (x) {
                    return { qid: x.qid, score: x.score, maxPoints: x.maxPoints, comment: String(x.comment || '').slice(0, 160) };
                });
            }
            return ctx;
        }
        window.__ethCoachContext = buildCoachContext;

        load();

        return {
            state,
            current,
            currentUnit,
            unitIndex,
            hasReal,
            letters: LETTERS,
            paragraphsOf,
            richHtml,
            textStemHtml,
            quizAll,
            qNumber,
            questionsOf,
            resultOf,
            questionResult,
            subResult,
            chosenOf,
            textOf,
            setTextAnswer,
            answerIndexOf,
            isCorrect,
            resultExplain,
            optClass,
            allAnswered,
            selectLayer,
            selectUnit,
            generateStory,
            nextStep,
            prevStep,
            goStep,
            choose,
            submit,
            retry,
            goCourse,
            goLogin,
            load,
            layer: computed(function () { return state.layer; }),
            submitting: computed(function () { return state.submitting; }),
            submitMessage: computed(function () { return state.submitMessage; }),
            generating: computed(function () { return state.generating; }),
            genHint: computed(function () { return state.genHint; }),
            genNote: computed(function () { return state.genNote; }),
            errorText: computed(function () { return state.errorText; }),
            quote: computed(function () { return state.quote; }),
            student: computed(function () { return state.student; }),
            layers: computed(function () { return state.layers; }),
            step: computed(function () { return state.step; })
        };
    }
}).mount('#app');
