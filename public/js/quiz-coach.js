/* 助学测评页 · 小智悬浮答疑球：和拓学一致的悬浮球 + 右侧抽屉，带题目上下文提问 */
(function () {
    var student = null;
    try {
        student = JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) { }

    var SECTION_ID = new URLSearchParams(location.search).get('section') || 'p3-1';
    var MODE = window.__assistMode || 'learn';

    var QUICK_QUESTIONS = {
        'p1-1': [
            '{{ }} 里能写什么？',
            '为什么模板里拿不到 setup 的数据？',
            '插值里能写 if 判断吗？',
            '插值表达式能写在标签属性里吗？'
        ],
        'p1-2': [
            'v-bind 和 :src 是什么关系？',
            '不加冒号的 src 有什么问题？',
            ':class 的对象语法怎么写？',
            ':style 怎么根据数据改颜色？'
        ],
        'p1-3': [
            '@click 和 v-on:click 有什么区别？',
            '点击事件怎么传参数？',
            '为什么点了按钮没反应？',
            '@click="select" 和 @click="select(cat)" 有什么区别？'
        ],
        'p2-1': [
            'v-for 的基本写法是什么？',
            ':key 到底有什么用？',
            '怎么拿到列表的下标 index？',
            '数组新增商品后列表会自动更新吗？'
        ],
        'p2-2': [
            'v-if 和 v-show 有什么区别？',
            'v-else 为什么没生效？',
            '三个分支怎么写 v-else-if？',
            '三元表达式和 v-if 怎么选？'
        ],
        'p2-3': [
            'v-model 和 :value 有什么区别？',
            '下拉框怎么用 v-model 绑定？',
            '搜索和分类筛选怎么一起生效？',
            '搜不到结果怎么给提示？'
        ],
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
        ],
        'p4-1': [
            '组件对象里 template 和 setup 各写什么？',
            'app.component 的两个参数是什么？',
            '组件标签为什么能直接写？',
            '全局注册和局部注册怎么选？'
        ],
        'p4-5': [
            'v-model 在组件上到底是什么？',
            'modelValue 和 update:modelValue 怎么用？',
            '为什么点了快捷按钮输入框不变？',
            '列表里怎么各自绑定备注？'
        ],
        'p4-6': [
            '弹窗组件为什么要用插槽？',
            '默认插槽和具名插槽有什么区别？',
            '弹窗的标题栏和按钮区怎么送进插槽？',
            '作用域插槽的 item 是从哪来的？'
        ]
    };

    var LEARN_PLACEHOLDER = {
        'p1-1': '插值表达式没看懂？直接问，例如：{{ }} 里能写什么？',
        'p1-2': 'v-bind 没看懂？直接问，例如：:src 和不加冒号有什么区别？',
        'p1-3': 'v-on 事件绑定没看懂？直接问，例如：@click 怎么传参数？',
        'p2-1': 'v-for 没看懂？直接问，例如：:key 到底有什么用？',
        'p2-2': 'v-if / v-show 没看懂？直接问，例如：v-if 和 v-show 有什么区别？',
        'p2-3': 'v-model 没看懂？直接问，例如：v-model 和 :value 有什么区别？',
        'p3-1': 'computed 没看懂？直接问，例如：为什么要 return？',
        'p3-2': 'watch 没看懂？直接问，例如：immediate 是干嘛的？',
        'p3-3': '生命周期没看懂？直接问，例如：onMounted 什么时候执行？',
        'p4-1': '组件注册没看懂？直接问，例如：app.component 怎么用？',
        'p4-5': '双向通信没看懂？直接问，例如：v-model 到底是什么？',
        'p4-6': '组件插槽没看懂？直接问，例如：弹窗内容是怎么进插槽的？'
    };

    var state = { sending: false, booted: false, greetMode: '' };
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

    /* 埋点：小智每说一个气泡记 1 次对话，scene 固定 assist（助学） */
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
        if (state.greetMode === MODE) return;
        state.booted = true;
        state.greetMode = MODE;
        var text = MODE === 'learn'
            ? '同学你好，我是小智老师～ 技能点看到哪一步卡住了，点我提问。我会结合当前技能点解释，也可以点下面的常见问题快速问。'
            : '同学你好，我是小智老师～ 做题时随时点我提问：我会结合你当前这道题讲思路、帮你分析错在哪，但不会直接把答案报给你。点下面的常见问题可以快速问，也可以自己打字。';
        coachSay(text, false);
    }

    /* 悬浮球的文案跟着「技能学习 / 知识测评」切换，避免在技能学习页说做题 */
    function applyMode() {
        var isLearn = MODE === 'learn';
        var hintText = hint.querySelector('.hint-text');
        if (hintText) {
            hintText.textContent = isLearn
                ? '技能点没看懂？点右下角问我，小智结合当前技能点讲。'
                : '做题卡住了？点右下角问我，我只讲思路不直接给答案。';
        }
        var t2 = fab.querySelector('.fab-t2');
        if (t2) t2.textContent = isLearn ? '点我问技能点' : '点我问测评问题';
        var status = drawer.querySelector('.drawer-head .status');
        if (status) status.innerHTML = '<span class="dot"></span>' + (isLearn ? '在线 · 技能讲解' : '在线 · 测评答疑');
        if (draftInput) {
            draftInput.placeholder = isLearn
                ? (LEARN_PLACEHOLDER[SECTION_ID] || '技能点没看懂？直接问，例如：这一步为什么要这样写？')
                : '这道题不会？直接问，例如：我该从哪一步开始想？';
        }
    }

    window.addEventListener('assist:mode', function (e) {
        MODE = (e.detail && e.detail.mode) === 'quiz' ? 'quiz' : 'learn';
        applyMode();
        renderQuick();
    });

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

    applyMode();
    renderQuick();
    setTimeout(function () { hint.classList.add('show'); }, 1500);
})();
