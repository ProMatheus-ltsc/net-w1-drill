# 三科节点扩展数据文件规范（给并行编写 Agent）

## 目标
把 `cs-degree-drill` 三科预习节点细分为约 60 个（计网 18、数据结构 22、数据库 20），使每个节点覆盖教材 1—2 个小节，梯度平缓，适合约 60 天备考节奏。

## 数据格式
- 使用 `src/data/module-builder.ts` 的 `buildModule` 与 `SimpleModuleInput`。
- 每个文件导出：
```ts
import { buildModule, type SimpleModuleInput } from './module-builder';

const inputs: SimpleModuleInput[] = [
  {
    id: 1,
    no: '01',
    title: '...',
    preview: 'basic', // 仅第 1 个总述节点可用 'full'，其余用 'basic'
    sub: '...',
    minutes: '8 分钟',
    source: '教材第X章X.X节',
    content: '<ul><li><b>...</b>：...</li>...</ul>',
    tip: '...',
    mini: { id: 'dsm1', topic: '...', q: '...', options: ['...','...','...','...'], answer: 0, source: '教材第X章', explain: '...' },
    basic: [ ['ds1b01', '题干', ['选项A','选项B','选项C','选项D'], 0, '本节点知识卡·教材同步补写', '解析', 'ds-25'], ...10条 ],
    improve: [ ['ds1i01', ...], ...10条 ],
    challenge: [ ['ds1c01', ...], ...10条 ],
  },
];
export const DS_EXPAND_A = inputs.map(buildModule);
```
- 题目三元组/数组字段顺序：`[id, 题干, 四个选项, 正确答案下标(0-3), 来源, 解析, syllabusId?]`。
- `mini` 必须包含 id、topic、q、options(4)、answer、source、explain；`topic` 与 `title` 一致。

## 每题硬约束
- 每个节点必须正好：basic 10 题、improve 10 题、challenge 10 题，共 30 题；每题 4 个选项，答案分布尽量均衡，解析明确。
- 题目范围必须落在该节点知识卡和指定教材小节内，不考后续节点内容，不出偏题怪题。
- 来源字段严格使用：
  - basic：`本节点知识卡·教材同步补写`（若复用原题库中的真题来源，可保留原来源）
  - improve：`本节点知识卡·过渡题（自编）`（或复用原 `牛客网专项练习·...`）
  - challenge：`本节点知识卡·综合应用题（自编）`，并且必须带第 7 项 `syllabusId`（从该节点指定的官方考纲 id 中选）；如复用原 408/04735 真题，可保留原来源和原 syllabusId。
- syllabusId 只能使用该节点表中列出的官方考纲 id（如 `ds-25`、`db-12`、`net-09`）。
- 知识卡 `content` 用 HTML：`<ul><li><b>要点</b>：通俗解释（可配生活类比）</li>...</ul>`，4—6 条；可加入内联 `<svg>` 小示意图（如二叉树、三栏表、分层图），但不要引用外部图片。HTML 内不要出现未转义的双引号冲突。
- 所有题目 ID 必须使用分配的前缀：`<prefix>b01..b10`、`<prefix>i01..i10`、`<prefix>c01..c10`；`mini.id` 使用 `<prefix>m`。
- 文件必须能通过 TypeScript 编译（不要用全角引号包代码字符串导致语法错误；文本内引号用中文引号“”）。

## 内容质量
- 基础关：概念、术语、简单判断、直接计算，题干短。
- 提升关：概念辨析、两步推理、小例子、易错点对比。
- 挑战关：综合应用/小计算/多知识点结合，但不要超出本节点范围。
- 尽量避免与旧题完全重复；可读取旧题库复用合适题目，但需按新节点范围筛选并改用新 ID。
- 必须检查答案与解析一致，数值计算要自己复算一遍。
