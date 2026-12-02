---
name: guide-design
description: 设计或修改本项目导学页（guide*.html + guide*.js）时必须遵守的规范：小V先发效果图、话术不提前泄露未学术语、动手区留空让学生亲手做、探针按真实结果动态反馈。Use when creating, editing, or reviewing a 导学 page, its 小V dialogue script, or its work panel interactions.
---

# 导学页设计规范

> 任务级（五环、答案梯度、交付清单、开工顺序）见同目录上级的 `course-task-design`。
> 本文件只负责导学这一页，不重复任务级规范。

导学页 = 左侧小V对话（按幕推进）+ 右侧动手区（代码卡 + 预览 + 运行）。现有实现：

| 章节 | 页面 | 脚本 |
| --- | --- | --- |
| 计算属性 | `public/guide.html` | `public/js/guide.js` |
| 生命周期 | `public/guide-lifecycle.html` | `public/js/guide-lifecycle.js` |
| 组件 | `public/guide-component.html` | `public/js/guide-component.js` |

新写导学页照抄其中一份的骨架，不要重新发明结构。

## 一、每一幕都必须先发效果图（硬性）

小V不能只用文字描述「我们要做什么」，**每一个导学环节（每一幕 / 每个新案例）都要先给学生看一张效果图**，再讲怎么实现。顺序固定：

1. 发效果图（`showImage`）
2. 一句话点出这张图里的难点
3. 说清楚用已学的哪些知识做
4. 让学生动手（留空填写）

实现要求：

- 图片放 `public/images/`，命名 `guide-<案例>.png`（如 `guide-checkin-comp.png`、`guide-search-case.png`）。
- 消息结构：`{ kind: 'image', src, caption }`，交给 `showImage(src, caption)` 串到 `chain` 上，保证打完字再发图。
- 页面模板必须有对应分支，否则不渲染：

```html
<div v-else-if="m.kind === 'image'" class="bubble img-card">
    <img class="case-img" :src="m.src" alt="案例效果图">
    <div v-if="m.caption" class="img-caption" v-html="m.caption"></div>
</div>
```

- 复用 `main.css` 里的 `.img-card` / `.case-img` / `.img-caption`，不要新写样式。
- 效果图文案只说「这是我们今天导学要做的案例」，**不写「任务1」「当前任务」**。

```js
function showImage(src, caption) {
    chain = chain.then(function () {
        state.messages.push({ id: ++state.seq, role: 'coach', kind: 'image', src: src, caption: caption ? fmt(caption) : '' });
        scrollBottom();
    });
    return chain;
}
```

## 二、小V话术红线

1. **不提任务编号**：不出现「任务1」「当前任务」「任务目标」，改说「我们今天导学要做的案例」「这一页要做的事」。
2. **不提前说未讲授的术语**：导学是「先体验、后命名」。
   - 组件导学的开场和痛点幕里，禁止出现「组件」二字，用「三块一模一样的东西」「同样的东西写三遍」这类现象描述；到讲解幕才正式说出「组件」。
   - 同理，props、生命周期、keep-alive 等概念都在对应讲解幕才出现。
3. **痛点用学生自己的体验说**：反馈要引用他刚才真做的动作（「你刚才照抄了两遍」），不要泛泛而谈。
4. 已完成页面的标题/topbar 可以写章节主题，但小V台词不得提前泄露。

## 三、动手区：先给样板，再留空让学生亲手做

- 不要整份代码直接给出。**第一块写好当样板，其余让学生照抄补全**，重复动作本身就是要制造的痛点。
- 单行空用 `.hole`，多行（整块模板、多个函数）用 `.hole-block`（`main.css` 已定义：`textarea`，宽 300px，可纵向拉伸）。
- 空的数量控制在 4~5 个，每个空旁边用 `.cmt` 一行说明「照抄哪块、把谁换成谁」。
- 代码卡里要原样显示 `{{ }}` 时，给所在行加 `v-pre`，否则会被父页 Vue 编译掉。
- 只有进入可动手幕（`pain` / `build`）才解锁输入和「运行预览」，用 `canFill` / `canWrite` 控制。
- 代码卡标签（`.code-name`）只写文件名和案例名，不写「不用组件」这类尚未教学的判断。

### 导学不是「去掉动手区」（血泪教训）

用户说「导学不需要真的用代码做组件切换，引入概念就可以了」时，**意思是不要写未讲授的新语法，不是不要代码卡、不要填空、不要运行**。

- 动手区必须保留：代码卡 + 留空 + 运行预览 + 探针反馈，这是导学和「看视频」的分界。
- 新概念对应的正确写法（如 `<component :is>`）不放进代码卡；改为让学生用**已学知识**（`v-if / v-else`）先做出同样效果，痛点由旧写法的扩展成本自然产生。
- 讲解幕要点明：「你现在写的是先做出效果的过渡写法，最终写法后面再学」，既不泄露答案，也不把旧写法说成答案。
- 若某节确实不需要学生写任何代码，也应在页面里给出**可操作**的预览（点、选、切），而不是纯静态截图；同时要在设计说明里明确写「本节无代码填空」的理由，不能默默删掉。

## 四、探针：按学生真实运行结果动态反馈

- 预览用 `iframe sandbox="allow-scripts" :srcdoc="previewHtml"`。
- 子页在 `setTimeout` 后自动点击、读取结果，用 `postMessage` 回传：`{ type: '<阶段>-result', ok, counts | error }`。
- 父页统一监听并按 `type` 分发，每个阶段一个独立 type（如 `pain-result`、`comp-result`），处理函数里先判断 `state.phase`，避免串台。
- 反馈必须分支，禁止固定话术：未检测到元素 / 运行报错 / 数值正确 / 数值异常，各给不同提示；答对后再点破痛点。
- 探针读 DOM 时依赖约定好的 class（例如打卡器 `.checkin`、数字行 `.num`），要在台词里明确告诉学生这些 class 怎么写。

## 五、收尾与状态

- 完成时写 `localStorage['wb_guide_{studentId}_{sectionId}'] = 'done'`（key 按学生隔离）。
- `sectionId` 从 `?section=` 读取，兜底值与课程地图的 taskKey 一致（组件章为 `p4-1` ~ `p4-6`）。
- 底部按钮：去助学 / 去助训 / 返回课程地图；尚未建设模块的环节只留「返回课程地图」。
- 悬浮球：`PAGE_COACH.key` 用 `guide-<sectionId>`，`getContext` 输出当前 `step / phase / 填空状态`，方便小V回答步骤问题。

## 六、改完必做

1. `node --check` 过一遍改动的 JS。
2. 升版本号：`guide-*.js?v=N`、引用到的 `css/main.css?v=N`，否则浏览器缓存旧文件。
3. 真机验证三件事：效果图出现、动手幕输入框可填、运行预览反馈与填写内容匹配。

## 检查清单

- [ ] 每一幕都有对应的效果图，且图在第 2 句前后出现
- [ ] 效果图和台词里没有「任务X」「当前任务」
- [ ] 开场与痛点幕没有提前出现未讲授的术语
- [ ] 代码卡只给第一块样板，其余留空，空旁有照抄说明
- [ ] 导学仍保留动手区（代码卡 + 填空 + 运行 + 探针），没有因为「只引入概念」被删掉
- [ ] 代码卡里没有出现尚未讲授的新语法，学生用已学写法先做出效果
- [ ] 运行结果有分支反馈，不是固定话术
- [ ] 脚本/样式版本号已升
