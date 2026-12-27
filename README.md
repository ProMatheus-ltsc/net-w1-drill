# 计算机学位考试学习站（cs-degree-drill）

为学位考试四科（计算机网络技术、数据结构、数据库原理、学位英语）打造的**学生自学完整学习站**：围绕「看讲解 → 小练自测 → 三档练习 → 错题归因 → 薄弱回炉 → 限时模考 → 学习报告诊断」的自主学习闭环展开（不局限于课前预习）。专业课三科各设 18 / 22 / 20 个知识点节点，学位英语按模考失分滚动推进提分专题；另设跨四科的 60 天每日自学计划打卡与独立学习报告页。

- **计算机网络技术**：10 个知识点模块——模块 01—05 为 W1 原 5 个知识卡模块（标题统一带 `W1 · ` 前缀，原进度不动），模块 06—10 为并入的 **W2 五张知识卡**（`W2 · 数据通信与性能指标`、`W2 · 传输介质与复用`、`W2 · 数据交换：电路、报文、分组`、`W2 · 网络互联设备与层次`、`W2 · 以太网、CSMA/CD 与 VLAN`，王依然 2027-01-02 课前讲义）；W2 不再作为独立科目/独立卡片/独立路由。
- **数据结构 / 数据库原理**：各 5 个知识卡模块。
- 每科 25 个官方考纲考点均已并入该科 5 个知识卡模块；每模块基础 / 提升 / 挑战三档（核心 10 题 + 考纲补齐题，按本档题量 80% 过关、同知识点逐档解锁），另配 20 题限时模考、错题本与学习报告。
- 网站的「考纲覆盖」页已下线（早期题库审计产物，考点并入模块后对学生没有学习动作）：左下导航不再有该入口，`/syllabus` 路由与页面组件已删除；`src/data/syllabus.ts` 仅作为官方考纲点数据供题库回归测试与知识点页「本模块考纲知识点」小节引用，不再有独立展示页。计网 W2 的 25 个知识卡知识点不重复挂考纲，只在 `W2_COVERAGE`（`src/data/network-w2.ts`）登记，并作为知识点页模块 06—10 的「本模块知识卡知识点」展示。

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
- **计网 W2 模块 06—10（并入「计算机网络技术」，不是独立科目）**：5 个模块严格对应 2027-01-02 课前讲义 5 张知识卡（06 数据通信与性能指标 / 07 传输介质与复用 / 08 数据交换：电路、报文、分组 / 09 网络互联设备与层次 / 10 以太网、CSMA/CD 与 VLAN，标题统一带 `W2 · ` 前缀，模块 id 6—10），每模块三档各 10 题，共 150 题（计网原 20 题限时模考 `NET_MOCK` 不变）；拆为 25 个知识卡知识点（题源登记编号 `net-w2-01`—`25`，覆盖映射在 `W2_COVERAGE`，键为模块 id `'6'`—`'10'`）并在三档中全覆盖。题源：基础关 50 题 = 知识卡教材同步补写；提升关 50 题 = 知识卡过渡题 46 题 + 牛客网专项练习 4 题；挑战关 50 题 = 408 真题 28 道（2017—2026 年 15 道 + 2014—2016 年备用年份 13 道；其中 9 道与计网 W1 题库同题复用、19 道为新题）+ 知识卡综合应用题（自编）22 道（传输介质与复用、数据交换等 408 真题不足的考点如实标注，不冒充真题）。依赖原卷题图的 408 真题（9 道）在题面上标注「原题含图，需对照原卷题图」，不编造题图。数据由 `../swarm-w2/build_site_data.py` 生成 `src/data/network-w2.ts`，测试见 `src/data/network-w2.test.ts`。
- **旧版「计网 W2」独立科目状态迁移**：上一版（`5516fe0`）曾把 W2 作为 `subjects.networkW2` 独立科目存入云端/本机（`version: 4`）。现在 `normalizeRoot` 会一次性把 `subjects.networkW2` 并入 `subjects.network` 的模块 06—10（模块号 +5：`progress`/`learned`/`attempts.moduleId`、`topicStats` 旧主题名映射为 `W2 · …`、`wrong`/`mini` 合并、`daily` 相加、`mockBest` 取大、`mockLast` 取较新；与已有 6—10 冲突时通过优先、最高分取大、次数相加），`activeSubject: 'networkW2'` 回落到 `network`；W1 模块 1—5 与数据结构/数据库记录原样保留。迁移逻辑见 `src/state/study.ts` 的 `mergeW2IntoNetwork`，回归见 `src/state/study.test.ts`。

