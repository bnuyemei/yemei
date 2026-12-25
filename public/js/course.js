/* ==================== 当前项目地图 ==================== */

/* 课程结构配置：以后新增项目/任务，只需往这里加数据 */
const COURSE = [
    {
        key: 'p1', no: '项目1', noCn: '项目一', biz: 'Vue 初体验 · 「淘学集市」首页', tag: 'AI技能：AI编程工具选型', ready: false,
        tasks: [
            { key: 'p1-1', title: '用插值表达式渲染首页分类与在售数量', ready: false, modules: {} },
            { key: 'p1-2', title: '用 v-bind 绑定首页轮播与商品图', ready: false, modules: {} },
            { key: 'p1-3', title: '用事件绑定实现首页分类跳转', ready: false, modules: {} }
        ]
    },
    {
        key: 'p2', no: '项目2', noCn: '项目二', biz: 'Vue 核心指令实战 · 「淘学集市」商品列表、购物车与订单', tag: 'AI技能：如何写好提示词', ready: false,
        tasks: [
            { key: 'p2-1', title: '用 v-for 渲染商品列表', ready: false, modules: {} },
            { key: 'p2-2', title: '用 v-if / v-else 呈现商品在售状态', ready: false, modules: {} },
            { key: 'p2-3', title: '用 v-model 实现搜索与分类筛选', ready: false, modules: {} },
            { key: 'p2-4', title: '用 v-on 与动态样式实现价格排序', ready: false, modules: {} },
            { key: 'p2-5', title: '用 v-for 与 v-model 实现购物车加购与数量增减', ready: false, modules: {} },
            { key: 'p2-6', title: '用 v-if / v-show 控制购物车空状态与结算栏显隐', ready: false, modules: {} },
            { key: 'p2-7', title: '用动态样式与 v-if 标记订单状态', ready: false, modules: {} }
        ]
    },
    {
        key: 'p3', no: '项目3', noCn: '项目三', biz: 'Vue 数据联动实战 · 快递驿站寄件业务办理', tag: 'AI技能：审查与优化', ready: true,
        tasks: [
            {
                key: 'p3-1', title: '用计算属性实现面单费用自动核算', badge: '课堂革命典型案例', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true, ethics: true }
            },
            {
                key: 'p3-2', title: '用侦听器实现超重与保价实时提醒', ready: true,
                modules: { assist: true, train: true }
            },
            {
                key: 'p3-3', title: '用生命周期实现寄件页初始化与营业时钟', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            }
        ]
    },
    {
        key: 'p4', no: '项目4', noCn: '项目四', biz: 'Vue 组件化开发 · 运单卡片组件封装', tag: 'AI技能：组件设计与接口契约', ready: true,
        tasks: [
            {
                key: 'p4-1', title: '用组件注册封装运单卡片', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            },
            {
                key: 'p4-2', title: '用组件切换实现运单详情标签切换', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            },
            {
                key: 'p4-3', title: '用父向子传值渲染运单列表', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            },
            {
                key: 'p4-4', title: '用子向父通信实现签收状态上报', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            },
            {
                key: 'p4-5', title: '用双向通信实现面单备注同步', ready: true,
                modules: {}
            },
            {
                key: 'p4-6', title: '用插槽定制弹窗内容与列表操作区', ready: true,
                modules: { guide: true, assist: true, train: true, extend: true }
            }
        ]
    },
    {
        key: 'p5', no: '项目5', noCn: '项目五', biz: 'Vue Router 路由 · 智慧食堂扫码点餐导航', tag: 'AI技能：配置生成与最佳实践', ready: false,
        tasks: [
            { key: 'p5-1', title: '用路由跳转实现首页到菜单', ready: false, modules: {} },
            { key: 'p5-2', title: '用动态路由按桌号进入菜单', ready: false, modules: {} },
            { key: 'p5-3', title: '用 query 参数切换菜品分类', ready: false, modules: {} },
            { key: 'p5-4', title: '用路由守卫拦截未扫码访问', ready: false, modules: {} }
        ]
    },
    {
        key: 'p6', no: '项目6', noCn: '项目六', biz: 'axios 接口请求 · 点餐菜单与订单接口对接', tag: 'AI技能：请求封装与最佳实践', ready: false,
        tasks: [
            { key: 'p6-1', title: '用 axios 拉取菜单并渲染', ready: false, modules: {} },
            { key: 'p6-2', title: '用 axios 拦截器统一请求与错误提示', ready: false, modules: {} },
            { key: 'p6-3', title: '用 axios 提交订单并轮询状态', ready: false, modules: {} }
        ]
    }
];

