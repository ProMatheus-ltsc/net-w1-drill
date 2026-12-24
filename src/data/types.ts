export type Question = {
  id: string;
  topic: string;
  q: string;
  options: string[];
  answer: number;
  source: string;
  explain: string;
  /** 所属官方考纲考点（用于校验 25 个考点均进入知识点模块与三档练习）；W2 专项为 networkW2-01..25 知识卡知识点 */
  syllabusId?: string;
  /** 原题依赖原卷题图（本站未附原图，仅 408 真题等） */
  figure?: boolean;
};

export type TierId = 'basic' | 'improve' | 'challenge';

export type RawQuestion = [
  id: string,
  q: string,
  options: string[],
  answer: number,
  source: string,
  explain: string,
  syllabusId?: string,
];