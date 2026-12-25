/* ==================== 导学 · 侦听器 · 超重提醒自动跟上 ==================== */
const { createApp, reactive, ref, computed, nextTick } = window.Vue;

const TIP_TEXT = '超重，需拆分包裹';
const IMG_CASE = 'images/guide-watch-case.svg?v=1';
const IMG_OK = 'images/guide-watch-ok.svg?v=1';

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
    t = t.replace(/\n/g, '<br>');
    return t;
}

function pad(n) { return n < 10 ? '0' + n : '' + n; }

/* 提示文字分类：只看真实渲染出来的文字，不比对源码写法 */
function tipKind(text) {
    const t = String(text == null ? '' : text).replace(/\s/g, '');
    if (t === '') return 'empty';
    if (t.indexOf('超重') !== -1 && t.indexOf('拆分') !== -1) return 'over';
    if (t.indexOf('超重') !== -1) return 'fuzzy';
    return 'other';
}

function tipLabel(v) {
    return v ? '「' + v + '」' : '（空）';
}

/* ---------- 预览页样式 ---------- */
function previewStyle() {
    return [
        '*{margin:0;padding:0;box-sizing:border-box}',
        'body{font-family:"Microsoft YaHei","PingFang SC",sans-serif;background:#F2F7F5;display:flex;justify-content:center;padding:22px 12px}',
        '.card{width:100%;max-width:430px;background:#fff;border-radius:14px;padding:20px 22px;box-shadow:0 8px 24px rgba(40,90,80,.10)}',
        '.title{font-size:16px;font-weight:800;color:#2F8578}',
        '.sub{font-size:11.5px;color:#9BA9A5;margin:4px 0 16px}',
        '.row{display:flex;align-items:center;gap:8px;font-size:13px;color:#2C3E3A}',
        'input{width:110px;padding:8px 10px;border:1.5px solid #D9E2EC;border-radius:8px;font:inherit;font-size:14px;outline:none;background:#FBFDFC;color:#26364D}',
        'input:focus{border-color:#3E8F83;background:#fff;box-shadow:0 0 0 3px rgba(62,143,131,.15)}',
        '.hint{font-size:11.5px;color:#9BA9A5;margin:8px 0 16px;line-height:1.7}',
        '.over-row{font-size:13px;color:#2C3E3A;margin-bottom:16px}',
        '.over{font-weight:700;color:#E8574F}',
        '.over:empty::before{content:"（暂无提醒）";font-weight:400;color:#BBC8C4}',
        '.btn-fill{padding:8px 14px;border:1px solid #3E8F83;border-radius:8px;background:#fff;color:#2F8578;font:inherit;font-size:12.5px;cursor:pointer}',
        '.btn-fill:hover{background:#F1F9F6}'
    ].join('\n');
}

