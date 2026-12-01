# DESIGN.md — AI 教学平台建设汇报（面向领导）

## 0. 汇报主线（全篇唯一判断）

以「项目3·任务1 计算属性」为样板，已建成导学—助学—助训—拓学—思政五个可用页面及配套评测、题库、看板；可复制的不是某一个课件，而是"内容配置 + 本地评测 + 过程数据"三层结构。全篇不引用任何未在代码中采集的成效数据。

## 1. 全局视觉约定

### ① 画布与安全区
- 画布 1280×720；页面 padding：左右 60px、上 60px、下 60px；内容区 1160×600（y 60–660）
- 页眉标题区 y 60–140（标题 ≤2 行，下方 1px 贯通细线）
- 正文区 y 158–638（内容块底边 ≤660）
- 页脚 y 670–700（绝对定位 bottom:28px，单行 14–15px，全篇固定）
- 封面 / 目录 / 封底不受页眉页脚约束

### ② 配色（深海商务蓝，全篇唯一色板）
- 底色 #FFFFFF；正文 #26282E；主色 #234B80；辅色 #4A73A8；强调 #1A3358；浅色 #82A1C4（仅填充）；分隔 #D3DBE5
- 中性浅底 #F4F4F4，辅助字 #666666；主色梯度 60%/30%/15% 用于分层与卡片底
- 强调色每页 ≤2 处、面积 ≤3%；不使用第二色族、渐变、发光、3D

### ③ 字体系统
- 中文标题：腾讯体 W7，回退 Microsoft YaHei Bold；中文正文：腾讯体 W3，回退 Microsoft YaHei
- 数字与英文：Arial
- 字号：封面主标 58px；页标题 34px；分区小标题 27px；正文 20px；卡片正文 19px；图表标签 15px；页脚 14px
- 行高：标题 1.2，正文 1.5；相邻层级字号差 ≥5px

### ④ 视觉母题
- 页标题下 1px 贯通细线（只落主标题一处）
- 每页右上角章节导航小字（01–06，当前章主色）
- 页脚左侧固定文字"4A+思政 · 计算属性任务 · 平台建设汇报"，右侧页码

### ⑤ 配图清单（跨页全局）
- 全部使用 Box / SVG 矢量结构图，不使用位图与 AI 生成图，避免水印与失真
- 图型配额：结构树(1)、配对图(1)、体系树(1)、流程带(1)、时间轴(1)、归类清单(1)、阶梯图(1)、分层结构(1)、双栏对照(1)、循环图(1)、卡片组(1)、拼图(1)，无重复组件连用

---

## 2. 逐页设计

### P01 封面
- title: 从一次课堂实践到一套可复制配置
- type: cover / role: hero / rhythm: peak
- layout: 主色大色块非对称（左侧标题，右侧主色块 + 细线）
- visual: 右侧 4A+思政 五枚节点矢量图（anchor）
- density: 字数约 80 / 图 1 / 留白约 40%
- anti_pattern: 禁止塞入成效数字；禁止等宽卡片横排
- description: 主题"AI 协同前端框架开发实战 · 4A+思政一体化教学平台建设汇报"，副标"以项目3·任务1 计算属性为样板"，日期 2026年11月。讲稿说明汇报只讲代码实现的能力与推广结构。

### P02 目录
- title: 六个部分，一条主线
- type: catalog / role: supporting / rhythm: valley
- layout: 大编号 + 章节名 + 一行说明（两列）
- visual: 编号 01–06 主色大字（anchor）
- density: 字数约 150 / 图 0 / 留白约 30%
- anti_pattern: 禁止图表；禁止四卡片预览
- description: 01 背景与痛点 / 02 4A+思政架构 / 03 计算属性教学案例 / 04 全过程实施路径 / 05 落地与推广机制 / 06 预期成效与展示亮点。

### P03 背景
- title: 课程地图已按 6 项目 26 任务搭好，本次先做通一个完整任务
- type: content / role: supporting / rhythm: valley
- layout: 左 60% 课程结构树，右 40% 三条事实
- visual: 结构树：项目1–6 横排，项目3高亮展开 p3-1 与五个模块（anchor）
- density: 字数约 210 / 图 1 / 留白约 20%
- anti_pattern: 禁止把 26 个任务画成 26 个卡片；禁止把静态文案说成统计结果
- description: 课程为"AI协同前端框架开发实战"，课程地图写有 6 项目 26 任务；代码仅开放项目3任务1计算属性，其余任务 ready:false。技术栈 Vue 3 全局版 + Node/Express + Supabase PostgREST。结论：先做通一个任务，把结构与规则跑实。

