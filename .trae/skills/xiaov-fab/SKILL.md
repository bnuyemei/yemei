---
name: xiaov-fab
description: Integrate or fix the reusable XiaoV AI assistant floating ball (drag, drawer, preset chips, free chat, page context, daily quota). Use when adding a ball to a new student or teacher page, making it draggable, or wiring page context. Do not use for the in-page quiz or train chat panels.
---

# 小智 AI 助手悬浮球

本项目的通用悬浮球由两个脚本组成，不要为单个页面重写一份：

| 文件 | 职责 |
| --- | --- |
| `public/js/fab-drag.js` | 拖拽：左右吸附、纵向自由拖动、位置记忆（`localStorage` key `pc_fab_pos_v1` 全站共用）、拖动结束后 350ms 内拦截 click 防误触、窗口 resize 拉回可视区 |
| `public/js/page-coach.js` | 组件本体：悬浮球 + 右侧抽屉 + 提示气泡 + 预设问答 chips + 自由提问输入框 + 每日额度提示 |
| `public/js/quiz-coach.js` | 助学测评专用变体（需要题目上下文、未作答不泄露答案），已有则不要再叠加 page-coach |

样式在 `public/css/main.css`：`.coach-fab`、`#pageCoachRoot`、`#pageCoachRoot.pc-red`（思政红）、`.pc-side-left`、`.coach-hint`、`.pc-foot`。

## 接入步骤

1. 页面里先定义 `window.PAGE_COACH` 配置。
2. 在 `</body>` 前按固定顺序引入脚本：**先 `fab-drag.js`，后 `page-coach.js`**。顺序反了球不拖拽。

```html
<script src="js/fab-drag.js?v=1"></script>
<script src="js/page-coach.js?v=3"></script>
```

3. 改了脚本或样式后同步升版本号（`?v=`），否则浏览器用缓存。

已有页面的引入路径：`course.html` 用 `/js/...` 绝对路径，其余用 `js/...` 相对路径，跟随该文件现有写法即可。

## PAGE_COACH 配置

```js
window.PAGE_COACH = {
    key: 'wrong',                 // 必须与后端页面白名单一致
    freeChat: true,               // 开启自由提问输入框
    trackScene: 'assist',         // 埋点场景：guide / assist / train / extend / ethics
    placeholder: '问这一页怎么用，按回车发送',
    footNote: '自由提问 · 每天 40 次 · 小智能看到你正在做的事',
    getContext: function () {     // 返回对象，会作为 context 传给后端
        try { return window.__xxxCoachContext ? window.__xxxCoachContext() : null; } catch (e) { return null; }
    },
    hintTitle: '小智老师提示',
    hint: '一句话说清这一页干什么、先做什么。',
    fabSub: '点我问本页怎么用',
    greeting: '我是小智老师。这一页是……下面是常见问题，也可以直接打字问我。',
    chips: [
        { q: '这一页要做什么？', a: '……' },
        { q: '……', a: '……' }
    ]
};
```

- `theme: 'red'` 仅思政页使用。
- `teacherMode: true` 表示教师端：请求带头 `x-teacher-token`（取自 `sessionStorage.teacherToken`），不占学生配额；服务端不再在浏览器保存明文教师口令。
- 页面上下文不要通过全局变量互相污染：每个页面暴露一个独立命名的 `window.__<page>CoachContext` 函数，组件在提问时调用。
- 仅供预设问答、不调用大模型时，省略 `freeChat`。

## 后端契约

接口 `POST /api/coach/chat`（`server.js`），请求 `{ studentId, page, question, context }`。

- 页面白名单：`COACH_STUDENT_PAGES`（学生端）、`COACH_TEACHER_PAGES`（教师端）。**新增页面必须同时把 key 加进白名单**，否则返回 400「这个页面暂时不支持自由提问」。
- 系统提示词：`COACH_PAGE_DESC` / `COACH_TEACHER_DESC`（按 key 描述这一页是干什么的）加 `buildPageCoachPrompt()` 拼装；思政页走 `buildEthicsCoachPrompt()`，不要改。
- 配额：学生端 `COACH_DAILY_LIMIT = 40` 次/天，所有学生页面共用，按 `usage_logs` 中 `module_no = 98` 统计当天条数；教师端不限次。
- 响应 `quotaLeft` 字段：学生端返回剩余次数，组件自动显示在抽屉底部；用完返回 `quotaLeft: 0` 加明确文案。

## 其他用法

- 受控模式：`window.PageCoach.set(cfg)` / `show(true|false)` / `open()` / `close()`，用于教师端 hash 路由切页时换配置。
- 同一页面每会话只自动弹一次提示气泡；`Esc` 关闭抽屉。

## 常见坑

- 只写了 `PAGE_COACH` 配置，漏掉 `page-coach.js` 引入 → 球完全不出现。
- 漏掉 `fab-drag.js`，或把它放在 `page-coach.js` 之后 → 球能点但拖不动。
- 忘了升 `?v=` → 改了没生效。
- 新页面只加前端配置、没加后端白名单 → 提问报 400。
- 助学测评页已有 `quiz-coach.js`，助训页已有内嵌聊天框，这两处不要再挂通用球。
