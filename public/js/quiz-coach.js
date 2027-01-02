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
        ],
        'p5-1': [
            'Node.js 到底是什么？和浏览器里的 JS 有什么关系？',
            'require 和 module.exports 怎么配合导出数据？',
            'JSON.parse 为什么要配合 fs.readFileSync 用？',
            'CommonJS 和 ESM 的 import/export 有什么区别？'
        ],
        'p5-2': [
            'vue create 创建项目后怎么启动和打包？',
            '.vue 文件里 template、script、style 各写什么？',
            'main.js 里的 createApp(App).mount("#app") 是什么意思？',
            'npm run build 之后的 dist 怎么用？'
        ],
        'p5-3': [
            'Vite 为什么比 Vue CLI 启动快？',
            'vite.config.js 里的 plugins 要配什么？',
            'Vite 环境变量为什么只认 VITE_ 前缀？',
            '从 Vue CLI 迁到 Vite 要改哪些地方？'
        ],
        'p6-1': [
            'createRouter 和 app.use(router) 分别做什么？',
            'router-link 和 router-view 怎么配合？',
            'hash 模式和 history 模式怎么选？',
            '为什么路由配好了页面还是空白？'
        ],
        'p6-2': [
            'path 里的 :tableNo 是怎么匹配的？',
            'useRoute 和 useRouter 有什么区别？',
            '怎么用 router.push 带上桌号跳转？',
            'params 和 query 有什么区别？'
        ],
        'p6-3': [
            'router.push 里的 query 怎么写？',
            '怎么从 useRoute().query 里取分类？',
            '为什么刷新页面后分类状态就丢了？',
            '切换分类时怎么同步更新地址栏？'
        ],
        'p6-4': [
            'router.beforeEach 的 to、from、next 分别是什么？',
            "next() 和 next('/scan') 有什么区别？",
            '怎么判断某个路由需要先扫码？',
            '为什么访问扫码页会无限重定向？'
        ],
        'p7-1': [
            'axios.get 拿到的结果里数据在哪？',
            'onMounted 里怎么发请求渲染菜单？',
            '接口失败时怎么给用户提示？',
            'async/await 的错误怎么用 try/catch 抓？'
        ],
        'p7-2': [
            'axios.create 实例和直接 axios.get 有什么区别？',
            '请求拦截器里为什么要 return config？',
            '响应拦截器成功后返回 response.data 会怎样？',
            '401、404、超时怎么统一提示？'
        ],
        'p7-3': [
            'axios.post 的订单数据应该放在哪个参数？',
            '怎么防止订单被重复提交？',
            '订单状态轮询该怎么停止？',
            '组件卸载时为什么一定要清定时器？'
        ],
        'p7-4': [
            'Promise.all 是干嘛的？',
            '两个请求的结果顺序怎么对上号？',
            '为什么 Promise.all 比一个接一个 await 快？',
            '桌台接口失败了页面该怎么提示？'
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
        'p4-6': '组件插槽没看懂？直接问，例如：弹窗内容是怎么进插槽的？',
        'p5-1': 'Node.js 没看懂？直接问，例如：require 和 module.exports 怎么用？',
        'p5-2': 'Vue CLI 没看懂？直接问，例如：vue create 创建后怎么启动？',
        'p5-3': 'Vite 没看懂？直接问，例如：Vite 为什么比 Vue CLI 启动快？',
        'p6-1': 'Vue Router 没看懂？直接问，例如：router-link 和 router-view 怎么配合？',
        'p6-2': '动态路由没看懂？直接问，例如：路由里的 :tableNo 怎么取出来？',
        'p6-3': 'query 参数没看懂？直接问，例如：router.push 里的 query 怎么写？',
        'p6-4': '路由守卫没看懂？直接问，例如：beforeEach 里的 next() 是干嘛的？',
        'p7-1': 'axios 请求没看懂？直接问，例如：axios.get 返回的数据在哪？',
        'p7-2': '拦截器没看懂？直接问，例如：请求拦截器为什么要 return config？',
        'p7-3': '订单提交与轮询没看懂？直接问，例如：订单状态轮询怎么停？',
        'p7-4': '并发请求没看懂？直接问，例如：Promise.all 的结果顺序怎么记？'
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

    function send(text, extra) {
        var msg = (text == null ? draftInput.value : text).trim();
        if (!msg || state.sending) return;
        if (!student) {
            coachSay('还没登录哦。回登录页用学号登录后，再来找我聊。', true);
            return;
        }
        draftInput.value = '';
        var show = msg;
        if (extra && extra.selectedCode) {
            var sc = String(extra.selectedCode);
            show = msg + '\n' + (sc.length > 160 ? sc.slice(0, 160) + ' …' : sc);
        }
        pushStudent(show);
        state.sending = true;
        sendBtn.disabled = true;
        var typingRow = pushTyping();

        var ctx = window.__quizContext || null;
        if (extra && extra.selectedCode) {
            ctx = Object.assign({}, ctx || {}, { selectedCode: String(extra.selectedCode).slice(0, 3000) });
        }

        fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                studentId: student.id,
                stage: 'quiz',
                moduleNo: 99,
                sectionId: SECTION_ID,
                message: msg,
                context: ctx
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

    /* ===== 选中代码 → 浮出按钮 → 小智针对这段代码逐行讲解 ===== */
    var askBtn = null;
    var pickedCode = '';

    function hideAskBtn() { if (askBtn) askBtn.style.display = 'none'; }

    /* 从选区涉及的代码行里取纯代码（不带行号、不带旁注），按行拼接 */
    function collectCode(sel) {
        try {
            if (!sel || !sel.rangeCount) return '';
            var range = sel.getRangeAt(0);
            var node = range.commonAncestorContainer;
            var el = node && (node.nodeType === 1 ? node : node.parentNode);
            if (!el || !el.closest) return '';
            var scope = el.closest('.study-code-panel');
            if (!scope) return '';
            var rows = scope.querySelectorAll('.cl');
            var out = [];
            for (var i = 0; i < rows.length; i++) {
                if (!sel.containsNode(rows[i], true)) continue;
                var codeEl = rows[i].querySelector('.cl-code');
                var t = (codeEl ? codeEl.textContent : rows[i].textContent) || '';
                t = t.replace(/\s+$/, '');
                if (t.trim()) out.push(t);
            }
            return out.join('\n').trim();
        } catch (e) { return ''; }
    }

    function ensureAskBtn() {
        if (askBtn) return askBtn;
        askBtn = document.createElement('button');
        askBtn.type = 'button';
        askBtn.className = 'code-ask-btn';
        askBtn.textContent = '问小智讲这段';
        askBtn.style.cssText = 'position:fixed;z-index:9998;display:none;padding:7px 13px;border:0;border-radius:18px;' +
            'background:#2f6f5e;color:#fff;font-size:13px;line-height:1.2;cursor:pointer;white-space:nowrap;' +
            'box-shadow:0 6px 18px rgba(47,111,94,.32);';
        askBtn.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
        askBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            var code = pickedCode;
            hideAskBtn();
            if (!code) return;
            setOpen(true);
            send('请讲解我选中的这段代码', { selectedCode: code });
        });
        document.body.appendChild(askBtn);
        return askBtn;
    }

    document.addEventListener('mouseup', function (e) {
        setTimeout(function () {
            var sel = window.getSelection();
            if (!sel || sel.isCollapsed) { hideAskBtn(); return; }
            var code = collectCode(sel);
            if (code.length < 8) { hideAskBtn(); return; }
            pickedCode = code;
            var b = ensureAskBtn();
            b.style.display = 'inline-block';
            var x = Math.min(e.clientX + 10, window.innerWidth - 140);
            var y = Math.min(e.clientY + 14, window.innerHeight - 46);
            b.style.left = Math.max(8, x) + 'px';
            b.style.top = Math.max(8, y) + 'px';
        }, 10);
    });

    document.addEventListener('mousedown', function (e) {
        if (askBtn && e.target !== askBtn) hideAskBtn();
    }, true);
    document.addEventListener('scroll', hideAskBtn, true);
    window.addEventListener('resize', hideAskBtn);
})();
