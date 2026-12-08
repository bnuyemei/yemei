/* 课堂革命典型案例 · 试点三大跃升看板图表
 * 数据为案例申报演示用的示例数据，与教学平台真实接口无关。
 */
(function () {
    var style = getComputedStyle(document.documentElement);
    var accent = style.getPropertyValue('--accent').trim();
    var accent2 = style.getPropertyValue('--accent2').trim();
    var ink = style.getPropertyValue('--ink').trim();
    var muted = style.getPropertyValue('--muted').trim();
    var rule = style.getPropertyValue('--rule').trim();
    var bg2 = style.getPropertyValue('--bg2').trim();

    var FONT = '"Microsoft YaHei", "PingFang SC", "Source Han Sans SC", sans-serif';
    var axisLabel = { color: muted, fontSize: 12, fontFamily: FONT };
    var splitLine = { lineStyle: { color: '#EDF4F1', type: 'dashed' } };
    var tooltip = {
        appendToBody: true,
        backgroundColor: '#FFFFFF',
        borderColor: rule,
        borderWidth: 1,
        padding: [8, 12],
        textStyle: { color: ink, fontSize: 12, fontFamily: FONT },
        extraCssText: 'box-shadow: 0 6px 20px rgba(47,125,110,.12); border-radius: 8px;'
    };

    /* ---------- 01 提示层级使用占比 ---------- */
    var hintsEl = document.getElementById('chart-hints');
    if (hintsEl) {
        var hints = echarts.init(hintsEl, null, { renderer: 'svg' });
        hints.setOption({
            animation: false,
            grid: { left: 66, right: 26, top: 44, bottom: 26 },
            legend: {
                top: 0,
                right: 0,
                itemWidth: 12,
                itemHeight: 8,
                textStyle: { color: muted, fontSize: 12, fontFamily: FONT }
            },
            tooltip: Object.assign({}, tooltip, {
                trigger: 'axis',
                axisPointer: { type: 'shadow' },
                formatter: function (ps) {
                    var s = ps[0].name + '<br>';
                    ps.forEach(function (p) {
                        s += p.marker + p.seriesName + '：<b>' + p.value + '%</b><br>';
                    });
                    return s;
                }
            }),
            xAxis: {
                type: 'value',
                max: 100,
                axisLabel: Object.assign({}, axisLabel, { formatter: '{value}%' }),
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: splitLine
            },
            yAxis: {
                type: 'category',
                inverse: true,
                data: ['试点班', '对照班'],
                axisLabel: Object.assign({}, axisLabel, { color: ink, fontSize: 13, fontWeight: 600 }),
                axisLine: { lineStyle: { color: rule } },
                axisTick: { show: false }
            },
            series: [
                {
                    name: '1 级 · 思路提示',
                    type: 'bar',
                    stack: 'total',
                    barWidth: 26,
                    data: [79, 46],
                    itemStyle: { color: accent },
                    label: {
                        show: true,
                        color: '#FFFFFF',
                        fontSize: 11.5,
                        fontWeight: 700,
                        fontFamily: FONT,
                        formatter: function (p) { return p.value >= 8 ? p.value + '%' : ''; }
                    }
                },
                {
                    name: '2 级 · 代码框架',
                    type: 'bar',
                    stack: 'total',
                    barWidth: 26,
                    data: [15, 27],
                    itemStyle: { color: accent2 },
                    label: {
                        show: true,
                        color: '#FFFFFF',
                        fontSize: 11.5,
                        fontWeight: 700,
                        fontFamily: FONT,
                        formatter: function (p) { return p.value >= 8 ? p.value + '%' : ''; }
                    }
                },
                {
                    name: '3 级 · 完整参考',
                    type: 'bar',
                    stack: 'total',
                    barWidth: 26,
                    data: [6, 27],
                    itemStyle: { color: '#C9D6D2', borderRadius: [0, 8, 8, 0] },
                    label: {
                        show: true,
                        color: ink,
                        fontSize: 11.5,
                        fontWeight: 700,
                        fontFamily: FONT,
                        formatter: function (p) { return p.value >= 8 ? p.value + '%' : ''; }
                    }
                }
            ]
        });
        window.addEventListener('resize', function () { hints.resize(); });
    }

    /* ---------- 02 8 周提交方式构成 ---------- */
    var submitEl = document.getElementById('chart-submit');
    if (submitEl) {
        var submit = echarts.init(submitEl, null, { renderer: 'svg' });
        var weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'];
        var passed = [42, 49, 55, 61, 66, 70, 74, 78];
        var fixed = [24, 25, 26, 27, 27, 26, 24, 21.4];
        var pasted = [34, 26, 19, 12, 7, 4, 2, 0.6];
        submit.setOption({
            animation: false,
            grid: { left: 46, right: 24, top: 46, bottom: 30 },
            legend: {
                top: 0,
                right: 0,
                itemWidth: 12,
                itemHeight: 8,
                textStyle: { color: muted, fontSize: 12, fontFamily: FONT }
            },
            tooltip: Object.assign({}, tooltip, {
                trigger: 'axis',
                axisPointer: { type: 'line' },
                formatter: function (ps) {
                    var s = ps[0].name + '<br>';
                    ps.forEach(function (p) {
                        s += p.marker + p.seriesName + '：<b>' + p.value + '%</b><br>';
                    });
                    return s;
                }
            }),
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: weeks,
                axisLabel: axisLabel,
                axisLine: { lineStyle: { color: rule } },
                axisTick: { show: false }
            },
            yAxis: {
                type: 'value',
                max: 100,
                axisLabel: Object.assign({}, axisLabel, { formatter: '{value}%' }),
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: splitLine
            },
            series: [
                {
                    name: '运行跑通',
                    type: 'line',
                    stack: 'total',
                    smooth: true,
                    symbol: 'none',
                    data: passed,
                    lineStyle: { width: 0 },
                    areaStyle: { color: accent, opacity: 0.86 }
                },
                {
                    name: '报错后自行修复',
                    type: 'line',
                    stack: 'total',
                    smooth: true,
                    symbol: 'none',
                    data: fixed,
                    lineStyle: { width: 0 },
                    areaStyle: { color: accent + 'B3', opacity: 0.9 }
                },
                {
                    name: '疑似整块粘贴',
                    type: 'line',
                    stack: 'total',
                    smooth: true,
                    symbol: 'circle',
                    symbolSize: 5,
                    data: pasted,
                    lineStyle: { color: accent2, width: 2 },
                    itemStyle: { color: accent2, borderColor: bg2, borderWidth: 1.5 },
                    areaStyle: { color: accent2, opacity: 0.82 },
                    label: {
                        show: true,
                        color: accent2,
                        fontSize: 11,
                        fontWeight: 700,
                        fontFamily: FONT,
                        formatter: function (p) { return p.dataIndex === pasted.length - 1 ? p.value + '%' : ''; }
                    }
                }
            ]
        });
        window.addEventListener('resize', function () { submit.resize(); });
    }

    /* ---------- 03 错题闭环漏斗 ---------- */
    var funnelEl = document.getElementById('chart-funnel');
    if (funnelEl) {
        var funnel = echarts.init(funnelEl, null, { renderer: 'svg' });
        funnel.setOption({
            animation: false,
            tooltip: Object.assign({}, tooltip, {
                trigger: 'item',
                formatter: '{b}：{c} 题次'
            }),
            series: [{
                type: 'funnel',
                left: '6%',
                right: '6%',
                top: 12,
                bottom: 12,
                sort: 'descending',
                gap: 3,
                minSize: '38%',
                maxSize: '100%',
                funnelAlign: 'center',
                itemStyle: { borderColor: bg2, borderWidth: 2 },
                label: {
                    show: true,
                    position: 'inside',
                    color: '#FFFFFF',
                    fontSize: 12.5,
                    fontWeight: 700,
                    fontFamily: FONT,
                    formatter: '{b}\n{c} 题次'
                },
                labelLine: { show: false },
                data: [
                    { value: 1286, name: '入库：错题 / 拿不准', itemStyle: { color: accent } },
                    { value: 942, name: '加抽：同类考点', itemStyle: { color: accent + 'B8' } },
                    { value: 819, name: '移出：连续答对 2 次', itemStyle: { color: accent + '85' } }
                ]
            }]
        });
        window.addEventListener('resize', function () { funnel.resize(); });
    }

    /* ---------- 04 试点班 vs 对照班 ---------- */
    var compareEl = document.getElementById('chart-compare');
    if (compareEl) {
        var compare = echarts.init(compareEl, null, { renderer: 'svg' });
        var metrics = ['任务完成率', '满星任务占比', '首次运行通过率', '错题二次移出率', '复习包完成率'];
        var pilot = [96, 64, 78, 87, 91];
        var control = [82, 21, 49, 41, 52];
        compare.setOption({
            animation: false,
            grid: { left: 46, right: 20, top: 44, bottom: 34 },
            legend: {
                top: 0,
                right: 0,
                itemWidth: 12,
                itemHeight: 8,
                textStyle: { color: muted, fontSize: 12, fontFamily: FONT }
            },
            tooltip: Object.assign({}, tooltip, {
                trigger: 'axis',
                axisPointer: { type: 'shadow' },
                formatter: function (ps) {
                    var s = ps[0].name + '<br>';
                    ps.forEach(function (p) {
                        s += p.marker + p.seriesName + '：<b>' + p.value + '%</b><br>';
                    });
                    return s;
                }
            }),
            xAxis: {
                type: 'category',
                data: metrics,
                axisLabel: Object.assign({}, axisLabel, { interval: 0, fontSize: 11.5 }),
                axisLine: { lineStyle: { color: rule } },
                axisTick: { show: false }
            },
            yAxis: {
                type: 'value',
                max: 100,
                axisLabel: Object.assign({}, axisLabel, { formatter: '{value}%' }),
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: splitLine
            },
            series: [
                {
                    name: '试点班',
                    type: 'bar',
                    barWidth: 16,
                    data: pilot,
                    itemStyle: { color: accent, borderRadius: [5, 5, 0, 0] },
                    label: {
                        show: true,
                        position: 'top',
                        color: accent,
                        fontSize: 11,
                        fontWeight: 700,
                        fontFamily: FONT,
                        formatter: '{c}%'
                    }
                },
                {
                    name: '对照班',
                    type: 'bar',
                    barWidth: 16,
                    data: control,
                    itemStyle: { color: accent + '40', borderRadius: [5, 5, 0, 0] }
                }
            ]
        });
        window.addEventListener('resize', function () { compare.resize(); });
    }
})();
