/* 平台使用数据上报：fire-and-forget，失败静默，不影响页面主流程 */
(function () {
    var PAGE_NAMES = {
        'index.html': 'login',
        'course.html': 'course',
        'guide.html': 'guide',
        'guide-lifecycle.html': 'guide',
        'guide-component.html': 'guide',
        'guide-props.html': 'guide',
        'guide-switch.html': 'guide',
        'quiz.html': 'assist',
        'wrong.html': 'assist',
        'train.html': 'train',
        'extend.html': 'extend',
        'ethics.html': 'ethics',
        'grade.html': 'grade',
        'learn.html': 'learn',
        'survey.html': 'survey'
    };

    function stuId() {
        try {
            var s = JSON.parse(localStorage.getItem('wb_student') || 'null');
            return (s && s.id) ? s.id : '';
        } catch (e) { return ''; }
    }

    function send(payload) {
        var sid = stuId();
        if (!sid) return;
        payload.studentId = sid;
        try {
            fetch('/api/track', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                keepalive: true
            }).catch(function () {});
        } catch (e) { /* 埋点失败静默 */ }
    }

    window.track = {
        /* 小V说的一句话（一个气泡）= 1次对话；scene: guide_lifecycle/guide/train/quiz/extend/ethics
           origin: preset 预设台词 / llm 大模型回复 / rule 规则库回复 */
        dialogue: function (scene, origin, sectionId) {
            send({ type: 'dialogue', scene: scene, origin: origin || 'preset', sectionId: sectionId || '' });
        },
        /* 关键动作：run_preview 运行预览 / submit_attempt 提交闯关 / start_quiz 开始测评 */
        action: function (name, sectionId) {
            send({ kind: 'action', name: name, sectionId: sectionId || '' });
        }
    };

    /* 进入页面自动记一次页面访问（有学生登录态才记） */
    var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (PAGE_NAMES[file] && stuId()) {
        send({ kind: 'page', name: PAGE_NAMES[file], sectionId: '' });
    }
})();