const MODULES = [
    { key: 'guide', name: 'AI导学', step: '01', desc: '情境案例 · 看懂知识' },
    { key: 'assist', name: 'AI助学', step: '02', desc: '技能学习 · 测评查漏' },
    { key: 'train', name: 'AI助训', step: '03', desc: '编码闯关 · 动手实操' },
    { key: 'extend', name: 'AI拓学', step: '04', desc: '真实业务 · 实战迁移' },
    { key: 'ethics', name: '🚩 思政', step: '05', desc: '真实事件 · 价值引领' }
];

/* 当前项目的任务说明：让学生进入前先知道要解决什么业务问题 */
const TASK_DESCS = {
    'p3-1': '根据重量、保价等寄件数据，让面单费用自动联动计算。',
    'p3-2': '监听寄件数据变化，及时给出超重与保价提醒。',
    'p3-3': '在页面创建、更新等阶段完成寄件初始化、营业计时与清理。',
    'p4-1': '把重复的运单卡片封装成结构清晰、可独立复用的组件。',
    'p4-2': '使用动态组件在不同运单详情视图之间灵活切换。',
    'p4-3': '通过 props 把运单数据从父组件传递给卡片子组件。',
    'p4-4': '通过自定义事件把签收状态从子组件上报给父组件。',
    'p4-5': '实现面单备注在父子组件之间的双向同步。',
    'p4-6': '利用插槽定制弹窗内容和列表操作区域。'
};

/* 各小节的闯关关卡数：和后端 SECTION_MODULE_COUNTS 保持一致，没有记录时也能显示正确的总关数 */
const SECTION_LEVEL_TOTALS = {
    'p3-1': 6,
    'p3-2': 5,
    'p3-3': 3,
    'p4-1': 3,
    'p4-2': 3,
    'p4-3': 2,
    'p4-4': 3,
    'p4-5': 3,
    'p4-6': 3
};

let student = null;
let progress = null;
let currentProject = null;

/* 封面项目入口通过 ?project=p3 指定项目；无参数时回到上次浏览的项目 */
function resolveCurrentProject() {
    const requested = new URLSearchParams(location.search).get('project');
    const remembered = localStorage.getItem('wb_current_project');
    let key = requested || remembered;
    const matched = COURSE.filter(function (p) { return p.key === key; })[0];
    if (!matched) {
        key = (COURSE.filter(function (p) { return p.ready; })[0] || COURSE[0]).key;
    }
    localStorage.setItem('wb_current_project', key);
    return COURSE.filter(function (p) { return p.key === key; })[0];
}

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
        if (taskKey === 'p4-3') return 'guide-props.html?section=' + taskKey;
        if (taskKey === 'p4-4') return 'guide-sign.html?section=' + taskKey;
        if (taskKey === 'p4-5') return 'guide-remark.html?section=' + taskKey;
        if (taskKey === 'p4-6') return 'guide-slot.html?section=' + taskKey;
        return 'guide.html?section=' + taskKey;
    }
    if (moduleKey === 'train') return 'train.html?section=' + taskKey + '&module=train';
    if (moduleKey === 'assist') return 'quiz.html?section=' + taskKey;
    if (moduleKey === 'extend') return 'extend.html?section=' + taskKey;
    if (moduleKey === 'ethics') return 'ethics.html?section=' + taskKey;
    return '';
}