### P04 痛点
- title: 四个教学难点被直接写进平台规则，而不是停留在口号
- type: content / role: supporting / rhythm: valley
- layout: 三列配对（教学难点 → 平台里的对应设计）
- visual: 四行配对图，左难点、中箭头、右机制（anchor）
- density: 字数约 260 / 图 1 / 留白约 15%
- anti_pattern: 禁止把痛点写成无证据的形容词；禁止五 cardinal 并列卖点
- description: ①重复算式改一处漏两处→导学买苹果三处金额 + 支付校验；②输出对不等于有响应性→真实 Vue 挂载 + 改数据读 DOM；③答疑容易直接给答案→三套 Prompt 纪律 + 三级提示降星；④教师只看结果看不到过程→逐生代码、错题、提示级别与 CSV 导出。

### P05 架构
- title: 4A+思政落成五个页面，下面由三层能力支撑
- type: content / role: hero / rhythm: peak
- layout: 上部入口条，中部五模块带，下部三层支撑
- visual: 体系树：入口层→五模块层→能力层→数据层（anchor）
- density: 字数约 280 / 图 1 / 留白约 12%
- anti_pattern: 禁止只画五个孤立方块不画支撑层；禁止使用 emoji
- description: 课程地图统一入口，五个页面 guide/quiz/train/extend/ethics；支撑层为规则库与大模型双通道（默认关闭、教师可配）、真实 Vue 评测引擎、本地判定；数据层为 Supabase 表：students/attempts/quiz_attempts/ethics_attempts/usage_logs 等。

### P06 教学流程
- title: 一次计算属性学习沿五环节推进，导学后可分流到助学或助训
- type: content / role: supporting / rhythm: valley
- layout: 五段横向流程箭头带 + 底部结论条
- visual: 箭羽带：导学→助学→助训→拓学→思政，导学下挂分流虚线（anchor）
- density: 字数约 230 / 图 1 / 留白约 18%
- anti_pattern: 禁止把环节写成五段纯文字 bullet；禁止改动代码中的实际顺序
- description: 五模块顺序来自 course.js；导学结束同时给出"去助学·理论测评"与"去助训·动手闯关"，助学结束可返回助训；学习位置写 localStorage wb_last_pos，重进可继续。

### P07 导学
- title: 导学用买苹果制造一次"改一处漏两处"的体感
- type: content / role: supporting / rhythm: valley
- layout: 上部六幕时间轴，下部左案例右设计纪律
- visual: 6 节点时间轴：看案例→写三处插值→数算式→改运费→支付校验→引导题（anchor）
- density: 字数约 250 / 图 1 / 留白约 15%
- anti_pattern: 禁止把导学写成"AI 讲故事"；禁止在此页出现 computed 写法作为教学内容
- description: 单价3.5、数量2、运费6；运费规则改为 6 + 斤数×3；三处金额不一致支付失败；导学 Prompt 明令不出现 computed/计算属性写法、不替学生写完整表达式；完成后写 localStorage 标记。

### P08 助学
- title: 助学从 36 题库自适应抽题，把错题定位到具体关卡
- type: content / role: supporting / rhythm: valley
- layout: 左侧六考点半环归类，右侧抽题与诊断流程
- visual: 半环分六段对应 A–F 考点，右侧抽题规则与诊断映射（anchor）
- density: 字数约 270 / 图 1 / 留白约 12%
- anti_pattern: 禁止引用未发生的平均分/通过率；禁止把 36 题说成 36 考点
- description: 6 考点 × 6 题 = 36 题；每次每考点至少1题 + 最近5次薄弱考点补2题 + 随机补满10题，每题10分；答案与解析只在服务端，下发题目剔除 correct；诊断按 TOPIC_REVIEW 给出"建议回看第 N 关"。

### P09 助训
- title: 助训用 6 关快递面单，把概念变成可验证的代码
- type: content / role: hero / rhythm: peak
- layout: 六级阶梯推进图，每级一个计算属性
- visual: 阶梯：typeLabel→destAddress→postage→postageDetail→serviceFee→totalFee（anchor）
- density: 字数约 260 / 图 1 / 留白约 15%
- anti_pattern: 禁止把六关写成一张密集表格；禁止声称有徽章体系
- description: 每关补 TODO_A（JS 计算属性）与 TODO_B（模板绑定）；三级提示分别降为 2 星、1 星；线性解锁、后端校验上一关通过；星级只由提示等级决定（1/2/3 星），无徽章。

