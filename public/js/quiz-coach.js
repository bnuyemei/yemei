/* 助学测评页 · 小V悬浮答疑球：和拓学一致的悬浮球 + 右侧抽屉，带题目上下文提问 */
(function () {
    var student = null;
    try {
        student = JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) { }

    var SECTION_ID = new URLSearchParams(location.search).get('section') || 'p3-1';

    var QUICK_QUESTIONS = {
        'p3-1': [
            'computed 和普通变量有什么区别？',
            '为什么要写 .value？',
            'computed 和 methods 怎么选？',
            '首重和续重怎么算？'
        ],
        'p3-2': [
            'watch 什么时候触发？',
            'immediate 是干嘛的？',
            'deep 什么时候加？',
            'watch 和 computed 怎么选？'
        ],
        'p3-3': [
            'onMounted 什么时候执行？',
            'onUpdated 为什么会循环？',
            'onUnmounted 为什么清定时器？',
            '三个钩子执行顺序？'
        ]
    };

    var state = { sending: false, booted: false };
    var chain = Promise.resolve();

    var drawer = document.getElementById('quizCoachDrawer');
    var chatBody = document.getElementById('quizCoachBody');
    var quickChips = document.getElementById('quizQuickChips');
    var draftInput = document.getElementById('quizCoachDraft');
    var sendBtn = document.getElementById('quizCoachSend');
    var fab = document.getElementById('quizCoachFab');
    var hint = document.getElementById('quizCoachHint');

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function fmt(s) {
        var t = esc(s);
        t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
        t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        t = t.replace(/\n/g, '<br>');
        return t;
    }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function scrollBottom() { if (chatBody) chatBody.scrollTop = chatBody.scrollHeight; }

    function typeText(text, fast) {
        return new Promise(function (resolve) {
            var row = document.createElement('div');
            row.className = 'msg';
            row.innerHTML = '<div class="coach-face small"><img src="images/coach-bot.png" alt=""></div><div class="bubble"><div class="msg-text"></div></div>';
            chatBody.appendChild(row);
            var box = row.querySelector('.msg-text');
            var chars = Array.from(String(text));
            var i = 0;
            var timer = setInterval(function () {
                i += fast ? 4 : 2;
                box.textContent = chars.slice(0, i).join('');
                scrollBottom();
                if (i >= chars.length) {
                    clearInterval(timer);
                    box.innerHTML = fmt(text);
                    scrollBottom();
                    resolve();
                }
            }, fast ? 16 : 22);
        });
    }

    /* 埋点：小V每说一个气泡记 1 次对话，scene 固定 assist（助学） */
    function coachSay(text, fast, origin) {
        if (window.track) window.track.dialogue('assist', origin || 'preset', SECTION_ID);
        chain = chain.then(function () { return typeText(text, fast); });
        return chain;
    }

    function pushStudent(text) {
        var row = document.createElement('div');
        row.className = 'msg mine';
        var b = document.createElement('div');
        b.className = 'bubble mine';
        b.innerHTML = fmt(text);
        row.appendChild(b);
        chatBody.appendChild(row);
        scrollBottom();
    }

    function pushTyping() {
        var row = document.createElement('div');
        row.className = 'msg';
        row.innerHTML = '<div class="coach-face small"><img src="images/coach-bot.png" alt=""></div>' +
            '<div class="bubble"><div class="typing"><span></span><span></span><span></span><em>正在思考…</em></div></div>';
        chatBody.appendChild(row);
        scrollBottom();
        return row;
    }

    function renderQuick() {
        var list = QUICK_QUESTIONS[SECTION_ID] || QUICK_QUESTIONS['p3-1'];
        quickChips.innerHTML = '';
        for (var i = 0; i < list.length; i++) {
            (function (q) {
                var b = document.createElement('button');
                b.type = 'button';
                b.className = 'quick-chip';
                b.textContent = q;
                b.onclick = function () { send(q); };
                quickChips.appendChild(b);
            })(list[i]);
        }
    }

    function greet() {
        if (state.booted) return;
        state.booted = true;
        coachSay('同学你好，我是小V老师～ 做题时随时点我提问：我会结合你当前这道题讲思路、帮你分析错在哪，但不会直接把答案报给你。点下面的常见问题可以快速问，也可以自己打字。', false);
    }

    function setOpen(v) {
        drawer.classList.toggle('open', v);
        fab.classList.toggle('hidden', v);
        hint.classList.remove('show');
        if (v) {
            greet();
            scrollBottom();
            setTimeout(function () { if (draftInput) draftInput.focus(); }, 250);
        }
    }

    function send(text) {
        var msg = (text == null ? draftInput.value : text).trim();
        if (!msg || state.sending) return;
        if (!student) {
            coachSay('还没登录哦。回登录页用学号登录后，再来找我聊。', true);
            return;
        }
        draftInput.value = '';
        pushStudent(msg);
        state.sending = true;
        sendBtn.disabled = true;
        var typingRow = pushTyping();

        fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                studentId: student.id,
                stage: 'quiz',
                moduleNo: 99,
                sectionId: SECTION_ID,
                message: msg,
                context: window.__quizContext || null
            })
        }).then(function (r) { return r.json(); }).then(function (r) {
            if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);
            state.sending = false;
            sendBtn.disabled = false;
            var org = (r && r.ok && r.source === 'llm') ? 'llm' : 'rule';
            coachSay(r && r.ok ? r.reply : '我这边有点卡住了，你再问一次试试。', false, org);
        }).catch(function () {
            if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);
            state.sending = false;
            sendBtn.disabled = false;
            coachSay('网络好像断了一下，你稍后再问一次。', false, 'rule');
        });
    }

    fab.onclick = function () { setOpen(true); };
    // 悬浮球可拖拽（左右吸附、位置记忆）；拖动结束的那一次点击不会打开抽屉
    if (window.FabDrag) window.FabDrag.attach(fab);
    hint.onclick = function () { setOpen(true); };
    document.getElementById('quizHintClose').onclick = function (e) {
        e.stopPropagation();
        hint.classList.remove('show');
    };
    document.getElementById('quizCoachClose').onclick = function () { setOpen(false); };
    sendBtn.onclick = function () { send(); };
    draftInput.addEventListener('keyup', function (e) { if (e.key === 'Enter') send(); });

    renderQuick();
    setTimeout(function () { hint.classList.add('show'); }, 1500);
})();