function moduleCards(t) {
    let html = '';
    MODULES.forEach(function (m) {
        const on = t.ready && t.modules && t.modules[m.key];
        let progressText = on ? '开始学习' : '待开放';
        if (m.key === 'guide' && on) {
            progressText = localStorage.getItem(guideDoneKey(t.key)) === 'done' ? '已完成' : '未完成';
        }
        if (m.key === 'train' && on && progress) {
            const at = (progress.attemptsBySection || {})[t.key];
            /* 关卡数以前端配置为准：服务端进程未重启时仍可能是旧值，不能让它把 3 关显示成 6 关 */
            const totalLv = SECTION_LEVEL_TOTALS[t.key] || (at && at.totalLevels) || 6;
            progressText = (at ? at.passedCount : 0) + '/' + totalLv + ' 关';
        }
        if (m.key === 'assist' && on && progress) {
            const qs = (progress.quizBySection || {})[t.key];
            progressText = (qs && qs.count) ? qs.best + ' 分' : '未测评';
        }
        if (m.key === 'extend' && on) progressText = '实战任务';
        if (m.key === 'ethics' && on && progress && progress.ethics) {
            progressText = progress.ethics.count ? progress.ethics.best + ' 分' : '未测试';
        }

        const content =
            '<span class="mod-step">' + m.step + '</span>' +
            '<span class="mod-name">' + m.name + '</span>' +
            '<span class="mod-desc">' + m.desc + '</span>' +
            '<span class="mod-progress">' + progressText + '</span>' +
            (on ? '<span class="mod-enter">进入 →</span>' : '');
        if (on) {
            html += '<button type="button" class="mod-card on' + (m.key === 'ethics' ? ' ethics' : '') + '"' +
                ' data-task="' + t.key + '" data-module="' + m.key + '" title="进入' + m.name + '">' + content + '</button>';
        } else {
            html += '<div class="mod-card off' + (m.key === 'ethics' ? ' ethics' : '') + '">' + content + '</div>';
        }
    });
    return html;
}

function taskRow(t, i) {
    return '<section class="course-task-card' + (t.ready ? '' : ' off') + '">' +
        '<header class="course-task-head">' +
        '<span class="course-task-no">任务' + (i + 1) + '</span>' +
        '<div class="course-task-heading">' +
        '<div class="course-task-name"><h4>' + t.title + '</h4>' +
        (t.badge ? '<span class="course-task-highlight">' + t.badge + '</span>' : '') + '</div>' +
        '<p class="course-task-desc">' + (TASK_DESCS[t.key] || '围绕任务目标，依次完成知识学习、编码实操与业务迁移。') + '</p>' +
        '</div>' +
        '<span class="course-task-state">' + (t.ready ? '已开放' : '待开放') + '</span>' +
        '</header>' +
        '<div class="task-stage-caption"><b>任务学习路径</b><span>建议按顺序学习，也可点击已开放环节直接进入</span></div>' +
        '<div class="course-task-mods">' + moduleCards(t) + '</div>' +
        '</section>';
}

/* 待开放的项目默认收起，点「展开任务」后记住状态 */
const collapsedProjects = {};

function projBlock(p) {
    const tasks = p.tasks || [];
    const collapsed = !p.ready && collapsedProjects[p.key] !== false;
    const locked = (p.ready ? '' : ' locked') + (collapsed ? ' collapsed' : '');
    let html = '<section class="proj-block' + locked + '">' +
        '<header class="proj-block-head">' +
        '<span class="proj-badge">' + (p.noCn || p.no) + '</span>' +
        '<div class="proj-heading">' +
        '<div class="proj-title-line">' +
        '<h3>' + p.biz + '</h3>' +
        '<span class="proj-state ' + (p.ready ? 'open' : 'wait') + '">' +
        (p.ready ? '已开放' : '待开放') + '</span>' +
        '</div>' +
        '<div class="proj-meta">' +
        (p.tag ? '<span>' + p.tag + '</span>' : '') +
        '</div>' +
        '</div>' +
        '<div class="proj-head-side">' +
        '<span class="proj-task-count">共 ' + tasks.length + ' 个任务</span>' +
        (p.ready ? '' :
            '<button class="proj-toggle" type="button" data-proj="' + p.key + '" aria-expanded="' + (collapsed ? 'false' : 'true') + '">' +
            (collapsed ? '展开任务' : '收起任务') + '<span class="chev">▾</span></button>') +
        '</div>' +
        '</header>';

    if (tasks.length) {
        html += '<div class="course-task-table">' + tasks.map(taskRow).join('') + '</div>';
    } else {
        html += '<div class="course-task-empty">任务规划中，敬请期待</div>';
    }
    return html + '</section>';
}

