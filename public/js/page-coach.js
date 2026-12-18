/* 通用页面 AI 助手悬浮球
 * 用法一（自动）：页面里先定义 window.PAGE_COACH = { key, theme, hint, greeting, chips: [{q,a}] }，再引入本脚本
 * 用法二（受控）：window.PageCoach.set(cfg) / show(true|false) / open() / close()
 * 说明：默认只展示预设文案，不请求大模型；
 *       若 cfg.freeChat = true，抽屉底部出现输入框，可自由提问，
 *       并把 cfg.getContext() 返回的当前页面内容一起送给后端，让助手「看懂这一页」。
 */
(function () {
    'use strict';

    var root = null, els = {}, mounted = false, visible = false, asking = false;
    var curKey = '', curCfg = null, fabSide = 'right';

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    // 根节点的样式类统一在这里拼，避免设置类名时把抽屉换边状态冲掉
    function rootClass() {
        var c = (visible ? '' : 'pc-hidden ');
        if (curCfg && curCfg.theme === 'red') c += 'pc-red ';
        if (fabSide === 'left') c += 'pc-side-left ';
        return c;
    }

    // 悬浮球拖到哪一侧，抽屉和提示气泡就跟到哪一侧
    function onFabSide(side) {
        fabSide = side === 'left' ? 'left' : 'right';
        if (root) root.className = rootClass();
        if (els.drawer) els.drawer.classList.toggle('pc-left', fabSide === 'left');
    }

    function mount() {
        if (mounted || !document.body) return;
        mounted = true;
        root = document.createElement('div');
        root.id = 'pageCoachRoot';
        root.className = 'pc-hidden';
        root.innerHTML = [
            '<div class="coach-hint" id="pcHint">',
            '  <button class="hint-close" type="button" id="pcHintClose">✕</button>',
            '  <div class="hint-title" id="pcHintTitle">小智老师提示</div>',
            '  <div class="hint-text" id="pcHintText"></div>',
            '</div>',
            '<button class="coach-fab" type="button" id="pcFab" title="和 AI 助手聊聊">',
            '  <img class="fab-avatar" src="images/coach-bot.png" alt="AI 助手小智老师">',
            '  <span class="fab-text"><span class="fab-t1">AI 助手 · 小智老师</span><span class="fab-t2" id="pcFabSub">点我问本页问题</span></span>',
            '</button>',
            '<div class="coach-drawer" id="pcDrawer">',
            '  <div class="drawer-head">',
            '    <div class="coach-face"><img src="images/coach-bot.png" alt="小智老师"></div>',
            '    <div class="who"><div class="name" id="pcName">小智老师 · AI 助手</div>',
            '      <div class="status"><span class="dot"></span><span id="pcStatus">在线 · 本页导引</span></div></div>',
            '    <button class="drawer-close" type="button" id="pcClose">✕</button>',
            '  </div>',
            '  <div class="drawer-quick" id="pcChips"></div>',
            '  <div class="drawer-body" id="pcBody"></div>',
            '  <div class="drawer-input pc-ask" id="pcAskBar" style="display:none;">',
            '    <input id="pcAskInput" type="text" maxlength="200" placeholder="输入问题，按回车发送">',
            '    <button class="send-btn" type="button" id="pcAskSend">发送</button>',
            '  </div>',
            '  <div class="pc-foot" id="pcFoot">预设导引 · 随页面内容变化</div>',
            '</div>'
        ].join('');
        document.body.appendChild(root);

        els.hint = document.getElementById('pcHint');
        els.hintClose = document.getElementById('pcHintClose');
        els.hintTitle = document.getElementById('pcHintTitle');
        els.hintText = document.getElementById('pcHintText');
        els.fab = document.getElementById('pcFab');
        els.fabSub = document.getElementById('pcFabSub');
        els.drawer = document.getElementById('pcDrawer');
        els.name = document.getElementById('pcName');
        els.status = document.getElementById('pcStatus');
        els.close = document.getElementById('pcClose');
        els.chips = document.getElementById('pcChips');
        els.body = document.getElementById('pcBody');
        els.askBar = document.getElementById('pcAskBar');
        els.askInput = document.getElementById('pcAskInput');
        els.askSend = document.getElementById('pcAskSend');
        els.foot = document.getElementById('pcFoot');

        els.fab.addEventListener('click', function () {
            if (els.drawer.classList.contains('open')) close(); else open();
        });
        els.close.addEventListener('click', close);
        els.hintClose.addEventListener('click', hideHint);
        els.chips.addEventListener('click', onChip);
        els.askSend.addEventListener('click', ask);
        els.askInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); ask(); }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') close();
        });

        // 悬浮球可拖拽：左右吸附，位置记在本地，下次进页面还在原处
        if (window.FabDrag) window.FabDrag.attach(els.fab, { onSide: onFabSide });
    }

    function say(text) {
        var d = document.createElement('div');
        d.className = 'msg';
        d.innerHTML = '<div class="coach-face small"><img src="images/coach-bot.png" alt=""></div>' +
            '<div class="bubble"><div class="msg-text">' + esc(text).replace(/\n/g, '<br>') + '</div></div>';
        els.body.appendChild(d);
        els.body.scrollTop = els.body.scrollHeight;
    }

    function addMine(text) {
        var mine = document.createElement('div');
        mine.className = 'msg mine';
        mine.innerHTML = '<div class="bubble mine"><div class="msg-text">' + esc(text) + '</div></div>';
        els.body.appendChild(mine);
        els.body.scrollTop = els.body.scrollHeight;
    }

    function addTyping() {
        var d = document.createElement('div');
        d.className = 'msg';
        d.innerHTML = '<div class="coach-face small"><img src="images/coach-bot.png" alt=""></div>' +
            '<div class="bubble"><div class="msg-text pc-typing">小智正在想…</div></div>';
        els.body.appendChild(d);
        els.body.scrollTop = els.body.scrollHeight;
        return d;
    }

    function stuId() {
        try {
            var s = JSON.parse(localStorage.getItem('wb_student') || 'null');
            return s && s.id ? s.id : '';
        } catch (e) { return ''; }
    }

    // 自由提问：带上当前页面内容，让助手能看懂这一页
    function ask() {
        if (!mounted || !curCfg || !curCfg.freeChat || asking) return;
        var q = String(els.askInput.value || '').trim();
        if (!q) return;
        asking = true;
        els.askInput.value = '';
        els.askInput.disabled = true;
        els.askSend.disabled = true;
        addMine(q);
        var typing = addTyping();

        var payload = { studentId: stuId(), page: curCfg.key, question: q, context: null };
        try { if (curCfg.getContext) payload.context = curCfg.getContext() || null; } catch (e) { }

        // 教师页走会话 token 认证；学生页走 studentId + 每日配额
        var headers = { 'Content-Type': 'application/json' };
        if (curCfg.teacherMode) {
            try {
                var tk = localStorage.getItem('teacherToken') || sessionStorage.getItem('teacherToken') || '';
                if (tk) headers['x-teacher-token'] = tk;
            } catch (e) { }
        }

        function finish(reply, source, quotaLeft) {
            if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
            say(reply || '我没听清，能再问一次吗？');
            showQuota(quotaLeft);
            if (window.track && !curCfg.teacherMode) {
                window.track.dialogue(
                    curCfg.trackScene || 'ethics',
                    source || 'llm',
                    (payload.context && payload.context.sectionId) || ''
                );
            }
            asking = false;
            els.askInput.disabled = false;
            els.askSend.disabled = false;
            els.askInput.focus();
        }

        fetch('/api/coach/chat', {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(payload)
        }).then(function (res) {
            return res.json();
        }).then(function (r) {
            if (r && r.ok && r.reply) finish(r.reply, r.source, r.quotaLeft);
            else finish((r && r.message) || '小智这边暂时连不上，先点上面的预设问题看看。', 'rule');
        }).catch(function () {
            finish('网络有点不稳定，等一下再问我一次吧。', 'rule');
        });
    }

    // 每日额度提示：接口返回剩余次数时显示在输入框下方
    function showQuota(left) {
        if (!els.foot || !curCfg || !curCfg.freeChat || curCfg.teacherMode) return;
        if (left === undefined || left === null) return;
        if (left <= 0) {
            els.foot.textContent = '今日额度已用完（每人每天 40 次，所有页面共用），明天再来问我';
        } else {
            els.foot.textContent = '自由提问 · 小智能看到当前页面 · 今日还可提问 ' + left + ' 次';
        }
    }

    function onChip(e) {
        var btn = e.target;
        while (btn && btn !== els.chips && !(btn.className || '').match(/quick-chip/)) btn = btn.parentNode;
        if (!btn || btn === els.chips || btn.disabled || !curCfg) return;
        var i = Number(btn.getAttribute('data-i'));
        var c = (curCfg.chips || [])[i];
        if (!c) return;
        btn.disabled = true;
        var mine = document.createElement('div');
        mine.className = 'msg mine';
        mine.innerHTML = '<div class="bubble mine"><div class="msg-text">' + esc(c.q) + '</div></div>';
        els.body.appendChild(mine);
        say(c.a);
    }

    function open() {
        if (!mounted) return;
        hideHint();
        els.drawer.classList.add('open');
    }
    function close() {
        if (!mounted) return;
        els.drawer.classList.remove('open');
    }
    function hideHint() {
        if (els.hint) els.hint.classList.remove('show');
    }
    function showHintOnce() {
        if (!mounted || !curCfg || !curCfg.hint) return;
        // 页面配置 hintAutoShow:false 时提示卡默认收起，不自动弹出遮挡操作
        if (curCfg.hintAutoShow === false) return;
        hideHint();
        var k = 'pc_hint_' + curCfg.key;
        try { if (sessionStorage.getItem(k)) return; } catch (e) { }
        setTimeout(function () {
            if (!visible) return;
            if (els.drawer.classList.contains('open')) return;
            els.hint.classList.add('show');
            try { sessionStorage.setItem(k, '1'); } catch (e) { }
        }, 1600);
    }

    function set(cfg) {
        if (!cfg) return;
        mount();
        if (!mounted) return;
        curCfg = cfg;
        root.className = rootClass();
        if (els.name) els.name.textContent = cfg.name || '小智老师 · AI 助手';
        els.status.textContent = cfg.status || '在线 · 本页导引';
        els.fabSub.textContent = cfg.fabSub || '点我问本页问题';
        els.hintTitle.textContent = cfg.hintTitle || '小智老师提示';
        els.hintText.textContent = cfg.hint || '';
        if (els.askBar) els.askBar.style.display = cfg.freeChat ? 'flex' : 'none';
        if (cfg.freeChat && els.askInput) {
            els.askInput.placeholder = cfg.placeholder || '输入问题，按回车发送';
        }
        if (els.foot) {
            els.foot.textContent = cfg.footNote ||
                (cfg.freeChat ? '自由提问 · 小智能看到当前页面内容' : '预设导引 · 随页面内容变化');
        }
        if (curKey === cfg.key) return;
        curKey = cfg.key;
        if (els.askInput) { els.askInput.value = ''; els.askInput.disabled = false; }
        if (els.askSend) els.askSend.disabled = false;
        asking = false;
        els.body.innerHTML = '';
        if (cfg.greeting) say(cfg.greeting);
        els.chips.innerHTML = (cfg.chips || []).map(function (c, i) {
            return '<button class="quick-chip" type="button" data-i="' + i + '">' + esc(c.q) + '</button>';
        }).join('');
        showHintOnce();
    }

    function show(b) {
        mount();
        if (!mounted) return;
        visible = !!b;
        root.className = rootClass();
        if (!visible) { close(); hideHint(); }
    }

    function autoInit() {
        var c = window.PAGE_COACH;
        if (c && c.key) {
            set(c);
            show(true);
        }
    }

    window.PageCoach = { set: set, show: show, open: open, close: close };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', autoInit);
    } else {
        autoInit();
    }
})();
