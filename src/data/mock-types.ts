import type { MockEssayQuestion } from './mock-essay';

/** 三科专业课限时模考专用类型（与专项训练三档题库完全隔离）。 */
export type MockSubjectId = 'network' | 'ds' | 'db';
export type MockPaperId = 'network-mock' | 'ds-mock' | 'db-mock';

export type MockQuestionKind = 'single' | 'multi' | 'judge' | 'fill' | 'concept';
export type MockItemKind = MockQuestionKind | 'essay';

/**
 * 题库池题目（未抽题前的原始形态）。
 * - single / multi：必须提供 4 个 options；answer 分别为下标 number / 排序下标数组 number[]（多选至少 2 个正确项，不设置全选答案）。
 * - judge：answer 为 0（正确）或 1（错误），options 可省略（引擎补 ['正确', '错误']）。
 * - fill：acceptedAnswers 非空，列出等价可接受写法（引擎另做大小写、首尾/内部空格、全半角与标点归一及纯数值/简单算式等价）。
 * - concept：概念默写 / 名词解释 / 要点默写，referencePoints 给 3—5 个得分关键词，referenceAnswer 可给完整参考表述。
 */
export type MockPoolItem = {
  id: string;
  subjectId: MockSubjectId;
  moduleId: number;
  /** 所属模块标题（必须与 subjects.ts 对应模块 title 完全一致，便于专题统计映射） */
  topic: string;
  kind: MockQuestionKind;
  stem: string;
  options?: string[];
  answer?: number | number[];
  acceptedAnswers?: string[];
  referencePoints?: string[];
  referenceAnswer?: string;
  points?: number;
  explain: string;
  source: string;
};

export const MOCK_BLUEPRINT = {
  fullScore: 100,
  minutes: 60,
  passScore: 80,
  autoReferenceScore: 30,
  sections: [
    { kind: 'single' as const, label: '单项选择题', count: 10, points: 1, rule: '每题 4 个选项，只有 1 个最符合题意；选对得满分，选错或未选不得分。' },
    { kind: 'multi' as const, label: '多项选择题', count: 10, points: 2, rule: '每题 2—3 个正确项；全部选对得满分，漏选、错选或未选均不得分。' },
    { kind: 'judge' as const, label: '判断题', count: 10, points: 1, rule: '判断表述是否正确，选对得满分，选错或未选不得分。' },
    { kind: 'fill' as const, label: '填空题', count: 10, points: 1, rule: '写出准确术语、数值或 SQL/关键字；自动忽略大小写、首尾空格与常见中英文标点差异，数值支持等价写法。' },
    { kind: 'concept' as const, label: '概念默写', count: 2, points: 5, rule: '默写核心概念、步骤或公式要点；交卷后按关键词自评核对，登录提交后由 AI 老师按参考要点批改。' },
    { kind: 'essay' as const, label: '综合应用题', count: 2, points: 20, rule: '分小问综合推演，每题 20 分；交卷后对照参考答案与评分点，登录提交后由 AI 老师按评分点批改。' },
  ],
  autoMax: 50, // 10*1 + 10*2 + 10*1 + 10*1 = 50
  manualMax: 50, // 2*5 + 2*20 = 50
} as const;

export const MOCK_KIND_META: Record<MockItemKind, { label: string; rule: string }> = {
  single: { label: '单选题', rule: MOCK_BLUEPRINT.sections[0].rule },
  multi: { label: '多选题', rule: MOCK_BLUEPRINT.sections[1].rule },
  judge: { label: '判断题', rule: MOCK_BLUEPRINT.sections[2].rule },
  fill: { label: '填空题', rule: MOCK_BLUEPRINT.sections[3].rule },
  concept: { label: '概念默写', rule: MOCK_BLUEPRINT.sections[4].rule },
  essay: { label: '综合应用题', rule: MOCK_BLUEPRINT.sections[5].rule },
};

/** 已抽入本卷的题目快照（选项顺序与正确索引已完成映射，可独立复现与判分）。 */
export type MockPaperItem = {
  /** 本卷内唯一题目 id：单选/多选/判断/填空/概念默写用 pool item.id；综合应用题用 essay.id */
  id: string;
  moduleId: number;
  topic: string;
  kind: MockItemKind;
  points: number;
  /** 概念/选择/判断/填空为纯文本；essay 为可信 HTML（用 RichHtml 渲染） */
  stem: string;
  title?: string;
  options?: string[];
  /** 单选/判断长度 1；多选长度 ≥2；其余题型无此字段 */
  correctIndices?: number[];
  acceptedAnswers?: string[];
  referencePoints?: string[];
  /** essay 的 HTML 参考答案或 concept 的完整参考表述 */
  referenceAnswer?: string;
  subQuestions?: string[];
  scoringPoints?: { point: string; score: number }[];
  explain: string;
  source: string;
  note?: string;
};

/** 一次抽题的完整不可变卷面快照：开始后作答、交卷判分、历史回顾都只读本快照，绝不重新抽题。 */
export type MockPaperSnapshot = {
  schema: 1;
  /** 每次抽题唯一 id（用于本地与 D1 历史合并去重） */
  id: string;
  paperId: MockPaperId;
  subjectId: MockSubjectId;
  createdAt: string;
  minutes: number;
  fullScore: number;
  passScore: number;
  autoMax: number;
  autoReferenceScore: number;
  manualMax: number;
  items: MockPaperItem[];
};

/** 作答值：单选/判断为数字下标或 null；多选为数字数组；填空/概念/综合题为字符串。 */
export type MockAnswerValue = number | number[] | string | null;
export type MockAnswersMap = Record<string, MockAnswerValue>;

/** AI 批改回写后缓存在本地记录上的整卷批改信息。 */
export type LocalMockGradingCache = {
  status: 'pending' | 'graded';
  total: number | null;
  manualScore: number | null;
  manualMax: number;
  summary?: string;
  items?: Array<{ questionId: string; score: number; max: number; comment: string; hitPoints?: string[]; missedPoints?: string[] }>;
};

export type LocalMockRecord = {
  id: string;
  paperId: MockPaperId;
  snapshot: MockPaperSnapshot;
  answers: MockAnswersMap;
  autoScore: number;
  autoMax: number;
  autoCorrect: number;
  autoTotal: number;
  /** 自动判分题中答错/漏答的快照 item.id 列表 */
  wrongIds: string[];
  seconds: number;
  startedAt: number;
  submittedAt: number;
  /** 后端 mock_submissions 记录 id（登录提交成功后回填） */
  submissionId?: string;
  /** 概念默写自评分（未 AI 批改时自评参考，不计入正式 AI 整卷总分） */
  conceptSelfScores?: Record<string, number>;
  grading?: LocalMockGradingCache;
};

/** 模考错题本（独立于专项错题 state.wrong，避免多选/填空混进单选错题练习）。key = pool item.id */
export type MockWrongEntry = {
  poolId: string;
  count: number;
  streak: number;
  last: number;
};
export type MockWrongMap = Record<string, MockWrongEntry>;

/** 题库文件导出形状（每个科目的池文件导出一个 pool 数组与 extra essays 数组）。 */
export type ExtraEssayList = MockEssayQuestion[];
