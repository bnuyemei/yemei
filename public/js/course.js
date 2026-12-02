/* ==================== 课程地图 ==================== */

/* 课程结构配置：以后新增项目/任务，只需往这里加数据 */
const COURSE = [
    { key: 'p1', no: '项目1', title: '初识 Vue', biz: '快递驿站首页搭建', tag: 'AI技能：AI编程工具选型', ready: false },
    { key: 'p2', no: '项目2', title: 'Vue.js 指令', biz: '运单列表渲染', tag: 'AI技能：如何写好提示词', ready: false },
    {
        key: 'p3', no: '项目3', title: '计算属性、侦听器、生命周期', biz: '快递驿站寄件业务办理', tag: 'AI技能：审查与优化', ready: true,
        tasks: [
            {
                key: 'p3-1', title: '计算属性', biz: '面单费用自动核算', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true, ethics: true }
            },
            {
                key: 'p3-2', title: '侦听器', biz: '超重与保价实时提醒', ready: true,
                modules: { assist: true, train: true }
            },
            {
                key: 'p3-3', title: '生命周期函数', biz: '寄件页初始化与营业时钟', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            }
        ]
    },
    {
        key: 'p4', no: '项目4', title: '组件', biz: '运单卡片组件封装', tag: 'AI技能：组件设计与接口契约', ready: true,
        tasks: [
            {
                key: 'p4-1', title: '组件注册', biz: '运单卡片定义与注册', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            },
            {
                key: 'p4-2', title: '组件切换', biz: '运单详情标签切换', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            },
            {
                key: 'p4-3', title: '父组件向子组件传值', biz: '多级菜单数据下发', ready: true,
                modules: {}
            },
            {
                key: 'p4-4', title: '子组件向父组件通信', biz: '搜索框关键词回传', ready: true,
                modules: {}
            },
            {
                key: 'p4-5', title: '父子双向通信', biz: '弹窗显隐双向控制', ready: true,
                modules: {}
            },
            {
                key: 'p4-6', title: '组件插槽', biz: '购物车商品卡定制', ready: true,
                modules: {}
            }
        ]
    },
    { key: 'p5', no: '项目5', title: '路由 Vue Router', biz: '寄件派件页面导航', tag: 'AI技能：配置生成与最佳实践', ready: false },
    { key: 'p6', no: '项目6', title: 'axios 网络请求', biz: '运单数据接口对接', tag: 'AI技能：请求封装与最佳实践', ready: false }
];

const MODULES = [
    { key: 'guide', name: '导学' },
    { key: 'assist', name: '助学' },
    { key: 'train', name: '助训' },
    { key: 'extend', name: '拓学' },
    { key: 'ethics', name: '🚩 思政' }
];

/* 各小节的闯关关卡数：和后端 SECTION_MODULE_COUNTS 保持一致，没有记录时也能显示正确的总关数 */
const SECTION_LEVEL_TOTALS = {
    'p3-1': 6,
    'p3-2': 5,
    'p3-3': 3,
    'p4-1': 3,
    'p4-2': 3
};

let student = null;
let progress = null;

function readStudent() {
    try {
        return JSON.parse(localStorage.getItem('wb_student') || 'null');
    } catch (e) {
        return null;
    }
}

/* 导学完成标记按学生隔离，避免同一台设备换账号后沿用上一位学生的进度 */
function guideDoneKey(taskKey) {
    return 'wb_guide_' + (student && student.id ? student.id + '_' : '') + taskKey;
}

function moduleUrl(taskKey, moduleKey) {
    if (moduleKey === 'guide') {
        if (taskKey === 'p3-3') return 'guide-lifecycle.html?section=' + taskKey;
        if (taskKey === 'p4-1') return 'guide-component.html?section=' + taskKey;
        if (taskKey === 'p4-2') return 'guide-switch.html?section=' + taskKey;
        return 'guide.html?section=' + taskKey;
    }
    if (moduleKey === 'train') return 'train.html?section=' + taskKey + '&module=train';
    if (moduleKey === 'assist') return 'quiz.html?section=' + taskKey;
    if (moduleKey === 'extend') return 'extend.html?section=' + taskKey;
    if (moduleKey === 'ethics') return 'ethics.html?section=' + taskKey;
    return '';
}

function starsText(n) {
    if (!n) return '';
    return '★'.repeat(n);
}

