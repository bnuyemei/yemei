/* 课堂革命典型案例 · 班级对照看板图表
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

    /* ---------- 01 前测基线 ---------- */
    var baselineEl = document.getElementById('chart-baseline');
    if (baselineEl) {
        var baseline = echarts.init(baselineEl, null, { renderer: 'svg' });
        baseline.setOption({
            animation: false,
            grid: { left: 46, right: 26, top: 34, bottom: 30 },
            tooltip: Object.assign({}, tooltip, {
                trigger: 'axis',
                axisPointer: { type: 'shadow' },
                formatter: function (p) { return p[0].name + '前测平均分：<b>' + p[0].value + ' 分</b>'; }
            }),
            xAxis: {
                type: 'category',
                data: ['试点班', '对照班'],
                axisLabel: Object.assign({}, axisLabel, { color: ink, fontSize: 13, fontWeight: 600 }),
                axisLine: { lineStyle: { color: rule } },
                axisTick: { show: false }
            },
            yAxis: {
                type: 'value',
                min: 0,
                max: 100,
                axisLabel: axisLabel,
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: splitLine
            },
            series: [{
                type: 'bar',
                barWidth: 46,
                data: [
                    { value: 61.8, itemStyle: { color: accent } },
                    { value: 62.5, itemStyle: { color: accent + '59' } }
                ],
                itemStyle: { borderRadius: [6, 6, 0, 0] },
                label: {
                    show: true,
                    position: 'top',
                    color: ink,
                    fontSize: 13,
                    fontWeight: 700,
                    fontFamily: FONT,
                    formatter: '{c} 分'
                }
            }]
        });
        window.addEventListener('resize', function () { baseline.resize(); });
    }

    /* ---------- 02 前测→后测→复测 ---------- */
    var growthEl = document.getElementById('chart-growth');
    if (growthEl) {
        var growth = echarts.init(growthEl, null, { renderer: 'svg' });
        var stages = ['前测', '后测', '两周复测'];
        var pilot = [61.8, 84.6, 79.2];
        var control = [62.5, 71.3, 61.5];
        growth.setOption({
            animation: false,
            grid: { left: 46, right: 24, top: 44, bottom: 30 },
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
                        s += p.marker + p.seriesName + '：<b>' + p.value + ' 分</b><br>';
                    });
                    return s;
                }
            }),
            xAxis: {
                type: 'category',
                data: stages,
                axisLabel: Object.assign({}, axisLabel, { color: ink, fontSize: 13, fontWeight: 600 }),
                axisLine: { lineStyle: { color: rule } },
                axisTick: { show: false }
            },
            yAxis: {
                type: 'value',
                min: 0,
                max: 100,
                axisLabel: axisLabel,
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: splitLine
            },
            series: [
                {
                    name: '试点班',
                    type: 'bar',
                    barWidth: 34,
                    data: pilot,
                    itemStyle: { color: accent, borderRadius: [6, 6, 0, 0] },
                    label: {
                        show: true,
                        position: 'top',
                        color: accent,
                        fontSize: 12,
                        fontWeight: 700,
                        fontFamily: FONT
                    }
                },
                {
                    name: '对照班',
                    type: 'bar',
                    barWidth: 34,
                    data: control,
                    itemStyle: { color: accent + '59', borderRadius: [6, 6, 0, 0] },
                    label: {
                        show: true,
                        position: 'top',
                        color: muted,
                        fontSize: 12,
                        fontWeight: 700,
                        fontFamily: FONT
                    }
                }
            ]
        });
        window.addEventListener('resize', function () { growth.resize(); });
    }

    /* ---------- 03 六考点雷达 ---------- */
    var radarEl = document.getElementById('chart-radar');
    if (radarEl) {
        var radar = echarts.init(radarEl, null, { renderer: 'svg' });
        radar.setOption({
            animation: false,
            tooltip: Object.assign({}, tooltip, { trigger: 'item' }),
            legend: {
                top: 0,
                right: 0,
                itemWidth: 12,
                itemHeight: 8,
                textStyle: { color: muted, fontSize: 12, fontFamily: FONT }
            },
            radar: {
                center: ['50%', '56%'],
                radius: '60%',
                indicator: [
                    { name: '插值渲染', max: 100 },
                    { name: '属性绑定', max: 100 },
                    { name: '事件绑定', max: 100 },
                    { name: '列表渲染', max: 100 },
                    { name: '条件渲染', max: 100 },
                    { name: '双向绑定与样式', max: 100 }
                ],
                axisName: { color: ink, fontSize: 12, fontFamily: FONT },
                splitLine: { lineStyle: { color: rule } },
                splitArea: { areaStyle: { color: ['#FBFEFD', '#F5FAF8'] } },
                axisLine: { lineStyle: { color: rule } }
            },
            series: [{
                type: 'radar',
                data: [
                    {
                        value: [88, 86, 85, 84, 82, 80],
                        name: '试点班',
                        symbol: 'circle',
                        symbolSize: 5,
                        lineStyle: { color: accent, width: 2 },
                        itemStyle: { color: accent },
                        areaStyle: { color: accent, opacity: 0.16 }
                    },
                    {
                        value: [76, 74, 73, 71, 69, 67],
                        name: '对照班',
                        symbol: 'circle',
                        symbolSize: 4,
                        lineStyle: { color: accent + '99', width: 2, type: 'dashed' },
                        itemStyle: { color: accent + '99' },
                        areaStyle: { color: accent + '33', opacity: 0.35 }
                    }
                ]
            }]
        });
        window.addEventListener('resize', function () { radar.resize(); });
    }

    /* ---------- 04 知识保持率 ---------- */
    var retainEl = document.getElementById('chart-retain');
    if (retainEl) {
        var retain = echarts.init(retainEl, null, { renderer: 'svg' });
        retain.setOption({
            animation: false,
            grid: { left: 74, right: 62, top: 20, bottom: 26 },
            tooltip: Object.assign({}, tooltip, {
                trigger: 'axis',
                axisPointer: { type: 'shadow' },
                formatter: function (p) { return p[0].name + '知识保持率：<b>' + p[0].value + '%</b>'; }
            }),
            xAxis: {
                type: 'value',
                min: 0,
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
            series: [{
                type: 'bar',
                barWidth: 22,
                data: [
                    { value: 93.6, itemStyle: { color: accent } },
                    { value: 86.3, itemStyle: { color: accent + '59' } }
                ],
                itemStyle: { borderRadius: [0, 8, 8, 0] },
                label: {
                    show: true,
                    position: 'right',
                    color: ink,
                    fontSize: 12.5,
                    fontWeight: 700,
                    fontFamily: FONT,
                    formatter: '{c}%'
                }
            }]
        });
        window.addEventListener('resize', function () { retain.resize(); });
    }
})();
