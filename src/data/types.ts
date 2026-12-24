export type Question = {
  id: string;
  topic: string;
  q: string;
  options: string[];
  answer: number;
  source: string;
  explain: string;
  /** 所属官方考纲考点（用于校验 25 个考点均进入知识点模块与三档练习） */
  syllabusId?: string;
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