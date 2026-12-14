# 日本温泉酒店项目 Agent Skills 构建指南

## 1. 项目目标

为 Next.js 日本温泉酒店官网建立一套完整的 AI Agent Skills 体系。

本项目定位：

- 网站类型：日本温泉酒店 / 温泉旅馆官方展示网站。
- 开发框架：Next.js。
- 开发语言：TypeScript。
- 开发工具：VS Code + GitHub Copilot。
- 主要用户：日本本地用户，同时兼顾海外游客。
- 网站用途：酒店品牌、温泉、客房、料理、设施、交通等信息展示。
- 预约方式：跳转到外部预约平台。
- 不开发：在线预订系统、用户登录、支付、房态管理、订单后台。

希望 AI 具备以下能力：

1. 理解 Next.js 项目开发规范。
2. 设计符合日本酒店行业特点的官网。
3. 理解日本温泉旅馆的设计风格和品牌表达。
4. 编写自然、专业的日语酒店文案。
5. 检查页面视觉质量、可访问性和代码质量。
6. 遵循项目规则持续开发，不需要每次重新解释项目背景。


---

## 2. Skills 体系的组成

先区分四种配置：

| 类型 | 作用 | 本项目用途 |
|---|---|---|
| Skills | 专业能力和任务流程 | 日本酒店设计、日语文案、Next.js 开发 |
| Instructions | 项目始终遵循的规则 | 技术栈、语言、项目限制 |
| Agents | 独立的专业工作角色 | 需要独立工作流时再创建 |
| MCP / Tools | 外部工具和数据访问 | 浏览器、API、数据库等 |

本项目先以 Skills 和 Instructions 为核心，不需要一开始就创建多个 Agent。

### 2.1 Skill 的文件结构

一个 Skill 是一个独立目录，必须包含 `SKILL.md`。

```text
skill-name/
├── SKILL.md
├── references/
├── scripts/
└── assets/
```

- `SKILL.md`：定义技能用途、触发场景、工作流程和质量标准。
- `references/`：存放详细规范、示例和参考资料。
- `scripts/`：存放可执行的辅助脚本。
- `assets/`：存放模板、图片等资源。

后三个目录是可选的。

### 2.2 本项目的目录策略

GitHub Copilot 支持以下项目级 Skill 路径：

- `.github/skills/`
- `.agents/skills/`

Vercel Skills CLI 为 GitHub Copilot 安装时，默认使用 `.agents/skills/`。

本项目采用以下分工：

- 社区安装的 Skill：保留在 `.agents/skills/`。
- 自己编写的项目 Skill：放在 `.github/skills/`。
- 项目级 Instructions：放在 `.github/copilot-instructions.md`。

不要把同一个 Skill 复制到两个目录，否则会出现重复维护问题。

---

## 3. 第一步：安装社区已有 Skills

原则：通用能力优先使用成熟的社区 Skill，行业专属能力再自己开发。

### 3.1 frontend-design

状态：已经安装。

职责：

- 页面视觉设计。
- 页面布局和排版。
- 色彩与字体搭配。
- 视觉层次。
- 动画和交互。
- 避免通用 AI 模板风格。

主要使用场景：

- 首页视觉设计。
- 温泉、客房、料理等页面设计。
- 页面整体视觉调整。
- 组件的视觉实现。

### 3.2 vercel-react-best-practices

来源：

`vercel-labs/agent-skills`

注意：Skill 的目录名是 `react-best-practices`，但它的实际 Skill 名称是 `vercel-react-best-practices`。

安装命令：

```powershell
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices -a github-copilot
```

职责：

- React 组件性能。
- Server Components 和 Client Components。
- 数据获取和异步任务。
- 避免不必要的请求瀑布。
- Bundle 大小优化。
- React 重渲染优化。
- JavaScript 性能。
- React / Next.js 性能问题审查。

适用场景：

- 编写 React 组件。
- 开发 Next.js 页面。
- 优化数据获取。
- 检查不必要的 Client Components。
- 排查页面性能问题。

### 3.3 web-design-guidelines

来源：

`vercel-labs/agent-skills`

安装命令：

```powershell
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a github-copilot
```

职责：

- UI 设计规范审查。
- 响应式布局检查。
- 无障碍访问检查。
- 表单和交互检查。
- 焦点状态检查。
- 页面导航和用户体验检查。
- 图片、字体和性能相关规范检查。

主要用途：

完成页面后，对实际代码进行审查，而不是只评价设计方案。

### 3.4 Next.js 官方 Skills

Next.js 官方 Skill 已经调整发布方式。

原来的 `next-best-practices` 不再作为独立 Skill 发布。Next.js 16.3+ 可以通过 `next dev` 生成指向框架内置文档的 `AGENTS.md` 规则。

当前官方 Skills 更偏向具体工作流。

先查看实际列表：

```powershell
npx skills add vercel/next.js --list
```

如果列表中包含 `next-dev-loop`，可以安装：

```powershell
npx skills add vercel/next.js --skill next-dev-loop -a github-copilot
```

`next-dev-loop` 主要用于验证 Next.js 项目修改后的实际运行效果。

本项目是展示型酒店官网，不需要为了安装数量而安装 Cache Components、Partial Prefetching 等特定功能 Skill。

### 3.5 安装结果检查

```powershell
npx skills list
```

检查安装目录：

```text
.agents/
└── skills/
    ├── vercel-react-best-practices/
    ├── web-design-guidelines/
    └── next-dev-loop/
```

实际安装哪些目录，以 CLI 的安装结果为准。

---

## 4. 第二步：创建三个项目专用 Skills

本项目需要自己建立三个核心 Skill：

| Skill | 解决的问题 |
|---|---|
| japanese-ryokan-design | 日本温泉酒店的设计与行业知识 |
| japanese-hotel-content | 日本酒店行业的日语文案 |
| nextjs-project-development | Next.js 项目的具体开发规范 |

## **5. 常用命令**

查看已安装的 Skills：

```
npx skills list
```

查看仓库提供的 Skills：

```
npx skills add <仓库地址> --list
```

安装指定 Skill：

```
npx skills add <仓库地址> --skill <skill-name> -a github-copilot
```

具体 Skill 名称和安装方式以对应仓库当前提供的信息为准。