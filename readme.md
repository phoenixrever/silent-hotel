# 日本温泉旅馆官方网站

这是一个面向日本本地及海外访客的多语言温泉旅馆展示网站。网站介绍旅馆、温泉、客房、料理、馆内设施和交通信息；住宿预订由外部预订平台完成，本项目不处理订单或支付。

> 网站名称使用“熊谷温泉旅馆”。实际地址、设施、服务、交通及预订信息应以旅馆提供的资料为准；未配置真实信息时，页面不会显示虚构的地址、电话或预订链接。

## 网站功能

- **日语、英语、简体中文**：日语为默认语言；语言切换会尽量保留当前页面和查询参数。
- **旅馆介绍页面**：首页、温泉、客房、料理、馆内设施、交通、咨询和隐私政策。
- **多语言 SEO**：页面标题与描述、规范网址、语言替代链接及 HTML 语言属性。
- **Sanity 内容管理**：在 `/studio` 管理旅馆信息、各页面内容、新闻和活动。
- **客户咨询**：多语言表单通过服务端验证后，以邮件发送；使用 Upstash 限流和隐藏字段进行基础垃圾信息防护。
- **外部预订**：可按语言配置 HTTPS 预订平台链接；不提供站内订房、房态查询或支付功能。

## 语言网址

| 语言 | 首页 | 页面示例 |
| --- | --- | --- |
| 日语 | `/` | `/onsen`、`/rooms`、`/inquiry` |
| English | `/en` | `/en/onsen`、`/en/rooms`、`/en/inquiry` |
| 简体中文 | `/zh` | `/zh/onsen`、`/zh/rooms`、`/zh/inquiry` |

访问 `/ja/...` 会跳转到相应的日语无前缀网址。

## 使用技术

| 用途 | 技术 |
| --- | --- |
| Web 框架与路由 | Next.js 16 App Router |
| 界面 | React 19、TypeScript、原生 CSS |
| 国际化 | `next-intl` |
| 内容管理 | Sanity Studio、`next-sanity` |
| 咨询表单验证 | Zod、Next.js Server Actions |
| 邮件发送 | Resend |
| 限流 | Upstash Redis、`@upstash/ratelimit` |
| 部署 | Vercel |

项目使用 Server Components 渲染页面；语言选择、移动导航等需要浏览器交互的部分使用 Client Components。

## 目录结构

```text
messages/                  日语、英语、简体中文文案
src/
  actions/                 咨询表单 Server Action
  app/
    (default)/             日语无前缀页面路由
    en/                    英语页面路由
    zh/                    简体中文页面路由
    studio/                Sanity Studio 页面
  components/              页头、页脚、表单及共享组件
    pages/                 页面组合与页面专属内容区块
  i18n/                    国际化路由、导航和消息加载
  lib/                     页面注册表、Sanity 查询、SEO、预订链接和表单验证
  sanity/                  Sanity 内容模型
  proxy.ts                 /ja 路径重定向
public/images/reference/   具备使用许可的参考图片
sanity.config.ts           Sanity Studio 配置
docs/website-setup.md      服务配置补充说明
.env.example               环境变量模板
```

### 扩展页面

页面 slug、导航入口、首页页面卡片、主图、图库、Sanity 内容分类和静态路由参数统一由 `src/lib/site-pages.ts` 提供。新增页面时，在这里登记页面配置，并在 `messages/ja.json`、`messages/en.json` 和 `messages/zh.json` 添加对应文案；若页面使用新的专属布局，再在 `src/components/pages/` 新增区块组件并接入 `content-page.tsx`。新增图片时，在 `src/components/reference-photo.tsx` 登记图片信息，并补齐三语图片替代文本。

## 本地运行

### 环境要求

- Node.js **20.9 或更高版本**
- npm

### 安装与启动

```bash
npm ci
```

复制环境变量模板为本地配置文件。Windows PowerShell：

```powershell
Copy-Item .env.example .env.local
```

macOS / Linux：

```bash
cp .env.example .env.local
```

编辑 `.env.local`，填入需要使用的服务配置，然后启动开发服务器：

```bash
npm run dev
```

打开 <http://localhost:3000>。Sanity Studio 地址为 <http://localhost:3000/studio>。

