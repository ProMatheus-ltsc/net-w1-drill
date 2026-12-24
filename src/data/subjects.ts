import { ALL_QUESTIONS as NET_ALL_QUESTIONS, MOCK as NET_MOCK, MODULES as NET_MODULES, LEVELS, TIER_ORDER, passLine, type Module, type PreviewMode } from './course';
import { DS_ALL_QUESTIONS, DS_MOCK, DS_MODULES } from './ds-course';
import { DB_ALL_QUESTIONS, DB_MOCK, DB_MODULES } from './db-course';
import { W2_ALL_QUESTIONS, W2_MOCK, W2_MODULES } from './network-w2';
import type { Question, TierId } from './types';

export { LEVELS, TIER_ORDER, passLine };
export type { Module, PreviewMode, Question, TierId };

export type SubjectId = 'network' | 'networkW2' | 'ds' | 'db';

export type SubjectMock = {
  id: string;
  name: string;
  pass: number;
  minutes: number;
  questions: Question[];
};

export type Subject = {
  id: SubjectId;
  /** exam：学位考试/自考科目（25 个官方考纲点）；week：课次专项（如计网 W2，25 个知识卡知识点） */
  kind: 'exam' | 'week';
  short: string;
  name: string;
  english: string;
  desc: string;
  textbook: string;
  modules: Module[];
  allQuestions: Record<string, Question>;
  mock: SubjectMock;
  sourceNote: string;
};

export const SUBJECT_ORDER: SubjectId[] = ['network', 'networkW2', 'ds', 'db'];

export const SUBJECTS: Record<SubjectId, Subject> = {
  network: {
    id: 'network',
    kind: 'exam',
    short: '计网',
    name: '计算机网络技术',
    english: 'Computer Networks',
    desc: '网络体系与物理层、数据链路层、网络层路由、传输层、应用层与安全排障',
    textbook: '《计算机网络技术》（刘五苟，东北师范大学出版社）',
    modules: NET_MODULES,
    allQuestions: NET_ALL_QUESTIONS,
    mock: NET_MOCK,
    sourceNote:
      '知识卡依据《计算机网络技术》（刘五苟，东北师范大学出版社）第 1—9 章及 25 个考纲考点整理；5 个知识点模块均含三档练习，核心题库 150 题 + 23 个原缺口考点补齐题 69 题；挑战关以近十年 408 真题为主（含少量 2009—2016 早年真题），模块 1 因卡内 408 真题不足，保留 8 道牛客网真题·难题；每题标明出处，自编综合应用题已如实标注，不是程序随机生成，也不冒充官方真题。',
  },
  ds: {
    id: 'ds',
    kind: 'exam',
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
    kind: 'exam',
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
  networkW2: {
    id: 'networkW2',
    kind: 'week',
    short: '计网W2',
    name: '计算机网络技术 · W2 专项',
    english: 'Computer Networks · W2',
    desc: 'W2 五张知识卡：数据通信与性能指标、传输介质与复用、数据交换、网络互联设备与层次、以太网 CSMA/CD 与 VLAN',
    textbook: '《计算机网络技术》（刘五苟，东北师范大学出版社）',
    modules: W2_MODULES,
    allQuestions: W2_ALL_QUESTIONS,
    mock: W2_MOCK,
    sourceNote:
      '知识卡依据 2027-01-02《计算机网络技术 · W2 课前学习讲义》5 张知识卡整理；5 个知识点模块 × 3 档 × 10 题 = 150 题 + 20 题限时模考。基础关为知识卡教材同步题；提升关为知识卡过渡题与牛客网专项练习题；挑战关含 408 真题 28 道（2017—2026 年 15 道 + 2014—2016 年备用年份 13 道；其中 19 道为新题、9 道与计网 W1 题库同题复用）+ 知识卡综合应用题（自编）22 道（408 真题不足的考点如实标注）。每题标明出处，自编题如实标注，不冒充真题。',
  },
};

export function getSubject(id: SubjectId): Subject {
  return SUBJECTS[id];
}

export function subjectOf(id: string): Subject {
  return SUBJECTS[id as SubjectId] ?? SUBJECTS.network;
}