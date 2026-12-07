/* 课堂革命典型案例 · 实施效果看板图表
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

    /* ---------- 01 各项目任务完成率 ---------- */
    var completionEl = document.getElementById('chart-completion');
    if (completionEl) {
        var completion = echarts.init(completionEl, null, { renderer: 'svg' });
        var projects = ['项目一 · Vue 初体验', '项目二 · 核心指令实战', '项目三 · 数据联动实战', '项目四 · 组件化开发', '项目五 · Vue Router 路由', '项目六 · axios 接口请求'];
        var rates = [100, 97, 93, 89, 84, 78];
        completion.setOption({
            animation: false,
            grid: { left: 168, right: 58, top: 8, bottom: 26 },
            tooltip: Object.assign({}, tooltip, {
                trigger: 'axis',
                axisPointer: { type: 'shadow' },
                formatter: function (p) { return p[0].name + '<br>任务完成率：<b>' + p[0].value + '%</b>'; }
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
                data: projects,
                axisLabel: axisLabel,
                axisLine: { lineStyle: { color: rule } },
                axisTick: { show: false }
            },
            series: [{
                type: 'bar',
                data: rates.map(function (v, i) {
                    return {
                        value: v,
                        itemStyle: { color: i === rates.length - 1 ? accent2 : accent }
                    };
                }),
                barWidth: 16,
                itemStyle: { borderRadius: [0, 8, 8, 0] },
                label: {
                    show: true,
                    position: 'right',
                    formatter: '{c}%',
                    color: ink,
                    fontSize: 12,
                    fontWeight: 700,
                    fontFamily: FONT
                }
            }]
        });
        window.addEventListener('resize', function () { completion.resize(); });
    }

    /* ---------- 02 知识点前测 / 后测 ---------- */
    var examEl = document.getElementById('chart-exam');
    if (examEl) {
        var exam = echarts.init(examEl, null, { renderer: 'svg' });
        var topics = ['模板与指令', '计算属性', '侦听器', '生命周期', '组件化', '路由', '接口请求'];
        var pre = [69, 66, 62, 64, 60, 57, 52];
        var post = [92, 94, 89, 91, 87, 84, 70];
        exam.setOption({
            animation: false,
            grid: { left: 42, right: 16, top: 42, bottom: 34 },
            legend: {
                top: 0,
                right: 0,
                itemWidth: 12,
                itemHeight: 8,
                textStyle: { color: muted, fontSize: 12, fontFamily: FONT },
                data: ['前测', '后测']
            },
            tooltip: Object.assign({}, tooltip, {
                trigger: 'axis',
                axisPointer: { type: 'shadow' }
            }),
            xAxis: {
                type: 'category',
                data: topics,
                axisLabel: Object.assign({}, axisLabel, { interval: 0, fontSize: 11 }),
                axisLine: { lineStyle: { color: rule } },
                axisTick: { show: false }
            },
            yAxis: {
                type: 'value',
                max: 100,
                axisLabel: axisLabel,
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: splitLine
            },
            series: [
                {
                    name: '前测',
                    type: 'bar',
                    data: pre,
                    barWidth: 12,
                    itemStyle: { color: '#BFD6D0', borderRadius: [4, 4, 0, 0] }
                },
                {
                    name: '后测',
                    type: 'bar',
                    data: post,
                    barWidth: 12,
                    itemStyle: { color: accent, borderRadius: [4, 4, 0, 0] },
                    label: {
                        show: true,
                        position: 'top',
                        color: accent,
                        fontSize: 10.5,
                        fontWeight: 700,
                        fontFamily: FONT
                    }
                }
            ]
        });
        window.addEventListener('resize', function () { exam.resize(); });
    }

    /* ---------- 03 期末成绩分布 ---------- */
    var scoreEl = document.getElementById('chart-score');
    if (scoreEl) {
        var score = echarts.init(scoreEl, null, { renderer: 'svg' });
        score.setOption({
            animation: false,
            tooltip: Object.assign({}, tooltip, {
                trigger: 'item',
                formatter: '{b}：{c} 人（{d}%）'
            }),
            legend: {
                bottom: 0,
                itemWidth: 10,
                itemHeight: 10,
                textStyle: { color: muted, fontSize: 12, fontFamily: FONT }
            },
            series: [{
                type: 'pie',
                radius: ['52%', '74%'],
                center: ['50%', '44%'],
                avoidLabelOverlap: true,
                itemStyle: { borderColor: bg2, borderWidth: 3 },
                label: {
                    show: true,
                    formatter: '{b}\n{c} 人',
                    color: ink,
                    fontSize: 11.5,
                    lineHeight: 17,
                    fontFamily: FONT
                },
                labelLine: { length: 10, length2: 8, lineStyle: { color: rule } },
                data: [
                    { value: 34, name: '优秀（≥90）', itemStyle: { color: accent } },
                    { value: 41, name: '良好（80—89）', itemStyle: { color: '#6FB3A4' } },
                    { value: 21, name: '合格（60—79）', itemStyle: { color: accent2 } },
                    { value: 4, name: '待提升（<60）', itemStyle: { color: '#C9D6D2' } }
                ]
            }]
        });
        window.addEventListener('resize', function () { score.resize(); });
    }

    /* ---------- 04 五环节参与率 ---------- */
    var radarEl = document.getElementById('chart-radar');
    if (radarEl) {
        var radar = echarts.init(radarEl, null, { renderer: 'svg' });
        radar.setOption({
            animation: false,
            tooltip: Object.assign({}, tooltip, { trigger: 'item' }),
            radar: {
                center: ['50%', '52%'],
                radius: '64%',
                indicator: [
                    { name: '导学', max: 100 },
                    { name: '助学', max: 100 },
                    { name: '助训', max: 100 },
                    { name: '拓学', max: 100 },
                    { name: '思政', max: 100 }
                ],
                axisName: { color: ink, fontSize: 12.5, fontFamily: FONT },
                splitLine: { lineStyle: { color: rule } },
                splitArea: { areaStyle: { color: ['#FBFEFD', '#F5FAF8'] } },
                axisLine: { lineStyle: { color: rule } }
            },
            series: [{
                type: 'radar',
                data: [{
                    value: [98, 96, 94, 81, 90],
                    name: '参与率',
                    symbol: 'circle',
                    symbolSize: 6,
                    lineStyle: { color: accent, width: 2 },
                    itemStyle: { color: accent },
                    areaStyle: { color: accent, opacity: 0.18 }
                }],
                label: {
                    show: true,
                    color: accent,
                    fontSize: 11,
                    fontWeight: 700,
                    fontFamily: FONT
                }
            }]
        });
        window.addEventListener('resize', function () { radar.resize(); });
    }

    /* ---------- 05 每周活跃人数 ---------- */
    var activeEl = document.getElementById('chart-active');
    if (activeEl) {
        var active = echarts.init(activeEl, null, { renderer: 'svg' });
        var weeks = [];
        for (var w = 1; w <= 16; w++) { weeks.push('第' + w + '周'); }
        var actives = [58, 74, 83, 88, 92, 95, 91, 94, 96, 93, 95, 97, 94, 96, 98, 95];
        active.setOption({
            animation: false,
            grid: { left: 44, right: 20, top: 30, bottom: 34 },
            tooltip: Object.assign({}, tooltip, {
                trigger: 'axis',
                formatter: function (p) { return p[0].name + '<br>活跃人数：<b>' + p[0].value + ' 人</b>'; }
            }),
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: weeks,
                axisLabel: Object.assign({}, axisLabel, { fontSize: 11 }),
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
                type: 'line',
                smooth: true,
                data: actives,
                symbol: 'circle',
                symbolSize: 5,
                lineStyle: { color: accent, width: 2.5 },
                itemStyle: { color: accent, borderColor: bg2, borderWidth: 1.5 },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(47,125,110,.26)' },
                        { offset: 1, color: 'rgba(47,125,110,.02)' }
                    ])
                },
                markLine: {
                    silent: true,
                    symbol: 'none',
                    lineStyle: { color: accent2, type: 'dashed', width: 1 },
                    label: {
                        formatter: '周均 92 人',
                        color: accent2,
                        fontSize: 11,
                        fontFamily: FONT
                    },
                    data: [{ yAxis: 92 }]
                }
            }]
        });
        window.addEventListener('resize', function () { active.resize(); });
    }
})();