本地检查命令：

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run start` 用于启动生产版本，应先运行 `npm run build`。`.env.local` 已被 Git 忽略；不要将真实密钥提交到仓库。

## 网页使用说明

### 访客浏览

从首页通过顶部导航进入温泉、客房、料理、馆内设施、交通或咨询页面。使用页头的语言选择器切换日语、英语或简体中文；切换时会尽量保留当前页面和查询参数。

### 预订

预订按钮只会前往酒店配置的外部预订平台，不会在本网站完成订房。预订网址可从 Sanity 的酒店信息中设置，也可使用对应语言的环境变量。未配置有效 HTTPS 网址时，网站不会显示虚构的预订链接。

### 客户咨询

访客可在 `/inquiry`、`/en/inquiry` 或 `/zh/inquiry` 提交咨询。必须先配置隐私政策网址、邮件服务及限流服务；否则表单会保持不可提交。表单数据经服务端校验和限流后通过 Resend 发送至配置的收件邮箱，不写入 Sanity 或应用数据库。

### 文案与图片替换

尚未由 Sanity 发布内容的页面使用三语消息文件中的通用介绍文案。可编辑 `messages/ja.json`、`messages/en.json`、`messages/zh.json` 的对应字段，或在 Sanity 发布经旅馆确认的内容。地址、电话等资料只会在配置实际值后显示；没有真实预订网址时，预订按钮会隐藏。

`public/images/reference/` 中的本地图片覆盖温泉、客房、料理、庭园、休息空间和旅馆外观。它们用于页面视觉展示，不代表熊谷温泉旅馆的实际设施；替换为本馆实拍后，可在 `src/components/reference-photo.tsx` 中更新路径、尺寸和替代文本。需要署名的图片会显示简短作者、来源及许可链接；CC0 图片不需要署名。CC0 图片来源：[会席料理](https://commons.wikimedia.org/wiki/File:Hyotei_Kaiseki.jpg)、[京都庭园](https://commons.wikimedia.org/wiki/File:Heian-kyo_garden,_Kyoto,_2016.jpg)。

## 使用 Sanity 管理内容

1. 在 Sanity 创建项目和数据集，并在运行环境中设置项目 ID 与数据集名称。
2. 打开网站的 `/studio`，通过 Sanity 登录。
3. 在 **Hotel information** 管理多语言酒店名称、介绍、地址、电话和各语言预订网址。
4. 在 **Website content** 管理温泉、客房、料理、馆内设施、交通、新闻及活动内容。客房和料理条目可分别维护分类标签、规格、价格及价格说明，并按语言上传图片和替代文本；可设置显示顺序。
5. 发布前补齐日语、英语和简体中文的必填内容。公共网站只读取已发布且当前语言内容完整的项目，不会用其他语言内容代替缺失翻译。

员工账号和角色权限在 Sanity 项目或组织设置中管理。草稿及定时发布能力取决于所使用的 Sanity 方案。详细配置见 [`docs/website-setup.md`](docs/website-setup.md)。

## 部署到 Vercel

### 1. 准备外部服务

- **Sanity**：创建项目和数据集；若使用私有数据集，创建只供服务端读取的 API token。
- **Resend**：配置并验证发件域名，准备发件地址和酒店收件地址。
- **Upstash**：创建 Redis 数据库并取得 REST URL 与 token。
- **酒店资料**：确认生产域名、隐私政策网址、各语言外部预订网址及三种语言的网站文案。

上述服务需各自在对应平台创建；Vercel 不会自动替你创建 Sanity、Resend 或 Upstash 资源。

### 2. 导入 Vercel 项目

1. 将仓库推送到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 选择 **Add New → Project**，导入此仓库。
3. 保留 Next.js 默认 Framework Preset 和构建设置。Vercel 会使用仓库中的 `package-lock.json` 安装依赖，并运行 `npm run build`。
4. 在部署前打开 **Project Settings → Environment Variables**，为需要部署的环境添加下表配置。
5. 部署完成后，确认首页、三种语言的页面、`/studio` 和咨询表单状态。添加自定义域名后重新部署，并更新正式网址相关配置。

### 3. 环境变量

| 变量 | 用途 | 何时需要 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 正式网站的 canonical origin，例如 `https://example.jp` | 正式部署建议设置 |
| `NEXT_PUBLIC_RESERVATION_URL_JA` | 日语外部预订 HTTPS 网址 | 使用环境变量管理日语预订链接时 |
| `NEXT_PUBLIC_RESERVATION_URL_EN` | 英语外部预订 HTTPS 网址 | 使用环境变量管理英语预订链接时 |
| `NEXT_PUBLIC_RESERVATION_URL_ZH` | 简体中文外部预订 HTTPS 网址 | 使用环境变量管理中文预订链接时 |
| `NEXT_PUBLIC_PRIVACY_POLICY_URL` | 已公开的 HTTPS 隐私政策网址 | 启用咨询表单所必需 |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity 项目 ID | 使用 Sanity CMS 时 |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity 数据集名称，通常为 `production` | 使用 Sanity CMS 时 |
| `SANITY_API_READ_TOKEN` | 私有 Sanity 数据集的服务端读取 token | 仅私有数据集需要 |
| `RESEND_API_KEY` | Resend API 密钥 | 启用咨询邮件时 |
| `INQUIRY_FROM_EMAIL` | 已在 Resend 验证的发件地址 | 启用咨询邮件时 |
| `INQUIRY_TO_EMAIL` | 接收咨询的酒店邮箱 | 启用咨询邮件时 |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL | 启用咨询表单限流时 |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token | 启用咨询表单限流时 |

在 Vercel 的 Production、Preview、Development 环境分别设置需要的值。`NEXT_PUBLIC_` 变量会进入浏览器或构建产物，只能存放公开信息；Sanity token、Resend API key 和 Upstash token 等机密变量不得使用 `NEXT_PUBLIC_` 前缀，也不得提交到 Git。

### 4. 部署后检查

- 在正式域名确认首页及 `/en`、`/zh` 页面正常显示。
- 检查语言切换、各页面导航、页面标题和 canonical/hreflang 链接。
- 在 Sanity 确认已发布的三语内容、图片替代文本和外部预订网址。
- 登录 `/studio`；如 Studio 无法连接 Sanity，请检查 Sanity 项目配置及允许的来源域名。
- 在配置隐私政策、Resend 和 Upstash 后，使用测试咨询确认邮件送达及限流工作正常。
- 确认移动端显示正常，并将所有占位内容替换为酒店核实过的资料。

## 范围与限制

- 不包含内部订房、房态管理、用户账号、支付或订单后台。
- 定时发布能力由 Sanity 方案决定。
- 没有配置外部服务时，对应功能不会被伪装成已启用状态。
- 此项目不提供酒店事实；请勿将占位内容当作正式资料发布。
