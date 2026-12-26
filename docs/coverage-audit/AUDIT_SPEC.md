# 覆盖审计与改题统一规范（所有并行子 Agent 必读）

仓库根：`/Users/liyunfei/IdeaProjects/net-w1-drill`（下称 ROOT，所有命令先 `cd` 到这里）。
`subject-tutor-agent` 参考资料根：`/Users/liyunfei/IdeaProjects/subject-tutor-agent/skills/edu-cs-degree/references`（OCR 与 knowledge-base 只读，禁止修改该仓任何文件！）。

## 严禁事项
- 严禁执行 `git checkout`、`git restore`、`git reset`、`git clean`、`git add`、`git commit`。
- 严禁修改任何 `*.test.ts` 文件、`src/state/*`、`src/pages/*`、`src/App.tsx`、`package.json`。
- 严禁修改 `subjects.ts`、不要在生成脚本里乱改导出；英语题库只改分配给你的 JSON 文件，**不要运行写 `english-modules.ts` 的全量生成命令**（主控统一运行），自检只用 `node scripts/build-english-modules.mjs --check-file src/data/english-bank/nodes/<你的文件>.json`。
- 除分配给你独占的题库源文件和分配给你的输出 JSON 文件外，**不要写任何其它文件**（临时草稿放 `/tmp/<你的任务名>/`，不要放进仓库）。

## 审计输入（BEFORE 基线快照，已为你提前导出，别被并行修改误导）
- 节点审计前快照（含 title/sub/source/content/tip/mini/levels 全部题目）：
  `docs/coverage-audit/snapshot-before/{network,ds,db,english}.json`
- 自习精讲快照（key 为 `network:1` 等）：
  `docs/coverage-audit/snapshot-before/self-study-{network,ds,db}.json`
- 官方考纲 25 点知识库：`/Users/liyunfei/IdeaProjects/subject-tutor-agent/skills/edu-cs-degree/references/knowledge-base/{network,data-structure,database,english}.json`（注意其 `chapter` 字段与真实教材章号有错位，教材章号只认 OCR 目录与正文标题！）
- 用 Python 读取 JSON 快照并打印指定节点题号/题干/选项/答案/解析最方便；若需直接 import TS 模块可用 `cd ROOT && npx tsx -e "..."`。

## 节点级题目审计统一输出 Schema
每个改题 Agent 写自己的 `docs/coverage-audit/nodes/<subject>-<range>.json`，内容为 **JSON 数组**（长度等于分配的节点数），每个元素：
```json
{
  "subject": "network|ds|db|english",
  "moduleId": 1,
  "title": "模块真实 title（不带 W 前缀）",
  "cardPoints": [
    {"key": "P1", "text": "知识卡讲授的具体要点1（来自 content，3—6 个要点）"}
  ],
  "partialCriterion": "本节点判定部分覆盖的具体标准（如只在选项出现或单一直记、未做计算/辨析）",
  "before": {
    "totalTierQuestions": 30,
    "pointCoverage": {"P1": ["题id1"]},
    "fullPoints": ["P1"],
    "partialPoints": ["P2"],
    "missingPoints": ["P3"],
    "inScopeCount": 28,
    "outOfScopeIds": ["超纲题id"],
    "crossChapterIds": ["串章节题id"],
    "duplicatePairs": [["idA", "idB"]],
    "suspectAnswerIds": ["答案或解析存疑题id"],
    "notes": "before 关键问题简述（含答案独立复算结论）"
  },
  "after": {
    "totalTierQuestions": 30,
    "pointCoverage": {"P1": ["题id1", "新考查的题id"]},
    "fullPoints": ["P1"],
    "partialPoints": ["P2"],
    "missingPoints": [],
    "inScopeCount": 30,
    "outOfScopeIds": [],
    "crossChapterIds": [],
    "duplicatePairs": [],
    "suspectAnswerIds": [],
    "notes": "after 复核说明：如何独立复算验证了新题答案、覆盖了哪些要点"
  },
  "repairs": [
    {"questionId": "...", "tier": "basic|improve|challenge|mini", "kind": "replace-out-of-scope|replace-cross-chapter|replace-missing-point|fix-answer|dedupe", "reason": "原因", "oldSummary": "旧题干摘要", "newSummary": "新题干摘要"}
  ]
}
```
### 统计口径定义（严格执行，方便主控汇总）
- 审计单位 = 三档固定题（CS 30 题/节点，英语 12 题/节点）；`mini` 也要检查并在 notes/repairs 记录（如 mini 本身考了某要点可辅助说明，但 `pointCoverage` 和覆盖率只按三档题统计，`totalTierQuestions` 为 30 或 12）。
- `fullPoints`：至少 1 道三档题**直接考查该要点的判别、计算或应用**（只在选项里出现一个名词不算 full）。
- `partialPoints`：涉及该要点但考查不完整（如只在干扰项出现、只考概念边缘，或需多要点综合却仅含混带一句）；须符合 `partialCriterion`。
- `missingPoints`：三档题完全没有考查。
- 一个三档题可覆盖多个要点（只要题干+正确选项确实同时考查）。
- `inScopeCount`：三档题中属于本节点知识卡范围内且未被判为重复近似题的题目数（0—totalTierQuestions）。
- `outOfScopeIds`：超出本节点知识卡及本科目考纲范围的知识超纲题；`crossChapterIds`：明显属于本科目其它模块主题而本知识卡没教的串章题（去重后统计，若一题既超纲又串章可两边都列并在 notes 说明，主控会按题号并集计数）。
- `after` 目标：`missingPoints` 为空（对确实已讲授但非核心的边角要点若未全补齐，说明理由）、`outOfScopeIds`/`crossChapterIds`/`duplicatePairs`/`suspectAnswerIds` 为空数组，`inScopeCount` = totalTierQuestions。

