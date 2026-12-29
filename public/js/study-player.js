/* ==================== 助学 · 技能点学习播放器 ====================
 * 数据来自 study-data.js（预编排剧本，不调用大模型）。
 * 特点：
 *   1. 代码面板分「HTML 结构」与「script 脚本」两块，骨架常驻，进页面就看正题；
 *   2. 代码带 IDE 级语法高亮；
 *   3. 支持「回填」：写到一半发现缺东西，光标跳回上面把行改掉（revise）；
 *   4. 每行带写入顺序编号，过程可乱、成品可还原；
 *   5. 每步末尾给结构化小结，把过程压回清单。
 */
(function () {
    const Vue = window.Vue;
    const reactive = Vue.reactive;
    const ref = Vue.ref;
    const nextTick = Vue.nextTick;

    /* ==================== 语法高亮 ==================== */
    const KW = ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'new', 'this', 'true', 'false', 'null', 'undefined', 'typeof'];
    const BI = ['Vue', 'ref', 'reactive', 'createApp', 'computed', 'watch', 'onMounted'];

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function sp(cls, text) {
        if (!cls) return esc(text);
        return '<span class="hl-' + cls + '">' + esc(text) + '</span>';
    }

    function hlJs(code) {
        let out = '';
        let i = 0;
        const n = code.length;
        while (i < n) {
            const ch = code[i];
            if (ch === '/' && code[i + 1] === '/') { out += sp('cmt', code.slice(i)); break; }
            if (ch === '/' && code[i + 1] === '*') {
                const e = code.indexOf('*/', i + 2);
                const end = e < 0 ? n : e + 2;
                out += sp('cmt', code.slice(i, end));
                i = end;
                continue;
            }
            if (ch === '"' || ch === "'" || ch === '`') {
                let j = i + 1;
                while (j < n && code[j] !== ch) { if (code[j] === '\\') j++; j++; }
                out += sp('str', code.slice(i, Math.min(j + 1, n)));
                i = j + 1;
                continue;
            }
            if (ch === '{' && code[i + 1] === '{') {
                const e = code.indexOf('}}', i);
                const end = e < 0 ? n : e + 2;
                out += sp('interp', code.slice(i, end));
                i = end;
                continue;
            }
            if (/[A-Za-z_$]/.test(ch)) {
                let j = i;
                while (j < n && /[A-Za-z0-9_$]/.test(code[j])) j++;
                const w = code.slice(i, j);
                let cls = '';
                if (KW.indexOf(w) >= 0) cls = 'kw';
                else if (BI.indexOf(w) >= 0) cls = 'bi';
                else if (/^\s*\(/.test(code.slice(j))) cls = 'fn';
                out += sp(cls, w);
                i = j;
                continue;
            }
            if (/[0-9]/.test(ch)) {
                let j = i;
                while (j < n && /[0-9.]/.test(code[j])) j++;
                out += sp('num', code.slice(i, j));
                i = j;
                continue;
            }
            if ('=<>+-!&|?:(){}[],;.*'.indexOf(ch) >= 0) { out += sp('punc', ch); i++; continue; }
            out += esc(ch);
            i++;
        }
        return out;
    }

    function hlHtml(code) {
        let out = '';
        let i = 0;
        const n = code.length;
        while (i < n) {
            if (code.slice(i, i + 4) === '<!--') {
                const e = code.indexOf('-->', i);
                const end = e < 0 ? n : e + 3;
                out += sp('cmt', code.slice(i, end));
                i = end;
                continue;
            }
            if (code[i] === '<') {
                let j = i + 1;
                out += sp('punc', '<');
                if (code[j] === '/') { out += sp('punc', '/'); j++; }
                let k = j;
                while (k < n && /[A-Za-z0-9-]/.test(code[k])) k++;
                if (k > j) { out += sp('tag', code.slice(j, k)); j = k; }
                while (j < n && code[j] !== '>') {
                    const ch = code[j];
                    if (/[A-Za-z@:#]/.test(ch)) {
                        let m = j;
                        while (m < n && /[A-Za-z0-9_@:#.-]/.test(code[m])) m++;
                        out += sp('attr', code.slice(j, m));
                        j = m;
                        continue;
                    }
                    if (ch === '"' || ch === "'") {
                        let m = j + 1;
                        while (m < n && code[m] !== ch) m++;
                        out += sp('str', code.slice(j, Math.min(m + 1, n)));
                        j = m + 1;
                        continue;
                    }
                    out += sp('punc', ch);
                    j++;
                }
                if (code[j] === '>') { out += sp('punc', '>'); j++; }
                i = j;
                continue;
            }
            if (code[i] === '{' && code[i + 1] === '{') {
                const e = code.indexOf('}}', i);
                const end = e < 0 ? n : e + 2;
                out += sp('interp', code.slice(i, end));
                i = end;
                continue;
            }
            let k = i;
            while (k < n && code[k] !== '<' && !(code[k] === '{' && code[k + 1] === '{')) k++;
            out += esc(code.slice(i, k));
            i = k;
        }
        return out;
    }

    function hlCode(code, lang) {
        return lang === 'html' ? hlHtml(code) : hlJs(code);
    }

    /* ==================== 技能点学习播放器 ==================== */
    function create(sectionId) {
        const sec = (window.STUDY_SECTIONS && window.STUDY_SECTIONS[sectionId]) || null;

        /* 技能点清单：配置了 skills 就按清单排；没有就把老的单份 script 当成第 1 个技能点。
           每个技能点可以用自己的 script，没写的沿用外层的 script。 */
        const skillList = [];
        if (sec) {
            if (sec.skills && sec.skills.length) {
                sec.skills.forEach(function (s, i) {
                    if (s.hidden) return;
                    skillList.push({
                        id: s.id || ('skill-' + i),
                        name: s.name || ('技能点 ' + (i + 1)),
                        desc: s.desc || '',
                        level: s.level || '',
                        script: s.script || sec.script
                    });
                });
            } else if (sec.script) {
                skillList.push({ id: 'default', name: sec.script.title || '技能点', desc: '', script: sec.script });
            }
        }

        let skill = null;   /* 当前技能点 */
        let sk = { htmlTop: [], htmlBottom: '', jsTop: [], jsBottom: '' };
        let flat = [];
        let uid = 0;
        let order = 0;

        const study = reactive({
            has: skillList.length > 0,
            menuOpen: false,
            skillIndex: 0,
            skillName: '',
            skillLevel: '',
            skills: skillList.map(function (s) {
                return { id: s.id, name: s.name, desc: s.desc, level: s.level };
            }),
            begun: false,
            finished: false,
            busy: false,
            auto: false,
            fileTitle: '',
            stepCount: 0,
            stepIdx: 0,
            feed: [],
            htmlLines: [],
            jsLines: [],
            activeLid: '',
            runUnlocked: false,
            /* 右侧醒目提示气泡：跟着当前讲解的那一行代码走，带箭头指向它 */
            ann: { show: false, lid: '', text: '', region: 'js' },
            previewHtml: '',
            /* 最终效果预览：技能点声明 previewDemo 后，可在运行看看旁先看成品效果 */
            demoEnabled: false,
            demoHtml: '',
            /* 台词重点高亮：技能点声明 highlights 关键词，小智台词里出现即高亮 */
            hlWords: [],
            /* 知识卡：开场白后先在对话框亮出，可点击放大到屏幕中间（遮罩） */
            kc: null,
            cardOpen: false
        });

        /* 已揭示的「整块替换」项：tag → 替换项（不在 feed 里，单独维护以保持 feed/flat 长度对齐） */
        const revealedReplace = {};
        function recomputeReplaceUpTo(flatIdx) {
            for (const k in revealedReplace) delete revealedReplace[k];
            for (let i = 0; i <= flatIdx && i < flat.length; i++) {
                const it = flat[i];
                if (it.kind === 'replace') revealedReplace[it.tag] = it;
            }
        }

        /* 摊平剧本：welcome → [步头 + 代码行/回填行 + 小结 + 步尾] × N */
        function buildFlat() {
            flat = [];
            uid = 0;
            order = 0;
            const script = skill.script;
            /* 知识卡放在最前面：进页面先看知识卡，点「下一步」才开始小智的助学话术 */
            if (script.knowledgeCard) {
                flat.push({ kind: 'card', card: script.knowledgeCard, _id: uid++ });
            }
            flat.push({ kind: 'welcome', say: script.welcome || '', _say: '', _id: uid++ });
            script.steps.forEach(function (st, si) {
                flat.push({ kind: 'head', step: si, title: st.title, intro: st.intro || '', _id: uid++ });
                st.lines.forEach(function (ln) {
                    /* 整块替换：删掉某 tag 的一组旧行，在原位插入一行新代码 */
                    if (ln.replace) {
                        order++;
                        flat.push({
                            kind: 'replace', step: si, _id: uid++, order: order,
                            lid: ln.id || ('R' + (uid - 1)),
                            tag: ln.replace, region: ln.region || 'js',
                            lang: ln.lang || 'js',
                            code: ln.code, cls: ln.cls || '', say: ln.say || '',
                            ann: ln.ann || '', _code: '', _say: ''
                        });
                        return;
                    }
                    /* 回填：改已有的某一行 */
                    if (ln.revise) {
                        flat.push({
                            kind: 'revise', step: si, _id: uid++, lid: ln.revise,
                            code: ln.code, say: ln.say || '', ann: ln.ann || '', _code: '', _say: ''
                        });
                        return;
                    }
                    order++;
                    flat.push({
                        kind: 'line', step: si, _id: uid++, order: order,
                        lid: ln.id || ('L' + (uid - 1)),
                        region: ln.region || 'js',
                        lang: ln.lang || (ln.region === 'tags' || ln.region === 'tpl' ? 'html' : 'js'),
                        code: ln.code, cls: ln.cls || '', say: ln.say || '',
                        tag: ln.tag || '', dim: !!ln.dim, ann: ln.ann || '', _code: '', _say: ''
                    });
                });
                if (st.recap && st.recap.length) {
                    flat.push({ kind: 'recap', step: si, items: st.recap, _id: uid++ });
                }
                if (st.outro) flat.push({ kind: 'outro', step: si, say: st.outro, _say: '', _id: uid++ });
            });
        }

        const chatEl = ref(null);
        const htmlEl = ref(null);   /* HTML 结构卡 */
        const codeEl = ref(null);   /* script 卡 */
        const entries = {};
        let autoTimer = null;

        function scrollChat() {
            nextTick(function () {
                if (chatEl.value) chatEl.value.scrollTop = chatEl.value.scrollHeight;
            });
        }
        /* 代码面板滚动统一走 scrollCurIntoView / scrollToLid：只保证目标行可见，不强行拉到底 */
        function scrollToLid(lid) {
            nextTick(function () {
                if (!lid) return;
                const box = (codeEl.value && codeEl.value.querySelector('[data-lid="' + lid + '"]')) ? codeEl.value : htmlEl.value;
                if (!box) return;
                const el = box.querySelector('[data-lid="' + lid + '"]');
                if (!el) return;
                /* 只滚代码面板内部，不带动整个页面 */
                const top = el.offsetTop;
                const h = box.clientHeight;
                const lineH = el.offsetHeight || 24;
                box.scrollTop = Math.max(0, top - Math.floor(h / 2) + Math.floor(lineH / 2));
            });
        }

        /* 右侧提示气泡：定位到当前讲解行的右侧，带左箭头指向该行 */
        function clearAnno() {
            study.ann.show = false;
            study.ann.lid = '';
            study.ann.text = '';
            renderAnno();
        }
        /* 让正在讲的那一行始终出现在代码可视区（回填到顶部时也不用手动往上找） */
        function scrollCurIntoView() {
            [htmlEl, codeEl].forEach(function (boxRef) {
                const box = boxRef.value;
                if (!box) return;
                const line = box.querySelector('.cl.cur');
                if (!line) return;
                const top = line.offsetTop;
                const h = box.clientHeight;
                const lineH = line.offsetHeight || 24;
                const margin = 36;
                if (top < box.scrollTop + margin || top + lineH > box.scrollTop + h - margin) {
                    box.scrollTop = Math.max(0, top - Math.floor(h / 2) + Math.floor(lineH / 2));
                }
            });
        }
        function renderAnno() {
            nextTick(function () {
                [htmlEl, codeEl].forEach(function (box) {
                    if (!box.value) return;
                    const card = box.value.parentElement;
                    const anno = card ? card.querySelector('.code-anno') : null;
                    if (!anno) return;
                    if (!study.ann.show || !study.ann.lid) { anno.classList.remove('on'); return; }
                    const wantHtml = (study.ann.region === 'tags' || study.ann.region === 'tpl');
                    const isHtml = (box === htmlEl);
                    if (wantHtml !== isHtml) { anno.classList.remove('on'); return; }
                    anno.textContent = study.ann.text;
                    anno.classList.add('on');
                });
            });
        }

        function curStepFromFeed() {
            for (let i = study.feed.length - 1; i >= 0; i--) {
                if (study.feed[i].kind === 'head') return study.feed[i].step;
            }
            return 0;
        }

        const staticEdits = {};
        let staticIds = {};
        function staticEntry(item, lang) {
            const raw = (typeof item === 'string') ? item : String(item && item.code != null ? item.code : '');
            const id = (typeof item === 'string') ? '' : (item && item.id ? item.id : '');
            const edited = !!(id && staticEdits[id] != null);
            const code = edited ? staticEdits[id] : raw;
            if (id) staticIds[id] = true;
            return reactive({
                lid: id, order: 0, no: 0, html: hlCode(code, lang),
                cls: '', dim: !edited, cur: false, edited: edited, editing: false, item: null
            });
        }
        function lineEntry(item) {
            let e = entries[item.lid];
            if (!e) {
                e = reactive({
                    lid: item.lid, order: item.order, no: 0, html: '',
                    cls: '', dim: false, cur: false, edited: false, editing: false, item: item
                });
                entries[item.lid] = e;
            }
            e.html = hlCode(item._code || item.code, item.lang);
            e.cls = item.cls || '';
            e.dim = !!item.dim;
            return e;
        }

        function rebuild() {
            staticIds = {};
            const cur = curStepFromFeed();
            study.stepIdx = cur;

            const items = study.feed.filter(function (it) { return it.kind === 'line'; });
            const htmlArr = [];
            const jsArr = [];

            /* 给定一组 region，按揭示顺序吐出显示行：遇到被替换的 tag，整块跳过、在首行位置插入替换行 */
            function sequenceFor(regions) {
                const out = [];
                const emitted = {};
                items.forEach(function (it) {
                    if (regions.indexOf(it.region) < 0) return;
                    const rep = revealedReplace[it.tag];
                    if (rep) {
                        if (!emitted[rep.tag]) { out.push(lineEntry(rep)); emitted[rep.tag] = true; }
                        return;
                    }
                    out.push(lineEntry(it));
                });
                return out;
            }

            sk.htmlTop.forEach(function (c) { htmlArr.push(staticEntry(c, 'html')); });
            sequenceFor(['tags']).forEach(function (e) { htmlArr.push(e); });
            if (sk.htmlBottom) htmlArr.push(staticEntry(sk.htmlBottom, 'html'));
            sequenceFor(['tpl']).forEach(function (e) { htmlArr.push(e); });

            sk.jsTop.forEach(function (c) { jsArr.push(staticEntry(c, 'js')); });
            sequenceFor(['js']).forEach(function (e) { jsArr.push(e); });
            if (sk.jsBottom) jsArr.push(staticEntry(sk.jsBottom, 'js'));

            let no = 1;
            htmlArr.forEach(function (e) { e.no = no++; });
            jsArr.forEach(function (e) { e.no = no++; });

            const visible = items.filter(function (it) { return it.step === cur && !it.dim; });
            const lastItem = visible[visible.length - 1] || null;
            htmlArr.forEach(function (e) {
                e.cur = study.activeLid ? e.lid === study.activeLid : (!!lastItem && e.item === lastItem);
            });
            jsArr.forEach(function (e) {
                e.cur = study.activeLid ? e.lid === study.activeLid : (!!lastItem && e.item === lastItem);
            });

            study.htmlLines = htmlArr;
            study.jsLines = jsArr;
            /* 运行预览默认在第三步（使用组件）走完后解锁；技能点可用 runAfterStep 指定提前解锁。
               解锁条件 = 该步 lines + recap + outro 全部揭示。 */
            const runStep = (skill && skill.script.runAfterStep != null) ? skill.script.runAfterStep : 2;
            const runSt = skill && skill.script.steps[runStep];
            const runTotal = runSt ? runSt.lines.filter(function (l) { return !l.revise && !l.replace; }).length : 0;
            const runLinesDone = items.filter(function (it) { return it.step === runStep; }).length >= runTotal;
            const runRecapDone = !runSt || !runSt.recap || !runSt.recap.length
                || study.feed.some(function (it) { return it.kind === 'recap' && it.step === runStep; });
            const runOutroDone = !runSt || !runSt.outro
                || study.feed.some(function (it) { return it.kind === 'outro' && it.step === runStep; });
            study.runUnlocked = !!runSt && runLinesDone && runRecapDone && runOutroDone;
            if (!study.runUnlocked) study.previewHtml = '';
            /* 只重建内容，不动滚动位置：换步、小结、回填时视线停在原处 */
            renderAnno();
        }

        function applyRetire(stepIdx) {
            const st = skill && skill.script.steps[stepIdx];
            if (!st || !st.retire) return;
            study.feed.forEach(function (it) {
                if (it.kind === 'line' && it.tag === st.retire) it.dim = true;
            });
        }
        function applyRetireBack(stepIdx) {
            const st = skill && skill.script.steps[stepIdx];
            if (!st || !st.retire) return;
            study.feed.forEach(function (it) {
                if (it.kind === 'line' && it.tag === st.retire) it.dim = false;
            });
        }

        function syncEntry(lid) {
            const e = entries[lid];
            if (!e) return;
            e.html = hlCode(e.item ? (e.item._code || e.item.code) : '', e.item ? e.item.lang : 'js');
            e.dim = e.item ? !!e.item.dim : false;
        }

        function typeCode(item) {
            if (item.dim) { item._code = item.code; return Promise.resolve(); }
            return new Promise(function (resolve) {
                const full = String(item.code);
                let i = 0;
                const timer = setInterval(function () {
                    i += 3;
                    if (i >= full.length) {
                        item._code = full;
                        syncEntry(item.lid);
                        clearInterval(timer);
                        resolve();
                        return;
                    }
                    item._code = full.slice(0, i);
                    syncEntry(item.lid);
                    scrollCurIntoView();
                }, 16);
            });
        }

        function typeSay(item) {
            const full = String(item.say || '');
            if (!full) return Promise.resolve();
            if (window.track) window.track.dialogue('assist', 'preset', sectionId);
            return new Promise(function (resolve) {
                let i = 0;
                const timer = setInterval(function () {
                    i += 2;
                    if (i >= full.length) {
                        item._say = full;
                        clearInterval(timer);
                        scrollChat();
                        resolve();
                        return;
                    }
                    item._say = full.slice(0, i);
                    scrollChat();
                }, 16);
            });
        }

        function afterReveal() {
            if (study.feed.length >= flat.length) {
                study.finished = true;
                stopAuto();
                if (window.track) window.track.action('study_done', sectionId);
                return;
            }
            if (study.auto) {
                clearTimeout(autoTimer);
                autoTimer = setTimeout(revealNext, 850);
            }
        }

        function revealNext() {
            if (!study.has || study.busy) return;
            const item = flat[study.feed.length];
            if (!item) { study.finished = true; stopAuto(); return; }
            study.finished = false;
            clearAnno();

            if (item.kind === 'head') {
                applyRetire(item.step);
                study.activeLid = '';
                study.feed.push(item);
                rebuild();
                scrollChat();
                afterReveal();
                return;
            }
            /* 知识卡：放在最前面，进入页面先展示，不占小智对话 */
            if (item.kind === 'card') {
                study.feed.push(item);
                rebuild();
                scrollChat();
                afterReveal();
                return;
            }
            /* 小结卡、开场白、步尾总结：整块出现 */
            if (item.kind === 'welcome' || item.kind === 'outro') {
                item._say = item.say;
                study.feed.push(item);
                rebuild();
                if (window.track) window.track.dialogue('assist', 'preset', sectionId);
                scrollChat();
                afterReveal();
                return;
            }
            if (item.kind === 'recap') {
                study.feed.push(item);
                rebuild();
                scrollChat();
                afterReveal();
                return;
            }

            /* 回填：跳回上面某一行，把内容改掉 */
            if (item.kind === 'revise') {
                const target = study.feed.filter(function (it) { return it.kind === 'line' && it.lid === item.lid; })[0];
                study.busy = true;
                study.feed.push({ kind: 'say', step: item.step, say: item.say, _say: '', _id: item._id });
                const sayItem = study.feed[study.feed.length - 1];
                /* 骨架里带 id 的既有行：直接改静态行，不涉及逐字回填 */
                if (!target && staticIds[item.lid]) {
                    staticEdits[item.lid] = item.code;
                    study.activeLid = item.lid;
                    rebuild();
                    scrollToLid(item.lid);
                    if (item.ann) {
                        study.ann.show = true; study.ann.lid = item.lid;
                        study.ann.text = item.ann; study.ann.region = 'js';
                        renderAnno();
                    }
                    typeSay(sayItem).then(function () { study.busy = false; afterReveal(); });
                    return;
                }
                if (!target) { study.busy = false; afterReveal(); return; }
                study.activeLid = target.lid;
                const e = entries[target.lid];
                if (e) e.editing = true;
                target._code = '';
                syncEntry(target.lid);
                rebuild();
                scrollChat();
                scrollToLid(target.lid);
                if (item.ann) {
                    study.ann.show = true; study.ann.lid = target.lid;
                    study.ann.text = item.ann; study.ann.region = target.region;
                    renderAnno();
                }
                const p1 = new Promise(function (resolve) {
                    const full = String(item.code);
                    let i = 0;
                    const timer = setInterval(function () {
                        i += 3;
                        if (i >= full.length) {
                            target._code = full;
                            target.code = full;
                            syncEntry(target.lid);
                            clearInterval(timer);
                            resolve();
                            return;
                        }
                        target._code = full.slice(0, i);
                        syncEntry(target.lid);
                    }, 16);
                });
                Promise.all([p1, typeSay(sayItem)]).then(function () {
                    if (e) { e.editing = false; e.edited = true; }
                    study.busy = false;
                    afterReveal();
                });
                return;
            }

            /* 整块替换：旧模板那一组行整块消失，在原位打出一行新代码 */
            if (item.kind === 'replace') {
                study.busy = true;
                revealedReplace[item.tag] = item;
                study.feed.push({ kind: 'say', step: item.step, say: item.say, _say: '', _id: item._id });
                const sayItem = study.feed[study.feed.length - 1];
                study.activeLid = item.lid;
                item._code = '';
                rebuild();
                scrollChat();
                scrollCurIntoView();
                if (item.ann) {
                    study.ann.show = true; study.ann.lid = item.lid;
                    study.ann.text = item.ann; study.ann.region = item.region;
                    renderAnno();
                }
                Promise.all([typeCode(item), typeSay(sayItem)]).then(function () {
                    study.busy = false;
                    afterReveal();
                });
                return;
            }

            /* 普通代码行 */
            study.busy = true;
            study.activeLid = '';
            study.feed.push(item);
            rebuild();
            item._code = '';
            item._say = '';
            scrollCurIntoView();
            scrollChat();
            if (item.ann) {
                study.ann.show = true; study.ann.lid = item.lid;
                study.ann.text = item.ann; study.ann.region = item.region;
                renderAnno();
            }
            Promise.all([typeCode(item), typeSay(item)]).then(function () {
                study.busy = false;
                afterReveal();
            });
        }

        function prev() {
            if (!study.has || study.busy || !study.feed.length) return;
            stopAuto();
            study.finished = false;
            const removed = study.feed.pop();
            if (removed && removed.kind === 'head') applyRetireBack(removed.step);
            /* 回退的若是某次「替换」的讲解，把整块替换撤销，旧模板还原 */
            if (removed && removed.kind === 'say') {
                const origin = flat.filter(function (it) { return it._id === removed._id; })[0];
                if (origin && origin.kind === 'replace') delete revealedReplace[origin.tag];
            }
            study.activeLid = '';
            clearAnno();
            rebuild();
            scrollCurIntoView();
            scrollChat();
        }

        function jump(si) {
            if (!study.has || study.busy) return;
            stopAuto();
            study.finished = false;
            study.previewHtml = '';
            let target = -1;
            flat.forEach(function (it, i) {
                if (it.kind === 'head' && it.step === si) target = i;
            });
            if (target < 0) return;
            skill.script.steps.forEach(function (st, i) { applyRetireBack(i); });
            study.feed = flat.slice(0, target + 1);
            recomputeReplaceUpTo(target);
            applyRetire(si);
            study.activeLid = '';
            clearAnno();
            rebuild();
            scrollCurIntoView();
            scrollChat();
        }

        function reset() {
            if (!study.has || study.busy) return;
            stopAuto();
            Object.keys(entries).forEach(function (k) { delete entries[k]; });
            recomputeReplaceUpTo(-1);
            clearAnno();
            study.begun = false;
            study.feed = [];
            study.htmlLines = [];
            study.jsLines = [];
            study.stepIdx = 0;
            study.activeLid = '';
            study.finished = false;
            study.previewHtml = '';
            study.demoHtml = '';
            study.cardOpen = false;
            rebuild();
            begin();
        }

        /* 进页面只出开场白，停在这里等学生自己点「下一步」，不自动连播 */
        function begin() {
            if (!study.has || study.begun) return;
            study.begun = true;
            study.auto = false;
            revealNext();
        }

        function toggleAuto() {
            if (!study.has) return;
            study.auto = !study.auto;
            if (study.auto) {
                if (!study.busy) revealNext();
            } else {
                clearTimeout(autoTimer);
            }
        }
        function stopAuto() {
            study.auto = false;
            clearTimeout(autoTimer);
        }

        function run() {
            if (!skill || !skill.script.buildDemo || !study.runUnlocked) return;
            study.demoHtml = '';
            study.previewHtml = skill.script.buildDemo(study.stepIdx);
            if (window.track) window.track.action('study_run', sectionId);
        }

        /* 最终效果预览：还没写完也能先看这一节做出来是什么样（每个技能点都带，传最后一步拿到成品效果） */
        function toggleDemo() {
            if (!skill || !skill.script.buildDemo) return;
            if (study.demoHtml) { study.demoHtml = ''; return; }
            study.previewHtml = '';
            study.demoHtml = skill.script.buildDemo(skill.script.steps.length);
            if (window.track) window.track.action('study_demo_preview', sectionId);
        }

        /* 把剧本里学生要学的代码收成最终成品：骨架 + 每一步写出的行，自动应用回填与整块替换。
           只保留学生学的那部分 HTML 结构和 script，不包含演示页的模拟数据、按钮和日志。 */
        function lessonCode(script) {
            const sk = script.skeleton || {};
            const revisions = {};
            const replacements = {};
            const lines = [];
            (script.steps || []).forEach(function (st) {
                (st.lines || []).forEach(function (ln) {
                    if (ln.replace) { replacements[ln.replace] = ln; return; }
                    if (ln.revise) { revisions[ln.revise] = ln; return; }
                    lines.push({ region: ln.region || 'js', code: ln.code, id: ln.id || '', tag: ln.tag || '' });
                });
            });
            lines.forEach(function (it) {
                if (it.id && revisions[it.id]) it.code = revisions[it.id].code;
            });
            function staticCode(item) {
                if (typeof item === 'string') return item;
                if (item && item.id && revisions[item.id]) return revisions[item.id].code;
                return (item && item.code != null) ? item.code : '';
            }
            function collect(regions) {
                const out = [];
                const emitted = {};
                lines.forEach(function (it) {
                    if (regions.indexOf(it.region) < 0) return;
                    const rep = it.tag ? replacements[it.tag] : null;
                    if (rep) {
                        if (!emitted[rep.tag]) { out.push(rep.code); emitted[rep.tag] = true; }
                        return;
                    }
                    out.push(it.code);
                });
                return out;
            }
            const html = [];
            (sk.htmlTop || []).forEach(function (it) { html.push(staticCode(it)); });
            collect(['tags']).forEach(function (c) { html.push(c); });
            if (sk.htmlBottom) html.push(sk.htmlBottom);
            collect(['tpl']).forEach(function (c) { html.push(c); });
            const js = [];
            (sk.jsTop || []).forEach(function (it) { js.push(staticCode(it)); });
            collect(['js']).forEach(function (c) { js.push(c); });
            if (sk.jsBottom) js.push(sk.jsBottom);
            return { html: html.join('\n'), js: js.join('\n') };
        }

        /* 下载本技能点学生学到的完整代码：只含代码面板里学的那部分，离线双击也能运行 */
        function download() {
            if (!skill) return;
            const script = skill.script;
            const name = ('技能点' + (study.skillIndex + 1) + '-' + study.skillName)
                .replace(/[\\/:*?"<>|·\s]+/g, '-')
                .replace(/-+/g, '-')
                .replace(/^-+|-+$/g, '') || 'index';
            const code = lessonCode(script);
            const isBrowserPage = /<script/i.test(code.js);
            if (!isBrowserPage) {
                /* 非浏览器单页的课（如 Node 接口、工程化命令）：原样导出代码面板里的内容 */
                const text = [
                    '/* ===== HTML 结构 ===== */',
                    code.html,
                    '',
                    '/* ===== script · 页面代码 ===== */',
                    code.js
                ].join('\n');
                saveFile(text, name + '.txt', 'text/plain;charset=utf-8');
                return;
            }
            /* 样式取自效果页：公共样式 + 效果图标注样式全部带上，
               保证下载出来的页面和「先看效果」里看到的一模一样；取不到就不加样式 */
            let css = '';
            if (script.buildDemo) {
                try {
                    const demo = String(script.buildDemo(script.steps.length) || '');
                    const blocks = [];
                    demo.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, function (all, body) {
                        if (body && body.trim()) blocks.push(body.trim());
                        return all;
                    });
                    css = blocks.join('\n');
                } catch (e) { css = ''; }
            }
            let out = [
                '<!DOCTYPE html>',
                '<html lang="zh-CN">',
                '<head>',
                '<meta charset="UTF-8">',
                '<title>' + esc(skill.name || '技能学习') + '</title>',
                css ? '<style>\n' + css + '\n</style>' : '',
                '</head>',
                '<body>',
                code.html,
                code.js,
                '</body>',
                '</html>'
            ].filter(function (s) { return s !== ''; }).join('\n');
            if (window.track) window.track.action('study_download', sectionId);

            const libs = [
                { src: 'vue.global.js', re: /<script\s+src=["']vue\.global\.js["']\s*><\/script>/i },
                { src: 'vue-router.global.js', re: /<script\s+src=["']vue-router\.global\.js["']\s*><\/script>/i },
                { src: 'axios.min.js', re: /<script\s+src=["']axios\.min\.js["']\s*><\/script>/i }
            ];
            const jobs = libs.map(function (lib) {
                if (!lib.re.test(out)) return Promise.resolve({ lib: lib, code: '' });
                return fetch('/' + lib.src).then(function (res) {
                    return res.ok ? res.text() : '';
                }).catch(function () { return ''; }).then(function (txt) {
                    return { lib: lib, code: txt };
                });
            });
            Promise.all(jobs).then(function (results) {
                results.forEach(function (r) {
                    if (!r.code) return;
                    const inline = '<script>' + r.code.replace(/<\/script>/gi, '<\\/script>') + '<\/script>';
                    out = out.replace(r.lib.re, inline);
                });
                saveFile(out, name + '.html', 'text/html;charset=utf-8');
            });
        }

        function saveFile(text, fileName, mime) {
            const blob = new Blob([text], { type: mime });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        }

        /* 载入某个技能点：清掉上一个技能点的播放状态，重新铺骨架和剧本 */
        function initSkill(idx) {
            if (!skillList[idx]) return;
            stopAuto();
            Object.keys(entries).forEach(function (k) { delete entries[k]; });
            for (const k in revealedReplace) delete revealedReplace[k];
            for (const k in staticEdits) delete staticEdits[k];
            clearAnno();
            skill = skillList[idx];
            sk = skill.script.skeleton || { htmlTop: [], htmlBottom: '', jsTop: [], jsBottom: '' };
            study.skillIndex = idx;
            study.skillName = skill.name;
            study.skillLevel = skill.level;
            study.fileTitle = skill.script.fileTitle || '';
            study.stepCount = skill.script.steps.length;
            study.has = true;
            study.busy = false;
            study.begun = false;
            study.finished = false;
            study.stepIdx = 0;
            study.feed = [];
            study.activeLid = '';
            study.runUnlocked = false;
            study.previewHtml = '';
            study.demoHtml = '';
            study.demoEnabled = !!skill.script.buildDemo && skill.script.previewDemo !== false;
            study.hlWords = (skill.script.highlights || []).slice();
            study.kc = skill.script.knowledgeCard || null;
            study.cardOpen = false;
            buildFlat();
            rebuild();
        }

        /* 切换技能点：从那个技能点的开场白重新看起 */
        function switchSkill(idx) {
            if (!skillList[idx]) return;
            if (idx === study.skillIndex) { study.menuOpen = false; return; }
            if (study.busy) return;
            study.menuOpen = false;
            initSkill(idx);
            begin();
            if (window.track) window.track.action('study_skill_' + skillList[idx].id, sectionId);
        }

        function toggleMenu() {
            study.menuOpen = !study.menuOpen;
        }

        function openCard() {
            if (!study.kc) return;
            study.cardOpen = true;
            if (window.track) window.track.action('study_kcard_open', sectionId);
        }
        function closeCard() {
            study.cardOpen = false;
        }

        /* 进页面默认落在第一个技能点：骨架先出来，再出开场白等学生点「下一步」 */
        initSkill(0);

        return {
            state: study,
            chatBody: chatEl,
            htmlBody: htmlEl,
            codeBody: codeEl,
            next: revealNext,
            prev: prev,
            jump: jump,
            toggleAuto: toggleAuto,
            reset: reset,
            begin: begin,
            run: run,
            toggleDemo: toggleDemo,
            download: download,
            switchSkill: switchSkill,
            toggleMenu: toggleMenu,
            openCard: openCard,
            closeCard: closeCard
        };
    }

    window.StudyModule = { create: create, hlCode: hlCode };
})();
