---
name: course-task-design
description: 以「组件注册 p4-1」为样板的整套任务设计与平台开发范式：五环递进（导学/技能学习/理论测评/助训/拓学+思政）、AI 答案梯度、贯穿契约、交付清单、开工顺序、判分原语与反模式。Use when designing or reviewing a full course task (not just one page), adding a new sectionId, building 助学/助训/拓学 content, or judging whether a task is complete.
---

# 任务级教学范式（course-task-design）

本文件由「组件注册 · 运单卡片定义与注册」（`p4-1`）这一套跑通的完整任务抽象而来。
它是任务级规范；单页规范见 `guide-design`（导学页）、`train-level-points`（助训关卡要点）。

## 一、一个任务 = 五个环节，不是一个页面

| 环节 | 学生状态 | AI 给到什么程度 | 判对错的方式 | 主要承载文件 |
| --- | --- | --- | --- | --- |
| 导学 | 先体验，再命名 | 只描述现象，不给新写法 | 探针读预览 DOM | `guide-<scene>.html/.js` |
| 技能学习 | 看 AI 写，跟节奏 | 全给，逐行讲为什么 | 不判分，只演示 | `js/study-data.js` |
| 理论测评 | 检验概念 | 只讲思路，不给答案 | 题库 + 考点诊断 | `quiz-bank.js`、`js/quiz.js` |
| 助训 | 自己写 | 只给方向（holeTip） | 真实挂载 + 读 DOM + 交互 | `js/levels.js`、`levels/*.html` |
| 拓学 / 思政 | 迁移到新场景 / 价值判断 | 引导，不代写 | 提交对照 / 分层讨论 | `extend.html`、`ethics.html` |

缺任一环，任务就是半成品。半成品不得在课程地图上伪装成已完成。

## 二、贯穿契约（复制的关键，不是内容）

- **一个知识点 = 一个 `sectionId`**（如 `p4-1`），五环全部靠它串联。
- 路由统一走 `course.js` 的 `moduleUrl(taskKey, moduleKey)`；`modules` 只控制入口是否开放。
- 完成标记按学生隔离：`wb_guide_{studentId}_{sectionId} = 'done'`。
- 关卡总数两处同步：前端 `SECTION_LEVEL_TOTALS`、后端 `SECTION_MODULE_COUNTS`。
- 所有页面共用 `track` 埋点、`?v=N` 版本号、悬浮球 `PAGE_COACH` 上下文。
- 小节文案三处对齐：`course.js` 的 `title/biz`、`quiz.js` 的 `SECTION_META`、导学页 topbar。

## 三、AI 答案梯度（最可迁移的一条）

同一套 AI，在不同环节必须给不同深度的答案；给错了整个教学就失效。

| 环节 | 梯度 | 允许 | 禁止 |
| --- | --- | --- | --- |
| 导学（概念期） | 0 级：只呈现 | 现象、效果图、已学知识 | 未讲授的写法与术语（如 `<component :is>`） |
| 技能学习（演示期） | 3 级：全给 | 完整代码、逐行解释、回退补写 | 只给结论不讲过程 |
| 助训（实战期） | 1 级：只给方向 | holeTip、报错定位、反问 | 直接贴答案、代写 |
| 理论测评（检验期） | 1 级：只讲思路 | 分析思路、易错点 | 直接报选项或答案 |

判据一句话：**学生越是「自己在写」，AI 给得越少**。

## 四、交付清单（新任务必须逐项打勾）

| # | 交付物 | 位置 | 验收标准 |
| --- | --- | --- | --- |
| 1 | 效果图 ×2 | `images/guide-<scene>*.png` | 开场态 + 关键变化态，风格统一 |
| 2 | 导学页 | `guide-<scene>.html/.js` | 四幕、留 3~5 空、探针分支反馈、动手区全程保留 |
| 3 | 技能学习剧本 | `study-data.js` → `STUDY_SECTIONS['<key>']` | 有 `skills[]`、`steps[]`、`buildDemo()` |
| 4 | 测评题库 | `quiz-bank.js` + `TOPIC_NAMES` + `SECTION_META` | 每个考点至少 2 题，诊断可回看 |
| 5 | 助训关卡 | `levels.js` + `levels/<key>-*.html` + `previews/` | 每关有 TODO 锚点、holeTip、判定 |
| 6 | 拓学案例 | `extend.html` + `materials/` | 一个可迁移新场景 + 可下载素材 |
| 7 | 入口与总数 | `course.js` modules、`SECTION_LEVEL_TOTALS`、`SECTION_MODULE_COUNTS` | 开关与内容一致 |
| 8 | 悬浮球预设 | `PAGE_COACH.chips` 或 `QUICK_QUESTIONS[<key>]` | 问题必须属于当前小节 |

## 五、开工顺序（反过来做必返工）

1. 定 `sectionId` 与实战场景（业务化命名，如「运单卡片定义与注册」）。
2. **先写助训的 TODO 锚点与判定**——逼自己确定「学生最终要写出什么」。
3. 再写导学的痛点幕——痛点必须来自第 2 步那个真实难点。
4. 再写技能学习剧本——把第 2 步的答案拆成一步一步的演示。
5. 最后补测评题库与拓学案例。
6. 收口：入口、总数、悬浮球、完整性检查。

核心原则：**先定判分，再写教学**。判分定义了学习目标，教学才有靶子。

## 六、判分原语：锚点 + 真实执行 + DOM 断言

不要比对源码文本（空格、引号一变就误判）。统一三步：

1. 代码模板里留 `TODO_X` / `TODO_X_END` 锚点，学生只填空。
2. 把学生代码真实挂载到隐藏 iframe。
3. 按约定 class 读 DOM、触发交互，断言状态变化。

约定 class 必须在骨架里给好、在台词里说清（如 `.waybill-card`、`.status`、`.sign-btn`）。
判分结果要能落到具体 check 项，失败时给出「锚点位置 + 该写什么」，而不是笼统的「答错了」。

## 七、反模式（本项目真实踩过）

1. **把「只引入概念」理解成「删掉动手区」**——概念期只是不给新语法，代码卡、填空、运行、探针必须保留。
2. **导学提前泄露未讲授写法**——`<component :is>` 出现在导学，等于把课讲完了。
3. **模块开了但内容是空的**——`quiz.html?section=p3-1` 的技能学习页签曾整页空白。
4. **悬浮球预设与页面无关**——p4-1 曾显示 computed 的问题。
5. **痛点靠老师口述**——痛点必须是学生亲手做出来的（抄两遍、写 4 个空之后）。
6. **判分比对字符串**——学生多一个空格就被判错。

## 八、工具

- 脚手架上：`node scripts/new-task.js --key=p4-3 --from=p4-2 --scene=menu-props --title=父组件向子组件传值`
  克隆参考任务的导学页与脚本，替换 sectionId / 场景名，并打印「还需人工补」清单。
- 完整性检查：`node scripts/check-tasks.js`
  对照交付清单逐项核查文件与数据是否存在，输出「已建/半建/未建」矩阵。

脚手架只生成结构，不编内容。话术、代码、题目必须人工写，否则会产出一堆没有教学意图的占位文字。

## 九、学术素材

同目录 `ACADEMIC.md`：本范式的理论依据、概念界定、方法论、具体做法、实证研究设计与论文创新点。
申报教改项目或写论文时直接取用；改了范式记得同步该文件。
