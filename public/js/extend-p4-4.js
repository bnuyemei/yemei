/* 拓学 p4-4 实战检验：在线编辑 + 行为层整页直跑 + 提交服务端做写法源码检查 */
import hljs from 'highlight.js/lib/core';
import xmlLang from 'highlight.js/lib/languages/xml';
import javascriptLang from 'highlight.js/lib/languages/javascript';
import cssLang from 'highlight.js/lib/languages/css';
hljs.registerLanguage('xml', xmlLang);
hljs.registerLanguage('javascript', javascriptLang);
hljs.registerLanguage('css', cssLang);

(function () {
    var params = new URLSearchParams(location.search);
    if ((params.get('section') || 'p3-1') !== 'p4-4') return;
    var card = document.querySelector('.extend-card[data-section="p4-4"]');
    if (!card) return;

    var codeEl = document.getElementById('ewCode');
    var highlightPre = document.getElementById('ewHighlight');
    var highlightCode = document.getElementById('ewHighlightCode');
    var statusEl = document.getElementById('ewStatus');
    var frame = document.getElementById('ewFrame');
    var runBtn = document.getElementById('ewRunBtn');
    var submitBtn = document.getElementById('ewSubmitBtn');
    var behaviorBox = document.getElementById('ewBehaviorBox');
    var behaviorList = document.getElementById('ewBehaviorList');
    var transferBox = document.getElementById('ewTransferBox');
    var transferList = document.getElementById('ewTransferList');
    var summaryEl = document.getElementById('ewSummary');
    var lockTip = document.getElementById('ewLockTip');
    var answerEl = document.getElementById('ewAnswer');
    var hintEl = document.getElementById('ewHint');
    var maxBtn = document.getElementById('ewMaxBtn');
    var redoBtn = document.getElementById('ewRedoBtn');
    var workEl = card.querySelector('.ew-work');
    var codeWrapEl = codeEl ? codeEl.closest('.ew-code-wrap') : null;
    if (!codeEl || !frame || !runBtn || !submitBtn) return;

    var student = null;
    try { student = JSON.parse(localStorage.getItem('wb_student') || 'null'); } catch (e) { }
    var sid = (student && student.id) ? String(student.id) : 'anon';
    var CODE_KEY = 'wb_extend_p44_code_' + sid;
    var SUBMIT_INTERVAL_MS = 30 * 1000;

    var state = {
        template: '',
        codeTemplateLoaded: false,
        running: false,
        startedAt: Date.now(),
        hintRecorded: false,
        answerUnlocked: false,
        answerViewed: false,
        status: null,
        expanded: false,
        editing: false
    };

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    async function postJSON(url, body) {
        var resp = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        return await resp.json().catch(function () { return { ok: false, message: '服务器返回异常' }; });
    }

    /* ---------- 语法高亮：透明 textarea 叠在高亮层上，滚动同步 ---------- */
    function syncScroll() {
        if (!highlightPre) return;
        highlightPre.scrollTop = codeEl.scrollTop;
        highlightPre.scrollLeft = codeEl.scrollLeft;
    }
    function renderHighlight() {
        if (!highlightCode) return;
        var text = codeEl.value;
        var html = '';
        try {
            html = hljs.highlight(text, { language: 'xml' }).value;
        } catch (e) {
            html = String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }
        // TODO 挖空标记单独高亮，方便学生一眼找到要补的地方
        html = html.replace(/TODO_([A-Z])/g, '<span class="hl-todo">TODO_$1</span>');
        highlightCode.innerHTML = html + '\n';
        syncScroll();
    }
    codeEl.addEventListener('scroll', syncScroll);

    /* ---------- 编辑窗放大 / 还原：左栏通关要点+思路提示+运行提交+检查结果，右栏大代码区 ---------- */
    var maxOriginals = null;
    var maxAnswerHome = null;
    var maxOverlay = null;
    var maxMask = null;

    function setEditorExpanded(on) {
        if (!!on === !!state.expanded) return;
        if (!workEl) return;
        if (on) {
            var codeWrap = codeEl.closest('.ew-code-wrap');
            if (!codeWrap) return;
            var sel = {
                s: codeEl.selectionStart, e: codeEl.selectionEnd,
                t: codeEl.scrollTop, l: codeEl.scrollLeft
            };
            maxOriginals = Array.prototype.slice.call(workEl.children);
            maxAnswerHome = answerEl ? { parent: answerEl.parentNode, next: answerEl.nextSibling } : null;

            maxMask = document.createElement('div');
            maxMask.className = 'ew-max-mask';
            maxMask.addEventListener('click', function () { setEditorExpanded(false); });
            document.body.appendChild(maxMask);

            maxOverlay = document.createElement('div');
            maxOverlay.className = 'ew-max-overlay';
            maxOverlay.id = 'ewMaxOverlay';
            maxOverlay.innerHTML =
                '<div class="ew-max-side">' +
                    '<div class="ew-max-points" id="ewMaxPoints"></div>' +
                '</div>' +
                '<div class="ew-max-main">' +
                    '<div class="ew-max-bar"><span>拓学实战 · 代码编辑区</span>' +
                    '<button class="btn ghost" type="button" id="ewMaxClose">⤡ 还原</button></div>' +
                    '<div class="ew-max-code" id="ewMaxCode"></div>' +
                '</div>';
            document.body.appendChild(maxOverlay);

            var side = maxOverlay.querySelector('.ew-max-side');
            var pointsBox = maxOverlay.querySelector('#ewMaxPoints');
            var tasksList = card.querySelector('.extend-tasks');
            pointsBox.innerHTML = '<div class="ew-side-title">通关要点</div>' + (tasksList ? tasksList.outerHTML : '');

            var noteEl = workEl.querySelector('.ew-note');
            var toolbarEl = workEl.querySelector('.ew-toolbar');
            [noteEl, hintEl, toolbarEl, lockTip, behaviorBox, transferBox, answerEl].forEach(function (el) {
                if (el) side.appendChild(el);
            });
            maxOverlay.querySelector('#ewMaxCode').appendChild(codeWrap);
            workEl.style.display = 'none';
            document.body.classList.add('ew-max-open');
            maxOverlay.querySelector('#ewMaxClose').addEventListener('click', function () { setEditorExpanded(false); });
            state.expanded = true;
            if (maxBtn) maxBtn.textContent = '⤡ 还原';
            codeEl.selectionStart = sel.s;
            codeEl.selectionEnd = sel.e;
            codeEl.scrollTop = sel.t;
            codeEl.scrollLeft = sel.l;
            syncScroll();
            requestAnimationFrame(syncScroll);
        } else {
            if (!maxOverlay) return;
            if (maxOriginals) {
                maxOriginals.forEach(function (el) { workEl.appendChild(el); });
                workEl.style.display = '';
            }
            if (answerEl && maxAnswerHome && maxAnswerHome.parent) {
                var p = maxAnswerHome.parent;
                var next = maxAnswerHome.next;
                if (next && next.parentNode === p) p.insertBefore(answerEl, next);
                else p.appendChild(answerEl);
            }
            if (maxOverlay && maxOverlay.parentNode) maxOverlay.parentNode.removeChild(maxOverlay);
            if (maxMask && maxMask.parentNode) maxMask.parentNode.removeChild(maxMask);
            maxOverlay = null;
            maxMask = null;
            maxOriginals = null;
            maxAnswerHome = null;
            document.body.classList.remove('ew-max-open');
            state.expanded = false;
            if (maxBtn) maxBtn.textContent = '⤢ 放大';
            syncScroll();
        }
    }

    if (maxBtn) {
        maxBtn.addEventListener('click', function () { setEditorExpanded(!state.expanded); });
    }
    window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && state.expanded) setEditorExpanded(false);
    });

    /* ---------- 参考答案锁：按努力门槛解锁（两级支架） ---------- */
    function cooldownLeft() {
        var st = state.status;
        if (!st || !st.lastSubmitAt) return 0;
        var t = Date.parse(st.lastSubmitAt);
        if (!isFinite(t)) return 0;
        var left = SUBMIT_INTERVAL_MS - (Date.now() - t);
        return left > 0 ? Math.ceil(left / 1000) : 0;
    }

    function refreshAnswerLock() {
        if (!answerEl) return;
        answerEl.setAttribute('data-locked', state.answerUnlocked ? '0' : '1');
        var sum = answerEl.querySelector('summary');
        if (!sum) return;
        if (state.answerUnlocked) {
            sum.textContent = '查看参考答案';
        } else {
            var tip = (state.status && state.status.nextTip) ? state.status.nextTip : '达到努力门槛后解锁';
            sum.textContent = '查看参考答案（🔒 ' + tip + '）';
        }
    }

    function renderLockTip() {
        if (!lockTip) return;
        var st = state.status || {};
        if (!student || !student.id) {
            lockTip.textContent = '还没登录：请先回登录页用学号登录后再提交。';
            return;
        }
        var lines = [];
        if (st.everPassed) {
            lines.push('✔ 已通过：参考答案已解锁，可以随时展开核对细节。');
        } else if (st.answerUnlocked) {
            lines.push('✔ 参考答案已解锁，可以展开核对细节了。');
        } else {
            lines.push('🔒 参考答案解锁条件（满足任意一条即可）：');
            (st.conditions || []).forEach(function (c) {
                lines.push((c.ok ? '✔ ' : '○ ') + c.label + ' — ' + c.detail);
            });
            if (st.nextTip) lines.push('👉 ' + st.nextTip);
        }
        var cd = cooldownLeft();
        if (cd > 0) lines.push('⏱ 两次提交至少间隔 30 秒，还需等待 ' + cd + ' 秒。');
        lockTip.innerHTML = lines.map(function (l) { return '<span class="cond">' + esc(l) + '</span>'; }).join('');
    }

    function applyStatus(status) {
        if (!status) return;
        state.status = status;
        state.answerUnlocked = !!status.answerUnlocked;
        state.answerViewed = !!status.answerViewed;
        if (status.hintViewed) state.hintRecorded = true;
        refreshAnswerLock();
        renderLockTip();
    }

    if (answerEl) {
        var ansSummary = answerEl.querySelector('summary');
        if (ansSummary) {
            ansSummary.addEventListener('click', async function (ev) {
                ev.preventDefault();
                if (answerEl.open) { answerEl.open = false; return; }
                if (!state.answerUnlocked) {
                    renderLockTip();
                    return;
                }
                if (!state.answerViewed && student && student.id) {
                    try {
                        var r = await postJSON('/api/extend/view-answer', { studentId: student.id, sectionId: 'p4-4' });
                        if (!r || !r.ok) {
                            if (r && r.status) applyStatus(r.status);
                            else renderLockTip();
                            return;
                        }
                        if (r.status) applyStatus(r.status);
                        else state.answerViewed = true;
                        if (window.track) window.track.action('extend_view_answer', 'p4-4');
                    } catch (e) {
                        if (lockTip) lockTip.textContent = '记录查看答案失败，请稍后再试';
                        return;
                    }
                }
                answerEl.open = true;
            });
        }
    }

    /* 1 级思路提示：进入页面可用，首次失败后自动展开；展开即留痕 */
    if (hintEl) {
        hintEl.addEventListener('toggle', function () {
            if (!hintEl.open || state.hintRecorded) return;
            state.hintRecorded = true;
            postExtendEvent('extend_hint_view');
        });
    }

    function postExtendEvent(name) {
        if (!student || !student.id) return Promise.resolve(null);
        return postJSON('/api/extend/event', { studentId: student.id, sectionId: 'p4-4', name: name })
            .then(function (r) {
                if (r && r.ok && r.status) applyStatus(r.status);
                return r;
            })
            .catch(function () { return null; });
    }

    /* ---------- 行为层断言：复用助训「整页直跑 + 读 DOM + 真实点击」 ---------- */
    async function behaviorCheck(win, doc, tick) {
        var checks = [];
        function cards() { return doc.querySelectorAll('.cell-card'); }
        function cardAt(i) { return cards()[i] || null; }
        function textOf(parent, sel) {
            if (!parent) return '';
            var el = parent.querySelector(sel);
            return el ? String(el.textContent || '').trim() : '';
        }
        function noOf(i) { return textOf(cardAt(i), '.cell-no'); }
        function statusOf(i) { return textOf(cardAt(i), '.cell-status'); }
        function btnAt(i) {
            var c = cardAt(i);
            return c ? c.querySelector('.open-btn') : null;
        }
        function countNow() {
            var el = doc.querySelector('.board-row b');
            if (!el) return -1;
            var m = String(el.textContent || '').match(/\d+/);
            return m ? Number(m[0]) : -1;
        }
        function logText() { return textOf(doc, '.log'); }

        var n = cards().length;
        var nos = [noOf(0), noOf(1), noOf(2)];
        var hasNos = nos[0] === 'A-01' && nos[1] === 'A-02' && nos[2] === 'A-03';
        checks.push({
            name: '渲染出 3 张格口卡（A-01 / A-02 / A-03）',
            ok: n === 3 && hasNos,
            detail: n === 3 && hasNos
                ? '三张格口卡都在'
                : '现在有 ' + n + ' 张卡，编号：' + (nos.filter(Boolean).join('、') || '空') + '；检查 TODO_C 是否用 v-for 遍历 cells'
        });
        var initOk = n === 3 &&
            statusOf(0).indexOf('待开柜') >= 0 && statusOf(1).indexOf('待开柜') >= 0 && statusOf(2).indexOf('待开柜') >= 0 &&
            countNow() === 0 && logText().indexOf('还没有开柜') >= 0;
        checks.push({
            name: '初始三张都是「待开柜」、开柜次数 0',
            ok: initOk,
            detail: initOk ? '初始状态正确' : '初始应三张都「待开柜」、计数 0、最近开柜显示「（还没有开柜）」；现在计数 ' + countNow() + '，最近：' + (logText() || '空')
        });
        var b0 = btnAt(0), b1 = btnAt(1), b2 = btnAt(2);
        checks.push({
            name: '三张卡上都有开柜按钮',
            ok: !!(b0 && b1 && b2),
            detail: (b0 && b1 && b2) ? '按钮齐全' : '有卡片缺少 .open-btn：检查卡片模板有没有被改动'
        });

        if (b0) { b0.click(); await tick(); }
        var after1 = statusOf(0).indexOf('已开柜') >= 0 &&
            statusOf(1).indexOf('待开柜') >= 0 && statusOf(2).indexOf('待开柜') >= 0 &&
            countNow() === 1 && logText().indexOf('A-01') >= 0 &&
            !btnAt(0) && !!btnAt(1) && !!btnAt(2);
        checks.push({
            name: '点第 1 张（A-01）：只开这一张，次数 1，按钮消失',
            ok: after1,
            detail: after1 ? '状态、次数、最近开柜、按钮都对' : '第1张：' + (statusOf(0) || '空') + '，第2张：' + (statusOf(1) || '空') + '，第3张：' + (statusOf(2) || '空') + '，计数：' + countNow() + '，最近：' + (logText() || '空') + '；检查 emit 带格口号和 onOpen 的定位记账'
        });

        var b1Again = btnAt(1);
        if (b1Again) { b1Again.click(); await tick(); }
        var after2 = statusOf(0).indexOf('已开柜') >= 0 && statusOf(1).indexOf('已开柜') >= 0 &&
            statusOf(2).indexOf('待开柜') >= 0 && countNow() === 2 && logText().indexOf('A-02') >= 0 &&
            !btnAt(1) && !!btnAt(2);
        checks.push({
            name: '再点第 2 张（A-02）：第 2 张也开，计数变 2',
            ok: after2,
            detail: after2 ? '两张都开，第三张不动，账也对' : '第2张：' + (statusOf(1) || '空') + '，第3张：' + (statusOf(2) || '空') + '，计数：' + countNow() + '，最近：' + (logText() || '空')
        });
        return { checks: checks };
    }

    var behaviorTask = {
        kind: 'component',
        codeTemplate: '',
        check: behaviorCheck
    };

    function renderChecks(listEl, items) {
        listEl.innerHTML = '';
        (items || []).forEach(function (c) {
            var li = document.createElement('li');
            li.className = c.ok ? 'ok' : 'bad';
            var mk = document.createElement('span');
            mk.className = 'mk';
            mk.textContent = c.ok ? '✓' : '✗';
            var txt = document.createElement('span');
            var label = c.label || c.name || '';
            var pts = (typeof c.points === 'number') ? '（' + c.points + ' 分）' : '';
            txt.textContent = label + pts + (c.detail ? ' —— ' + c.detail : '');
            li.appendChild(mk);
            li.appendChild(txt);
            listEl.appendChild(li);
        });
    }

    function setStatus(kind, text) {
        statusEl.className = 'ew-status' + (kind ? ' ' + kind : '');
        statusEl.textContent = text;
    }

    function setBusy(busy) {
        runBtn.disabled = !!busy;
        submitBtn.disabled = !!busy;
    }

    async function runBehavior() {
        if (!state.codeTemplateLoaded) return null;
        if (!window.Runner) {
            setStatus('bad', '运行器还没加载好，请刷新页面再试');
            return null;
        }
        window.Runner.bind(frame);
        behaviorTask.codeTemplate = state.template;
        var res = await window.Runner.evaluate(behaviorTask, '', '', '', '', '', codeEl.value);
        behaviorBox.style.display = '';
        renderChecks(behaviorList, res.checks || []);
        return res;
    }

    function resetExtendCode() {
        if (!state.codeTemplateLoaded) { setStatus('bad', '素材还没载入完成，稍等一下'); return; }
        if (!window.confirm('确定重做吗？当前代码会恢复成素材原始模板，可以重新补完 TODO 后再提交。')) return;
        codeEl.value = state.template;
        try { localStorage.removeItem(CODE_KEY); } catch (e) { }
        codeEl.scrollTop = 0;
        codeEl.scrollLeft = 0;
        renderHighlight();
        behaviorBox.style.display = 'none';
        behaviorList.innerHTML = '';
        transferBox.style.display = 'none';
        transferList.innerHTML = '';
        summaryEl.style.display = 'none';
        summaryEl.textContent = '';
        state.startedAt = Date.now();
        setStatus('', '已恢复素材原始模板：重新补完 TODO，改完点「运行」或「提交」');
        codeEl.focus();
    }
    if (redoBtn) redoBtn.addEventListener('click', resetExtendCode);

    function renderTransfer(data) {
        transferBox.style.display = '';
        renderChecks(transferList, data.transferChecks || []);
        summaryEl.style.display = '';
        var failed = (data.transferChecks || []).filter(function (c) { return !c.ok; }).length;
        var weighted = Number(data.weightedScore) || 0;
        summaryEl.className = 'ew-summary' + (data.passed ? '' : ' bad');
        if (data.passed) {
            var modeText = data.passMode === 'answer'
                ? '参考后通过（查看过参考答案，已记录）'
                : (data.passMode === 'hint'
                    ? '提示后通过（用过思路提示或向小智提问，已记录）'
                    : '独立通过（没有看参考答案、没有用提示）');
            summaryEl.textContent = '全部通过 · ' + modeText + ' · 检查点加权得分 ' + weighted + ' / 100';
        } else if (data.behaviorPassed) {
            summaryEl.textContent = '页面跑对了，写法检查还有 ' + failed + ' 项没做到 · 检查点加权得分 ' + weighted + ' / 100；按下面逐条改完再提交还能提分';
        } else {
            summaryEl.textContent = '检查点加权得分 ' + weighted + ' / 100：页面还没跑对，先把页面效果改对再提交' +
                (failed ? '（写法检查还有 ' + failed + ' 项没做到）' : '（写法检查已通过）');
        }
    }

    runBtn.addEventListener('click', async function () {
        if (state.running) return;
        if (!state.codeTemplateLoaded) { setStatus('bad', '素材还没载入完成，稍等一下'); return; }
        state.running = true;
        setBusy(true);
        try {
            setStatus('', '正在运行页面检查...');
            var res = await runBehavior();
            if (res) {
                postExtendEvent('extend_run');
                setStatus(res.passed ? 'ok' : 'bad', res.passed
                    ? '页面跑通了：点击效果都正确（还没提交到服务端）'
                    : '页面还没跑对：' + (res.failReason || '按下面提示继续改'));
            }
        } catch (e) {
            setStatus('bad', '运行出错：' + String(e && e.message || e));
        } finally {
            state.running = false;
            setBusy(false);
        }
    });

    submitBtn.addEventListener('click', async function () {
        if (state.running) return;
        if (!student || !student.id) {
            setStatus('bad', '还没登录：请先回登录页用学号登录后再提交');
            return;
        }
        var cd = cooldownLeft();
        if (cd > 0) {
            setStatus('bad', '提交太快了，两次提交至少间隔 30 秒，请 ' + cd + ' 秒后再提交');
            renderLockTip();
            return;
        }
        if (!state.codeTemplateLoaded) { setStatus('bad', '素材还没载入完成，稍等一下'); return; }
        state.running = true;
        setBusy(true);
        try {
            setStatus('', '正在运行页面检查...');
            var res = await runBehavior();
            if (!res) throw new Error('页面检查没有跑起来，请刷新页面重试');
            setStatus('', '正在提交...');
            var resp = await fetch('/api/extend/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    studentId: student.id,
                    sectionId: 'p4-4',
                    extendNo: 1,
                    code: codeEl.value,
                    behavior: { passed: !!res.passed, checks: res.checks || [], failReason: res.failReason || '' },
                    durationMs: Date.now() - state.startedAt
                })
            });
            var data = await resp.json().catch(function () { return { ok: false, message: '服务器返回异常' }; });
            if (!resp.ok || !data || !data.ok) {
                if (data && data.status) applyStatus(data.status);
                throw new Error((data && data.message) || '提交失败，请稍后再试');
            }

            // 用服务端返回的带分值检查点刷新展示
            renderChecks(behaviorList, data.behaviorChecks || []);
            renderTransfer(data);
            if (data.status) applyStatus(data.status);
            if (!data.passed && hintEl && !hintEl.open) {
                hintEl.open = true;   // 首次失败自动出现 1 级思路提示
            }
            if (window.track) window.track.action('extend_submit', 'p4-4');

            if (data.passed) {
                setStatus('ok', data.passMode === 'independent'
                    ? '验证通过：页面跑对了，写法也符合事件通信，未看参考答案且未用提示（独立通过）'
                    : (data.passMode === 'hint'
                        ? '验证通过：提示后通过（用过思路提示/AI 引导，已记录）'
                        : '验证通过：参考后通过（查看过参考答案，已记录）'));
            } else if (!data.behaviorPassed) {
                setStatus('bad', '还没达标：先让页面跑对，再看下方的写法提示');
            } else {
                setStatus('bad', '页面跑对了，但代码写法还有没做到的地方（见下方 ②），按提示改完再提交');
            }
        } catch (e) {
            setStatus('bad', String(e && e.message || e));
        } finally {
            state.running = false;
            setBusy(false);
        }
    });

    /* ---------- 初始状态：进入页面即留痕并拉取解锁进度 ---------- */
    function initStatus() {
        if (!student || !student.id) {
            refreshAnswerLock();
            renderLockTip();
            return;
        }
        postJSON('/api/extend/enter', { studentId: student.id, sectionId: 'p4-4' })
            .then(function (r) {
                if (r && r.ok && r.status) applyStatus(r.status);
                else { refreshAnswerLock(); renderLockTip(); }
            })
            .catch(function () { refreshAnswerLock(); renderLockTip(); });
    }
    refreshAnswerLock();
    initStatus();

    /* ---------- 载入素材模板 + 续写本地草稿 ---------- */
    fetch('/materials/extend-p4-4-locker.html', { cache: 'no-store' })
        .then(function (r) {
            if (!r.ok) throw new Error('素材载入失败（' + r.status + '）');
            return r.text();
        })
        .then(function (html) {
            state.template = html;
            state.codeTemplateLoaded = true;
            var saved = '';
            try { saved = localStorage.getItem(CODE_KEY) || ''; } catch (e) { }
            codeEl.value = saved || html;
            renderHighlight();
            state.startedAt = Date.now();
            setStatus('', '素材已载入：直接在代码里补完 TODO，改完点「运行」');
        })
        .catch(function (e) {
            setStatus('bad', '素材载入失败：' + String(e && e.message || e) + '，可点「下载素材」离线完成');
        });

    var saveTimer = null;
    function scheduleSave() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            try { localStorage.setItem(CODE_KEY, codeEl.value); } catch (e) { }
        }, 400);
    }
    /* 编辑体验：聚焦时显示真实的输入文字（光标与文字严格对齐、中文输入法可见），失焦后再显示高亮 */
    codeEl.addEventListener('focus', function () {
        state.editing = true;
        if (codeWrapEl) codeWrapEl.classList.add('editing');
    });
    codeEl.addEventListener('blur', function () {
        state.editing = false;
        if (codeWrapEl) codeWrapEl.classList.remove('editing');
        renderHighlight();
    });

    function refreshEditingView() {
        if (!state.editing) renderHighlight();
        scheduleSave();
    }

    codeEl.addEventListener('input', function () {
        if (!state.codeTemplateLoaded) return;
        if (!state.editing) requestAnimationFrame(renderHighlight);
        scheduleSave();
    });

    // 更好的代码输入：Enter 自动缩进、Tab 缩进 / Shift+Tab 反缩进、多行选中整体缩进
    codeEl.addEventListener('keydown', function (ev) {
        var ta = codeEl;
        if (ev.key === 'Enter') {
            ev.preventDefault();
            var start = ta.selectionStart, end = ta.selectionEnd, val = ta.value;
            var lineStart = val.lastIndexOf('\n', start - 1) + 1;
            var curLine = val.slice(lineStart, start);
            var indent = (curLine.match(/^[ \t]*/) || [''])[0];
            var extra = /[{(\[]\s*$/.test(curLine) ? '    ' : '';
            ta.setRangeText('\n' + indent + extra, start, end, 'end');
            refreshEditingView();
            return;
        }
        if (ev.key !== 'Tab') return;
        ev.preventDefault();
        var s = ta.selectionStart, e = ta.selectionEnd, text = ta.value;
        if (ev.shiftKey) {
            var bs = text.lastIndexOf('\n', s - 1) + 1;
            var be = text.indexOf('\n', e);
            if (be < 0) be = text.length;
            var lines = text.slice(bs, be).split('\n');
            var removedFirst = 0, removedTotal = 0;
            var outLines = lines.map(function (line, i) {
                var m = line.match(/^(?: {1,4}|\t)/);
                var cut = m ? m[0].length : 0;
                if (i === 0) removedFirst = cut;
                removedTotal += cut;
                return line.slice(cut);
            });
            ta.value = text.slice(0, bs) + outLines.join('\n') + text.slice(be);
            var ns = Math.max(0, s - removedFirst);
            var ne = Math.max(ns, e - removedTotal);
            if (s === e) ne = ns;
            ta.selectionStart = ns;
            ta.selectionEnd = ne;
            refreshEditingView();
            return;
        }
        if (s !== e && text.slice(s, e).indexOf('\n') !== -1) {
            var bs2 = text.lastIndexOf('\n', s - 1) + 1;
            var be2 = text.indexOf('\n', e);
            if (be2 < 0) be2 = text.length;
            var ls = text.slice(bs2, be2).split('\n');
            ta.value = text.slice(0, bs2) + ls.map(function (l) { return '    ' + l; }).join('\n') + text.slice(be2);
            ta.selectionStart = s + 4;
            ta.selectionEnd = Math.min(ta.value.length, e + 4 * ls.length);
            refreshEditingView();
            return;
        }
        ta.setRangeText('    ', s, e, 'end');
        refreshEditingView();
    });
})();
