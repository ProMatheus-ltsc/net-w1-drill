# 计网 W1 学习站（net-w1-drill）

为王依然 2026-12-26 第一次计算机网络课（W1：网络分层地图）制作的课前预习学习站。

不是单页 HTML，而是 **React 前端（Vite + TypeScript + React Router + shared-core）+ Cloudflare 后端（Pages Functions + D1）** 的完整项目。

- 线上地址：https://net-w1-drill.pages.dev
- 参考学习闭环：https://civil-exam-drill.pages.dev

## 功能

- **知识点学习**：5 张知识卡（网络定义与协议、分类与拓扑、性能计算、OSI/TCP-IP、封装与设备归层），每张卡配 1 道小练。
- **三档专项练习**：基础关 → 提升关 → 挑战关，逐档解锁；每档 10 题，8 题过关，答完立即看解析。
- **错题间隔复习**：答错自动进入错题本，可标错因（概念混淆 / 审题偏差 / 记忆不牢 / 计算失误）；在错题重练中连续答对 2 次才移出。
- **限时模考**：15 题、15 分钟，交卷即出分数、正确率、用时、错题回看。
- **学习报告**：分知识点正确率、近 7 天练习量、下一步建议与最近练习记录。
- **账号与云同步（可选）**：不登录也可使用（localStorage 本地保存）；邮箱注册/登录后，学习状态同步到 Cloudflare D1。

## 题目来源

全部为**固定人工整理题库**，不是算法随机生成，也不是官方真题：

- 教材：《计算机网络技术》（刘五苟，东北师范大学出版社）第 1 章 p9–24、第 3 章 p49–71。
- 基础关 / 提升关 / 挑战关共 30 题：以牛客博客公开《计算机网络试题库》与教材章节概念、习题为来源，每题解析标注具体题号或章节。
- 知识卡 5 道小练与 15 题模考同样来自上述来源。

牛客来源：https://blog.nowcoder.net/n/2e5d80a810e44fb298f8cc5aff80c0f4

## 技术架构

| 层 | 技术 |
|---|---|
| 前端 | React 18、Vite 7、TypeScript、React Router（HashRouter）、Tailwind v4、lucide-react |
| 公共壳 | `@shared/core`（Layout 侧边栏、Toast、响应式布局） |
| 后端 | Hono + Cloudflare Pages Functions（`functions/api/[[path]].ts`） |
| 存储 | Cloudflare D1（`users` / `sessions` / `user_state`） |
| 认证 | 邮箱注册登录，PBKDF2-SHA256 100000 次迭代；HttpOnly Cookie 会话 30 天 |

后端接口：

- `POST /api/auth/register`、`POST /api/auth/login`、`POST /api/auth/logout`
- `GET /api/auth/me`（未登录返回 `user: null`，不报 401）
- `GET /api/state`、`PUT /api/state`（需登录）
- `GET /api/health`

## 本地开发

依赖前先准备同级的 `shared-core` 仓库（`package.json` 使用 `file:../shared-core`）：

```bash
cd ..
git clone https://github.com/ProMatheus-ltsc/shared-core.git
cd shared-core && npm install
cd ../net-w1-drill && npm install
```

然后：

```bash
# 只跑前端（/api 代理到 127.0.0.1:8788）
npm run dev

# 本地构建 + Cloudflare Pages Functions + 本地 D1
npx wrangler d1 migrations apply net-w1-drill-db --local
npm run dev:pages
```

打开 http://127.0.0.1:8788 。

检查与构建：

```bash
npm run typecheck
npm run build
```

## 部署到 Cloudflare Pages

`wrangler.toml` 已配置 D1 绑定（绑定名 `DB`，数据库 `net-w1-drill-db`）：

```bash
npx wrangler d1 migrations apply net-w1-drill-db --remote
npm run deploy
```

## 目录结构

```
functions/api/[[path]].ts   Cloudflare Pages Functions API（Hono）
migrations/0001_initial.sql D1 初始化表结构
src/data/course.ts          5 个知识模块 + 三档 30 题 + 15 题模考
src/state/study.ts          学习状态类型与纯函数（错题、统计、每日计数）
src/state/StudyContext.tsx  本地/云端状态同步上下文
src/state/selectors.ts      关卡解锁、计划进度、近 7 天、弱项等派生数据
src/pages/                  Home / Learn / Practice / Wrong / Mock / Report / Login
src/components/TagChips.tsx 错因标签
src/styles.css              页面样式（Tailwind 入口 + 自定义设计系统）
```

## 说明

- 学习状态结构带 `version: 2`；`normalizeState` 会对本地与云端数据做容错归一化。
- 登录后首次同步：若云端已有记录则使用云端；若云端为空则把本地记录上传。
- 错题本的“连续答对 2 次移出”只在错题重练模式下触发；普通关卡答对不会直接清除错题。