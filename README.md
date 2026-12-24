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
- 408 综合应用题（大题，第 41—47 题）不在本站展示：本站只保留四选一客观题；30 道 2017–2026 年 408 大题（含答案解析、评分要点与课堂练习/课后作业建议）另存为教学资料，见 `../subject-tutor-agent/materials/课堂练习与课后作业/408综合应用题/`。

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
