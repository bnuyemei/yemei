/* 拓学 p4-4 迁移检验：在线编辑 + 行为层整页直跑 + 提交服务端做迁移层源码检查 */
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
    if (!codeEl || !frame || !runBtn || !submitBtn) return;

    var student = null;
    try { student = JSON.parse(localStorage.getItem('wb_student') || 'null'); } catch (e) { }
    var sid = (student && student.id) ? String(student.id) : 'anon';
    var CODE_KEY = 'wb_extend_p44_code_' + sid;
    var PASSED_KEY = 'wb_extend_p44_passed_' + sid;
    var VIEWED_KEY = 'wb_extend_p44_viewed_' + sid;

    var state = {
        template: '',
        codeTemplateLoaded: false,
        running: false,
        startedAt: Date.now(),
        answerUnlocked: false,
        answerViewed: false
    };
    try {
        state.answerUnlocked = localStorage.getItem(PASSED_KEY) === '1';
        state.answerViewed = sessionStorage.getItem(VIEWED_KEY) === '1';
    } catch (e) { }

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

    /* ---------- 参考答案锁：两项检查都通过后才解锁，避免空提交直接看答案 ---------- */
    function refreshAnswerLock() {
        if (!answerEl) return;
        answerEl.setAttribute('data-locked', state.answerUnlocked ? '0' : '1');
        var sum = answerEl.querySelector('summary');
        if (sum) sum.textContent = state.answerUnlocked ? '查看参考答案' : '查看参考答案（两项检查都通过后解锁）';
    }
    refreshAnswerLock();

    if (answerEl) {
        var ansSummary = answerEl.querySelector('summary');
        if (ansSummary) {
            ansSummary.addEventListener('click', function (ev) {
                if (!state.answerUnlocked) {
                    ev.preventDefault();
                    lockTip.textContent = '先把页面跑对、写法检查也通过，才能展开参考答案核对。';
                    return;
                }
                if (!answerEl.open && !state.answerViewed) {
                    state.answerViewed = true;
                    try { sessionStorage.setItem(VIEWED_KEY, '1'); } catch (e) { }
                    if (window.track) window.track.action('extend_view_answer', 'p4-4');
                }
            });
        }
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
            txt.textContent = label + (c.detail ? ' —— ' + c.detail : '');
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

    function renderTransfer(data) {
        transferBox.style.display = '';
        renderChecks(transferList, data.transferChecks || []);
        summaryEl.style.display = '';
        var failed = (data.transferChecks || []).filter(function (c) { return !c.ok; }).length;
        summaryEl.className = 'ew-summary' + (data.passed ? '' : ' bad');
        if (data.passed && data.independent) {
            summaryEl.textContent = '全部通过 · 独立通过（本次没有展开参考答案）';
        } else if (data.passed) {
            summaryEl.textContent = '全部通过 · 本次参考过答案（已记录，独立达标以未看答案的提交为准）';
        } else if (data.behaviorPassed) {
            summaryEl.textContent = '页面跑对了，但写法检查还有 ' + failed + ' 项没做到（写法分 ' + data.transferScore + ' / 100），按下面逐条改完再提交';
        } else {
            summaryEl.textContent = '写法检查 ' + data.transferScore + ' / 100；页面还没跑对，先把页面效果改对再提交';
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
                    answerViewed: !!state.answerViewed,
                    durationMs: Date.now() - state.startedAt
                })
            });
            var data = await resp.json().catch(function () { return { ok: false, message: '服务器返回异常' }; });
            if (!resp.ok || !data || !data.ok) throw new Error((data && data.message) || '提交失败，请稍后再试');

            renderTransfer(data);
            if (data.passed) {
                state.answerUnlocked = true;
                try { localStorage.setItem(PASSED_KEY, '1'); } catch (e) { }
                refreshAnswerLock();
                lockTip.textContent = '两项检查都通过了，现在可以展开参考答案核对了。';
            } else {
                lockTip.textContent = '还没全部通过，参考答案暂时不解锁，继续改完再提交。';
            }
            if (window.track) window.track.action('extend_submit', 'p4-4');

            if (data.passed) {
                setStatus('ok', data.independent
                    ? '验证通过：页面跑对了，写法也符合事件通信，且未看参考答案（独立通过）'
                    : '验证通过：页面跑对了，写法也符合事件通信（本次参考过答案，已记录）');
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
    codeEl.addEventListener('input', function () {
        if (!state.codeTemplateLoaded) return;
        requestAnimationFrame(renderHighlight);
        scheduleSave();
    });
    // Tab 键插入 4 个空格，避免编辑代码时焦点跳到下一个控件
    codeEl.addEventListener('keydown', function (ev) {
        if (ev.key !== 'Tab') return;
        ev.preventDefault();
        var start = codeEl.selectionStart;
        var end = codeEl.selectionEnd;
        var val = codeEl.value;
        codeEl.value = val.slice(0, start) + '    ' + val.slice(end);
        codeEl.selectionStart = codeEl.selectionEnd = start + 4;
        renderHighlight();
        scheduleSave();
    });
})();