/* ---------- 把学生写的代码注入 iframe，并用探针真实点一遍 ---------- */
function buildPreview(holeBody, holeAttr, watchMode) {
    /* 学生代码里不能出现裸 <\/script>，否则会截断脚本块，这里转义掉 */
    const safeBody = String(holeBody == null ? '' : holeBody).replace(/<\/script>/gi, '<\\/script>');
    const safeAttr = String(holeAttr == null ? '' : holeAttr).replace(/<\/script>/gi, '<\\/script>').trim();
    /* 只动手幕才把学生写的 @input 挂到输入框上；讲解幕用侦听器，不再需要这行 */
    const onInputAttr = (!watchMode && safeAttr) ? ' ' + safeAttr : '';

    const codeLines = [
        'const { createApp, ref' + (watchMode ? ', watch' : '') + ' } = Vue;',
        '',
        'try {',
        '  createApp({',
        '    setup: function () {',
        '      const weight = ref(3);',
        '      const overTip = ref("");',
        '      function fillLast() {',
        '        weight.value = 12;',
        '      }',
        '      ' + safeBody,
        '      return { weight: weight, overTip: overTip, fillLast: fillLast };',
        '    }',
        '  }).mount("#app");',
        '} catch (e) {',
        '  console.error("启动出错：", e && e.message ? e.message : e);',
        '}'
    ];
    const userCode = codeLines.join('\n');

    const probe = [
        'var __logs = [];',
        'function __cap(level, args) {',
        '  var parts = [];',
        '  for (var i = 0; i < args.length; i++) {',
        '    var a = args[i];',
        '    parts.push(a === null ? "null" : (a === undefined ? "undefined" : String(a)));',
        '  }',
        '  __logs.push("[" + level + "] " + parts.join(" "));',
        '}',
        'var __oLog = console.log, __oErr = console.error, __oWarn = console.warn;',
        'console.log = function () { __cap("log", arguments); __oLog.apply(console, arguments); };',
        'console.error = function () { __cap("error", arguments); __oErr.apply(console, arguments); };',
        'console.warn = function () { __cap("warn", arguments); __oWarn.apply(console, arguments); };',
        'function __fail(e) {',
        '  window.parent.postMessage({ type: "watch-result", ok: false, error: String(e && e.message ? e.message : e), logs: __logs }, "*");',
        '}',
        'window.onerror = function (msg) {',
        '  window.parent.postMessage({ type: "watch-result", ok: false, error: String(msg), logs: __logs }, "*");',
        '  return false;',
        '};',
        'function __tipText() {',
        '  var el = document.querySelector("[data-check=overTip]");',
        '  return el ? String(el.textContent || "").trim() : "没找到提示位置";',
        '}',
        'function __setWeight(v) {',
        '  var inp = document.querySelector(".winput");',
        '  if (!inp) return;',
        '  inp.value = String(v);',
        '  inp.dispatchEvent(new Event("input", { bubbles: true }));',
        '}',
        'setTimeout(function () {',
        '  var out = { type: "watch-result", ok: true, error: "", logs: __logs, initial: "", typed: "", cleared: "", afterBtn: "", weightAfterBtn: "" };',
        '  try {',
        '    out.initial = __tipText();',
        '    __setWeight(12);',
        '  } catch (e) { __fail(e); return; }',
        '  setTimeout(function () {',
        '    out.typed = __tipText();',
        '    try { __setWeight(8); } catch (e) { __fail(e); return; }',
        '    setTimeout(function () {',
        '      out.cleared = __tipText();',
        '      try {',
        '        var btn = document.querySelector(".btn-fill");',
        '        if (btn) btn.click();',
        '      } catch (e) { __fail(e); return; }',
        '      setTimeout(function () {',
        '        out.afterBtn = __tipText();',
        '        var inp = document.querySelector(".winput");',
        '        out.weightAfterBtn = inp ? String(inp.value) : "";',
        '        window.parent.postMessage(out, "*");',
        '      }, 140);',
        '    }, 140);',
        '  }, 140);',
        '}, 220);'
    ].join('\n');

    return [
        '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">',
        '<title>寄件单</title>',
        '<style>', previewStyle(), '</style>',
        '<script src="vue.global.js"><\/script>',
        '</head><body>',
        '<div class="card">',
        '  <div class="title">寄件单 · 快件信息</div>',
        '  <div class="sub">快递驿站 · 普快件</div>',
        '  <div id="app">',
        '    <div class="row">寄件重量：',
        '      <input class="winput" type="number" v-model.number="weight" min="0" step="0.5"' + onInputAttr + '>',
        '      <span>kg</span>',
        '    </div>',
        '    <div class="hint">普快单件不超过 10kg，超过要提醒客户拆分包裹。</div>',
        '    <div class="over-row">超重提醒：<span class="over" data-check="overTip">{{ overTip }}</span></div>',
        '    <button type="button" class="btn-fill" @click="fillLast">按上次记录填 12kg</button>',
        '  </div>',
        '</div>',
        '<script>', probe, '<\/script>',
        '<script>', userCode, '<\/script>',
        '</body></html>'
    ].join('\n');
}

