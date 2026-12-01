/* 小V悬浮球通用拖拽：左右吸附 + 位置记忆 + 拖动后不误触点击
 * 用法：FabDrag.attach(fabEl, { onSide: function (side) { ... } })
 * side 取值 'left' / 'right'，onSide 在初始化和每次拖拽结束时都会回调一次
 */
(function () {
    'use strict';

    var KEY = 'pc_fab_pos_v1';   // 全站共用一份位置，切页面不会跳回原处
    var SNAP_X = 24;             // 吸附时距屏幕左右边缘的距离
    var MARGIN = 10;             // 拖动时的最小留白
    var DRAG_MIN = 6;            // 位移超过这个像素才算拖动，避免手抖误判
    var CLICK_GUARD = 350;       // 拖动结束后多少毫秒内的点击不算点击

    function loadPos() {
        try {
            var p = JSON.parse(localStorage.getItem(KEY) || 'null');
            if (p && (p.side === 'left' || p.side === 'right') && typeof p.bottom === 'number') return p;
        } catch (e) { }
        return null;
    }

    function savePos(p) {
        try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { }
    }

    function attach(fab, opts) {
        if (!fab || fab.__fabDrag) return;
        fab.__fabDrag = true;
        opts = opts || {};

        var pos = loadPos();
        var dragging = null;
        var lastDrag = 0;

        function clampBottom(b) {
            var h = fab.offsetHeight || 52;
            var max = Math.max(MARGIN, window.innerHeight - h - MARGIN);
            return Math.min(Math.max(MARGIN, b), max);
        }

        // 按「左边还是右边 + 距底部多少」摆放，抽屉和提示气泡也跟着换边
        function apply(p, silent) {
            if (!p) return null;
            p.bottom = clampBottom(p.bottom);
            fab.style.top = 'auto';
            fab.style.bottom = p.bottom + 'px';
            if (p.side === 'left') {
                fab.style.left = SNAP_X + 'px';
                fab.style.right = 'auto';
            } else {
                fab.style.right = SNAP_X + 'px';
                fab.style.left = 'auto';
            }
            if (!silent && opts.onSide) {
                try { opts.onSide(p.side); } catch (e) { }
            }
            return p;
        }

        if (pos) apply(pos, false);
        else if (opts.onSide) { try { opts.onSide('right'); } catch (e) { } }

        fab.addEventListener('pointerdown', function (e) {
            if (e.button !== undefined && e.button !== 0) return;
            var r = fab.getBoundingClientRect();
            dragging = {
                id: e.pointerId, x: e.clientX, y: e.clientY,
                left: r.left, top: r.top, w: r.width, h: r.height,
                moved: false, toLeft: r.left, toTop: r.top
            };
            fab.classList.add('dragging');
            try { fab.setPointerCapture(e.pointerId); } catch (err) { }
        });

        fab.addEventListener('pointermove', function (e) {
            if (!dragging || e.pointerId !== dragging.id) return;
            var dx = e.clientX - dragging.x;
            var dy = e.clientY - dragging.y;
            if (!dragging.moved && Math.abs(dx) + Math.abs(dy) < DRAG_MIN) return;
            dragging.moved = true;
            var left = Math.min(Math.max(MARGIN, dragging.left + dx), window.innerWidth - dragging.w - MARGIN);
            var top = Math.min(Math.max(MARGIN, dragging.top + dy), window.innerHeight - dragging.h - MARGIN);
            dragging.toLeft = left;
            dragging.toTop = top;
            fab.style.left = left + 'px';
            fab.style.top = top + 'px';
            fab.style.right = 'auto';
            fab.style.bottom = 'auto';
        });

        function endDrag(e) {
            if (!dragging) return;
            if (e && e.pointerId !== undefined && e.pointerId !== dragging.id) return;
            var d = dragging;
            dragging = null;
            fab.classList.remove('dragging');
            try { fab.releasePointerCapture(d.id); } catch (err) { }
            if (!d.moved) return;      // 没真的拖，交给原来的点击逻辑

            lastDrag = Date.now();
            fab.style.left = 'auto';
            fab.style.top = 'auto';
            var left = d.toLeft;
            var top = d.toTop;
            var p = {
                side: (left + d.w / 2) < window.innerWidth / 2 ? 'left' : 'right',
                bottom: window.innerHeight - top - d.h
            };
            apply(p, false);
            savePos(p);
        }

        fab.addEventListener('pointerup', endDrag);
        fab.addEventListener('pointercancel', endDrag);

        // 拖动刚结束时浏览器还会补一个 click，这里拦掉，避免顺手弹出抽屉
        fab.addEventListener('click', function (e) {
            if (Date.now() - lastDrag < CLICK_GUARD) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }
        }, true);

        // 窗口尺寸变化后把球拉回可视区
        window.addEventListener('resize', function () {
            var p = loadPos();
            if (p) apply(p, true);
        });
    }

    window.FabDrag = { attach: attach };
})();
