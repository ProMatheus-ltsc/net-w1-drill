# 计算机学位考试学习站（cs-degree-drill）

为学位考试专业课制作的多科目课前预习与三档练习学习站：**计算机网络技术、数据结构、数据库原理**。每科 5 个知识点模块、每科 25 个考纲考点全部并入对应模块知识卡；每模块基础 / 提升 / 挑战三档（核心 10 题 + 考纲补齐题，按本档题量 80% 过关、同知识点逐档解锁），另配 20 题限时模考、错题本与学习报告；三科共用账号与云端同步，进度、错题和报告按科目独立。

- 线上地址：https://cs-degree-drill.pages.dev
- 架构：React + Vite + `@shared/core` 前端，Cloudflare Pages Functions + D1 后端
- 题目来源：教材章节与公开试题人工整理，每题标注出处；不使用算法随机出题

## 题库范围说明

- 三档练习与模考全部为四选一客观题（含单选式即时自测），用于课前预习与基础巩固；作答、判分与错题模型只支持选择题。
- 挑战关题源（每科 50 道核心题，明细见 `../swarm-408/reports/net-w1-drill-integration.md`）：
  - 计算机网络 50 道：42 道 408 真题 + 8 道牛客网真题·难题（集中在 M1，pool 卡内 408 真题不足）；M2–M5 为近 10 年 408 真题。
  - 数据结构 50 道：全部为 408 真题，其中含少量 2009–2016 备用年份题。
  - 数据库原理 50 道：47 道自考 04735 真题 + 3 道牛客网真题·难题（集中在 M2）；M1/M3/M4/M5 为 04735 真题。
- 每题标明出处，自编过渡题与牛客难题均如实标注，不冒充官方真题。

## 408 大题 · 课堂练习 / 课后作业

- 栏目路由 `/essay`（顶部导航「408 大题」，首页亦有入口卡片）；数据文件 `src/data/essay-408.ts`，由 `../swarm-408/pool/essay-408.json` 经一次性脚本 `../swarm-408/gen-essay-408-ts.py` 生成，字段与原文逐字一致。
- 收录 2017–2026 共 10 套 408 综合应用题 30 道：数据结构 41/42 题 20 道、计算机网络 47 题 10 道；每题含科目、模块、标题、题干、子问、参考答案、评分要点、难度（1–5）、用途建议（课堂练习 / 课后作业 / 两者均可）、推荐理由与解析 / 原卷 / 第二来源链接。
- 用途：课堂练习用于课上讲解与随堂练；课后作业用于课后独立完成；两者均可可按课时安排选用。题干公式以 LaTeX 纯文本展示，标注「含题图」的题目需对照原卷 PDF 作答。
- 与三档题库的关系：本栏目是独立的主观题讲评材料，纯前端浏览、无需登录；大题答案仅作参考，**不计入三档学习进度，也不写入错题本**，与选择题进度、错题、模考互不影响。
- 如何新增题目：在 pool `essay-408.json` 追加记录（字段定义见 `../swarm-408/reports/essay-408-notes.md`），重新运行生成脚本刷新 `src/data/essay-408.ts`，并在 `src/data/essay-408.test.ts` 补充对应断言。

## 本地开发

```bash
cd ../shared-core && npm install && npm run build
cd ../cs-degree-drill && npm install
npm run dev
npm run build
npm test
```

## 部署

```bash
npm run build
npx wrangler pages deploy dist --project-name cs-degree-drill
```

`wrangler.toml` 中 D1 绑定名 `DB`，数据库 `net-w1-drill-db`（沿用原有账号数据）。首次部署新 Pages 项目后，登录与学习记录仍写入同一个 D1。

邮箱验证码注册需要配置 `RESEND_API_KEY`（`MAIL_FROM` / `SITE_NAME` 可选）：

```bash
npx wrangler pages secret put RESEND_API_KEY --project-name cs-degree-drill
npx wrangler pages secret put MAIL_FROM --project-name cs-degree-drill
```