/* ==================== Vue 应用 ==================== */
createApp({
    setup() {
        const chatBody = ref(null);
        const previewFrame = ref(null);

        const state = reactive({
            student: readStudent(),
            sectionId: 'p3-2',
            step: 1,
            phase: 'intro',
            messages: [],
            holes: ['', ''],
            watchMode: false,
            draft: '',
            sending: false,
            running: false,
            previewHtml: '',
            execLog: [],
            completed: false,
            currentAsk: null,
            pending: 0,
            seq: 0
        });

        let resultTimer = null;

        const canFill = computed(function () {
            return !!state.student && (state.phase === 'pain' || state.phase === 'watch');
        });

        /* 悬浮球上下文：告诉小智学生导学进行到哪一步 */
        window.__guideCoachContext = function () {
            return {
                page: 'guide-p3-2',
                step: state.step,
                phase: state.phase,
                holes: state.holes.map(function (h) { return String(h || '').trim() ? '已填' : '未填'; }),
                watchMode: state.watchMode,
                completed: state.completed
            };
        };

        function scrollBottom() {
            nextTick(function () {
                if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight;
            });
        }

        /* 把执行记录作为一张卡片直接贴进对话，学生眼睛在左边也能看到 */
        function pushExecCard(lines) {
            state.messages.push({ id: ++state.seq, role: 'coach', kind: 'exec', lines: lines });
            scrollBottom();
        }

        /* ==================== 分步播放：一段内容一次显示，学生点「下一步」才进下一段 ==================== */
        let queue = [];

        function pushMsg(m) {
            state.messages.push(m);
            scrollBottom();
        }

        function coachSay(text, opts) {
            if (window.track) window.track.dialogue('guide', (opts && opts.origin) || 'preset', state.sectionId);
            queue.push({ kind: 'text', text: String(text == null ? '' : text), stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return Promise.resolve();
        }

        /* 学生做完动作后的即时反馈：不排队，马上显示 */
        function coachReply(text) {
            if (window.track) window.track.dialogue('guide', 'feedback', state.sectionId);
            pushMsg({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(String(text == null ? '' : text)) });
        }

        /* 小智发一张运行效果图，跟台词一起排队 */
        function showImage(src, caption) {
            queue.push({ kind: 'image', src: src, caption: caption || '', stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return Promise.resolve();
        }

        function pushAsk(q, options, onPick) {
            const m = {
                id: ++state.seq, role: 'coach', kind: 'ask', q: q,
                options: options, answered: false, picked: -1, _onPick: onPick
            };
            queue.push({ kind: 'ask', msg: m, stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return m;
        }

        function queueFn(fn) {
            queue.push({ kind: 'fn', fn: fn, stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
            return Promise.resolve();
        }

                /* 段落分隔：同一段的台词一次显示完，学生点「下一步」才进下一段 */
        function stepBreak() {
            queue.push({ kind: 'break', stage: state.step, phaseAt: state.phase });
            state.pending = countSteps();
        }

        function countSteps() {
            let n = 0, lastKey = null;
            for (let i = 0; i < queue.length; i++) {
                const it = queue[i];
                if (it.kind === 'break') { lastKey = null; continue; }
                const key = it.stage + '|' + it.phaseAt;
                if (key !== lastKey) { n++; lastKey = key; }
            }
            return n;
        }

        function renderItem(item) {
            if (item.stage) state.step = item.stage;
            if (item.kind === 'image') {
                pushMsg({ id: ++state.seq, role: 'coach', kind: 'image', src: item.src, caption: item.caption ? fmt(item.caption) : '' });
            } else if (item.kind === 'ask') {
                state.messages.push(item.msg);
                if ('currentAsk' in state) state.currentAsk = item.msg;
                scrollBottom();
            } else if (item.kind === 'fn') {
                item.fn();
            } else {
                pushMsg({ id: ++state.seq, role: 'coach', kind: 'text', html: fmt(item.text) });
            }
        }


        function playNext() {
            if (!state.student) return;
            while (queue.length && queue[0].kind === 'break') queue.shift();
            if (!queue.length) { state.pending = 0; return; }
            const key = queue[0].stage + '|' + queue[0].phaseAt;
            while (queue.length) {
                const item = queue[0];
                if (item.kind === 'break') { queue.shift(); break; }
                if (item.stage + '|' + item.phaseAt !== key) break;
                queue.shift();
                renderItem(item);
            }
            state.pending = countSteps();
            scrollBottom();
        }

        function resetCurrentAsk() {
            const m = state.currentAsk;
            if (m) { m.answered = false; m.picked = -1; }
        }

        function pick(m, i) {
            if (m.answered) return;
            m.answered = true;
            m.picked = i;
            if (typeof m._onPick === 'function') m._onPick(i);
        }

        /* ---------- 第一幕：先看效果，再动手 ---------- */
        function startIntro() {
            state.phase = 'intro';
            state.step = 1;
            coachSay('同学你好，我是小智老师。');
            coachSay('今天从驿站寄件最容易被投诉的一件小事说起。');
            showImage(IMG_CASE, '今天导学要做的案例：重量填 12kg，面单上立刻出现红色提醒「超重，需拆分包裹」。');
            stepBreak();
            coachSay('客户来寄件，先自报一个重量。');
            coachSay('普快单件不能超过 10kg，超了就得拆成两个包裹寄。');
            coachSay('这句话必须当场提醒客户。');
            coachSay('不然包裹到了中转场会被打回，客户还得再跑一趟。');
            stepBreak();
            coachSay('可客户常常改口：刚说 12kg，转头又说「我在家称了，只有 8kg」。');
            coachSay('重量一换，提醒也得跟着换。');
            showImage(IMG_OK, '改回 8kg，提醒就消失了，面单恢复干净。');
            stepBreak();
            coachSay('所以这一页你要做的只有一件事：**重量一变，提醒就跟着变**。');
            coachSay('用你已经会的 `v-model`、`@input` 和 `if` 判断，就能先把这个效果做出来。');
            state.phase = 'pain';
            state.step = 2;
            coachSay('右边代码卡里，寄件单已经搭好。');
            coachSay('`weight` 初值是 3，`overTip` 空着。');
            coachSay('还有一个「按上次记录填 12kg」的按钮，客户改口时按它把重量回填。');
            coachSay('这个按钮的代码已经写好，**不要改它**。');
            stepBreak();
            coachSay('留了两个空。');
            coachSay('空① 写一个 `function syncTip() { … }`。');
            coachSay('里面判断重量大于 10，就把 `overTip.value` 写成 `超重，需拆分包裹`。');
            coachSay('没超过 10 就写空字符串。');
            stepBreak();
            coachSay('空② 照抄按钮那行 `@click="fillLast"` 的样子。');
            coachSay('事件换成 `@input`，函数换成 `syncTip`。');
            coachSay('写完点「运行预览」。');
            stepBreak();
            coachSay('我会自动帮你把重量敲成 12、再敲成 8，最后点一次那个按钮。');
            coachSay('一步步看提醒跟不跟得上。');
            showImage(IMG_CASE, '这一幕你要产出的效果：重量 12kg，面单上出现红色提醒。');
        }

        /* ---------- 运行预览 ---------- */
        function run() {
            if (state.running || !canFill.value) return;
            if (window.track) window.track.action('run_preview', state.sectionId);
            state.running = true;
            state.previewHtml = buildPreview(state.holes[0], state.holes[1], state.watchMode);
            if (resultTimer) clearTimeout(resultTimer);
            resultTimer = setTimeout(function () {
                resultTimer = null;
                state.running = false;
                coachReply('预览没把结果送回来，多半是代码里有语法错误。');
                coachReply('先看空① 的花括号有没有配对、引号有没有闭合，改完再点一次「运行预览」。');
            }, 2600);
        }

        function resetCode() {
            state.holes = ['', ''];
            state.execLog = [];
            state.previewHtml = buildPreview('', '', state.watchMode);
            if (state.watchMode) {
                coachReply('空已清空，重新写：`watch(weight, function (n) { … })`，回调里判断新重量超没超过 10。');
            } else {
                coachReply('空已清空，重新来：空① 写 `syncTip` 函数，空② 写输入框上的 `@input="syncTip"`。');
            }
        }

        /* ---------- 探针结果整理成执行记录 ---------- */
        function histLines(data) {
            const lines = [];
            if (data.error) lines.push({ kind: 'err', text: '报错：' + data.error });
            lines.push({ kind: '', text: '刚打开时（3kg）提示：' + tipLabel(data.initial) });
            lines.push({
                kind: tipKind(data.typed) === 'over' ? 'ok' : 'warn',
                text: '手动输成 12kg 后提示：' + tipLabel(data.typed)
            });
            lines.push({
                kind: tipKind(data.cleared) === 'empty' ? 'ok' : 'warn',
                text: '改回 8kg 后提示：' + tipLabel(data.cleared)
            });
            lines.push({
                kind: tipKind(data.afterBtn) === 'over' ? 'ok' : 'err',
                text: '点「按上次记录填 12kg」后提示：' + tipLabel(data.afterBtn) + '（输入框里已经是 ' + (data.weightAfterBtn || '?') + 'kg）'
            });
            return lines;
        }

        /* ---------- 收到 iframe 的探针结果：小智 据此介入 ---------- */
        function onResult(data) {
            if (resultTimer) { clearTimeout(resultTimer); resultTimer = null; }
            state.running = false;

            const now = new Date();
            const time = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
            const lines = histLines(data);
            const logLines = lines.map(function (t) { return { kind: t.kind, text: t.text }; });
            const logs = data.logs || [];
            for (let i = 0; i < logs.length; i++) {
                logLines.push({ kind: logs[i].indexOf('[error]') === 0 ? 'err' : '', text: String(logs[i] || '') });
            }
            state.execLog.unshift({ time: time, lines: logLines });

            if (state.phase === 'pain') handlePain(data, lines);
            else if (state.phase === 'watch') handleWatch(data, lines);
        }

        /* ---------- 第二幕：手输能跟上，点按钮跟不上 ---------- */
        function handlePain(data, lines) {
            const bodyOk = String(state.holes[0] || '').trim() !== '';
            const attrOk = String(state.holes[1] || '').trim() !== '';
            if (!bodyOk || !attrOk) {
                coachReply('空还没填完：' + (!bodyOk ? '空① 的 `syncTip` 函数' : '') + (!bodyOk && !attrOk ? '、' : '') + (!attrOk ? '空② 输入框上的 `@input="syncTip"`' : '') + ' 还是空的。填完再点「运行预览」。');
                return;
            }
            if (data.error) {
                coachReply('代码跑起来报错了：`' + data.error + '`。');
                pushExecCard(lines);
                stepBreak();
                coachSay('先查两处。');
                coachSay('一是 `syncTip` 的花括号有没有配对。');
                coachSay('二是写提示时是不是 `overTip.value`——漏了 `.value`，页面上的字不会变。');
                return;
            }
            const typed = tipKind(data.typed);
            if (typed !== 'over') {
                coachReply('先看第一步：我把输入框敲成 12kg，下面的提醒还是' + tipLabel(data.typed) + '，没出现「超重，需拆分包裹」。');
                pushExecCard(lines);
                stepBreak();
                coachSay('也就是说，`syncTip` 要么没被叫起来，要么叫起来了但条件没成立。');
                coachSay('检查两处：空② 那行是不是真的写成了 `@input="syncTip"`。');
                coachSay('还有空① 里的判断是不是 `weight.value > 10`。');
                return;
            }
            if (tipKind(data.afterBtn) === 'over') {
                /* 两种情况都跟上了，直接收束到讲解幕 */
                stepBreak();
                coachSay('哟，你这一步就直接做对了。');
                coachSay('手输 12 提醒出现，点按钮改重量，提醒也跟着变。');
                coachSay('那我们直接进下一幕，把这个写法的名字正式说清楚。');
                startWatch('你把这一步自己做对了，省下了找问题的时间。');
                return;
            }
            coachReply('第一步成功了：我把重量敲成 12，提醒立刻就出现了 ✅');
            pushExecCard(lines);
            stepBreak();
            coachSay('空① 的判断和空② 那行都写对了。');
            coachSay('接着我改成 8kg，提醒也跟着消失。');
            coachSay('然后我点了预览里那个「按上次记录填 12kg」的按钮。');
            stepBreak();
            coachSay('你刚才应该看到了：**输入框里的数字变回 12，可下面的提醒还是空的**。');
            coachSay('重量是超重的，提醒却没出现。');
            coachSay('看上面那张执行记录的最后一行：输入框里已经是 12kg，提示却是（空）。');
            stepBreak();
            coachSay('问题不在 `syncTip` 里面——你手输 12 的时候它明明是好的。');
            coachSay('问题在**谁去叫它**。');
            coachSay('你把 `@input="syncTip"` 挂在输入框上。');
            coachSay('只有用户真的用手敲输入框，它才会被调用。');
            stepBreak();
            coachSay('按钮是在代码里直接改 `weight.value` 的，没有输入事件。');
            coachSay('所以没有人再叫一次 `syncTip`。');
            stepBreak();
            coachSay('换句业务上的话说：**凡是有可能改重量的地方，都得再手动同步一次提示**。');
            coachSay('今天页面上只有两个入口：手输、按钮。');
            coachSay('以后还会有「扫码称重回填」「批量改重量」「按模板套用」。');
            coachSay('每加一个入口，你都得记得再同步一次，漏一个就出错。');
            stepBreak();
            coachSay('那有没有一种写法，让重量**自己**一变就把这段判断跑一遍？');
            coachSay('有，这就是下一幕要认识的东西。');
            startWatch('');
        }

        /* ---------- 第三幕：命名 watch，改成侦听器写法 ---------- */
        function startWatch(lead) {
            state.phase = 'watch';
            state.step = 3;
            if (state.watchMode) return;
            state.watchMode = true;
            state.holes[0] = '';
            if (lead) coachSay(lead);
            coachSay('这个「值一变，就自己跑一遍」的能力，Vue 已经内置了。');
            coachSay('名字叫 **watch，侦听器**。');
            stepBreak();
            coachSay('写法就一行：`watch(weight, function (n) { … })`。');
            coachSay('第一个参数写你要**盯住的那个数据**。');
            coachSay('第二个参数是「它变了以后要执行的函数」。');
            stepBreak();
            coachSay('回调的参数 `n` 就是变完之后的**新重量**。');
            showImage(IMG_CASE, '这一幕要做到的样子：不用谁去叫，重量变成 12kg，提醒自己就出现在面单上。');
            stepBreak();
            coachSay('右边代码卡已经换成新的空了，把这个写法照抄进空①。');
            coachSay('原来模板上那行 `@input="syncTip"` 已经去掉了。');
            coachSay('不需要再有人手动叫函数。');
            stepBreak();
            coachSay('先把两个坑说在前面。');
            coachSay('**第一，第一个参数写 `weight` 本身，不要写 `weight.value`**。');
            coachSay('**第二，回调里改提示要写 `overTip.value`**。');
            coachSay('漏了 `.value`，面单上的字不会变。');
            stepBreak();
            coachSay('写完点「运行预览」，还是我自动帮你敲 12、敲 8、再点一次按钮。');
            coachSay('这次的标准是：**每一下改动，提醒都自己跟上**。');
        }

        /* ---------- 第三幕结果判定 ---------- */
        function handleWatch(data, lines) {
            if (String(state.holes[0] || '').trim() === '') {
                coachReply('空① 还是空的。');
                coachReply('把 `watch(weight, function (n) { … })` 这行抄进去：判断 `n > 10` 就把提示写上，否则清空。');
                return;
            }
            const logs = data.logs || [];
            let badSource = false;
            for (let i = 0; i < logs.length; i++) {
                if (String(logs[i] || '').indexOf('Invalid watch source') !== -1) badSource = true;
            }
            if (badSource) {
                coachReply('Vue 刚才报了一句 `Invalid watch source`：第一个参数写成了 `weight.value`。');
                pushExecCard(lines);
                stepBreak();
                coachSay('要写 `weight` 本身——交出「盯哪个数据」，不是交出它此刻的值。');
                coachSay('改完再运行一次。');
                return;
            }
            if (data.error) {
                coachReply('跑起来报错了：`' + data.error + '`。');
                pushExecCard(lines);
                stepBreak();
                coachSay('先看两个坑。');
                coachSay('第一个参数要写 `weight` 本身，写 `weight.value` 会被 Vue 拦下来。');
                coachSay('回调里改提示要写 `overTip.value`。');
                return;
            }
            const typed = tipKind(data.typed);
            const after = tipKind(data.afterBtn);
            if (typed === 'over' && after === 'over' && tipKind(data.cleared) === 'empty') {
                goWrap('成了！');
                return;
            }
            if (typed !== 'over') {
                coachReply('我把重量敲成 12kg，面单上还是' + tipLabel(data.typed) + '。');
                pushExecCard(lines);
                stepBreak();
                coachSay('回调没跑起来，或者判断没成立。');
                coachSay('检查三处：第一个参数写的是不是 `weight`。');
                coachSay('判断的是不是 `n > 10`。');
                coachSay('写提示时有没有写 `overTip.value`。');
                return;
            }
            if (after !== 'over') {
                coachReply('手输 12 的时候跟上了，点按钮又没跟上。');
                pushExecCard(lines);
                stepBreak();
                coachSay('说明你的侦听器盯的可能不是 `weight` 本身。');
                coachSay('第一个参数写 `weight`，不要写 `weight.value`。');
                return;
            }
            coachReply('12kg 能出现提醒，可改回 8kg 的时候提醒没清空。');
            pushExecCard(lines);
            stepBreak();
            coachSay('看回调里的 else 分支。');
            coachSay('没超过 10 的时候，要把提示写成空字符串 `overTip.value = ""`。');
        }

        /* ---------- 第四幕：收束命名 + 选择题确认 ---------- */
        function goWrap(lead) {
            state.phase = 'wrap';
            state.step = 4;
            if (lead) coachSay(lead);
            coachSay('这一下你没有手动叫任何人。');
            coachSay('手输跟着变、点按钮也跟着变，连改回 8kg 都自己清空了。');
            stepBreak();
            coachSay('注意刚才发生了什么：**你没有在任何地方手动调用那段判断**。');
            coachSay('按钮只负责改重量，提示自己就跟上了。');
            coachSay('因为 `watch(weight, …)` 等于告诉 Vue：这个数据我盯住了，它一变就把这个函数跑一遍。');
            showImage(IMG_OK, '同一张面单，改回 8kg，提醒自己消失——这一步也是侦听器替你做的。');
            stepBreak();
            coachSay('所以它的正式名字是 **watch，侦听器**。');
            coachSay('盯住一个数据，值变了就执行你写的函数。');
            coachSay('调用时机交给 Vue，不用你满页面去找「哪里改了数据，再同步一次」。');
            stepBreak();
            coachSay('最后确认一下认知，答对就通关。');
            pushAsk('watch 的第一个参数应该写什么？',
                ['weight 本身（要盯住的那个数据）', 'weight.value（当前的重量数字）', '随便写一个函数名'],
                function (i) {
                    if (i === 0) {
                        finish();
                    } else if (i === 1) {
                        resetCurrentAsk();
                        coachReply('写 `weight.value` 交出去的是「此刻的 3」这个数字，Vue 盯着一个数字是看不到变化的。');
                        coachReply('要交出 `weight` 这个数据本身，Vue 才知道盯谁。再选一次。');
                    } else {
                        resetCurrentAsk();
                        coachReply('第一个参数回答的是「盯住谁」，得是重量这个数据。');
                        coachReply('函数名是第二个参数要写的东西。再选一次。');
                    }
                });
        }

        function finish() {
            coachSay('导学完成！你已经亲手体会到：手动同步一次能用，但入口一多就会漏。');
            coachSay('`watch` 把「谁变了就通知我」这件事交给了 Vue。');
            coachSay('接下来去「助学 · 技能学习」看完整写法，助训里还有 5 关等着你自己写。');
            queueFn(function () {
                state.completed = true;
                localStorage.setItem(guideDoneKey(state.sectionId), 'done');
                if (window.track) window.track.action('guide_done', state.sectionId);
            });
        }

        /* ---------- 学生自由提问（走大模型） ---------- */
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
            coachReply(reply);
        }

        function goAssist() {
            location.href = 'quiz.html?section=' + state.sectionId;
        }
        function goCourse() {
            location.href = 'course.html';
        }
        function goLogin() {
            location.href = 'index.html';
        }

        /* ---------- 启动 ---------- */
        function boot() {
            const qs = new URLSearchParams(location.search);
            state.sectionId = qs.get('section') || 'p3-2';
            state.completed = localStorage.getItem(guideDoneKey(state.sectionId)) === 'done';
            if (state.completed && window.track) window.track.action('guide_done', state.sectionId);
            /* 预览一开始就渲染出和代码区一致的寄件单，而不是空白 */
            state.previewHtml = buildPreview(state.holes[0], state.holes[1], state.watchMode);
            if (!state.student) return;
            localStorage.setItem('wb_last_pos', JSON.stringify({ section: state.sectionId, module: 'guide' }));
            startIntro();
            playNext();
        }

        window.addEventListener('message', function (e) {
            const d = e.data || {};
            if (d.type === 'watch-result') onResult(d);
        });

        boot();

        return Object.assign(state, {
            chatBody: chatBody,
            previewFrame: previewFrame,
            canFill: canFill,
            run: run,
            pick: pick,
            playNext: playNext,
            resetCode: resetCode,
            ask: ask,
            goAssist: goAssist,
            goCourse: goCourse,
            goLogin: goLogin
        });
    }
}).mount('#app');
