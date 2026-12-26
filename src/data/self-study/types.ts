/** 自学版知识卡（自习精讲）数据结构 */
export type StudyExample = {
  /** 例题题干 */
  q: string;
  /** 可跟做的完整步骤 */
  steps: string[];
  /** 最终结论/答案 */
  answer: string;
};

export type StudySection = {
  heading: string;
  /** 250—450 字以上大白话详细讲解 HTML（可用 <p>/<ul>/<table>，不要用 <h1>/<h2>） */
  detail: string;
  /** 该小节的例题（每节点至少 3 道不同小节例题，整个 sections 中 example 总数 >= 3） */
  example?: StudyExample;
};

export type StudyPitfall = {
  /** 易混点/误区 */
  mistake: string;
  /** 正解 */
  correct: string;
};

export type StudyCheck = {
  q: string;
  a: string;
};

export type SelfStudyEntry = {
  /** `${subjectId}:${moduleId}` */
  key: string;
  subject: 'network' | 'ds' | 'db';
  moduleId: number;
  title: string;
  /** 对应教材章节，如「教材第1章1.1—1.4节」 */
  textbook: string;
  /** 学什么、为什么重要、对应教材第几章第几节（HTML 或纯文本） */
  overview: string;
  /** 4—6 步自学路径（先读教材哪节 → 看本站哪节推导 → 做哪道例题 → 刷哪档题） */
  studySteps: string[];
  /** 4—6 个讲解小节，例题总数 >= 3 */
  sections: StudySection[];
  /** 可选：内联 SVG 小示意图（<svg viewBox="...">...</svg>，不要引用外部图片） */
  svg?: string;
  /** 必背结论、口诀 */
  keyPoints: string[];
  /** 公式速记（无公式可用要点短句） */
  formulaBox: string[];
  /** 3—5 个易混点/误区与正解 */
  pitfalls: StudyPitfall[];
  /** 3—5 个自测问答 */
  selfCheck: StudyCheck[];
};
