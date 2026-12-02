/* 预览与评测：拼装框架页 → 写入 iframe → 真实挂载 Vue → 改动数据读 DOM */
window.Runner = (function () {
    let frame = null;
    let vueSource = null;

    function bind(el) {
        frame = el;
    }

    function fetchLevel(file) {
        return fetch('/levels/' + file, { cache: 'no-store' }).then(function (r) {
            if (!r.ok) throw new Error('关卡文件读取失败');
            return r.text();
        });
    }

    function getVueSource() {
        if (!vueSource) {
            vueSource = fetch('/vue.global.js').then(function (r) { return r.text(); });
        }
        return vueSource;
    }

    // 预览页在 srcdoc 里跑，外链脚本会被拦，所以由父页面把 Vue 注入进去，再执行页内的启动脚本
    function assemble(html, codeA, codeB, codeC, codeD, codeE) {
        // 用 split/join，避免学生代码里的 $ 被当成替换模式
        // 只替换占位符本身，保留外面那对 {{ }}，这样填属性名就能变成插值表达式
        return html.split('/*__BLANK_A__*/').join(codeA || '')
            .split('__BLANK_B__').join(codeB || '')
            .split('__BLANK_C__').join(codeC || '')
            .split('__BLANK_D__').join(codeD || '')
            .split('__BLANK_E__').join(codeE || '');
    }

    /**
     * 组件关卡直接拿学生写的整页代码来跑。
     * 学生可以用 push、也可以直接把新项写进数组字面量，甚至重写整段 setup，
     * 只要页面真实渲染结果符合要求就算过，不强制某种写法。
     */
    function prepareFull(full) {
        let html = String(full || '');
        // 外链 vue.global.js 在 srcdoc 里加载不到，去掉，由父页面注入
        html = html.replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*vue\.global\.js[^"']*["'][^>]*>\s*<\/script>/gi, '');
        // 页面里的启动脚本改成纯文本块，避免浏览器解析页面时抢先执行（此时 Vue 还没注入）
        html = html.replace(/<script(?![^>]*\bsrc\s*=)(?![^>]*\btype\s*=)[^>]*>/gi, '<script type="text/plain" id="boot">');
        return html;
    }

    /** 页面来源：组件关卡用学生整页代码，其它关卡用带挖空占位的骨架页 */
    function pageSource(level, codeA, codeB, codeC, codeD, codeE, fullCode) {
        if (level && level.kind === 'component' && fullCode && String(fullCode).indexOf('<html') !== -1) {
            return Promise.resolve(prepareFull(fullCode));
        }
        return fetchLevel(level.file).then(function (html) {
            return assemble(html, codeA, codeB, codeC, codeD, codeE);
        });
    }

    function mount(level, codeA, codeB, codeC, codeD, codeE, fullCode) {
        return Promise.all([pageSource(level, codeA, codeB, codeC, codeD, codeE, fullCode), getVueSource()]).then(function (arr) {
            const full = arr[0];
            const vueSrc = arr[1];
            return new Promise(function (resolve) {
                let settled = false;
                const timer = setTimeout(function () {
                    if (settled) return;
                    settled = true;
                    resolve({ ok: false, message: '页面加载超时，检查一下代码有没有死循环' });
                }, 5000);

                frame.onload = function () {
                    setTimeout(function () {
                        if (settled) return;
                        settled = true;
                        clearTimeout(timer);
                        try {
                            const win = frame.contentWindow;
                            // Vue 必须在 iframe 自己的 window 里执行，否则它会把页面渲染到父文档
                            win.eval(vueSrc);
                            const boot = frame.contentDocument.getElementById('boot');
                            if (!boot) throw new Error('页面里没有找到启动脚本');
                            win.eval(boot.textContent);
                            resolve({ ok: true });
                        } catch (e) {
                            resolve({ ok: false, message: e && e.message ? e.message : String(e) });
                        }
                    }, 20);
                };
                frame.removeAttribute('srcdoc');
                frame.srcdoc = full;
            });
        });
    }

    function norm(v) {
        return String(v === undefined || v === null ? '' : v)
            .replace(/¥/g, '')
            .replace(/\u3000/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // 文本比对用的宽松归一：忽略空白和标点，统一全角/半角与常见符号写法
    function loose(v) {
        return norm(v)
            .replace(/（/g, '(')
            .replace(/）/g, ')')
            .replace(/：/g, ':')
            .replace(/，/g, ',')
            .replace(/、/g, ',')
            .replace(/[×✕✖＊*]/g, 'x')
            .replace(/／/g, '/')
            .replace(/＋/g, '+')
            .replace(/\s+/g, '')
            // 标点只是排版，不影响结论：逗号、冒号、括号、感叹号等一律不计
            .replace(/[，,、：:；;（）()「」“”‘’？！?!]/g, '');
    }

    function same(actual, expect) {
        const a = norm(actual);
        const e = norm(expect);
        if (a === e) return true;
        // 文字类结果：空格多少、全角半角标点、× 写成 x 都不算错，只要文字内容一致
        if (a !== '' && loose(a) === loose(e)) return true;
        const na = Number(a);
        const ne = Number(e);
        if (a !== '' && e !== '' && isFinite(na) && isFinite(ne)) {
            return Math.abs(na - ne) < 0.000001;
        }
        return false;
    }

    // 从文字里按出现顺序取出所有数字，用来判断"说法不同但算出来的账一样"
    function numbersOf(v) {
        const m = norm(v).match(/[0-9]+(?:\.[0-9]+)?/g);
        return m ? m.map(Number) : [];
    }

    /**
     * 单个用例是否通过：
     * ① 与期望文字完全一致（忽略空白和标点）
     * ② 或用例声明了 numbers —— 数字按顺序逐个相等，且关键词齐全，即视为语义一致
     */
    function caseMatches(c, actual) {
        if (same(actual, c.expect)) return { ok: true, why: '' };
        // 数值下限用例（如"时钟至少跳 1 次"）：不要求精确相等，只要求 >= min
        if (typeof c.min === 'number') {
            const nums = numbersOf(actual);
            if (!nums.length) return { ok: false, why: '没读到数字，时钟还没开始走' };
            if (nums[0] < c.min) return { ok: false, why: '时钟还没走起来（读到 ' + nums[0] + '，至少要 ' + c.min + '）' };
            return { ok: true, why: '' };
        }
        if (!c.numbers || !c.numbers.length) return { ok: false, why: '说法和期望不一致' };

        const got = numbersOf(actual);
        if (got.length !== c.numbers.length) {
            return { ok: false, why: '数字个数对不上（你写了 ' + got.length + ' 个，应为 ' + c.numbers.length + ' 个）' };
        }
        for (let i = 0; i < got.length; i++) {
            if (Math.abs(got[i] - c.numbers[i]) > 0.000001) {
                return { ok: false, why: '第 ' + (i + 1) + ' 个数字应为 ' + c.numbers[i] + '，你写的是 ' + got[i] };
            }
        }
        const flat = loose(actual);
        const missing = (c.words || []).filter(function (w) {
            return flat.indexOf(loose(w)) === -1;
        });
        if (missing.length) {
            return { ok: false, why: '缺了这些信息：' + missing.join('、') };
        }
        return { ok: true, why: '' };
    }

    function renderInto(level, codeA, codeB, codeC, codeD, codeE, fullCode) {
        return mount(level, codeA, codeB, codeC, codeD, codeE, fullCode);
    }

    /**
     * 组件关卡评测：学生写的是组件对象 / 注册语句 / 局部注册，
     * 没有「模板绑定」这一处空，判对错完全靠真实挂载后读 DOM + 点按钮看变化。
     * 每关在 levels.js 里提供 check(win, doc, tick)，返回 { checks, cases }。
     */
    async function evaluateComponent(level, codeA, codeB, codeC, codeD, codeE, fullCode) {
        const checks = [];
        const cases = [];

        // 有的关卡要求学生在根模板里自己写组件标签
        if (level.needD) {
            const tagFilled = norm(codeD) !== '';
            checks.push({
                name: '页面里写了组件标签',
                ok: tagFilled,
                detail: tagFilled ? '已写：' + norm(codeD) : '根模板里还没写组件标签，组件没摆到页面上'
            });
            if (!tagFilled) {
                return {
                    passed: false, checks, cases,
                    failReason: '组件标签还没写：' + (level.tagTip || '在根模板 .cards 里写一行 <waybill-card></waybill-card>')
                };
            }
        }

        // 有的关卡还要求填「模板引用 id」（template: '#xxx'）
        if (level.needC) {
            const idFilled = norm(codeC) !== '';
            checks.push({
                name: '模板引用 id 已填写',
                ok: idFilled,
                detail: idFilled ? '已引用：# ' + norm(codeC) : "组件对象里的 template 还写着 '#TODO_C'，要换成上面 template 标签的 id"
            });
            if (!idFilled) {
                return {
                    passed: false, checks, cases,
                    failReason: "组件对象里 template 后面的 id 还没填，去上面 <template id=\"...\"> 抄过来"
                };
            }
        }

        // 有的关卡还要求学生自己写全局注册语句（app.component(...)）
        if (level.needE) {
            const regFilled = /\.component\s*\(/.test(codeE || '');
            checks.push({
                name: '组件已全局注册',
                ok: regFilled,
                detail: regFilled ? '已注册：' + norm(codeE) : 'TODO_E 处还是空的，组件没登记成标签'
            });
            if (!regFilled) {
                return {
                    passed: false, checks, cases,
                    failReason: '还没注册：' + (level.regTip || "在 TODO_E 处写 app.component('waybill-card', WaybillCard);")
                };
            }
        }

        // 有的关卡只要求学生写模板里的组件标签（组件对象和注册都已给好）
        if (level.needB) {
            const tagsFilled = norm(codeB) !== '';
            checks.push({
                name: '页面里写了组件标签',
                ok: tagsFilled,
                detail: tagsFilled ? '已写：' + norm(codeB) : '根模板的 .cards 里还是空的，组件没摆到页面上'
            });
            if (!tagsFilled) {
                return {
                    passed: false, checks, cases,
                    failReason: '组件标签还没写：在根模板 .cards 里写三行 <waybill-card></waybill-card>'
                };
            }
        }

        // 学生可能不用挖空，直接把整页代码改好（比如把新项写进数组字面量），
        // 这种写法同样算填了，判分交给后面的真实渲染检查
        const edited = !!(fullCode && level.codeTemplate &&
            String(fullCode).replace(/\s+/g, '') !== String(level.codeTemplate).replace(/\s+/g, ''));
        const filled = norm(codeA) !== '' || norm(codeB) !== '' || edited;
        checks.push({
            name: '代码区已填写',
            ok: filled,
            detail: filled ? '已填写' : '挖空处还是空的'
        });
        if (!filled) {
            return {
                passed: false, checks, cases,
                failReason: '代码区还是空的，先把这一关要写的组件代码补上'
            };
        }

        const mounted = await mount(level, codeA, codeB, codeC, codeD, codeE, fullCode);
        if (!mounted.ok) {
            checks.push({ name: '代码能正常运行', ok: false, detail: mounted.message });
            return {
                passed: false, checks, cases,
                failReason: '代码没能运行起来：' + mounted.message
            };
        }
        checks.push({ name: '代码能正常运行', ok: true, detail: '页面已成功挂载' });

        const win = frame.contentWindow;
        const doc = frame.contentDocument;
        const tick = function () {
            return new Promise(function (r) { setTimeout(r, 40); });
        };

        let res = { checks: [], cases: [] };
        try {
            if (typeof level.check === 'function') {
                res = await level.check(win, doc, tick);
            }
        } catch (e) {
            checks.push({ name: '检查过程出错', ok: false, detail: String(e && e.message ? e.message : e) });
        }
        (res.checks || []).forEach(function (c) { checks.push(c); });
        (res.cases || []).forEach(function (c) { cases.push(c); });

        const failed = checks.filter(function (c) { return !c.ok; })[0];
        const caseFail = cases.filter(function (c) { return !c.ok; })[0];
        const passed = !failed && !caseFail;

        let failReason = '';
        if (!passed) {
            if (failed) {
                failReason = failed.name + (failed.detail ? '：' + failed.detail : '');
            } else if (caseFail) {
                failReason = '「' + caseFail.name + '」：' + (caseFail.detail || '');
            }
        }

        return { passed: passed, checks: checks, cases: cases, failReason: failReason };
    }

    /**
     * 评测一关
     * 返回 { passed, checks, cases, failReason, stars }
     */
    async function evaluate(level, codeA, codeB, codeC, codeD, codeE, fullCode) {
        // 组件关卡走单独的判定：没有模板绑定空，靠真实渲染结果判断
        if (level.kind === 'component') {
            return evaluateComponent(level, codeA, codeB, codeC, codeD, codeE, fullCode);
        }

        const checks = [];
        const cases = [];

        // ① 模板绑定是否填了
        const bFilled = norm(codeB) !== '';
        checks.push({
            name: '模板绑定处已填写',
            ok: bFilled,
            detail: bFilled ? '已填写：' + norm(codeB) : '挖空 B 还是空的'
        });

        if (!bFilled) {
            return {
                passed: false, checks, cases,
                failReason: '模板绑定处（挖空 B）还没填。那里只需要写属性名，比如 ' + level.prop
            };
        }

        // ③ 真实挂载
        const mounted = await mount(level, codeA, codeB);
        if (!mounted.ok) {
            checks.push({ name: '代码能正常运行', ok: false, detail: mounted.message });
            return {
                passed: false, checks, cases,
                failReason: '代码没能运行起来：' + mounted.message
            };
        }

        const win = frame.contentWindow;
        const doc = frame.contentDocument;
        const t = win.__test__;
        if (!t) {
            checks.push({ name: '代码能正常运行', ok: false, detail: '__test__ 未挂载' });
            return {
                passed: false, checks, cases,
                failReason: '页面没有正常启动，可能有语法错误，先看控制台第一条红字'
            };
        }
        checks.push({ name: '代码能正常运行', ok: true, detail: '页面已成功挂载' });

        const isLifecycleLevel = !!(level.checkMounted || level.checkUpdated || level.checkUnmounted);
        const isWatchLevel = level.kind === 'watch';
        const propWord = (isLifecycleLevel || isWatchLevel) ? '变量' : '计算属性';

        if (t.missing) {
            checks.push({
                name: '找到名为 ' + level.prop + ' 的' + propWord,
                ok: false,
                detail: '没有找到 ' + level.prop + '，检查变量名有没有拼错'
            });
            return {
                passed: false, checks, cases,
                failReason: '没有找到名为 ' + level.prop + ' 的' + propWord + '，检查一下变量名是否写对'
            };
        }
        checks.push({ name: '找到名为 ' + level.prop + ' 的' + propWord, ok: true, detail: '变量名正确' });

        const read = function () {
            const el = doc.querySelector('[data-check="' + level.prop + '"]');
            return el ? el.textContent.trim() : '';
        };
        const tick = function () {
            return new Promise(function (r) { setTimeout(r, 30); });
        };

        // ④ 首屏检查：必须在改动任何数据之前读一次（immediate 这类效果只能在这里验证）
        let firstPaintVal = null;
        if (level.checkFirstPaint) {
            firstPaintVal = read();
        }

        // ⑤ 反应性：改动依赖后结果必须跟着变
        // 生命周期关卡（onMounted/onUpdated）也用同一套判定——react 触发后 DOM 必须变
        // 侦听器关卡跳过：它的每条用例本身就在"改数据看结果"，额外反查会污染初始状态
        let reactive = !!level.skipReact;
        if (!level.skipReact) {
            try {
                level.cases[0].set(t);
                await tick();
                const before = read();
                level.react(t);
                // 关卡声明了 waitAfterReact 就等够时间（时钟关卡要等 1.5s 让 tick 跳）
                const waitMs = level.waitAfterReact || 30;
                await new Promise(function (r) { setTimeout(r, waitMs); });
                const after = read();
                reactive = before !== after;
            } catch (e) {
                reactive = false;
            }
            checks.push({
                name: '数据变了，结果会跟着变',
                ok: reactive,
                detail: reactive ? '改动依赖后页面同步更新' : '改动数据后结果没变，检查一下钩子有没有写对'
            });
        }

        // 写法检查只作参考：行为验证通过时，等价的其它写法不算错
        // 生命周期关卡（checkMounted/checkUpdated/checkUnmounted）的钩子名检查
        const hasMounted = /onMounted\s*[<(]/.test(codeA || '');
        const hasUpdated = /onUpdated\s*[<(]/.test(codeA || '');
        const hasUnmounted = /onUnmounted\s*[<(]/.test(codeA || '');
        const hasComputedText = /computed\s*[<(]/.test(codeA || '');

        if (isLifecycleLevel) {
            // 生命周期关卡：检查对应的钩子名字
            let needHook = level.checkMounted ? 'onMounted' : '';
            if (level.checkUpdated) needHook = (needHook ? needHook + ' + ' : '') + 'onUpdated';
            if (level.checkUnmounted) needHook = (needHook ? needHook + ' + ' : '') + 'onUnmounted';
            // 声明的钩子必须全部出现（&&），不是任意一个（||）
            const hasMountedOk = !level.checkMounted || hasMounted;
            const hasUpdatedOk = !level.checkUpdated || hasUpdated;
            const hasUnmountedOk = !level.checkUnmounted || hasUnmounted;
            const hasNeeded = hasMountedOk && hasUpdatedOk && hasUnmountedOk;
            checks.push({
                name: '使用生命周期钩子（' + needHook + '）',
                ok: hasNeeded || reactive,
                detail: hasNeeded
                    ? '已使用 ' + needHook
                    : (reactive ? '没匹配到钩子名，但行为正确' : '挖空 A 里没有出现对应钩子')
            });
        } else if (isWatchLevel) {
            // 侦听器关卡：检查挖空 A 里是否出现了 watch(
            const hasWatchCall = /watch\s*[<(]/.test(codeA || '') || /watchEffect\s*[<(]/.test(codeA || '');
            checks.push({
                name: '用 watch 创建侦听器',
                ok: hasWatchCall,
                detail: hasWatchCall
                    ? '已使用 watch('
                    : (reactive ? '没匹配到 watch(，但行为正确' : '挖空 A 里没有出现 watch(')
            });
        } else {
            // 原有计算属性关卡
            checks.push({
                name: '用 computed 创建计算属性',
                ok: hasComputedText || reactive,
                detail: hasComputedText
                    ? '已使用 computed('
                    : (reactive ? '没匹配到 computed(，但行为符合计算属性' : '挖空 A 里没有出现 computed(')
            });
        }

        if (level.requireRefs && level.requireRefs.length) {
            const flat = (codeA || '').replace(/\s+/g, '');
            const missing = level.requireRefs.filter(function (k) {
                return flat.indexOf(k.replace(/\s+/g, '')) === -1;
            });
            checks.push({
                name: '引用了 postage 和 serviceFee',
                ok: missing.length === 0 || reactive,
                detail: missing.length === 0
                    ? '两个计算属性都引用到了'
                    : (reactive ? '没匹配到关键字，但结果会随依赖变化，建议直接引用 postage.value / serviceFee.value' : '缺少：' + missing.join('、'))
            });
        }

        // ⑤ 逐条跑用例
        let allOk = true;
        let firstFail = '';

        // 首屏结论并入用例列表：读数发生在所有 set 之前，immediate 漏写在这里会立刻暴露
        if (level.checkFirstPaint) {
            const fp = level.checkFirstPaint;
            const hitFp = caseMatches(fp, firstPaintVal || '');
            cases.unshift({
                name: fp.name,
                ok: hitFp.ok,
                actual: firstPaintVal || '',
                expect: fp.expect
            });
            if (!hitFp.ok) {
                allOk = false;
                firstFail = '「' + fp.name + '」：你显示「' + (firstPaintVal || '（空）') + '」，期望「' + fp.expect + '」';
            }
        }
        for (let i = 0; i < level.cases.length; i++) {
            const c = level.cases[i];
            let actual = '';
            try {
                c.set(t);
                // 时钟关卡等够时间让 tick 跳，其它关卡默认等 30ms
                const waitMs = level.waitAfterReact || 30;
                await new Promise(function (r) { setTimeout(r, waitMs); });
                actual = read();
            } catch (e) {
                actual = '（运行出错）';
            }
            const hit = caseMatches(c, actual);
            const ok = hit.ok;
            cases.push({
                name: c.name,
                ok: ok,
                actual: actual,
                expect: c.expect
            });
            if (!ok && allOk) {
                allOk = false;
                firstFail = '「' + c.name + '」：你显示「' + actual + '」，期望「' + c.expect + '」'
                    + (hit.why ? '（' + hit.why + '）' : '');
            }
        }

        // 判对错只看真实运行结果：反应性 + 用例全过
        const passed = reactive && allOk;

        let failReason = '';
        if (!passed) {
            if (!reactive) {
                if (isLifecycleLevel) {
                    failReason = '改动数据后结果没变，说明钩子没把数据写到页面上，检查 onMounted / onUpdated 里有没有给模板用的变量赋值';
                } else if (isWatchLevel) {
                    failReason = '改动数据后结果没变，说明侦听器没生效。检查 watch 的第一个参数写的是不是 ref 本身（写成 weight.value 就再也盯不上了）';
                } else {
                    failReason = '改动数据后结果没变，这说明它不是计算属性（普通变量不会跟着数据变化）';
                }
            } else {
                failReason = firstFail;
            }
        }

        return { passed: passed, checks: checks, cases: cases, failReason: failReason };
    }

    return {
        bind: bind,
        renderInto: renderInto,
        evaluate: evaluate,
        same: same,
        caseMatches: caseMatches
    };
})();
