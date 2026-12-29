/* ==================== 学习环节切换（右上角） ====================
 * 在任务首页 / AI 导学 / AI 助学 / AI 助训 / AI 拓学 / AI 思政 之间切换。
 * 当前小节从 ?section= 读取；没带参数时按页面推断（课程地图取最近学习位置）。
 */
(function () {
    var GUIDE_PAGE = {
        'p1-1': 'guide-basic.html',
        'p1-2': 'guide-basic.html',
        'p1-3': 'guide-basic.html',
        'p2-1': 'guide-basic.html',
        'p2-2': 'guide-basic.html',
        'p2-3': 'guide-basic.html',
        'p3-1': 'guide.html',
        'p3-2': 'guide-watch.html',
        'p3-3': 'guide-lifecycle.html',
        'p4-1': 'guide-component.html',
        'p4-2': 'guide-switch.html',
        'p4-3': 'guide-props.html',
        'p4-4': 'guide-sign.html',
        'p4-5': 'guide-remark.html',
        'p4-6': 'guide-slot.html',
        'p5-1': 'guide-basic.html',
        'p5-2': 'guide-basic.html',
        'p5-3': 'guide-basic.html',
        'p6-1': 'guide-basic.html',
        'p6-2': 'guide-basic.html',
        'p6-3': 'guide-basic.html',
        'p6-4': 'guide-basic.html',
        'p7-1': 'guide-basic.html',
        'p7-2': 'guide-basic.html',
        'p7-3': 'guide-basic.html',
        'p7-4': 'guide-basic.html'
    };
    var PAGE_KIND = {
        'course.html': 'home',
        'quiz.html': 'assist',
        'train.html': 'train',
        'extend.html': 'extend',
        'ethics.html': 'ethics'
    };
    var SECTION_AVAIL = {
        'p1-1': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p1-2': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p1-3': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p2-1': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p2-2': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p2-3': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p3-1': { guide: true, assist: true, train: true, extend: true, ethics: true },
        'p3-2': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p3-3': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p4-1': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p4-2': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p4-3': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p4-4': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p4-5': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p4-6': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p5-1': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p5-2': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p5-3': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p6-1': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p6-2': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p6-3': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p6-4': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p7-1': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p7-2': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p7-3': { guide: true, assist: true, train: true, extend: true, ethics: false },
        'p7-4': { guide: true, assist: true, train: true, extend: true, ethics: false }
    };

    function currentPage() {
        var name = location.pathname.split('/').pop();
        return name || 'course.html';
    }

    function readLastSection() {
        try {
            var pos = JSON.parse(localStorage.getItem('wb_last_pos') || 'null');
            return pos && pos.section ? String(pos.section) : '';
        } catch (e) {
            return '';
        }
    }

    function resolveSection(page) {
        var q = new URLSearchParams(location.search).get('section');
        if (q) return q;
        for (var k in GUIDE_PAGE) {
            if (GUIDE_PAGE[k] === page) return k;
        }
        if (page === 'ethics.html') return 'p3-1';
        return readLastSection() || 'p3-1';
    }

    function resolveKind(page) {
        if (PAGE_KIND[page]) return PAGE_KIND[page];
        if (page.indexOf('guide') === 0) return 'guide';
        return '';
    }

    function render() {
        var nav = document.querySelector('[data-stage-nav]');
        if (!nav) return;
        var page = currentPage();
        var kind = resolveKind(page);
        var section = resolveSection(page);
        var avail = SECTION_AVAIL[section] || { guide: true, assist: true, train: true, extend: true, ethics: false };
        var sec = encodeURIComponent(section);
        var tabs = [
            { key: 'home', label: '任务首页', href: 'course.html', enabled: true },
            { key: 'guide', label: 'AI 导学', href: GUIDE_PAGE[section] ? GUIDE_PAGE[section] + '?section=' + sec : '', enabled: !!GUIDE_PAGE[section] },
            { key: 'assist', label: 'AI 助学', href: 'quiz.html?section=' + sec, enabled: true },
            { key: 'train', label: 'AI 助训', href: 'train.html?section=' + sec + '&module=train', enabled: true },
            { key: 'extend', label: 'AI 拓学', href: 'extend.html?section=' + sec, enabled: true },
            { key: 'ethics', label: 'AI 思政', href: 'ethics.html?section=' + sec, enabled: true }
        ];
        var html = '';
        tabs.forEach(function (t) {
            var active = (t.key === kind);
            var enabled = (t.key === 'home') || (t.enabled && !!avail[t.key]);
            if (active) {
                html += '<a class="on" href="' + (t.href || '#') + '" aria-current="page">' + t.label + '</a>';
            } else if (enabled && t.href) {
                html += '<a href="' + t.href + '">' + t.label + '</a>';
            } else {
                html += '<span class="nav-off" title="暂未开放" aria-disabled="true">' + t.label + '</span>';
            }
        });
        nav.innerHTML = html;
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
    else render();
})();
