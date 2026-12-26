export type Question = {
  id: string;
  topic: string;
  q: string;
  options: string[];
  answer: number;
  source: string;
  explain: string;
  /** 所属考点编号（官方考纲点用于校验 25 个考点均已并入知识点模块与三档练习；计网 W2 模块 06—10 为题源登记的 net-w2-01..25 知识卡知识点） */
  syllabusId?: string;
  /** 原题依赖原卷题图（本站未附原图，仅 408 真题等） */
  figure?: boolean;
  /** 长材料（阅读理解文章 / 完形填空全文），显示在题干上方 */
  passage?: string;
  /** 材料标签，如 Passage 1 / 完形填空 */
  passageLabel?: string;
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