### 自动化测试

`npx vitest run`（5 个文件）：
- `src/data/subjects.test.ts`：`SUBJECT_ORDER` 恰为 `['network','ds','db']` 且无 `networkW2`；network 10 个模块、ds/db 5 个模块；题源与考纲覆盖回归。
- `src/data/network-w2.test.ts`：W2 模块 06—10 同序同名、三档各 10 题、题源计数（408 真题 28 / 自编综合 22 / 基础补写 50 / 过渡题 46 / 牛客 4）、25 个知识点全覆盖与 `net-w2-01..25` 映射。
- `src/state/study.test.ts`：旧 `subjects.networkW2` → `network` 模块 06—10 迁移（保留 W1、冲突取优、幂等）。
- `src/data/syllabus.test.ts`：官方考纲数据只保留三科 25 点，W2 不占考纲编号。
- `src/ui.test.ts`：导航只有 首页 / 知识点 / 专项练习 / 错题本 / 限时模考 / 学习报告（无「考纲覆盖」、无 `/syllabus`）；首页三科文案；首页/学习页/练习页无「计网W2」独立入口。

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

## 学位英语模拟卷（二）整卷限时模考与主观题在线批改

- 第四科目 `english`（整卷型 `kind: 'paper'`）：《学位英语全真模拟卷（二）》自编模拟卷（非官方真题），整卷 **100 分 / 标准考试时间 120 分钟**——Part I—III 共 50 道客观题（40 分，建议 70 分钟）+ Part IV 汉译英 4 题、Part V 英译汉 2 题、Part VI 短文写作 1 篇共 7 道主观题（60 分，建议 50 分钟）。
- **当前只开放整卷限时模考一套卷**：英语左侧导航只有 首页 / 错题本 / 限时模考 / 学习报告；首页与限时模考页只提供「开始模考」整卷入口（57 题一次完成，120 分钟倒计时），不提供按部分先练、模拟卷练习页或独立主观题页（等后续安排再扩卷）。旧路径 `/practice*`、`/learn` 在英语科目下重定向到 `/mock`，`/subjective` 重定向到 `/mock`。
- 客观题：`src/data/english.ts`（id `en2-01`—`en2-50`，答案 key 与 PDF 答案速查一致）；错题本与学习报告保留，统计来源为整卷模考。
- 主观题：`src/data/english-subjective.ts`（id `en2-51`—`en2-57`，含题目、给分点、参考译文/框架）；整卷限时模考中在线作答（草稿存本机），交卷时把 7 道主观题作答与客观题得分一并提交 `POST /api/english/submissions`（`source: 'mock'`），写入 D1 表 `english_submissions`（迁移 `migrations/0003_english_submissions.sql`）。未登录时只出客观分，主观题不提交。
- 历次模考记录：`GET /api/english/submissions?source=mock` 返回当前账号最近 20 次整卷模考的整卷总分、客观/主观分、用时、交卷时间，以及每次的 7 道主观题作答原文（`answers_json`）与 50 道客观题逐题选择（`objective_answers_json`，迁移 `migrations/0004_english_objective_answers.sql`；该迁移前提交的旧记录只有客观分，没有逐题选项）。「限时模考」页展示历次模考记录并可展开每题回顾（题干、你的选项、正确答案、解析）和带「题目 + 学生作答 + 点评」的批改面板；「学习报告」页汇总历次模考表格。
- 批改回写（由助手/AI 老师完成）：`scripts/english-grading.mjs pending / show / grade` 读取线上 D1 待批改队列并回写 `grading_json`；批改完成后，学生刷新「限时模考」页即可看到最近一次提交的待批改 / 已批改状态、逐题得分点评与整卷总分（客观 + 主观 / 100），由 `GradingPanel` 渲染。
  ```bash
  node scripts/english-grading.mjs pending            # 列出待批改提交（线上 D1，加 --local 查本地）
  node scripts/english-grading.mjs show <submissionId>
  node scripts/english-grading.mjs grade <submissionId> grading.json
  ```
  `grading.json` 需给 7 题打分（0—满分）并写点评，`total` 必须等于各题之和、`max` 为 60；脚本校验后回写 `grading_json` 并把状态置为 `graded`。
- 测试：`npx vitest run`（7 个文件 36 项）覆盖 `english-subjective.test.ts`（7 题、60 分、120 分钟口径与折算分）、`english.test.ts`、`ui.test.ts`（英语导航仅整卷模考 4 项、无按部分先练 / 独立主观题入口、旧路径重定向到 `/mock`、非官方声明）。