## 改题通用规则（CS 与英语都必须遵守）
1. **档位题数严格不变**：CS 每档 10 题、英语每档 4 题，`mini` 仍 1 道。**所有题目的 `id` 保持不变**（在原题位置改题干/选项/答案/解析），不得新增或删除数组元素、不得复制别的题号造成重复。`topic` 由构建器设为模块 `title`（英语 JSON 里 `topic` 必须与 `node.title` 完全一致，不得带 `W1 · ` 等前缀）。
2. **改选项时优先保持原 `answer` 索引不变**：重写 `q` 和 `options` 时，把正确选项放在该题原来的 `answer` 位置（0—3），这样答案分布天然不被破坏，也不容易把 `answer` 改错。如果确实移动了正确选项，必须同步把 `answer` 改成正确选项的新下标并反复核对 `options[answer]` 就是解析推出的结果。
3. 每题 4 个互不相同的非空选项字符串，**选项文本不要带 `A.`、`B)` 等前缀**；干扰项要有区分度、不能一看就荒谬或正确，正确答案必须唯一无歧义。
4. `explain` 写清步骤与排除理由（不要只写「选 A」），计算题（子网、哈夫曼 WPL、MST/最短路径、拓扑/关键路径、SQL 结果集、范式判定、并发调度、复杂度、BST/平衡树旋转等）**必须自己用纸面/脚本独立复算两遍**，解析中给出可复核的计算过程。
5. **题源诚实（红线）**：
   - 新编题绝不写 408/04735 年份真题格式（如 `2023年408真题第5题`）、绝不冒充牛客原题。
   - 真题本身保留时保留原真实 `source`；若把某道真题槽位改成了自编题，必须同时把该题的 `source` 改为下面对应的自编标签，并把 `syllabusId` 改为合法值。
6. CS 自编题 source 与 syllabusId 硬规则（测试 `subjects.test.ts` 会卡）：
   - 提升关自编 `source` 只能用 `'本节点知识卡·过渡题（自编）'`（或 `'牛客网专项练习·…'` 仅限真实牛客题）。
   - 挑战关自编 `source` 只能用 `'本节点知识卡·综合应用题（自编）'`；`syllabusId`：network 模块 ≥11 必须有值且属于 `src/data/syllabus.ts` 中 `SYLLABUS.network` 的 id（`net-01`…`net-25`），network 模块 <11 若填了 `syllabusId` 则必须是 `SYLLABUS.network` id 或 `net-w1-xx`；ds/db 所有自编挑战题必须填 `syllabusId` 且属于 `SYLLABUS.ds`（`ds-01`…）或 `SYLLABUS.db`（`db-01`…）中的 id（且最好与题目真实考点对应）。
   - 基础关自编建议用 `'本节点知识卡·教材同步补写（教材第<真实章>章<真实节号>节）'`（若你拿不准真实章号，保留原 basic 槽位的 `source` 不改，或改为 `'本节点知识卡·教材同步补写'`——不要编造教材章节号）。
   - 若同一模块内 `improve` 与 `challenge` 题干+选项高度雷同会被测试抓（challenge 不得与 improve 重复），新编题干要与本模块其它档位区分开角度。

## 英语题库专属硬规则（在 JSON 文件中改，`english-modules.test.ts` 与生成脚本严格校验）
- 每个节点 JSON 文件含 5 个节点对象，字段：`id`(1—60)、`no`('01'—'60')、`title`、`topic`（=title）、`syllabusId`、`mini`、`basic`、`improve`、`challenge`（后三档为 4 题数组）。
- 题对象保留原 `id`、`topic`、`syllabusId`（必须等于所在节点的 `syllabusId`）、`source`（固定为：`mini` = `本节点知识卡·读后小练（自编，非官方真题）`；basic/improve/challenge 以 JSON 里现有 `source` 值原样保留，不要改 source 字符串，它含「非官方真题」字样且生成器逐字比对）。
- `explain` 中文汉字数 **≥ 28**（建议 40—90 字）且必须包含 `①`、`→`、`先` 或 `步骤` 之一（建议统一用 `①…②…③…` 分步写法）。
- **每档 4 题 `answer` 必须恰好为 0、1、2、3 各一次**（用「保持每题原 `answer` 下标不变」的方法最容易保证！改完后用 Python 断言每档 `[q['answer'] for q in tier]` 排序后等于 `[0,1,2,3]`）。
- 若题有 `passage` 则必须同时有非空 `passageLabel` 且 `passage` 长度 ≥ 20 字；同一档内同一个 `passageLabel` 的 `passage` 必须完全相同（没有把握改篇章，就少动带 `passage` 的题，只修确实错的答案/解析）。
- 题干全局去重：780 题（含 mini）之间题干不能重复（带 `passage` 的按 `题干+passage` 去重），且不带 passage 的题干不能与 `src/data/english-bank` 模拟卷客观题（`src/data/english.ts` 里的 `ENGLISH_QUESTIONS`）重复。新题题干尽量嵌入该题专属词汇/例句/情境以免撞车。
- 全 JSON 文本（含题干、选项、解析）严禁出现 `真题改编`，严禁出现前面不带「非」字的 `官方真题`。
- 完形、翻译、写作类（所属方法模块 `moduleId` 为 6 或 7 的节点）只能出四选一客观题，题干不得出现 `写一篇`、`Write an essay`、`不少于 120 词` 等主观题字样。
- 改完后必须运行 `node scripts/build-english-modules.mjs --check-file <你改的json路径>`（该命令只校验单文件、不写仓库其它文件，可安全并行运行），确认退出码 0。跨文件的题干撞车自检可用 Python 与 `docs/coverage-audit/snapshot-before/english.json` 及其它 JSON 对照。