function projCard(p) {
    const locked = p.ready ? '' : ' locked';
    let html = '<div class="proj-card' + locked + '">' +
        '<div class="proj-head">' +
        '<span class="proj-no">' + p.no + '</span>' +
        '<span class="proj-title">' + p.title + '</span>' +
        (p.ready ? '' : '<span class="badge-wait">待开放</span>') +
        '</div>' +
        '<div class="proj-sub">' +
        '<span class="proj-biz"><i>实战</i>' + p.biz + '</span>' +
        '<span class="proj-tag">' + p.tag + '</span>' +
        '</div>';

    if (p.ready && p.tasks) {
        html += '<div class="task-list">';
        p.tasks.forEach(function (t) {
            html += '<div class="task-card' + (t.ready ? '' : ' off') + '">' +
                '<div class="task-head">' +
                '<span class="task-name">' + t.title + '</span>' +
                '<span class="task-biz">· ' + t.biz + '</span>' +
                '</div>' +
                '<div class="task-mods">';
            MODULES.forEach(function (m) {
                const on = t.ready && t.modules && t.modules[m.key];
                let extra = '';
                if (m.key === 'guide' && on) {
                    extra = localStorage.getItem(guideDoneKey(t.key)) === 'done' ? ' · 已完成' : '';
                }
                if (m.key === 'train' && on && progress) {
                    const at = (progress.attemptsBySection || {})[t.key];
                    const totalLv = (at && at.totalLevels) || SECTION_LEVEL_TOTALS[t.key] || 6;
                    extra = ' · ' + (at ? at.passedCount : 0) + '/' + totalLv + ' 关';
                }
                if (m.key === 'assist' && on && progress) {
                    const qs = (progress.quizBySection || {})[t.key];
                    extra = (qs && qs.count) ? ' · ' + qs.best + ' 分' : ' · 未测评';
                }
                if (m.key === 'ethics' && on && progress && progress.ethics) {
                    extra = progress.ethics.count
                        ? ' · ' + progress.ethics.best + ' 分'
                        : ' · 未测试';
                }
                html += '<span class="mod-chip' + (on ? ' on' : '') + (m.key === 'ethics' ? ' ethics' : '') + '"' +
                    (on ? ' data-task="' + t.key + '" data-module="' + m.key + '"' : '') +
                    ' title="' + (on ? m.name : '待开放') + '">' +
                    m.name + extra + '</span>';
            });
            html += '</div></div>';
        });
        html += '</div>';
    }
    return html + '</div>';
}

function render() {
    const grid = document.getElementById('projGrid');
    if (!student) {
        grid.className = '';
        grid.innerHTML = '<div class="course-gate login-card">' +
            '<h1>还没有登录</h1>' +
            '<p class="desc">请先在入口页输入姓名和学号，再进入课程地图</p>' +
            '<button class="go" onclick="location.href=\'index.html\'">去登录</button>' +
            '</div>';
        return;
    }

    grid.className = 'proj-grid';
    grid.innerHTML = COURSE.map(projCard).join('');

    grid.querySelectorAll('.mod-chip.on').forEach(function (el) {
        el.addEventListener('click', function () {
            go(el.getAttribute('data-task'), el.getAttribute('data-module'));
        });
    });
}

function go(taskKey, moduleKey) {
    const url = moduleUrl(taskKey, moduleKey);
    if (!url) {
        alert('该模块还在建设中，先去「助训」闯关吧');
        return;
    }
    localStorage.setItem('wb_last_pos', JSON.stringify({ section: taskKey, module: moduleKey }));
    location.href = url;
}

async function loadProgress() {
    if (!student) return;
    try {
        const res = await fetch('/api/progress?studentId=' + student.id);
        const r = await res.json();
        if (!r.ok) {
            // 只有 401（学生确实不存在）才清除登录态；
            // 网络中断、服务临时异常时保留登录态，避免被反复踢回登录页
            if (res.status === 401) {
                localStorage.removeItem('wb_student');
                student = null;
                return;
            }
            progress = null;
            return;
        }
        progress = r.progress;
    } catch (e) {
        progress = null;
    }
}

/* ==================== 学生成绩总览已拆至独立页面 grade.html，此处不再保留抽屉逻辑 ==================== */

function switchAccount() {
    localStorage.removeItem('wb_student');
    location.href = 'index.html';
}

/* 悬浮球上下文：告诉小V学生当前在课程地图看到什么 */
window.__courseCoachContext = function () {
    if (!student) return { page: 'course', loggedIn: false };
    const ready = COURSE.filter(function (p) { return p.ready; })
        .map(function (p) { return p.no + ' ' + p.title + '（' + p.biz + '）'; });
    const tasks = [];
    COURSE.forEach(function (p) {
        if (!p.ready || !p.tasks) return;
        p.tasks.forEach(function (t) {
            const mods = [];
            MODULES.forEach(function (m) {
                if (t.ready && t.modules && t.modules[m.key]) mods.push(m.name);
            });
            tasks.push(p.no + ' · ' + t.title + '（' + t.biz + '）开放模块：' + (mods.length ? mods.join('、') : '待开放'));
        });
    });
    return {
        page: 'course', loggedIn: true,
        student: student.name || '',
        readyProjects: ready,
        openTasks: tasks,
        hasProgress: !!progress
    };
};

async function boot() {
    student = readStudent();
    await loadProgress();

    const who = document.getElementById('who');
    if (student) who.innerHTML = student.name + '<small>' + student.stuNo + '</small>';

    document.getElementById('switchBtn').addEventListener('click', switchAccount);

    // 反馈问卷入口：本地留痕显示「已填写」，但仍允许再次进入填写
    const surveyBtn = document.getElementById('surveyBtn');
    if (surveyBtn && localStorage.getItem('wb_survey_done') === '1') {
        surveyBtn.textContent = '✓ 已填问卷';
        surveyBtn.style.background = '#E4F4EF';
        surveyBtn.style.color = '#3E8F83';
    }

    render();
}

boot();
