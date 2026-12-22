---
name: course-task-design
description: 以「组件注册 p4-1」为样板的整套任务设计与平台开发范式：五环递进（导学/技能学习/理论测评/助训/拓学+思政）、AI 答案梯度、贯穿契约、交付清单、开工顺序、判分原语（助训整页直跑）与反模式。Use when designing or reviewing a full course task (not just one page), adding a new sectionId, building 助学/助训/拓学 content, or judging whether a task is complete.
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
| 助训 | 自己写 | 只给方向（holeTip） | 直接运行整页代码 + 读 DOM + 交互 | `js/levels.js`（整页 `codeTemplate`） |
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
| 5 | 助训关卡 | `levels.js`（整页 `codeTemplate`）+ `previews/` | 每关整页可运行、有 `holeTip` 与 DOM 判定，不依赖骨架页挖空 |
| 6 | 拓学案例 | `extend.html` + `materials/` | 一个可迁移新场景 + 可下载素材 |
| 7 | 入口与总数 | `course.js` modules、`SECTION_LEVEL_TOTALS`、`SECTION_MODULE_COUNTS` | 开关与内容一致 |
| 8 | 悬浮球预设 | `PAGE_COACH.chips` 或 `QUICK_QUESTIONS[<key>]` | 问题必须属于当前小节 |

## 五、开工顺序（反过来做必返工）

1. 定 `sectionId` 与实战场景（业务化命名，如「运单卡片定义与注册」）。
2. **先写助训的整页模板与判定**——整页代码必须能直接跑，逼自己确定「学生最终要写出什么、页面长什么样」。
3. 再写导学的痛点幕——痛点必须来自第 2 步那个真实难点。
4. 再写技能学习剧本——把第 2 步的答案拆成一步一步的演示。
5. 最后补测评题库与拓学案例。
6. 收口：入口、总数、悬浮球、完整性检查。

核心原则：**先定判分，再写教学**。判分定义了学习目标，教学才有靶子。

## 六、判分原语：整页直跑 + DOM 断言（硬性规则）

**所有助训关卡一律直接运行学生编辑区里的整页代码，禁止再用「骨架页 + 挖空拼装」的方式拼学生代码。**

- 每关的 `codeTemplate` 必须是完整可运行页面（HTML 结构 + CSS + 模板 + script 全都有），学生看到的就是最终运行的东西。
- `runner.js` 的 `pageSource()` 负责整页直跑：去掉外链 `vue.global.js`、把页内启动 `<script>` 转成 `type="text/plain" id="boot"`，再由父页面注入 Vue 并 `eval` 启动脚本，最后挂载到隐藏 iframe。
- `TODO_X` / `TODO_X_END` 只是给学生看的阅读锚点和 `holeTip` 的定位坐标，**不参与运行拼装**。学生可以在锚点之外任意改写（`tabs.push(...)`、直接把新项写进数组字面量、重写整段 `setup`），只要真实渲染结果对就算通过。
- 判分只看「真实挂载 + 读 DOM + 触发交互」，不比对源码文本（空格、引号、写法风格一变就误判）。
- 需要读/改运行中数据的关卡（如计算属性、侦听器、生命周期），把测试钩子（如 `window.__test__`）直接写进整页 `codeTemplate` 里，或通过真实点击/输入驱动，不要依赖另一份骨架页偷偷注入。
- `levels/*.html` 骨架页不再作为助训的运行入口；新建关卡不要再复制这套挖空文件。

判分结果要能落到具体 check 项，失败时给出「哪里不对 + 该写成什么」，而不是笼统的「答错了」。

> 迁移状态：`p3-1`、`p3-2`、`p3-3`、`p4-1`、`p4-2` 全部已按整页直跑实现。p3 系列通过在 iframe 内临时包装 `createApp`，把根组件 setup 的返回值自动暴露成 `window.__test__`，因此整页代码里不需要出现测试钩子；新关卡照此实现，不要再走骨架页拼装。

## 七、反模式（本项目真实踩过）

1. **把「只引入概念」理解成「删掉动手区」**——概念期只是不给新语法，代码卡、填空、运行、探针必须保留。
2. **导学提前泄露未讲授写法**——`<component :is>` 出现在导学，等于把课讲完了。
3. **模块开了但内容是空的**——`quiz.html?section=p3-1` 的技能学习页签曾整页空白。
4. **悬浮球预设与页面无关**——p4-1 曾显示 computed 的问题。
5. **痛点靠老师口述**——痛点必须是学生亲手做出来的（抄两遍、写 4 个空之后）。
6. **判分比对字符串**——学生多一个空格就被判错。
7. **用骨架页挖空拼装来跑学生代码**——学生改了挖空区之外的地方不生效，`tabs.push` 能过、写进数组字面量却过不了。p4-2 第 1 关真实踩过，务必整页直跑。
8. **为了判分强制某种写法**——判分只认运行结果；学生用 `push`、数组字面量还是重写 `setup`，渲染对了就该过。

## 八、工具

- 前端构建：`npm run build`（Vite 多页 MPA）。源码在 `public/`（页面 + css + js），图片/素材/骨架页/`vue.global.js` 在 `static/` 原样拷贝，产物 `dist/` 入库；`server.js` 优先服务 `dist/`，没有产物时回退 `public/`。改完页面必须重新构建再提交。
- 开发预览：`npm run dev`（Vite dev server，`/api` 代理到 3000）。
- 脚手架上：`node scripts/new-task.js --key=p4-3 --from=p4-2 --scene=menu-props --title=父组件向子组件传值`
  克隆参考任务的导学页与脚本，替换 sectionId / 场景名，并打印「还需人工补」清单。
- 完整性检查：`node scripts/check-tasks.js`
  对照交付清单逐项核查文件与数据是否存在，输出「已建/半建/未建」矩阵。

脚手架只生成结构，不编内容。话术、代码、题目必须人工写，否则会产出一堆没有教学意图的占位文字。

## 九、学术素材

同目录 `ACADEMIC.md`：本范式的理论依据、概念界定、方法论、具体做法、实证研究设计与论文创新点。
申报教改项目或写论文时直接取用；改了范式记得同步该文件。

## 十、技能学习剧本（`study-data.js`）编写规范

- **生成顺序按真实写代码的逻辑走**：子组件（数据/对象、模板）→ 父组件骨架（`createApp` + 占位，注册子组件，`mount`）→ 父组件模板 → 最后回到父组件把占位补齐（提示行、按钮函数、`return`）。模板里 `v-for` 用到的数据，必须先在 `setup` 里定义并 `return`，再写模板渲染——否则数据没有来源。
- **先定义 app、再注册、再挂载**：`const app = createApp(...)` → `app.component(...)` → `app.mount(...)`，顺序不能反。
- **`return` 用对象简写**：写 `return { waybills }`、`return { notice, askCancel }`，不要写 `return { waybills: waybills }`、`return { notice: notice, askCancel: askCancel }`。
- **名字先有出处**：台词里提到组件标签前先给组件起名（如先 `BaseModal` 再 `base-modal` 标签）；讲插槽分发内容先说明「父组件向插槽分发内容」这个动作。
- **重点内容高亮**：技能点声明 `highlights` 关键词数组，或在台词正文用 `**重点**` 标注；代码类词用等宽底色、概念词用暖橙色加粗（不用绿色）。
- **每个技能点都配「先看效果」**：有 `buildDemo` 的技能点默认开启最终效果预览，预览取最后一步的成品。
- **代码风格**：教学代码统一常规 `function` 写法，不用箭头函数、`reduce` 等简写语法；`for` 循环用常规写法。