### P10 平台支撑
- title: 过关判定跑真实 Vue 挂载，答疑采用规则库与模型双通道
- type: content / role: supporting / rhythm: valley
- layout: 三层结构图（内容配置 / 运行评测 / 数据反馈）
- visual: 分层结构：配置层 levels+题库+思政库；评测层 iframe 注入 Vue、改数据读 DOM、逐条用例；反馈层 hints/usage/attempts 入库（anchor）
- density: 字数约 270 / 图 1 / 留白约 12%
- anti_pattern: 禁止声称大模型默认开启；禁止把评测说成字符串匹配
- description: runner.js 用 split/join 填模板、iframe 内 eval Vue 与骨架脚本、5秒超时；通过条件 reactive && allOk；答疑默认本地规则库，教师可开启 OpenAI 兼容模型，按生按关每日30次配额，判定始终走本地评测。

### P11 拓学与思政
- title: 拓学把方法迁移到离线素材，思政把技术选择落到价值判断
- type: content / role: supporting / rhythm: valley
- layout: 左右对照（左拓学两任务、右思政三层面）
- visual: 双栏对照 + 中间价值箭头（anchor）
- density: 字数约 270 / 图 1 / 留白约 12%
- anti_pattern: 禁止宣称思政内容由 AI 实时生成；禁止说拓学有成绩入库
- description: 拓学：体积重计费、信息智能识别，下载素材补 TODO + 参考答案 + 4 步剧本答疑，不提交不判分；思政：个人/职业/国家三层，真实事件→情境故事→三题判断，内容预制人工审核，成绩写 ethics_attempts。引文"缓存复用、按需计算…践行绿色计算"。

### P12 实施路径
- title: 实施路径是配置、实施、观测、改进四步循环
- type: content / role: supporting / rhythm: valley
- layout: 四段循环飞轮，环外四角挂说明
- visual: PDCA 式循环图：配置→实施→观测→改进→配置（anchor）
- density: 字数约 250 / 图 1 / 留白约 15%
- anti_pattern: 禁止写成无日期的甘特图；禁止把循环画成四个孤立卡片
- description: 配置：levels.js/quiz-bank.js/ethics-bank.js 与导学六幕；实施：五环节页面 + 三级提示 + 本地评测；观测：教师端全班进度、逐生代码/错题、CSV 导出；改进：薄弱考点加权抽题、提示级别记录、模型开关与用量统计。

### P13 推广机制
- title: 内容与规则分离，是这套模式可复制到其他任务的关键
- type: content / role: supporting / rhythm: valley
- layout: 四张顶部色条卡片（2×2 非均分错位）
- visual: 卡片组：内容可配置 / 规则可复用 / 数据可沉淀 / 模型可开关（anchor）
- density: 字数约 260 / 图 1 / 留白约 15%
- anti_pattern: 禁止宣称已迁移到其他任务；禁止把 ready:false 说成已建成
- description: 换任务时替换 levels.js、题库、思政库与导学剧本，server.js 按 section_id / module_no 通用处理；数据库表带 section_id / module_no；模型可关闭走本地规则库，不依赖外网即可运行。说明当前仅 p3-1 开放，其余任务尚未实现——这是下一步，不是已建成。

### P14 成效与亮点
- title: 可展示的是可核验的系统能力，不引用未采集的成效数据
- type: content / role: hero / rhythm: peak
- layout: 四叶拼图承载四个亮点 + 底部结论条
- visual: 拼图四瓣：贯通 / 可测 / 可溯 / 可选（anchor）
- density: 字数约 250 / 图 1 / 留白约 18%
- anti_pattern: 禁止写"提升 X%""满意度 X"；禁止把测试库数据当成效
- description: 贯通=五页面串成一个任务；可测=真实 Vue 挂载 + 用例判定；可溯=提交代码、提示级别、错题、测评历史可查可导出；可选=模型默认关闭、教师按需开启。预期成效只表述为"课堂将获得过程记录与诊断依据"，不宣称学习结果。

### P15 封底
- title: 把一次课堂实践，做成一套可复制的配置
- type: ending / role: hero / rhythm: peak
- layout: 与封面呼应的极简版
- visual: 五个节点连成一线（atmosphere）
- density: 字数约 40 / 图 1 / 留白约 55%
- anti_pattern: 禁止塞联系方式、二维码、下一步计划
- description: 一行主张 + "谢谢"，回扣复制推广主线。