function render() {
    const list = document.getElementById('projList');
    const tasks = currentProject.tasks || [];
    document.getElementById('courseMeta').textContent =
        currentProject.noCn + ' · ' + currentProject.biz + ' · ' + tasks.length + ' 个任务 · ' +
        (currentProject.ready ? '已开放' : '待开放');
    document.title = currentProject.noCn + ' · 项目地图 · AI协同前端框架开发实战';

    if (!student) {
        list.className = '';
        list.innerHTML = '<div class="course-gate login-card">' +
            '<h1>还没有登录</h1>' +
            '<p class="desc">请返回课程封面，点击右上角「登录」后再进入项目地图</p>' +
            '<button class="go" onclick="location.href=\'/\'">返回封面登录</button>' +
            '</div>';
        return;
    }

    list.className = 'course-projects current-project';
    list.innerHTML = projBlock(currentProject);

    list.querySelectorAll('.mod-card.on').forEach(function (el) {
        el.addEventListener('click', function () {
            go(el.getAttribute('data-task'), el.getAttribute('data-module'));
        });
    });

    list.querySelectorAll('.proj-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const key = btn.getAttribute('data-proj');
            const block = btn.closest('.proj-block');
            const nowCollapsed = block.classList.toggle('collapsed');
            collapsedProjects[key] = nowCollapsed;
            btn.innerHTML = (nowCollapsed ? '展开任务' : '收起任务') + '<span class="chev">▾</span>';
            btn.setAttribute('aria-expanded', String(!nowCollapsed));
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

/* 学生新密码强度校验（与后端 lib/student-pwd.js 保持同一套规则） */
var WEAK_PWDS = ['123456','1234567','12345678','123456789','1234567890','11111111','88888888','00000000','66666666','password','password1','password123','qwerty','qwerty123','abc123','abcd1234','abcdefgh','1q2w3e4r','1qaz2wsx','iloveyou','admin123','welcome','a123456','a12345678','student','teacher'];
function pwdRuleError(pwd, stuNo) {
    var s = String(pwd || '').trim();
    if (s.length < 8 || s.length > 20) return '新密码长度需为 8~20 位';
    if (!/[A-Za-z]/.test(s) || !/[0-9]/.test(s)) return '新密码必须同时包含字母和数字';
    var low = s.toLowerCase();
    var no = String(stuNo || '').trim().toLowerCase();
    if (no) {
        var tail = no.slice(-6);
        if (low === no || low.indexOf(no) > -1 || (tail.length >= 6 && low.indexOf(tail) > -1)) return '新密码不能包含学号或学号后六位';
    }
    if (WEAK_PWDS.indexOf(low) > -1) return '新密码太常见，请换一个';
    if (/(.)\1\1/.test(low)) return '新密码不能包含连续重复的字符';
    var seq = '0123456789abcdefghijklmnopqrstuvwxyz';
    for (var i = 0; i + 4 <= low.length; i++) {
        var seg = low.slice(i, i + 4);
        var rev = seg.split('').reverse().join('');
        if (seq.indexOf(seg) > -1 || seq.indexOf(rev) > -1) return '新密码不能包含连续顺序的字符';
    }
    return '';
}

/* ---------- 修改密码 ---------- */
function initChangePwd() {
    const btn = document.getElementById('changePwdBtn');
    const mask = document.getElementById('pwdMask');
    const oldEl = document.getElementById('pwdOld');
    const newEl = document.getElementById('pwdNew');
    const new2El = document.getElementById('pwdNew2');
    const msg = document.getElementById('pwdMsg');
    const cancelBtn = document.getElementById('pwdCancel');
    const saveBtn = document.getElementById('pwdSave');
    if (!btn || !mask) return;

    function close() {
        mask.style.display = 'none';
        oldEl.value = '';
        newEl.value = '';
        new2El.value = '';
        msg.textContent = '';
        msg.style.color = '';
        saveBtn.disabled = false;
    }

    btn.addEventListener('click', function () {
        if (!student) return;
        oldEl.value = '';
        newEl.value = '';
        new2El.value = '';
        msg.textContent = '';
        msg.style.color = '';
        saveBtn.disabled = false;
        mask.style.display = 'flex';
    });
    cancelBtn.addEventListener('click', close);
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });

    saveBtn.addEventListener('click', async function () {
        if (!student || saveBtn.disabled) return;
        msg.style.color = '';
        msg.textContent = '';
        const oldPwd = oldEl.value.trim();
        const newPwd = newEl.value.trim();
        if (!oldPwd) { msg.textContent = '请输入当前密码'; return; }
        const ruleErr = pwdRuleError(newPwd, student.stuNo);
        if (ruleErr) { msg.textContent = ruleErr; return; }
        if (newPwd !== new2El.value.trim()) { msg.textContent = '两次输入的新密码不一致'; return; }
        if (newPwd === oldPwd) { msg.textContent = '新密码不能与当前密码相同'; return; }
        saveBtn.disabled = true;
        try {
            const res = await fetch('/api/student/change-pwd', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ studentId: student.id, oldPwd: oldPwd, newPwd: newPwd })
            });
            const r = await res.json();
            if (!r.ok) {
                msg.textContent = r.message || '修改失败，请重试';
                saveBtn.disabled = false;
                return;
            }
            if (r.student) {
                student = r.student;
                localStorage.setItem('wb_student', JSON.stringify(r.student));
            }
            msg.style.color = '#3E8F83';
            msg.textContent = '密码修改成功';
            setTimeout(close, 900);
        } catch (e) {
            msg.textContent = '服务没有响应，请稍后再试';
            saveBtn.disabled = false;
        }
    });
}

