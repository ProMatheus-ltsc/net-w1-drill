import { ALL_QUESTIONS as NET_ALL_QUESTIONS, MOCK as NET_MOCK, MODULES as NET_MODULES, LEVELS, TIER_ORDER, passLine, type Module, type PreviewMode } from './course';
import { DS_ALL_QUESTIONS, DS_MOCK, DS_MODULES } from './ds-course';
import { DB_ALL_QUESTIONS, DB_MOCK, DB_MODULES } from './db-course';
import { W2_ALL_QUESTIONS, W2_MODULES } from './network-w2';
import { ENGLISH_ALL_QUESTIONS, ENGLISH_PAPER, ENGLISH_QUESTIONS, type EnglishPaper } from './english';
import { EN_ALL_QUESTIONS, EN_METHOD_CARDS, EN_NODES } from './english-modules';
import type { Question, TierId } from './types';

export { LEVELS, TIER_ORDER, passLine };
export type { Module, PreviewMode, Question, TierId };
export { EN_METHOD_CARDS, EN_NODES };

export type SubjectId = 'network' | 'ds' | 'db' | 'english';
export type SubjectKind = 'tiers' | 'paper';

export type SubjectMock = {
  id: string;
  name: string;
  pass: number;
  minutes: number;
  questions: Question[];
};

export type Subject = {
  id: SubjectId;
  /** tiers：知识点模块 + 三档练习（四科均含）；paper 字段仅标记另有整卷限时模考（学位英语） */
  kind: SubjectKind;
  short: string;
  name: string;
  english: string;
  desc: string;
  textbook: string;
  modules: Module[];
  allQuestions: Record<string, Question>;
  mock: SubjectMock;
  sourceNote: string;
  /** 整卷型科目（学位英语）的试卷结构与线下主观题说明 */
  paper?: EnglishPaper;
};

/** 三科专业课（官方 25 考纲点 + 三档练习）；学位英语同样为「知识点 + 三档练习」，另保留整卷限时模考 */
export type TierSubjectId = 'network' | 'ds' | 'db';
export const TIER_SUBJECTS: TierSubjectId[] = ['network', 'ds', 'db'];
export const SUBJECT_ORDER: SubjectId[] = ['network', 'ds', 'db', 'english'];

