/* 课程满意度调查（分维度）统一题目定义：学生端 survey.html 与教师端 teacher.html 共用，避免两处题目漂移 */
(function () {
    var SCHEMA = {
        type: 'dimension',
        title: '课程满意度调查',
        desc: '共 17 道选择题 + 1 道主观题，约 3 分钟。匿名填写，只记录班级，不影响成绩。',
        nps: {
            k: 'q1',
            title: '你有多大可能把这门课推荐给同学？',
            low: '完全不会',
            high: '一定会'
        },
        dimensions: [
            {
                key: 'd1',
                name: '课程目标与内容',
                intro: '目标是否清楚、内容是否递进、是否贴近真实业务',
                items: [
                    { k: 'q2', title: '课程目标清晰，我知道学完能做出什么。' },
                    { k: 'q3', title: '内容由浅入深，前后任务衔接合理。' },
                    { k: 'q4', title: '课程内容贴近真实业务场景，对我今后做项目有帮助。' }
                ]
            },
            {
                key: 'd2',
                name: '教学环节与节奏',
                intro: '五环衔接、任务标准、课堂节奏与负担',
                items: [
                    { k: 'q5', title: '导学、助学、助训、拓学、思政各环节衔接清楚，我知道每一步该做什么。' },
                    { k: 'q6', title: '每个环节的任务要求和完成标准明确。' },
                    { k: 'q7', title: '课堂节奏和任务量安排合理，我跟得上。' }
                ]
            },
            {
                key: 'd3',
                name: 'AI 协同体验',
                intro: '提示是否有用、难度是否适配、是否促进独立思考',
                items: [
                    { k: 'q8', title: '小智/小V 的提示能帮我找到思路，而不是直接替我写答案。' },
                    { k: 'q9', title: 'AI 讲解的难度适合我当前的水平。' },
                    { k: 'q10', title: '与 AI 协作让我更愿意先自己尝试，再求助。' }
                ]
            },
            {
                key: 'd4',
                name: '平台功能与反馈',
                intro: '课程地图、运行判分、学情与成绩反馈',
                items: [
                    { k: 'q11', title: '课程地图、学习进度和「继续学习」用起来顺手。' },
                    { k: 'q12', title: '助训的运行、判分与星级反馈稳定、可信。' },
                    { k: 'q13', title: '学习报告和成绩反馈能让我看出自己的薄弱点。' }
                ]
            },
            {
                key: 'd5',
                name: '学习收获与负担',
                intro: '能否独立完成、能否读懂报错、负担是否可承受',
                items: [
                    { k: 'q14', title: '我能独立完成一个包含组件拆分与父子传值的页面。' },
                    { k: 'q15', title: '我能看懂报错信息，并定位到出错的代码位置。' },
                    { k: 'q16', title: '课程任务量在我可承受范围内，我愿意继续用这种方式学习。' }
                ]
            }
        ],
        overall: {
            k: 'q17',
            title: '总体而言，我对这门课满意。'
        },
        open: {
            title: '最满意的一点，或最需要改进的一点',
            placeholder: '例如：哪个维度 / 哪个环节帮到了你，或哪里卡住了…（没有想法可以写「暂无」）'
        }
    };

    /* 按维度顺序展开成扁平题目列表，供两端复用 */
    SCHEMA.flatItems = function () {
        var out = [];
        this.dimensions.forEach(function (d) {
            d.items.forEach(function (it) {
                out.push({ k: it.k, title: it.title, dimKey: d.key, dimName: d.name, dimIntro: d.intro });
            });
        });
        return out;
    };

    window.SURVEY_DIM_SCHEMA = SCHEMA;
})();