/* 悬浮球上下文：告诉小智学生当前正在学习哪个项目 */
window.__courseCoachContext = function () {
    const projectName = currentProject ? currentProject.noCn + ' ' + currentProject.biz : '';
    if (!student) return { page: 'course', loggedIn: false, currentProject: projectName };
    const tasks = [];
    if (currentProject && currentProject.ready) {
        (currentProject.tasks || []).forEach(function (t) {
            const mods = [];
            MODULES.forEach(function (m) {
                if (t.ready && t.modules && t.modules[m.key]) mods.push(m.name);
            });
            tasks.push(t.title + '开放模块：' + (mods.length ? mods.join('、') : '待开放'));
        });
    }
    return {
        page: 'course', loggedIn: true,
        student: student.name || '',
        currentProject: projectName,
        projectReady: !!(currentProject && currentProject.ready),
        openTasks: tasks,
        hasProgress: !!progress
    };
};

async function boot() {
    currentProject = resolveCurrentProject();
    student = readStudent();
    await loadProgress();

    const who = document.getElementById('who');
    if (student) who.innerHTML = student.name + '<small>' + student.stuNo + '</small>';

    document.getElementById('switchBtn').addEventListener('click', switchAccount);
    initChangePwd();

    // 反馈问卷入口：按当前学生账号记录，避免同一浏览器换账号误显示「已填」
    const surveyBtn = document.getElementById('surveyBtn');
    const surveyDoneKey = 'wb_survey_done_' + (student && student.id ? student.id : 'anon');
    if (surveyBtn && localStorage.getItem(surveyDoneKey) === '1') {
        surveyBtn.textContent = '✓ 已填问卷';
        surveyBtn.style.background = '#E4F4EF';
        surveyBtn.style.color = '#3E8F83';
    }

    render();
}

boot();
