/* 拓学在线编码：各任务的行为检查配置（由 js/extend-online.js 读取）
 * 每个任务：material 为素材地址；behaviorCheck(win, doc, tick) 在整页直跑的 iframe 里
 * 通过真实 DOM 交互 / win.__test__ 改数据，读真实渲染与交互结果给出 checks。
 * 这里只判断页面跑得对不对；源码写法检查由服务端负责。 */
window.EXTEND_ONLINE_CONFIG = {
    /* ============ p1-1 校园二手集市在售看板（插值表达式） ============ */
    'p1-1:1': {
        material: '/materials/extend-p1-1-market.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function numAt(i) {
                var els = doc.querySelectorAll('.stats .stat .num');
                return els[i] ? txt(els[i]) : '';
            }
            function findBtn(label) {
                var btns = doc.querySelectorAll('button');
                for (var i = 0; i < btns.length; i++) {
                    if (txt(btns[i]).indexOf(label) >= 0) return btns[i];
                }
                return null;
            }

            var h2 = txt(doc.querySelector('.board-head h2'));
            var okShop = h2 === '校园二手集市';
            checks.push({
                name: '头部显示店铺名「校园二手集市」',
                ok: okShop,
                detail: okShop
                    ? '店铺名插值显示正确'
                    : '现在显示「' + (h2 || '空') + '」；检查 TODO_C 是否在 h2 里写了插值 {{ shopName }}'
            });

            var n0 = numAt(0), n1 = numAt(1);
            var okNums = n0 === '86' && n1 === '4';
            checks.push({
                name: '统计数字正确：在售 86 件、商品分类 4 个',
                ok: okNums,
                detail: okNums
                    ? '两个统计数字都正确'
                    : '现在显示：在售「' + (n0 || '空') + '」、分类「' + (n1 || '空') + '」；检查 TODO_A 的 {{ onSale }} 和 TODO_B 的 {{ categories.length }}'
            });

            var stateEl = doc.querySelector('.board-head .state');
            var state0 = txt(stateEl);
            var okState = state0.indexOf('热卖中') >= 0;
            checks.push({
                name: '右上角状态标签显示「热卖中」',
                ok: okState,
                detail: okState
                    ? '初始状态文案「热卖中」正确'
                    : '现在显示「' + (state0 || '空') + '」；检查 TODO_D 的三元表达式：onSale >= 50 时显示「热卖中」，否则显示「冷清中」'
            });

            var btn = findBtn('模拟数据变化');
            if (btn) { btn.click(); await tick(); }
            var n0After = numAt(0);
            var stateAfter = txt(doc.querySelector('.board-head .state'));
            var h2After = txt(doc.querySelector('.board-head h2'));
            var okAfter = !!btn && n0After === '32' && stateAfter.indexOf('冷清中') >= 0 && h2After === '校园二手集市';
            checks.push({
                name: '点「模拟数据变化」后：在售变 32、状态变「冷清中」',
                ok: okAfter,
                detail: okAfter
                    ? '数字和状态都跟着数据切换了'
                    : (btn
                        ? '点后显示：在售「' + (n0After || '空') + '」、状态「' + (stateAfter || '空') + '」；检查在售数字与状态是否都用插值绑定到 onSale（TODO_A、TODO_D）'
                        : '没有找到「模拟数据变化」按钮：检查页面按钮是否被改动')
            });

            return { checks: checks };
        }
    },

    /* ============ p1-2 商品详情轮播指示条（v-bind 属性绑定） ============ */
    'p1-2:1': {
        material: '/materials/extend-p1-2-slider.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function attr(el, name) {
                return el && el.getAttribute ? (el.getAttribute(name) || '') : '';
            }
            function imgEl() { return doc.querySelector('.slider img.slide-img'); }
            function linkEl() { return doc.querySelector('.slider a.slide-link'); }
            function dotEls() { return doc.querySelectorAll('.dots .dot'); }

            var src0 = attr(imgEl(), 'src');
            var alt0 = attr(imgEl(), 'alt');
            var href0 = attr(linkEl(), 'href');
            var dots0 = dotEls();

            var okImg = src0.indexOf('data:image') === 0 && alt0.indexOf('春季教材特惠') >= 0;
            checks.push({
                name: '初始图片已绑定 src（data:image 开头）且 alt 含「春季教材特惠」',
                ok: okImg,
                detail: okImg
                    ? '初始图片地址与替代文字都正确'
                    : '现在 src 为「' + (src0 ? src0.slice(0, 26) + '…' : '空') + '」、alt 为「' + (alt0 || '空') + '」；检查 TODO_A 的 :src 和 TODO_B 的 :alt 是否都绑定到 slides[current] 的 img / alt'
            });

            var okHref = href0.indexOf('textbook') >= 0;
            checks.push({
                name: '初始图片链接 a.href 指向教材活动页（含 textbook）',
                ok: okHref,
                detail: okHref
                    ? '初始跳转链接正确'
                    : '现在 a 的 href 为「' + (href0 || '空') + '」；检查 TODO_C 是否给 a 绑定 :href 到 slides[current].link'
            });

            var okDot0 = dots0.length === 3 &&
                dots0[0].classList.contains('active') &&
                !dots0[1].classList.contains('active') &&
                !dots0[2].classList.contains('active');
            checks.push({
                name: '初始第 1 个指示点高亮，其余不高亮',
                ok: okDot0,
                detail: okDot0
                    ? '指示点初始高亮正确'
                    : '现在有 ' + dots0.length + ' 个指示点，第 1 个' + (dots0[0] && dots0[0].classList.contains('active') ? '已高亮' : '没有 active') + '；检查 TODO_D 是否给指示点加了 :class 绑定 { active: i === current }'
            });

            var nextBtn = doc.querySelector('.arrow.next');
            if (nextBtn) { nextBtn.click(); await tick(); }
            var src1 = attr(imgEl(), 'src');
            var alt1 = attr(imgEl(), 'alt');
            var href1 = attr(linkEl(), 'href');
            var title1 = txt(doc.querySelector('.slide-title'));
            var dots1 = dotEls();
            var okNext = !!nextBtn &&
                alt1.indexOf('数码配件专场') >= 0 &&
                href1.indexOf('digital') >= 0 &&
                src1 !== '' && src1 !== src0 &&
                title1.indexOf('数码配件专场') >= 0;
            checks.push({
                name: '点「下一张」后：图片、alt、链接一起换成第 2 张（数码配件专场）',
                ok: okNext,
                detail: okNext
                    ? '切换后图片、alt、跳转链接都同步换了'
                    : '点后显示：alt「' + (alt1 || '空') + '」、href「' + (href1 || '空') + '」、图片' + (src1 === src0 ? '没有换' : (src1 ? '已换' : '为空')) + '、标题「' + (title1 || '空') + '」；检查 img 的 :src / :alt 与 a 的 :href 是否都写成 slides[current] 而不是写死的 slides[0]'
            });

            var okDot1 = dots1.length === 3 &&
                dots1[1].classList.contains('active') &&
                !dots1[0].classList.contains('active') &&
                !dots1[2].classList.contains('active');
            checks.push({
                name: '点「下一张」后高亮指示点移到第 2 个',
                ok: okDot1,
                detail: okDot1
                    ? '指示点跟着 current 移到第 2 个'
                    : '现在高亮的点：第 1 个' + (dots1[0] && dots1[0].classList.contains('active') ? '亮' : '不亮') + '、第 2 个' + (dots1[1] && dots1[1].classList.contains('active') ? '亮' : '不亮') + '、第 3 个' + (dots1[2] && dots1[2].classList.contains('active') ? '亮' : '不亮') + '；检查 TODO_D 的 :class 条件是否写 i === current（不能写死）'
            });

            return { checks: checks };
        }
    },

    /* ============ p1-3 分类导航条点击切换（事件绑定） ============ */
    'p1-3:1': {
        material: '/materials/extend-p1-3-nav.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function navItems() { return doc.querySelectorAll('.nav-bar .nav-item'); }
            function navBtn(label) {
                var els = navItems();
                for (var i = 0; i < els.length; i++) {
                    if (txt(els[i]) === label) return els[i];
                }
                return null;
            }
            function activeNavText() {
                var els = doc.querySelectorAll('.nav-bar .nav-item.active');
                return els.length ? txt(els[0]) : '';
            }
            function activeNavCount() { return doc.querySelectorAll('.nav-bar .nav-item.active').length; }
            function nowText() { return txt(doc.querySelector('.now b')); }
            function tipEl() { return doc.querySelector('.panel .tip'); }
            function tipText() { return txt(tipEl()); }
            function tipPlain() { var el = tipEl(); return !!(el && el.classList.contains('plain')); }

            var items = navItems();
            var labels = [];
            for (var i = 0; i < items.length; i++) labels.push(txt(items[i]));
            var okInitActive = items.length === 5 && activeNavText() === '首页' && activeNavCount() === 1;
            checks.push({
                name: '渲染 5 个分类按钮，初始「首页」高亮',
                ok: okInitActive,
                detail: okInitActive
                    ? '5 个分类按钮齐全，初始高亮在「首页」'
                    : '现在按钮为：' + (labels.join('、') || '空') + '，高亮的是「' + (activeNavText() || '空') + '」；检查分类数据 v-for 是否被改动、current 初值是否为「首页」'
            });

            var okInitPanel = nowText() === '首页' && tipPlain() && tipText().indexOf('点一个分类试试') >= 0;
            checks.push({
                name: '初始当前频道为「首页」，提示是带 plain 的占位文案',
                ok: okInitPanel,
                detail: okInitPanel
                    ? '初始频道与占位提示正确'
                    : '现在当前频道「' + (nowText() || '空') + '」、提示「' + (tipText() || '空') + '」、plain 类' + (tipPlain() ? '在' : '不在') + '；初始状态应为频道「首页」、提示「点一个分类试试～」且带 plain 类'
            });

            var btnDigital = navBtn('数码');
            if (btnDigital) { btnDigital.click(); await tick(); }
            var okDigital = !!btnDigital &&
                activeNavText() === '数码' && activeNavCount() === 1 &&
                nowText() === '数码' &&
                tipText().indexOf('正在前往：数码 频道') >= 0 &&
                !tipPlain();
            checks.push({
                name: '点「数码」后：按钮高亮、当前频道变「数码」，提示「正在前往：数码 频道」且去掉 plain',
                ok: okDigital,
                detail: okDigital
                    ? '点「数码」后高亮、频道、提示都同步切换'
                    : '点后：高亮「' + (activeNavText() || '空') + '」、当前频道「' + (nowText() || '空') + '」、提示「' + (tipText() || '空') + '」、plain 类' + (tipPlain() ? '还在' : '已去掉') + '；检查 TODO_A 是否给按钮绑定 @click="select(item)"，TODO_B 的 select 是否同时改 current.value 和 jumpTip.value 并加入 return'
            });

            var btnBook = navBtn('教材');
            if (btnBook) { btnBook.click(); await tick(); }
            var okBook = !!btnBook &&
                activeNavText() === '教材' && activeNavCount() === 1 &&
                nowText() === '教材' &&
                tipText().indexOf('正在前往：教材 频道') >= 0 &&
                !tipPlain();
            checks.push({
                name: '再点「教材」后：高亮和当前频道变「教材」，提示同步更新',
                ok: okBook,
                detail: okBook
                    ? '点「教材」后高亮、频道、提示都同步切换'
                    : '点后：高亮「' + (activeNavText() || '空') + '」、当前频道「' + (nowText() || '空') + '」、提示「' + (tipText() || '空') + '」；检查 TODO_B 的 select(item) 是否用的是传入的 item，且模板 @click 是否把 item 传进去'
            });

            var btnHome = navBtn('首页');
            if (btnHome) { btnHome.click(); await tick(); }
            var okHome = !!btnHome &&
                activeNavText() === '首页' && activeNavCount() === 1 &&
                nowText() === '首页' &&
                tipText().indexOf('正在前往：首页 频道') >= 0 &&
                !tipPlain();
            checks.push({
                name: '再点回「首页」：提示变成「正在前往：首页 频道」不再是占位文案',
                ok: okHome,
                detail: okHome
                    ? '点回「首页」后提示也正确更新了'
                    : '点后：高亮「' + (activeNavText() || '空') + '」、当前频道「' + (nowText() || '空') + '」、提示「' + (tipText() || '空') + '」；检查 select 对每个分类都生效（包括「首页」），jumpTip 不再为空'
            });

            return { checks: checks };
        }
    },

    /* ============ p2-1 订单商品清单渲染（v-for 列表渲染） ============ */
    'p2-1:1': {
        material: '/materials/extend-p2-1-order.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, '').trim() : '';
            }
            function rows() { return doc.querySelectorAll('.order-table tbody tr'); }
            function cell(tr, cls) {
                var el = tr ? tr.querySelector('.' + cls) : null;
                return txt(el);
            }
            function footText() {
                var el = doc.querySelector('.foot');
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function footTotal() { return txt(doc.querySelector('.foot b')); }
            function findBtn(label) {
                var btns = doc.querySelectorAll('button');
                for (var i = 0; i < btns.length; i++) {
                    if (String(btns[i].textContent || '').indexOf(label) >= 0) return btns[i];
                }
                return null;
            }

            var rs = rows();
            var idxs = [], names = [];
            for (var i = 0; i < rs.length; i++) {
                idxs.push(cell(rs[i], 'c-idx'));
                names.push(cell(rs[i], 'c-name'));
            }
            var okRows = rs.length === 4 &&
                idxs[0] === '1' && idxs[1] === '2' && idxs[2] === '3' && idxs[3] === '4' &&
                names[0].indexOf('入门复古胶片相机') >= 0 &&
                names[1].indexOf('数据结构') >= 0;
            checks.push({
                name: '用 v-for 渲染出 4 行订单，序号为 1~4，商品名称正确',
                ok: okRows,
                detail: okRows
                    ? '4 行订单、序号与商品都渲染正确'
                    : '现在有 ' + rs.length + ' 行，序号：' + (idxs.filter(Boolean).join('、') || '空') + '，商品：' + (names.filter(Boolean).join('、') || '空') + '；检查 TODO_A 是否在 tbody 里用 v-for="(item, index) in orders" 写 tr，TODO_B 是否用插值 {{ index + 1 }} 显示序号'
            });

            var subs = [];
            for (var j = 0; j < rs.length; j++) subs.push(cell(rs[j], 'c-sub'));
            var okSub = rs.length === 4 &&
                subs[0] === '¥268.00' && subs[1] === '¥45.00' &&
                subs[2] === '¥39.00' && subs[3] === '¥58.00';
            checks.push({
                name: '每行小计正确：第 1 行 ¥268.00、第 2 行 ¥45.00（第 3 行 ¥39.00、第 4 行 ¥58.00）',
                ok: okSub,
                detail: okSub
                    ? '四行小计都算对了'
                    : '现在小计：' + (subs.filter(Boolean).join('、') || '空') + '；检查 TODO_C 最后一格是否写 {{ (item.price * item.count).toFixed(2) }}，单价、数量是否分别用 item.price / item.count'
            });

            var okFoot = footText().indexOf('5 件商品') >= 0 && footTotal() === '¥410.00';
            checks.push({
                name: '底部合计正确：合计（5 件商品）¥410.00',
                ok: okFoot,
                detail: okFoot
                    ? '底部合计显示 5 件、¥410.00 正确'
                    : '现在底部显示「' + (footText() || '空') + '」；合计是预置计算属性，应为 5 件商品、¥410.00'
            });

            var btn = findBtn('再来一单');
            if (btn) { btn.click(); await tick(); }
            var rs2 = rows();
            var last = rs2[rs2.length - 1] || null;
            var okAdd = !!btn && rs2.length === 5 &&
                cell(last, 'c-idx') === '5' &&
                cell(last, 'c-name').indexOf('折叠收纳箱') >= 0 &&
                cell(last, 'c-sub') === '¥45.00';
            checks.push({
                name: '点「再来一单」后清单变 5 行，最后一行序号 5、商品「折叠收纳箱」、小计 ¥45.00',
                ok: okAdd,
                detail: okAdd
                    ? '新增数据后清单自动多出一行'
                    : (btn
                        ? '点后有 ' + rs2.length + ' 行，最后一行：序号「' + (last ? cell(last, 'c-idx') : '空') + '」、商品「' + (last ? cell(last, 'c-name') : '空') + '」、小计「' + (last ? cell(last, 'c-sub') : '空') + '」；检查 TODO_A 的 v-for 是否遍历 orders（不是写死 4 行），以及 TODO_C 的 :key="item.id" 是否唯一'
                        : '没有找到「再来一单」按钮：检查页面按钮是否被改动')
            });

            var okFoot2 = !!btn && footText().indexOf('6 件商品') >= 0 && footTotal() === '¥455.00';
            checks.push({
                name: '点「再来一单」后合计跟着更新为 6 件商品、¥455.00',
                ok: okFoot2,
                detail: okFoot2
                    ? '合计随订单数据自动更新'
                    : '点后底部显示「' + (footText() || '空') + '」；检查 v-for 是否真的遍历 orders 响应式数组（合计由预置 computed 按 orders 求和）'
            });

            return { checks: checks };
        }
    },

    /* ============ p2-2 库存状态标签三态（条件渲染） ============ */
    'p2-2:1': {
        material: '/materials/extend-p2-2-stock.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function cards() { return doc.querySelectorAll('.goods-card'); }
            function tagText(card) {
                var el = card ? card.querySelector('.tag-box .tag') : null;
                return txt(el);
            }
            function restockOf(card) {
                if (!card) return null;
                var els = card.querySelectorAll('.restock');
                for (var i = 0; i < els.length; i++) {
                    if (txt(els[i]).indexOf('补货') >= 0) return els[i];
                }
                return els[0] || null;
            }
            function isShown(el) {
                if (!el) return false;
                if (el.style && el.style.display === 'none') return false;
                try { return win.getComputedStyle(el).display !== 'none'; } catch (e) { return false; }
            }
            function btnIn(card, label) {
                if (!card) return null;
                var btns = card.querySelectorAll('button');
                for (var i = 0; i < btns.length; i++) {
                    if (txt(btns[i]).indexOf(label) >= 0) return btns[i];
                }
                return null;
            }
            function stockText(card) {
                var el = card ? card.querySelector('.g-stock') : null;
                return txt(el);
            }

            var cs = cards();
            var okTag = cs.length === 2 && tagText(cs[0]) === '库存充足' && tagText(cs[1]) === '仅剩少量';
            checks.push({
                name: '两张商品卡初始标签分别为「库存充足」「仅剩少量」',
                ok: okTag,
                detail: okTag
                    ? '初始三态标签正确'
                    : '现在有 ' + cs.length + ' 张商品卡，第 1 张标签「' + (cs[0] ? tagText(cs[0]) : '空') + '」、第 2 张标签「' + (cs[1] ? tagText(cs[1]) : '空') + '」；检查 TODO_A 的 v-if="g.stock >= 10" 标签和 TODO_B 的 v-else-if="g.stock > 0" 标签是否写全'
            });

            var r0 = cs[0] ? restockOf(cs[0]) : null;
            var r1 = cs[1] ? restockOf(cs[1]) : null;
            var okRestock = !!r0 && !!r1 && !isShown(r0) && !isShown(r1);
            checks.push({
                name: '两张卡都写了 .restock 补货提示，初始用 v-show 隐藏（DOM 在、不可见）',
                ok: okRestock,
                detail: okRestock
                    ? '补货提示已渲染但初始隐藏'
                    : '现在：第 1 张补货提示' + (r0 ? (isShown(r0) ? '可见' : '隐藏') : '没渲染') + '、第 2 张' + (r1 ? (isShown(r1) ? '可见' : '隐藏') : '没渲染') + '；检查 TODO_D 是否用 v-show="g.stock <= 0" 写了 <p class="restock">📦 商品已售罄，正在补货中…</p>（写成 v-if 时初始 DOM 里会没有它）'
            });

            var bOut0 = btnIn(cs[0], '一键售罄');
            if (bOut0) { bOut0.click(); await tick(); }
            cs = cards();
            var r0a = cs[0] ? restockOf(cs[0]) : null;
            var okSoldOut = !!bOut0 && cs.length === 2 &&
                tagText(cs[0]) === '已售罄' &&
                isShown(r0a) &&
                tagText(cs[1]) === '仅剩少量';
            checks.push({
                name: '第 1 张点「一键售罄」后：标签变「已售罄」、补货提示可见、第 2 张不变',
                ok: okSoldOut,
                detail: okSoldOut
                    ? '售罄状态与补货提示都正确'
                    : '点后第 1 张：标签「' + (cs[0] ? tagText(cs[0]) : '空') + '」、补货提示' + (r0a ? (isShown(r0a) ? '可见' : '仍隐藏') : '没渲染') + '、库存「' + (cs[0] ? stockText(cs[0]) : '') + '」；第 2 张标签「' + (cs[1] ? tagText(cs[1]) : '空') + '」；检查 TODO_C 的 v-else 已售罄标签和 TODO_D 的 v-show="g.stock <= 0"'
            });

            var bRe0 = btnIn(cards()[0], '补货');
            if (bRe0) { bRe0.click(); await tick(); }
            cs = cards();
            var r0b = cs[0] ? restockOf(cs[0]) : null;
            var okRestockBack = !!bRe0 && tagText(cs[0]) === '仅剩少量' && !!r0b && !isShown(r0b);
            checks.push({
                name: '第 1 张点「补货 +5」后：标签变回「仅剩少量」、补货提示重新隐藏',
                ok: okRestockBack,
                detail: okRestockBack
                    ? '补货后标签与提示都正确切换'
                    : '点后第 1 张：标签「' + (cs[0] ? tagText(cs[0]) : '空') + '」、库存「' + (cs[0] ? stockText(cs[0]) : '') + '」、补货提示' + (r0b ? (isShown(r0b) ? '仍可见' : '已隐藏') : '没渲染') + '；检查 TODO_B 的 v-else-if="g.stock > 0" 与 TODO_D 的 v-show 条件是否随库存切换'
            });

            var bRe1 = btnIn(cards()[0], '补货');
            if (bRe1) { bRe1.click(); await tick(); }
            var bRe2 = btnIn(cards()[0], '补货');
            if (bRe2) { bRe2.click(); await tick(); }
            cs = cards();
            var r0c = cs[0] ? restockOf(cs[0]) : null;
            var okFull = !!bRe1 && !!bRe2 && tagText(cs[0]) === '库存充足' && !!r0c && !isShown(r0c);
            checks.push({
                name: '第 1 张继续补货到 10 件以上：标签变「库存充足」、补货提示保持隐藏',
                ok: okFull,
                detail: okFull
                    ? '库存充足状态也正确'
                    : '补货到「' + (cs[0] ? stockText(cs[0]) : '空') + '」后标签为「' + (cs[0] ? tagText(cs[0]) : '') + '」、补货提示' + (r0c ? (isShown(r0c) ? '可见' : '隐藏') : '没渲染') + '；检查 TODO_A 的 v-if="g.stock >= 10" 是否写了库存充足标签'
            });

            return { checks: checks };
        }
    },

    /* ============ p2-3 商品搜索与分类筛选（v-model 双向绑定） ============ */
    'p2-3:1': {
        material: '/materials/extend-p2-3-search.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function items() { return doc.querySelectorAll('.goods-list .goods-item'); }
            function names() {
                var rs = items(), out = [];
                for (var i = 0; i < rs.length; i++) {
                    var el = rs[i].querySelector('.g-name');
                    out.push(el ? String(el.textContent || '').trim() : '');
                }
                return out;
            }
            function countText() { return txt(doc.querySelector('.toolbar .count')); }
            function emptyEl() { return doc.querySelector('.empty'); }
            function emptyVisible() {
                var el = emptyEl();
                if (!el) return false;
                if (el.style && el.style.display === 'none') return false;
                try { return win.getComputedStyle(el).display !== 'none'; } catch (e) { return true; }
            }
            function searchEl() { return doc.querySelector('.toolbar input.search'); }
            function selectEl() { return doc.querySelector('.toolbar select.sel'); }
            function setSearch(val) {
                var el = searchEl();
                if (!el) return false;
                el.value = val;
                el.dispatchEvent(new win.Event('input', { bubbles: true }));
                return true;
            }
            function setSelect(val) {
                var el = selectEl();
                if (!el) return false;
                el.value = val;
                el.dispatchEvent(new win.Event('change', { bubbles: true }));
                return true;
            }

            var okInit = items().length === 6 && countText().indexOf('6') >= 0 && !emptyVisible();
            checks.push({
                name: '初始显示全部 6 件商品，计数「共 6 件」，空提示不出现',
                ok: okInit,
                detail: okInit
                    ? '初始列表与计数正确'
                    : '现在有 ' + items().length + ' 件，计数「' + (countText() || '空') + '」，空提示' + (emptyVisible() ? '可见' : '不出现') + '；初始应显示 6 件商品'
            });

            setSearch('数据结构');
            await tick();
            var n1 = items().length, nm1 = names();
            var okSearch = n1 === 1 && nm1[0] && nm1[0].indexOf('数据结构') >= 0 && countText().indexOf('1') >= 0;
            checks.push({
                name: '搜索框输入「数据结构」后只剩 1 件匹配商品',
                ok: okSearch,
                detail: okSearch
                    ? '关键词过滤生效，只剩《数据结构》教材'
                    : '输入后有 ' + n1 + ' 件：' + (nm1.join('、') || '空') + '，计数「' + (countText() || '空') + '」；检查 TODO_A 是否给搜索框写了 v-model="keyword"，TODO_B 的 filterGoods 是否判断 item.name 包含关键词 kw'
            });

            setSearch('');
            await tick();
            setSelect('数码');
            await tick();
            var n2 = items().length, nm2 = names();
            var okCat = n2 === 2 &&
                nm2.join('|').indexOf('蓝牙耳机') >= 0 &&
                nm2.join('|').indexOf('65W 快充充电器') >= 0;
            checks.push({
                name: '清空关键词、分类下拉选「数码」后只剩 2 件数码商品',
                ok: okCat,
                detail: okCat
                    ? '分类筛选生效，只剩两件数码商品'
                    : '选「数码」后有 ' + n2 + ' 件：' + (nm2.join('、') || '空') + '；检查 TODO_A 是否给 select 写了 v-model="category"，TODO_B 是否判断 category.value === "全部" 或等于 item.category'
            });

            setSearch('不存在的商品xyz');
            await tick();
            var n3 = items().length;
            var okNone = n3 === 0 && emptyVisible() && countText().indexOf('0') >= 0;
            checks.push({
                name: '关键词输入不存在的词时显示空提示（.empty 可见、0 件）',
                ok: okNone,
                detail: okNone
                    ? '无匹配时空提示正确出现'
                    : '现在有 ' + n3 + ' 件，空提示' + (emptyVisible() ? '可见' : '没出现') + '，计数「' + (countText() || '空') + '」；检查 TODO_B 的关键词条件是否在「数码」分类下也生效（两个条件要同时参与过滤）'
            });

            setSearch('教材');
            await tick();
            var n4 = items().length;
            setSelect('全部');
            await tick();
            var n5 = items().length, nm5 = names();
            var okCombo = n4 === 0 && n5 === 1 && nm5[0] && nm5[0].indexOf('数据结构') >= 0;
            checks.push({
                name: '关键词与分类同时生效：「教材」+「数码」为 0 件，切回「全部」只剩 1 件教材',
                ok: okCombo,
                detail: okCombo
                    ? '关键词和分类两个条件能同时生效'
                    : '关键词「教材」+ 分类「数码」时 ' + n4 + ' 件（应为 0），切回「全部」后 ' + n5 + ' 件：' + (nm5.join('、') || '空') + '（应为 1 件）；检查 TODO_B 是否用 && 把关键词和分类两个条件组合起来'
            });

            return { checks: checks };
        }
    },

    /* ============ p3-1:1 快递寄件单 · 体积重计费 ============ */
    'p3-1:1': {
        material: '/materials/extend-1-volume.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            var t = (win && win.__test__) || {};
            function val(name) {
                return (t[name] && typeof t[name] === 'object' && 'value' in t[name]) ? t[name].value : undefined;
            }
            function set(name, v) {
                if (t[name] && typeof t[name] === 'object' && 'value' in t[name]) t[name].value = v;
            }
            function near(a, b) {
                return typeof a === 'number' && isFinite(a) && Math.abs(a - b) < 0.001;
            }
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function wbVal(label) {
                var rows = doc.querySelectorAll('.wb-row');
                for (var i = 0; i < rows.length; i++) {
                    var k = rows[i].querySelector('.k');
                    if (k && txt(k) === label) {
                        var v = rows[i].querySelector('.v');
                        return txt(v);
                    }
                }
                return '';
            }
            function feeText() {
                var el = doc.querySelector('.fee-row .v');
                return txt(el);
            }

            set('length', 40); set('width', 30); set('height', 30); set('weight', 1);
            await tick();
            var vol6 = val('volumeWeight');
            var domVol = wbVal('体积重');
            var okVol = near(vol6, 6) && domVol === '6.0 kg';
            checks.push({
                name: '填长宽高 40 / 30 / 30 后，体积重算出 6.0 kg',
                ok: okVol,
                detail: okVol
                    ? '体积重 40×30×30÷6000 = 6.0 正确'
                    : '现在体积重为「' + (vol6 === undefined ? '未取到' : vol6) + '」、面单显示「' + (domVol || '空') + '」；应等于 40×30×30÷6000 = 6.0；检查 TODO ① volumeWeight 是否先确认长宽高都大于 0，再用 Number 相乘除以 6000 并保留 1 位小数'
            });

            var charge1 = val('chargeWeight');
            var domCharge = wbVal('计费重量');
            var okCharge1 = near(charge1, 6) && domCharge === '6 kg';
            checks.push({
                name: '实际重量 1 kg 小于体积重时，计费重量取较大值 6 kg',
                ok: okCharge1,
                detail: okCharge1
                    ? '计费重量正确取到了体积重 6 kg'
                    : '现在计费重量为「' + (charge1 === undefined ? '未取到' : charge1) + '」、面单显示「' + (domCharge || '空') + '」；检查 TODO ② chargeWeight 是否用 Math.max(实际重量, 体积重) 取较大值，而不是只返回 weight'
            });

            var post1 = val('postage');
            var fee1 = feeText();
            var okPost1 = near(post1, 18) && fee1 === '¥18.00';
            checks.push({
                name: '计费重量 6 kg 时标准快递运费为 18.00（首重 8 + 续重 2×5）',
                ok: okPost1,
                detail: okPost1
                    ? '运费按计费重量算对了'
                    : '现在运费为「' + (post1 === undefined ? '未取到' : post1) + '」、页面显示「' + (fee1 || '空') + '」；标准快递 6 kg 应为 8 + 2×(6-1) = 18.00；若计费重量已经是 6 而运费仍是 8.00，说明 TODO ③ 的 postage 里还在读 weight.value，应改成 chargeWeight.value'
            });

            set('weight', 10);
            await tick();
            var volStill = val('volumeWeight');
            var charge2 = val('chargeWeight');
            var post2 = val('postage');
            var fee2 = feeText();
            var okCharge2 = near(volStill, 6) && near(charge2, 10) && near(post2, 26) && fee2 === '¥26.00';
            checks.push({
                name: '实际重量改为 10 kg 后，计费重量取 10 kg、运费 26.00',
                ok: okCharge2,
                detail: okCharge2
                    ? '实际重量大于体积重时取实际重量，运费 26.00 正确'
                    : '现在体积重「' + (volStill === undefined ? '未取到' : volStill) + '」、计费重量「' + (charge2 === undefined ? '未取到' : charge2) + '」、运费「' + (post2 === undefined ? '未取到' : post2) + '」、页面「' + (fee2 || '空') + '」；10 kg 时计费重量应取 10、运费 8 + 2×9 = 26.00；检查 TODO ② 是否取较大值、TODO ③ 运费是否读 chargeWeight'
            });

            set('height', 0); set('weight', 1);
            await tick();
            var volZero = val('volumeWeight');
            var charge3 = val('chargeWeight');
            var post3 = val('postage');
            var fee3 = feeText();
            var domVol3 = wbVal('体积重');
            var okZero = near(vol6, 6) && near(volZero, 0) && near(charge3, 1) && near(post3, 8) && fee3 === '¥8.00';
            checks.push({
                name: '尺寸未填全（高为 0）时体积重按 0 算，只按实际重量 1 kg 收首重 8.00',
                ok: okZero,
                detail: okZero
                    ? '尺寸未填全时回退到实际重量计费，处理正确'
                    : '现在体积重「' + (volZero === undefined ? '未取到' : volZero) + '」、面单显示「' + (domVol3 || '空') + '」、计费重量「' + (charge3 === undefined ? '未取到' : charge3) + '」、运费「' + (post3 === undefined ? '未取到' : post3) + '」；长/宽/高任一为 0 时体积重应返回 0、计费重量取实际重量 1、运费收首重 8.00；检查 TODO ① 是否遗漏「尺寸没填全按 0」的判断'
            });

            return { checks: checks };
        }
    },

    /* ============ p3-1:2 快递寄件单 · 信息智能识别 ============ */
    'p3-1:2': {
        material: '/materials/extend-2-recognize.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            var t = (win && win.__test__) || {};
            function val(name) {
                return (t[name] && typeof t[name] === 'object' && 'value' in t[name]) ? t[name].value : undefined;
            }
            function set(name, v) {
                if (t[name] && typeof t[name] === 'object' && 'value' in t[name]) t[name].value = v;
            }
            function compact(s) {
                return String(s == null ? '' : s)
                    .replace(/\s+/g, '')
                    .replace(/:/g, '：')
                    .replace(/／/g, '/');
            }
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function tipEls() { return doc.querySelectorAll('.parse-tip'); }
            function tipText(i) { return txt(tipEls()[i]); }
            function tipOk(i) { var el = tipEls()[i]; return !!(el && el.classList.contains('ok')); }
            function byPlaceholder(ph) { return doc.querySelectorAll('input[placeholder="' + ph + '"]'); }
            function fieldVal(list, i) { return list[i] ? String(list[i].value || '') : ''; }
            function senderObj() { var o = val('sender'); return (o && typeof o === 'object') ? o : {}; }
            function receiverObj() { var o = val('receiver'); return (o && typeof o === 'object') ? o : {}; }

            var okInit = val('senderTip') === '' && val('receiverTip') === '' &&
                tipText(0).indexOf('等待粘贴寄件信息') >= 0 &&
                tipText(1).indexOf('等待粘贴收件信息') >= 0 &&
                !tipOk(0) && !tipOk(1);
            checks.push({
                name: '初始两处识别提示都是占位状态（提示为空、没有 ok 类）',
                ok: okInit,
                detail: okInit
                    ? '初始占位提示正确'
                    : '现在寄件提示「' + (tipText(0) || '空') + '」、收件提示「' + (tipText(1) || '空') + '」；初始 senderTip / receiverTip 都应为空字符串，模板显示「等待粘贴…」占位文案'
            });

            set('senderText', '张三,13800001111,杭州市西湖区');
            await tick();
            var st = val('senderTip');
            var expSender = '已识别：姓名 张三 / 电话 13800001111 / 地址 杭州市西湖区';
            var okSenderTip = typeof st === 'string' && compact(st).indexOf(compact(expSender)) >= 0 &&
                tipOk(0) && tipText(0).indexOf('已识别') >= 0;
            checks.push({
                name: '寄件文本（半角逗号）识别后，提示为「已识别：姓名 张三 / 电话 13800001111 / 地址 杭州市西湖区」',
                ok: okSenderTip,
                detail: okSenderTip
                    ? '寄件识别提示文案正确'
                    : '现在 senderTip 为「' + (st === undefined ? '未取到' : st) + '」、页面提示「' + (tipText(0) || '空') + '」；检查 TODO ① senderInfo 是否先把半角逗号统一成中文逗号再 split、每段 trim 并返回 name/phone/address，TODO ③ senderTip 是否只引用 senderInfo 拼出「已识别：姓名 xxx / 电话 xxx / 地址 xxx」'
            });

            var sObj = senderObj();
            var nameInputs = byPlaceholder('请输入姓名');
            var phoneInputs = byPlaceholder('请输入手机号');
            var senderAddrInput = doc.querySelector('input[placeholder="省 / 市 / 区 / 详细地址"]');
            var okSenderForm = sObj.name === '张三' && sObj.phone === '13800001111' && sObj.address === '杭州市西湖区' &&
                fieldVal(nameInputs, 0) === '张三' &&
                fieldVal(phoneInputs, 0) === '13800001111' &&
                !!senderAddrInput && String(senderAddrInput.value || '') === '杭州市西湖区';
            checks.push({
                name: '寄件识别结果自动回填表单：姓名「张三」、电话「13800001111」、地址「杭州市西湖区」',
                ok: okSenderForm,
                detail: okSenderForm
                    ? '识别结果已自动回填到寄件人表单和面单'
                    : '现在 sender 为「' + (sObj.name || '空') + ' / ' + (sObj.phone || '空') + ' / ' + (sObj.address || '空') + '」，页面输入框为「' + fieldVal(nameInputs, 0) + ' / ' + fieldVal(phoneInputs, 0) + ' / ' + (senderAddrInput ? senderAddrInput.value : '') + '」；检查 TODO ① 返回的字段名是否叫 name / phone / address（预置 watch 靠这三个字段回填表单）'
            });

            set('receiverText', '李娜，13900139000，上海市浦东新区世纪大道');
            await tick();
            var rt = val('receiverTip');
            var expReceiver = '已识别：姓名 李娜 / 电话 13900139000 / 地址 上海市浦东新区世纪大道';
            var rObj = receiverObj();
            var rNameInputs = byPlaceholder('请输入姓名');
            var rPhoneInputs = byPlaceholder('请输入手机号');
            var receiverAddrInput = doc.querySelector('input[placeholder="市 / 区 / 街道 / 门牌号"]');
            var okRecv = typeof rt === 'string' && compact(rt).indexOf(compact(expReceiver)) >= 0 &&
                tipOk(1) &&
                rObj.name === '李娜' && rObj.phone === '13900139000' && rObj.address === '上海市浦东新区世纪大道' &&
                fieldVal(rNameInputs, 1) === '李娜' &&
                fieldVal(rPhoneInputs, 1) === '13900139000' &&
                !!receiverAddrInput && String(receiverAddrInput.value || '') === '上海市浦东新区世纪大道';
            checks.push({
                name: '收件文本（全角逗号）识别后提示正确，并自动回填收件人表单（李娜 / 13900139000 / 上海市浦东新区世纪大道）',
                ok: okRecv,
                detail: okRecv
                    ? '收件识别结果与表单回填都正确'
                    : '现在 receiverTip 为「' + (rt === undefined ? '未取到' : rt) + '」、receiver 为「' + (rObj.name || '空') + ' / ' + (rObj.phone || '空') + ' / ' + (rObj.address || '空') + '」、页面提示「' + (tipText(1) || '空') + '」；检查 TODO ② receiverInfo 是否按同样规则拆分 receiverText，TODO ④ receiverTip 是否引用 receiverInfo 拼提示'
            });

            var hadSender = typeof st === 'string' && st !== '';
            var hadReceiver = typeof rt === 'string' && rt !== '';
            set('senderText', '');
            set('receiverText', '');
            await tick();
            var okClear = hadSender && hadReceiver &&
                val('senderTip') === '' && val('receiverTip') === '' &&
                tipText(0).indexOf('等待粘贴寄件信息') >= 0 &&
                tipText(1).indexOf('等待粘贴收件信息') >= 0 &&
                !tipOk(0) && !tipOk(1);
            checks.push({
                name: '清空两段文本后：senderTip / receiverTip 都回到空字符串，页面恢复占位提示',
                ok: okClear,
                detail: okClear
                    ? '清空文本后提示正确清空'
                    : '清空后 senderTip「' + (val('senderTip') || '空') + '」、receiverTip「' + (val('receiverTip') || '空') + '」、页面提示「' + (tipText(0) || '空') + '」/「' + (tipText(1) || '空') + '」；检查 TODO ③④ 是否在三个字段都为空时返回空字符串（而不是拼出只剩标签的提示）'
            });

            return { checks: checks };
        }
    },

    /* ============ p3-2:1 保价实时提醒（侦听器） ============ */
    'p3-2:1': {
        material: '/materials/extend-p3-2-insure.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            var t = (win && win.__test__) || {};
            function val(name) {
                return (t[name] && typeof t[name] === 'object' && 'value' in t[name]) ? t[name].value : undefined;
            }
            function near(a, b) {
                return typeof a === 'number' && isFinite(a) && Math.abs(a - b) < 0.001;
            }
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function rowVal(label) {
                var rows = doc.querySelectorAll('.wb-row');
                for (var i = 0; i < rows.length; i++) {
                    var k = rows[i].querySelector('.k');
                    if (k && txt(k) === label) {
                        var v = rows[i].querySelector('.v');
                        return txt(v);
                    }
                }
                return '';
            }
            function insuredObj() {
                var o = val('insured');
                return (o && typeof o === 'object') ? o : null;
            }

            var okInit = near(val('insuredFee'), 0) && rowVal('保价费') === '¥0.00' && (val('auditTip') || '') === '';
            checks.push({
                name: '初始未勾选保价：保价费为 0.00，审核提醒为空',
                ok: okInit,
                detail: okInit
                    ? '初始保价费 0.00、无审核提醒'
                    : '现在保价费为「' + (val('insuredFee') === undefined ? '未取到' : val('insuredFee')) + '」、页面显示「' + (rowVal('保价费') || '空') + '」、审核提醒「' + (rowVal('审核提醒') || '空') + '」；初始应为 0.00 且无提醒'
            });

            var ins = insuredObj();
            if (ins) { ins.enabled = true; ins.value = 1000; }
            await tick();
            var fee2 = val('insuredFee');
            var ok1000 = !!ins && near(fee2, 10) && rowVal('保价费') === '¥10.00' && (val('auditTip') || '') === '' && rowVal('审核提醒') === '';
            checks.push({
                name: '勾选保价并声明价值 1000 元：保价费 10.00、审核提醒为空',
                ok: ok1000,
                detail: ok1000
                    ? '1000 元保价费 10.00、没有误报审核提醒'
                    : '现在保价费为「' + (fee2 === undefined ? '未取到' : fee2) + '」、页面「' + (rowVal('保价费') || '空') + '」、审核提醒「' + (rowVal('审核提醒') || '空') + '」；检查 TODO_A 是否写了 watch(insured, refreshInsure, { deep: true })，TODO_B 是否用 声明价值×0.01 算保价费（1000×1% = 10.00）'
            });

            if (ins) { ins.value = 6000; }
            await tick();
            var fee3 = val('insuredFee');
            var audit3 = val('auditTip');
            var ok6000 = near(fee3, 60) && rowVal('保价费') === '¥60.00' &&
                typeof audit3 === 'string' && audit3.indexOf('5000') >= 0 &&
                rowVal('审核提醒').indexOf('5000') >= 0;
            checks.push({
                name: '声明价值改为 6000 元（对象内属性变化）：审核提醒含「5000」，保价费 60.00',
                ok: ok6000,
                detail: ok6000
                    ? '深度侦听生效：6000 元保价费 60.00、出现客服审核提醒'
                    : '现在保价费「' + (fee3 === undefined ? '未取到' : fee3) + '」、页面「' + (rowVal('保价费') || '空') + '」、审核提醒「' + (rowVal('审核提醒') || '空') + '」；如果保价费没跟着变成 60.00，检查 TODO_A 的 watch 第一个参数是否写成了 insured.value（要写 insured 对象本身，并加上 { deep: true }）；如果提醒没出现，检查 TODO_C 是否判断声明价值超过 5000 并写出含「5000」的提醒'
            });

            if (ins) { ins.value = 50; }
            await tick();
            var fee4 = val('insuredFee');
            var audit4 = val('auditTip');
            var okMin = near(fee4, 1) && rowVal('保价费') === '¥1.00' && (audit4 || '') === '' && rowVal('审核提醒') === '';
            checks.push({
                name: '声明价值改为 50 元：保价费按最低 1.00 收，审核提醒清空',
                ok: okMin,
                detail: okMin
                    ? '最低 1 元保底与提醒清空都正确'
                    : '现在保价费「' + (fee4 === undefined ? '未取到' : fee4) + '」、页面「' + (rowVal('保价费') || '空') + '」、审核提醒「' + (rowVal('审核提醒') || '空') + '」；50×1% = 0.5 不足 1 元应按 1.00 收，且未超过 5000 时提醒要清空；检查 TODO_B 的最低 1 元判断和 TODO_C 不超 5000 时把 auditTip 置空'
            });

            if (ins) { ins.enabled = false; }
            await tick();
            var fee5 = val('insuredFee');
            var okUncheck = near(fee5, 0) && rowVal('保价费') === '¥0.00' && rowVal('声明保价') === '未声明';
            checks.push({
                name: '取消勾选保价后：保价费回到 0.00，面单显示「未声明」',
                ok: okUncheck,
                detail: okUncheck
                    ? '取消勾选后保价费归零'
                    : '现在保价费「' + (fee5 === undefined ? '未取到' : fee5) + '」、页面「' + (rowVal('保价费') || '空') + '」、声明保价「' + (rowVal('声明保价') || '空') + '」；取消勾选后应回到 0.00；检查 TODO_B 在 info.enabled 为 false 时是否把 insuredFee 置 0'
            });

            return { checks: checks };
        }
    },

    /* ============ p3-2:2 多源侦听与 watchEffect（侦听器） ============ */
    'p3-2:2': {
        material: '/materials/extend-p3-2-multi.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            var t = (win && win.__test__) || {};
            function val(name) {
                return (t[name] && typeof t[name] === 'object' && 'value' in t[name]) ? t[name].value : undefined;
            }
            function set(name, v) {
                if (t[name] && typeof t[name] === 'object' && 'value' in t[name]) t[name].value = v;
            }
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function rowVal(label) {
                var rows = doc.querySelectorAll('.wb-row');
                for (var i = 0; i < rows.length; i++) {
                    var k = rows[i].querySelector('.k');
                    if (k && txt(k) === label) {
                        var v = rows[i].querySelector('.v');
                        return txt(v);
                    }
                }
                return '';
            }
            function insuredObj() {
                var o = val('insured');
                return (o && typeof o === 'object') ? o : null;
            }

            var okInit = (val('reviewTip') || '') === '' && rowVal('复核提示') === '' &&
                val('feeText') === '¥20.00' && rowVal('保价费') === '¥20.00';
            checks.push({
                name: '初始（重量 8 kg、声明价值 2000 元）无复核提示，保价费 ¥20.00',
                ok: okInit,
                detail: okInit
                    ? '初始无复核提示、保价费 ¥20.00 正确'
                    : '现在复核提示「' + (rowVal('复核提示') || '空') + '」、保价费「' + (rowVal('保价费') || '空') + '」；初始 8 kg / 2000 元不应触发复核，保价费应为 ¥20.00'
            });

            set('weight', 12);
            await tick();
            var tip2 = val('reviewTip');
            var okW12 = typeof tip2 === 'string' && tip2.indexOf('本单需人工复核') >= 0 &&
                rowVal('复核提示').indexOf('本单需人工复核') >= 0;
            checks.push({
                name: '重量改为 12 kg（超过 10 kg）后出现「本单需人工复核」',
                ok: okW12,
                detail: okW12
                    ? '重量超 10 kg 正确触发复核提醒'
                    : '现在 reviewTip「' + (tip2 === undefined ? '未取到' : tip2) + '」、页面复核提示「' + (rowVal('复核提示') || '空') + '」；检查 TODO_A 是否写了 watch([weight, insured], refreshReview, { deep: true })，TODO_B 是否从 vals[0] 取新重量，TODO_C 是否判断重量 > 10'
            });

            set('weight', 8);
            await tick();
            var tip3 = val('reviewTip');
            var okBack = (tip3 || '') === '' && rowVal('复核提示') === '';
            checks.push({
                name: '重量改回 8 kg 后复核提示清空',
                ok: okBack,
                detail: okBack
                    ? '恢复 8 kg 后提示正确清空'
                    : '现在 reviewTip「' + (tip3 === undefined ? '未取到' : tip3) + '」、页面复核提示「' + (rowVal('复核提示') || '空') + '」；重量 8 kg、声明价值 2000 都正常时应清空提醒；检查 TODO_C 是否写了 else 分支把 reviewTip 置空（否则提示会一直挂着）'
            });

            var ins = insuredObj();
            if (ins) { ins.value = 6000; }
            await tick();
            var tip4 = val('reviewTip');
            var okV6000 = !!ins && typeof tip4 === 'string' && tip4.indexOf('本单需人工复核') >= 0 &&
                rowVal('复核提示').indexOf('本单需人工复核') >= 0;
            checks.push({
                name: '声明价值改为 6000 元（对象内属性变化）后再次出现「本单需人工复核」',
                ok: okV6000,
                detail: okV6000
                    ? '声明价值超 5000 元（deep 侦听）正确触发复核提醒'
                    : '现在 reviewTip「' + (tip4 === undefined ? '未取到' : tip4) + '」、页面复核提示「' + (rowVal('复核提示') || '空') + '」、声明价值「' + (rowVal('声明价值') || '空') + '」；重量没变只改 insured.value.value 属于对象内部属性变化，若没触发，检查 TODO_A 的 watch 第一个参数是否写成了 [weight, insured]（不要把 insured.value 放进数组，并加上 { deep: true }），TODO_B 是否用 vals[1].value 取声明价值'
            });

            if (ins) { ins.value = 2000; }
            set('weight', 8);
            await tick();
            var tip5 = val('reviewTip');
            var fee5 = val('feeText');
            var okFinal = !!tip4 && (tip5 || '') === '' && rowVal('复核提示') === '' &&
                fee5 === '¥20.00' && rowVal('保价费') === '¥20.00';
            checks.push({
                name: '两项恢复正常后提示清空，保价费仍由 computed 正常算出 ¥20.00',
                ok: okFinal,
                detail: okFinal
                    ? '恢复正常后提示清空，保价费 computed 仍正常'
                    : '现在复核提示「' + (rowVal('复核提示') || '空') + '」、保价费「' + (rowVal('保价费') || '空') + '」；重量 8 kg、声明价值 2000 时提示应为空、保价费应为 2000×1% = ¥20.00；检查 TODO_C 正常分支是否清空提示，且不要在侦听器里改 insuredFee（它由预置 computed 计算）'
            });

            return { checks: checks };
        }
    },

    /* ============ p3-3:1 草稿自动保存（生命周期） ============ */
    'p3-3:1': {
        material: '/materials/extend-p3-3-draft.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            var t = (win && win.__test__) || {};
            function val(name) {
                return (t[name] && typeof t[name] === 'object' && 'value' in t[name]) ? t[name].value : undefined;
            }
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function store() {
                try { return win.localStorage; } catch (e) { return null; }
            }
            function getItem(key) {
                var s = store();
                if (!s) return null;
                try { return s.getItem(key); } catch (e) { return null; }
            }
            function removeItem(key) {
                var s = store();
                if (!s) return;
                try { s.removeItem(key); } catch (e) { }
            }
            function inputEls() { return doc.querySelectorAll('.board-card .field input'); }
            function inputVals() {
                var els = inputEls(), out = [];
                for (var i = 0; i < els.length; i++) out.push(String(els[i].value || ''));
                return out;
            }
            function findClearBtn() {
                var btns = doc.querySelectorAll('button');
                for (var i = 0; i < btns.length; i++) {
                    if (txt(btns[i]).indexOf('清空草稿') >= 0) return btns[i];
                }
                return null;
            }
            function senderObj() {
                var o = val('sender');
                return (o && typeof o === 'object') ? o : null;
            }

            ['draftName', 'draftPhone', 'draftAddress'].forEach(removeItem);

            var okSkeleton = inputEls().length === 3 && !!findClearBtn() && !!senderObj();
            checks.push({
                name: '页面有 3 个输入框和「清空草稿」按钮，组件数据正常挂载',
                ok: okSkeleton,
                detail: okSkeleton
                    ? '页面骨架完整'
                    : '现在有 ' + inputEls().length + ' 个输入框、「清空草稿」按钮' + (findClearBtn() ? '在' : '不在') + '、sender ' + (senderObj() ? '可读' : '读不到') + '；检查素材页面是否被改坏'
            });

            var sObj = senderObj();
            if (sObj) {
                sObj.name = '张明';
                sObj.phone = '13800001111';
                sObj.address = '杭州市西湖区';
            }
            await tick();
            await tick();
            var dName = getItem('draftName');
            var dPhone = getItem('draftPhone');
            var dAddr = getItem('draftAddress');
            var vals = inputVals();
            var okSave = !!sObj && dName === '张明' && dPhone === '13800001111' && dAddr === '杭州市西湖区' &&
                vals[0] === '张明' && vals[1] === '13800001111' && vals[2] === '杭州市西湖区';
            checks.push({
                name: '修改姓名 / 电话 / 地址后，输入框同步显示，onUpdated 把草稿写入 localStorage（draftName / draftPhone / draftAddress）',
                ok: okSave,
                detail: okSave
                    ? '表单改动后三个草稿 key 都自动保存了'
                    : '现在输入框为「' + vals.join(' / ') + '」，localStorage：draftName=' + (dName === null ? 'null' : '「' + dName + '」') + '、draftPhone=' + (dPhone === null ? 'null' : '「' + dPhone + '」') + '、draftAddress=' + (dAddr === null ? 'null' : '「' + dAddr + '」') + '；检查 TODO onUpdated 里是否用 localStorage.setItem 写入这三个 key（名字要一字不差），且每次更新都会执行'
            });

            var savedBefore = !!sObj && dName === '张明' && dPhone === '13800001111' && dAddr === '杭州市西湖区';
            var clearBtn = findClearBtn();
            if (clearBtn) { clearBtn.click(); await tick(); await tick(); }
            var sAfter = senderObj() || {};
            var valsAfter = inputVals();
            var cName = getItem('draftName');
            var cPhone = getItem('draftPhone');
            var cAddr = getItem('draftAddress');
            var emptyStore = !cName && !cPhone && !cAddr;
            var okClear = savedBefore && !!clearBtn &&
                sAfter.name === '' && sAfter.phone === '' && sAfter.address === '' &&
                valsAfter[0] === '' && valsAfter[1] === '' && valsAfter[2] === '' &&
                emptyStore;
            checks.push({
                name: '点「清空草稿」后：表单三个输入框清空，localStorage 里三个草稿 key 也清空（删除或为空字符串）',
                ok: okClear,
                detail: okClear
                    ? '清空草稿后表单与本地存储都清空了'
                    : (clearBtn
                        ? '清空后表单为「' + valsAfter.join(' / ') + '」，localStorage：draftName=' + (cName === null ? 'null' : '「' + cName + '」') + '、draftPhone=' + (cPhone === null ? 'null' : '「' + cPhone + '」') + '、draftAddress=' + (cAddr === null ? 'null' : '「' + cAddr + '」') + '；清空后三个 key 应被删除或为空字符串，表单应立即变空'
                        : '没有找到「清空草稿」按钮：检查页面按钮是否被改动')
            });

            var sObj2 = senderObj();
            if (sObj2) {
                sObj2.name = '李四';
                sObj2.phone = '13900002222';
                sObj2.address = '南京市鼓楼区';
            }
            await tick();
            await tick();
            var eName = getItem('draftName');
            var ePhone = getItem('draftPhone');
            var eAddr = getItem('draftAddress');
            var vals2 = inputVals();
            var okAgain = !!sObj2 && eName === '李四' && ePhone === '13900002222' && eAddr === '南京市鼓楼区' &&
                vals2[0] === '李四' && vals2[1] === '13900002222' && vals2[2] === '南京市鼓楼区';
            checks.push({
                name: '清空后重新填写（李四 / 13900002222 / 南京市鼓楼区），草稿再次自动保存为最新值',
                ok: okAgain,
                detail: okAgain
                    ? '重新填写后草稿能再次自动保存'
                    : '现在输入框为「' + vals2.join(' / ') + '」，localStorage：draftName=' + (eName === null ? 'null' : '「' + eName + '」') + '、draftPhone=' + (ePhone === null ? 'null' : '「' + ePhone + '」') + '、draftAddress=' + (eAddr === null ? 'null' : '「' + eAddr + '」') + '；检查 TODO onUpdated 是否每次更新都重新写入最新 sender 值（而不是只保存一次）'
            });

            return { checks: checks };
        }
    },

    /* ============ p4-1:1 驿站包裹寄存架（组件注册 + 复用） ============ */
    'p4-1:1': {
        material: '/materials/extend-p4-1-parcel.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function cards() { return doc.querySelectorAll('.parcel-card'); }
            function statusOf(card) {
                var el = card ? card.querySelector('.p-status') : null;
                return txt(el);
            }
            function takeBtn(card) { return card ? card.querySelector('.take-btn') : null; }
            function tipOf(card) {
                var el = card ? card.querySelector('.taken-tip') : null;
                return txt(el);
            }

            var cs = cards();
            var sts = [];
            for (var i = 0; i < cs.length; i++) sts.push(statusOf(cs[i]));
            var okCards = cs.length === 3 &&
                sts[0] === '待取' && sts[1] === '待取' && sts[2] === '待取';
            checks.push({
                name: '货架上渲染出 3 张 .parcel-card，初始状态都是「待取」',
                ok: okCards,
                detail: okCards
                    ? '三张包裹卡都在，初始都是待取'
                    : '现在有 ' + cs.length + ' 张 .parcel-card，状态：' + (sts.filter(Boolean).join('、') || '空') + '；检查 TODO 1 模板最外层是否写 class="parcel-card" 与状态 {{ status }}，TODO 2 组件对象 template 是否引用 #parcel-card-tpl、status 初值是否「待取」并 return，TODO 3 是否 app.component 注册 parcel-card，TODO 4 是否在货架上写了三行标签'
            });

            var hasBtns = cs.length === 3 && !!takeBtn(cs[0]) && !!takeBtn(cs[1]) && !!takeBtn(cs[2]);
            var noTips = cs.length === 3 && !tipOf(cs[0]) && !tipOf(cs[1]) && !tipOf(cs[2]);
            var okBtns = hasBtns && noTips;
            checks.push({
                name: '初始三张卡都有取件按钮，还没有显示「已取件，欢迎再来」',
                ok: okBtns,
                detail: okBtns
                    ? '三张卡初始都是取件按钮状态'
                    : '现在三张卡取件按钮：' + (hasBtns ? '齐全' : '有缺失') + '，已取件提示：' + (noTips ? '都没有' : '提前出现了') + '；检查 TODO 1 的按钮是否写 v-if="status === \'待取\'" 与 @click="take"，v-else 的已取件提示是否写对'
            });

            var b0 = cs[0] ? takeBtn(cs[0]) : null;
            if (b0) { b0.click(); await tick(); }
            cs = cards();
            var okFirst = !!b0 && cs.length === 3 &&
                statusOf(cs[0]) === '已取' &&
                !takeBtn(cs[0]) &&
                tipOf(cs[0]).indexOf('已取件，欢迎再来') >= 0 &&
                statusOf(cs[1]) === '待取' && statusOf(cs[2]) === '待取' &&
                !!takeBtn(cs[1]) && !!takeBtn(cs[2]);
            checks.push({
                name: '点第 1 张取件按钮后：只有第 1 张变「已取」、按钮消失并显示「已取件，欢迎再来」，另两张仍「待取」',
                ok: okFirst,
                detail: okFirst
                    ? '第 1 张状态、按钮、提示都正确，另两张不受影响'
                    : (b0
                        ? '点后第 1 张：状态「' + (cs[0] ? statusOf(cs[0]) : '空') + '」、按钮' + (cs[0] && takeBtn(cs[0]) ? '还在' : '已消失') + '、提示「' + (cs[0] ? tipOf(cs[0]) : '空') + '」；第 2 张「' + (cs[1] ? statusOf(cs[1]) : '空') + '」、第 3 张「' + (cs[2] ? statusOf(cs[2]) : '空') + '」；检查 take 是否把 status.value 改成「已取」，按钮 v-if 和 v-else 提示是否配套；若三张一起变，说明状态没写在组件自己的 setup 里'
                        : '第 1 张没有取件按钮，无法点击：先检查模板里是否写了 <button class="take-btn" @click="take">')
            });

            var b1 = cards()[1] ? takeBtn(cards()[1]) : null;
            if (b1) { b1.click(); await tick(); }
            cs = cards();
            var okSecond = !!b1 && cs.length === 3 &&
                statusOf(cs[0]) === '已取' &&
                statusOf(cs[1]) === '已取' &&
                statusOf(cs[2]) === '待取' &&
                !takeBtn(cs[1]) &&
                tipOf(cs[1]).indexOf('已取件，欢迎再来') >= 0 &&
                !!takeBtn(cs[2]);
            checks.push({
                name: '再点第 2 张取件按钮：第 1、2 张都是「已取」，第 3 张仍是「待取」且按钮还在',
                ok: okSecond,
                detail: okSecond
                    ? '组件复用后各自的 status 互不影响，正确'
                    : '点后：第 1 张「' + (cs[0] ? statusOf(cs[0]) : '空') + '」、第 2 张「' + (cs[1] ? statusOf(cs[1]) : '空') + '」、第 3 张「' + (cs[2] ? statusOf(cs[2]) : '空') + '」，第 2 张按钮' + (cs[1] && takeBtn(cs[1]) ? '还在' : '已消失') + '；每张卡应各管各的 status（状态放在 ParcelCard 的 setup 里，不要在页面外面共享）'
            });

            return { checks: checks };
        }
    },

    /* ============ p4-2:1 快递柜分区监控（组件切换 + keep-alive） ============ */
    'p4-2:1': {
        material: '/materials/extend-p4-2-locker.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function tabEls() { return doc.querySelectorAll('.tabs button'); }
            function tabByLabel(label) {
                var els = tabEls();
                for (var i = 0; i < els.length; i++) {
                    if (txt(els[i]) === label) return els[i];
                }
                return null;
            }
            function tabLabels() {
                var els = tabEls(), out = [];
                for (var i = 0; i < els.length; i++) out.push(txt(els[i]));
                return out;
            }
            function activeTabText() {
                var els = doc.querySelectorAll('.tabs button.on');
                return els.length ? txt(els[0]) : '';
            }
            function activeTabCount() { return doc.querySelectorAll('.tabs button.on').length; }
            function hdText() { return txt(doc.querySelector('.panel .locker-hd')); }
            function cellEls() { return doc.querySelectorAll('.panel .cells .cell'); }
            function cellTexts() {
                var els = cellEls(), out = [];
                for (var i = 0; i < els.length; i++) out.push(txt(els[i]));
                return out;
            }
            function cellByText(t) {
                var els = cellEls();
                for (var i = 0; i < els.length; i++) {
                    if (txt(els[i]) === t) return els[i];
                }
                return null;
            }
            function pickedText() { return txt(doc.querySelector('.panel .picked b')); }
            function onCellText() { return txt(doc.querySelector('.panel .cells .cell.on')); }

            var labels = tabLabels();
            var okDefault = tabEls().length === 3 &&
                labels.join('|') === 'A 区|B 区|C 区' &&
                activeTabText() === 'B 区' && activeTabCount() === 1 &&
                hdText().indexOf('B 区') >= 0 &&
                cellTexts().indexOf('B-01') >= 0;
            checks.push({
                name: '渲染 A 区 / B 区 / C 区 3 个标签，默认停在 B 区（标签高亮、面板标题含 B 区、有 B-01 格口）',
                ok: okDefault,
                detail: okDefault
                    ? '默认停在 B 区，标签高亮与格口都正确'
                    : '现在标签：' + (labels.join('、') || '空') + '，高亮「' + (activeTabText() || '空') + '」，面板标题「' + (hdText() || '空') + '」，格口：' + (cellTexts().join('、') || '空') + '；检查 TODO 1 的 tabs 三项（key a/b/c、comp locker-a/b/c），TODO 2 的 current 初值 \'b\' 与 currentComp 查找，TODO 4-B 的 cells（B-01~B-06）和 return'
            });

            var tabA = tabByLabel('A 区');
            if (tabA) { tabA.click(); await tick(); }
            var cellA02 = cellByText('A-02');
            if (cellA02) { cellA02.click(); await tick(); }
            var okA = !!tabA && !!cellA02 &&
                activeTabText() === 'A 区' && activeTabCount() === 1 &&
                hdText().indexOf('A 区') >= 0 &&
                pickedText() === 'A-02' &&
                onCellText() === 'A-02';
            checks.push({
                name: '切到 A 区点 A-02：A 区格口渲染出来，已选中显示 A-02 且格口高亮',
                ok: okA,
                detail: okA
                    ? 'A 区切换与选格口正确'
                    : '现在高亮标签「' + (activeTabText() || '空') + '」、面板标题「' + (hdText() || '空') + '」、格口：' + (cellTexts().join('、') || '空') + '、已选中「' + (pickedText() || '空') + '」；若面板空白检查 TODO 3 是否用 <component :is="currentComp">，若没有 A 区格口检查 TODO 4-A 的 cells / pick / return，若点 A-02 没反应检查 pick 是否把 picked.value 改成传进来的格口号'
            });

            var tabC = tabByLabel('C 区');
            if (tabC) { tabC.click(); await tick(); }
            var cShown = hdText().indexOf('C 区') >= 0 && cellTexts().indexOf('C-01') >= 0;
            var tabA2 = tabByLabel('A 区');
            if (tabA2) { tabA2.click(); await tick(); }
            var okKeep = !!tabC && !!tabA2 && cShown &&
                hdText().indexOf('A 区') >= 0 &&
                pickedText() === 'A-02' &&
                onCellText() === 'A-02';
            checks.push({
                name: 'A 区选中 A-02 后切到 C 区再切回 A 区：仍显示已选中 A-02（keep-alive 保住状态）',
                ok: okKeep,
                detail: okKeep
                    ? '切走再切回，A 区选中的格口还在'
                    : '现在切回后：面板标题「' + (hdText() || '空') + '」、已选中「' + (pickedText() || '空') + '」、高亮格口「' + (onCellText() || '空') + '」；若变回「还没选」，说明切走时组件被销毁重建了，检查 TODO 3 是否用 <keep-alive> 包住 <component :is="currentComp">；若 C 区本身没渲染，检查 TODO 4-C 的 cells'
            });

            var tabC2 = tabByLabel('C 区');
            if (tabC2) { tabC2.click(); await tick(); }
            var cellC01 = cellByText('C-01');
            if (cellC01) { cellC01.click(); await tick(); }
            var okC = !!tabC2 && !!cellC01 &&
                activeTabText() === 'C 区' && activeTabCount() === 1 &&
                hdText().indexOf('C 区') >= 0 &&
                pickedText() === 'C-01' &&
                onCellText() === 'C-01';
            checks.push({
                name: '切到 C 区并点 C-01：面板切到 C 区，已选中显示 C-01',
                ok: okC,
                detail: okC
                    ? 'C 区切换与选格口正确'
                    : '现在高亮标签「' + (activeTabText() || '空') + '」、面板标题「' + (hdText() || '空') + '」、格口：' + (cellTexts().join('、') || '空') + '、已选中「' + (pickedText() || '空') + '」；检查 TODO 4-C 是否用 C-01~C-06 造 cells、pick 是否赋值并 return 出 picked / pick / cells'
            });

            var tabB = tabByLabel('B 区');
            if (tabB) { tabB.click(); await tick(); }
            var cellB02 = cellByText('B-02');
            if (cellB02) { cellB02.click(); await tick(); }
            var okB = !!tabB && !!cellB02 &&
                activeTabText() === 'B 区' && activeTabCount() === 1 &&
                hdText().indexOf('B 区') >= 0 &&
                pickedText() === 'B-02' &&
                onCellText() === 'B-02';
            checks.push({
                name: '切回 B 区并点 B-02：标签高亮回到 B 区，已选中显示 B-02',
                ok: okB,
                detail: okB
                    ? 'B 区切换与选格口正确'
                    : '现在高亮标签「' + (activeTabText() || '空') + '」、面板标题「' + (hdText() || '空') + '」、格口：' + (cellTexts().join('、') || '空') + '、已选中「' + (pickedText() || '空') + '」；检查 TODO 4-B 是否用 B-01~B-06 造 cells、pick 是否赋值并 return 出 picked / pick / cells'
            });

            return { checks: checks };
        }
    },

    /* ============ p4-3:1 驿站取件码看板（父向子传值） ============ */
    'p4-3:1': {
        material: '/materials/extend-p4-3-pickup.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function cards() { return doc.querySelectorAll('.cards .pickup-card'); }
            function textOf(i) {
                var cs = cards();
                return cs[i] ? txt(cs[i]) : '';
            }

            var cs = cards();
            var n = cs.length;
            var okCount = n === 3;
            checks.push({
                name: '渲染出 3 张 .pickup-card 取件卡',
                ok: okCount,
                detail: okCount
                    ? '三张取件卡都渲染出来了'
                    : '现在只有 ' + n + ' 张取件卡；检查 TODO_A 是否在 PickupCard 里声明 props: [\'pkg\']，TODO_C 是否在 .cards 里用 v-for="item in packages" 写 <pickup-card :key="item.code" :pkg="item">'
            });

            var exp = [
                ['8-2-3045', '张明', 'A-03'],
                ['8-2-3046', '李娜', 'B-01'],
                ['8-2-3047', '王芳', 'C-05']
            ];
            var okData = n === 3;
            var got = [];
            for (var i = 0; i < n; i++) {
                var tb = textOf(i);
                got.push(tb);
                if (i < 3) {
                    if (tb.indexOf(exp[i][0]) < 0 || tb.indexOf(exp[i][1]) < 0 || tb.indexOf(exp[i][2]) < 0) okData = false;
                }
            }
            checks.push({
                name: '三张卡分别显示自己的取件码、收件人、货架（8-2-3045 张明 A-03 / 8-2-3046 李娜 B-01 / 8-2-3047 王芳 C-05）',
                ok: okData,
                detail: okData
                    ? '三张卡的取件码、收件人、货架都正确且各不相同'
                    : '现在三张卡内容：' + (got.join(' ｜ ') || '空') + '；检查 TODO_B 是否用 pkg.code / pkg.receiver / pkg.shelf 显示数据（字段名拼错会空白）；若三张显示同一条，检查 TODO_C 的 :pkg 是否传的是当前 item'
            });

            var s0 = textOf(0), s1 = textOf(1), s2 = textOf(2);
            var okStatus = n === 3 &&
                s0.indexOf('待取件') >= 0 && s0.indexOf('已取件') < 0 &&
                s1.indexOf('待取件') >= 0 && s1.indexOf('已取件') < 0 &&
                s2.indexOf('已取件') >= 0 && s2.indexOf('待取件') < 0;
            checks.push({
                name: '三张卡的状态分别是「待取件」「待取件」「已取件」',
                ok: okStatus,
                detail: okStatus
                    ? '三张卡的状态文案正确'
                    : '现在三张卡从上到下依次是：' + ((s0.match(/待取件|已取件/) || ['空'])[0]) + '、' + ((s1.match(/待取件|已取件/) || ['空'])[0]) + '、' + ((s2.match(/待取件|已取件/) || ['空'])[0]) + '；检查 TODO_B 是否用 pkg.status 显示状态，TODO_C 是否把每条数据正确传给 :pkg'
            });

            cs = cards();
            var okDone = n === 3 &&
                cs[2].classList.contains('done') &&
                !cs[0].classList.contains('done') &&
                !cs[1].classList.contains('done');
            checks.push({
                name: '只有第 3 张（已取件）带 done 类变淡，前两张不带',
                ok: okDone,
                detail: okDone
                    ? '已取件那张正确挂上 done 类变淡'
                    : '现在三张卡的 class：第 1 张' + (cs[0] && cs[0].classList.contains('done') ? '有 done' : '没 done') + '、第 2 张' + (cs[1] && cs[1].classList.contains('done') ? '有 done' : '没 done') + '、第 3 张' + (cs[2] && cs[2].classList.contains('done') ? '有 done' : '没 done') + '；外层已写好 :class="{ done: pkg.status === \'已取件\' }"，第 3 张必须是已取件且 pkg 传对，done 才会挂上'
            });

            return { checks: checks };
        }
    },

    /* ============ p4-4:1 快递柜格口开柜（子向父通信） ============ */
    'p4-4:1': {
        material: '/materials/extend-p4-4-locker.html',
        behaviorCheck: async function (win, doc, tick) {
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
    },

    /* ============ p4-5:1 驿站投递备注卡（组件 v-model 双向通信） ============ */
    'p4-5:1': {
        material: '/materials/extend-p4-5-remark.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function cards() { return doc.querySelectorAll('.remark-card'); }
            function inputs() { return doc.querySelectorAll('.remark-input'); }
            function inputVal(i) {
                var el = inputs()[i];
                return el ? String(el.value || '') : null;
            }
            function noticeOf(i) {
                var cs = cards();
                var el = cs[i] ? cs[i].querySelector('.notice') : null;
                return txt(el);
            }
            function countText() { return txt(doc.querySelector('.filled-count')); }
            function typeInto(i, val) {
                var el = inputs()[i];
                if (!el) return false;
                el.value = val;
                el.dispatchEvent(new win.Event('input', { bubbles: true }));
                return true;
            }

            var ins = inputs();
            var okInit = ins.length === 2 && inputVal(0) === '已放 3 号货架' && inputVal(1) === '';
            checks.push({
                name: '两张卡各有一个 .remark-input，第 1 个初始显示「已放 3 号货架」、第 2 个为空',
                ok: okInit,
                detail: okInit
                    ? '两个备注输入框的初始值正确'
                    : '现在有 ' + ins.length + ' 个 .remark-input，第 1 个值「' + (inputVal(0) === null ? '没渲染' : inputVal(0)) + '」、第 2 个值「' + (inputVal(1) === null ? '没渲染' : inputVal(1)) + '」；检查 TODO_D 是否给 input 写了 :value="modelValue"（已有备注才显示得出来），TODO_C 是否在每张卡里写了 <remark-input v-model="item.remark">'
            });

            var okBase = cards().length === 2 &&
                countText() === '1' &&
                noticeOf(0).indexOf('已放 3 号货架') >= 0 &&
                noticeOf(1).indexOf('暂无备注') >= 0;
            checks.push({
                name: '初始已填写计数为 1，第 1 张通知区显示「已放 3 号货架」、第 2 张显示「暂无备注」',
                ok: okBase,
                detail: okBase
                    ? '初始通知区与计数正确'
                    : '现在计数「' + (countText() || '空') + '」、第 1 张通知「' + (noticeOf(0) || '空') + '」、第 2 张通知「' + (noticeOf(1) || '空') + '」；初始应计数 1、第 1 张有备注、第 2 张暂无备注'
            });

            var typed = typeInto(1, '电话不通，暂存驿站');
            await tick();
            var okType = typed &&
                noticeOf(1).indexOf('电话不通，暂存驿站') >= 0 &&
                noticeOf(1).indexOf('暂无备注') < 0 &&
                countText() === '2' &&
                noticeOf(0).indexOf('已放 3 号货架') >= 0 &&
                inputVal(1) === '电话不通，暂存驿站' &&
                inputVal(0) === '已放 3 号货架';
            checks.push({
                name: '给第 2 个输入框输入「电话不通，暂存驿站」后：第 2 张通知区显示该备注、计数变 2、第 1 张不变',
                ok: okType,
                detail: okType
                    ? '第 2 张备注成功回传给父组件，通知区和计数都更新'
                    : '现在第 2 张通知「' + (noticeOf(1) || '空') + '」、计数「' + (countText() || '空') + '」、第 1 张通知「' + (noticeOf(0) || '空') + '」、输入框「' + (inputVal(1) === null ? '没渲染' : inputVal(1)) + '」；检查 TODO_A1 emits 是否声明 update:modelValue、TODO_A2 是否 context.emit(\'update:modelValue\', event.target.value)（事件名一字不差）、TODO_C 是否用 v-model="item.remark" 每张卡各自绑定'
            });

            var cleared = typeInto(0, '');
            await tick();
            var okClear = cleared &&
                noticeOf(0).indexOf('暂无备注') >= 0 &&
                noticeOf(0).indexOf('已放 3 号货架') < 0 &&
                noticeOf(1).indexOf('电话不通，暂存驿站') >= 0 &&
                noticeOf(1).indexOf('暂无备注') < 0 &&
                countText() === '1' &&
                inputVal(1) === '电话不通，暂存驿站' &&
                inputVal(0) === '';
            checks.push({
                name: '清空第 1 个输入框后：第 1 张通知变「暂无备注」、第 2 张备注仍保留、计数变 1',
                ok: okClear,
                detail: okClear
                    ? '清空第 1 张不影响第 2 张，计数正确回到 1'
                    : '现在第 1 张通知「' + (noticeOf(0) || '空') + '」、第 2 张通知「' + (noticeOf(1) || '空') + '」、计数「' + (countText() || '空') + '」、第 2 个输入框「' + (inputVal(1) === null ? '没渲染' : inputVal(1)) + '」；若第 2 张备注也消失，说明两张卡共用了同一份数据——TODO_C 里每张卡要绑各自的 item.remark; 若第 1 张清不掉，检查 TODO_A2 回传的值与 TODO_C 的 v-model'
            });

            return { checks: checks };
        }
    },

    /* ============ p4-6:1 课程通知弹窗（组件插槽） ============ */
    'p4-6:1': {
        material: '/materials/extend-p4-6-dialog.html',
        behaviorCheck: async function (win, doc, tick) {
            var checks = [];
            function txt(el) {
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            }
            function headText() { return txt(doc.querySelector('.dialog-head')); }
            function bodyText() { return txt(doc.querySelector('.dialog-body')); }
            function footEl() { return doc.querySelector('.dialog-foot'); }
            function footButtons() {
                var f = footEl();
                return f ? f.querySelectorAll('button') : [];
            }
            function footBtn(label) {
                var btns = footButtons();
                for (var i = 0; i < btns.length; i++) {
                    if (txt(btns[i]).indexOf(label) >= 0) return btns[i];
                }
                return null;
            }
            function noticeText() { return txt(doc.querySelector('p.notice')); }

            var head = headText();
            var okHead = head.indexOf('学习提醒') >= 0 && head.indexOf('未读') >= 0;
            checks.push({
                name: '弹窗头部显示「📢 学习提醒」标题和「未读」角标',
                ok: okHead,
                detail: okHead
                    ? '头部标题与未读角标都正确'
                    : '现在头部显示「' + (head || '空') + '」；检查 TODO_A 是否在 .dialog-head 里写了 <slot name="header">通知</slot>，TODO_D 是否用 <template #header> 放入 <span class="title">📢 学习提醒</span> 和 <span class="badge">未读</span>'
            });

            var body = bodyText();
            var okBody = body.indexOf('你的《Vue 组件》练习还没提交') >= 0 &&
                body.indexOf('截止时间：今天 23:59') >= 0;
            checks.push({
                name: '弹窗中间显示通知正文与截止时间',
                ok: okBody,
                detail: okBody
                    ? '通知正文和截止时间都正确显示'
                    : '现在中间显示「' + (body || '空') + '」；检查 TODO_B 是否在 .dialog-body 里写了默认插槽 <slot>暂无内容</slot>，TODO_D 是否把 <p class="msg">正文</p> 和 <p class="time">截止时间：今天 23:59</p> 直接写在 <notice-dialog> 标签中间'
            });

            var bLater = footBtn('稍后再说');
            var bGo = footBtn('去完成');
            var okFoot = !!bLater && !!bGo;
            checks.push({
                name: '弹窗底部有「稍后再说」「去完成」两个按钮',
                ok: okFoot,
                detail: okFoot
                    ? '底部两个操作按钮齐全'
                    : '现在底部显示「' + (txt(footEl()) || '空') + '」，按钮「稍后再说」' + (bLater ? '在' : '不在') + '、「去完成」' + (bGo ? '在' : '不在') + '；检查 TODO_C 是否在 .dialog-foot 里写了 <slot name="footer">暂无操作</slot>，TODO_D 是否用 <template #footer> 放入两个按钮'
            });

            var initialNotice = noticeText();
            if (bGo) { bGo.click(); await tick(); }
            var afterGo = noticeText();
            var okGo = initialNotice === '还没有操作' && !!bGo && afterGo === '正在前往作业页面';
            checks.push({
                name: '初始底部提示「还没有操作」，点「去完成」后变为「正在前往作业页面」',
                ok: okGo,
                detail: okGo
                    ? '「去完成」按钮点击生效'
                    : '点前提示「' + (initialNotice || '空') + '」、点后「' + (afterGo || '空') + '」；若点击没反应，检查 TODO_D 的按钮是否写在 <template #footer> 插槽里并绑定 @click="go"（插槽内容在父组件作用域里才能调用 go）'
            });

            if (bLater) { bLater.click(); await tick(); }
            var afterLater = noticeText();
            var okLater = !!bLater && afterLater === '已设置稍后提醒';
            checks.push({
                name: '点「稍后再说」后底部提示变为「已设置稍后提醒」',
                ok: okLater,
                detail: okLater
                    ? '「稍后再说」按钮点击生效'
                    : '点后提示为「' + (afterLater || '空') + '」；检查 TODO_D 的「稍后再说」按钮是否绑定 @click="later" 且写在 #footer 插槽中'
            });

            return { checks: checks };
        }
    }
};
