# 计算机学位考试学习站（cs-degree-drill）

为学位考试专业课制作的多科目课前预习与三档练习学习站：**计算机网络技术、数据结构、数据库原理**。每科 5 个知识点、每个知识点基础 / 提升 / 挑战三档各 10 道固定题（8/10 过关、同知识点逐档解锁），另配 20 题限时模考、错题本与学习报告；三科共用账号与云端同步，进度、错题和报告按科目独立。

- 线上地址：https://cs-degree-drill.pages.dev
- 架构：React + Vite + `@shared/core` 前端，Cloudflare Pages Functions + D1 后端
- 题目来源：教材章节与公开试题人工整理，每题标注出处；不使用算法随机出题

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