export const SUBJECTS: Record<SubjectId, Subject> = {
  network: {
    id: 'network',
    kind: 'tiers',
    short: '计网',
    name: '计算机网络技术',
    english: 'Computer Networks',
    desc: '网络体系与物理层、数据链路层、网络层路由、传输层、应用层与安全排障；模块 06—10 为 W2 知识点（数据通信与性能指标、传输介质与复用、数据交换、网络互联设备与层次、以太网/CSMA/CD/VLAN）',
    textbook: '《计算机网络技术》（刘五苟，东北师范大学出版社）',
    modules: [...NET_MODULES, ...W2_MODULES],
    allQuestions: { ...NET_ALL_QUESTIONS, ...W2_ALL_QUESTIONS },
    mock: NET_MOCK,
    sourceNote:
      '知识卡依据《计算机网络技术》（刘五苟，东北师范大学出版社）第 1—9 章及 25 个考纲考点整理；模块 01—05 均含三档练习，核心题库 150 题 + 23 个原缺口考点补齐题 69 题；挑战关以近十年 408 真题为主（含少量 2009—2016 早年真题），模块 1 因卡内 408 真题不足，保留 8 道牛客网真题·难题；模块 06—10 为 W2 课前讲义五张知识卡（数据通信与性能指标、传输介质与复用、数据交换、网络互联设备与层次、以太网/CSMA/CD/VLAN），每模块 3 档 × 10 题 = 150 题（基础 50 题为知识卡教材同步补写；提升 50 题为知识卡过渡题与牛客网专项练习题；挑战 50 题为教材范围内 408 真题 12 道（教材未涉及的 408 题已剔除）+ 知识卡综合应用题自编 38 道）；每题标明出处，自编综合应用题已如实标注，不是程序随机生成，也不冒充官方真题。',
  },
  ds: {
    id: 'ds',
    kind: 'tiers',
    short: '数据结构',
    name: '数据结构',
    english: 'Data Structures',
    desc: '复杂度与线性表、栈队列与串、树与二叉树、图、查找与排序',
    textbook: '《数据结构（C 语言版）》（严蔚敏、吴伟民，清华大学出版社）',
    modules: DS_MODULES,
    allQuestions: DS_ALL_QUESTIONS,
    mock: DS_MOCK,
    sourceNote:
      '知识卡依据《数据结构（C 语言版）》第 1—10 章及配套《数据结构题集》整理；25 个考纲考点已全部并入 5 个知识点模块，核心题库 150 题 + 4 个原缺口考点补齐题 12 题；挑战关选自 408 真题（含少量 2009—2016 早年备用年份题）；每题标明出处，不是程序随机生成，也不冒充官方真题。',
  },
  db: {
    id: 'db',
    kind: 'tiers',
    short: '数据库',
    name: '数据库原理',
    english: 'Database Systems',
    desc: '数据库系统与数据模型、关系代数与 SQL、视图与完整性、规范化理论、事务与数据库设计',
    textbook: '《数据库原理（第四版）》（张红娟、傅婷婷，西安电子科技大学出版社）',
    modules: DB_MODULES,
    allQuestions: DB_ALL_QUESTIONS,
    mock: DB_MOCK,
    sourceNote:
      '知识卡依据《数据库原理（第四版）》第 1—9 章整理；25 个考纲考点已全部并入 5 个知识点模块，核心题库 150 题 + 原缺口考点补齐题 3 题；挑战关选自自考 04735 真题，模块 2 因卡内真题不足，保留 1 道早年真题与 3 道牛客网真题·难题；每题标明出处，不是程序随机生成，也不冒充官方真题。',
  },
  english: {
    id: 'english',
    kind: 'tiers',
    short: '学位英语',
    name: '学位英语',
    english: 'Degree English',
    desc: '7 大方法模块（词汇与搭配 → 语法基石 → 从句与句式 → 完形 → 阅读 → 翻译 → 写作与策略）拆成 60 个单点知识点，按最近发展区 1→60 阶梯排列，每日 1 点打卡：每节点 1 张精炼单点卡 + 基础/提升/挑战三档固定小练（每档 4 题，答对 3 题过关，逐档解锁）；另保留模拟卷（二）整卷限时模考 100 分 / 120 分钟（50 客观 + 7 主观，主观题 AI 批改）',
    textbook: '《成人高等教育本科生学士学位英语水平考试大纲（非英语专业）第二版》',
    modules: EN_NODES,
    allQuestions: { ...EN_ALL_QUESTIONS, ...ENGLISH_ALL_QUESTIONS },
    mock: {
      id: 'mock',
      name: '模拟卷（二）客观题限时模考',
      pass: ENGLISH_PAPER.pass,
      minutes: ENGLISH_PAPER.minutes,
      questions: ENGLISH_QUESTIONS,
    },
    paper: ENGLISH_PAPER,
    sourceNote:
      '《学位英语全真模拟卷（二）》为自编模拟卷（非西北大学官方真题），题型按学位办确认结构（2026-11-08 用户提供）整理，难度参考 CET-4；整卷 100 分、标准考试时间 120 分钟：50 道客观题（满分 40 分）每题附解析并如实标注来源；Part IV 汉译英、Part V 英译汉、Part VI 短文写作共 7 道主观题（60 分）只在整卷限时模考中在线作答，交卷后由 AI 老师按答案与解析的给分点批改，得分与点评在「限时模考」页回显。单点知识点与三档小练：把 7 大方法模块（EN_METHOD_CARDS，方法总览）拆成 60 个只讲一个可操作小方法的节点（1→60 按最近发展区阶梯排列，前一节点三档全过才解锁下一节点），每节点 1 张精炼单点知识卡 + 1 道读后小练 + 基础/提升/挑战三档固定小练（每档 4 题，答对 3 题过关，逐档解锁）= 60×13 = 780 题；考纲 28 个考点（en-02…en-29）全部唯一归属到节点，全部为自编模拟题（非官方真题），每题标注考点与来源；翻译、写作考点也以四选一客观题形式练习；小练不重复使用、不复用模拟卷（二）的题目。每日打卡：每天 1 个新节点（按 1→60 推进），当日节点三档全过即自动记为当日已打卡，另设 1 个可选的「回看昨天 / 错题重练」。',
  },
};

export function getSubject(id: SubjectId): Subject {
  return SUBJECTS[id];
}

export function subjectOf(id: string): Subject {
  return SUBJECTS[id as SubjectId] ?? SUBJECTS.network;
}