# 计算机学位考试学习站（cs-degree-drill）

为学位考试专业课制作的多科目课前预习与三档练习学习站：**计算机网络技术、数据结构、数据库原理**，外加课次专项 **计网 W2（王依然 2027-01-02 课前讲义 5 张知识卡）**。每科 5 个知识点模块、每科 25 个考纲考点全部并入对应模块知识卡；每模块基础 / 提升 / 挑战三档（核心 10 题 + 考纲补齐题，按本档题量 80% 过关、同知识点逐档解锁），另配 20 题限时模考、错题本与学习报告；三科 + W2 专项共用账号与云端同步，进度、错题和报告按科目独立（顶部「当前科目」切换「计网 / 计网W2 / 数据结构 / 数据库」）。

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
- **计网 W2 专项**（科目「计网W2」，路由与三科共用，只放四选一客观题）：5 个节点严格对应 2027-01-02 课前讲义 5 张知识卡（01 数据通信与性能指标 / 02 传输介质与复用 / 03 数据交换：电路、报文、分组 / 04 网络互联设备与层次 / 05 以太网、CSMA/CD 与 VLAN），每节点三档各 10 题，共 150 题 + 20 题限时模考；拆为 25 个知识卡知识点（`networkW2-01`—`25`）并在三档中全覆盖。题源：基础关 50 题 = 知识卡教材同步补写；提升关 50 题 = 知识卡过渡题 46 题 + 牛客网专项练习 4 题；挑战关 50 题 = 408 真题 28 道（2017—2026 年 15 道 + 2014—2016 年备用年份 13 道；其中 9 道与计网 W1 题库同题复用、19 道为新题）+ 知识卡综合应用题（自编）22 道（传输介质与复用、数据交换等 408 真题不足的考点如实标注，不冒充真题）。依赖原卷题图的 408 真题（9 道）在题面上标注「原题含图，需对照原卷题图」，不编造题图。数据由 `../swarm-w2/build_site_data.py` 生成 `src/data/network-w2.ts`，测试见 `src/data/network-w2.test.ts`。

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
