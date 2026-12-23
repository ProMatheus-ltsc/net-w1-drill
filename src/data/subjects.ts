import { ALL_QUESTIONS as NET_ALL_QUESTIONS, MOCK as NET_MOCK, MODULES as NET_MODULES, LEVELS, TIER_ORDER, type Module, type PreviewMode } from './course';
import { DS_ALL_QUESTIONS, DS_MOCK, DS_MODULES } from './ds-course';
import { DB_ALL_QUESTIONS, DB_MOCK, DB_MODULES } from './db-course';
import type { Question, TierId } from './types';

export { LEVELS, TIER_ORDER };
export type { Module, PreviewMode, Question, TierId };

export type SubjectId = 'network' | 'ds' | 'db';

export type SubjectMock = {
  id: string;
  name: string;
  pass: number;
  minutes: number;
  questions: Question[];
};

export type Subject = {
  id: SubjectId;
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

export const SUBJECT_ORDER: SubjectId[] = ['network', 'ds', 'db'];

export const SUBJECTS: Record<SubjectId, Subject> = {
  network: {
    id: 'network',
    short: '计网',
    name: '计算机网络技术',
    english: 'Computer Networks',
    desc: '网络概念与协议、分类拓扑、性能计算、OSI/TCP-IP、封装与设备归层',
    textbook: '《计算机网络技术》（刘五苟，东北师范大学出版社）',
    modules: NET_MODULES,
    allQuestions: NET_ALL_QUESTIONS,
    mock: NET_MOCK,
    sourceNote:
      '知识卡依据《计算机网络技术》（刘五苟，东北师范大学出版社）第 1 章、第 3 章整理；5 个知识点 × 3 档 × 10 题 = 150 道固定题，以公开《计算机网络试题库》与教材章节概念、习题为来源，每题标明出处；不是程序随机生成，也不是官方真题。',
  },
  ds: {
    id: 'ds',
    short: '数据结构',
    name: '数据结构',
    english: 'Data Structures',
    desc: '复杂度与线性表、栈队列与串、树与二叉树、图、查找与排序',
    textbook: '《数据结构（C 语言版）》（严蔚敏、吴伟民，清华大学出版社）',
    modules: DS_MODULES,
    allQuestions: DS_ALL_QUESTIONS,
    mock: DS_MOCK,
    sourceNote:
      '知识卡依据《数据结构（C 语言版）》第 1—10 章及配套《数据结构题集》整理；5 个知识点 × 3 档 × 10 题 = 150 道固定题，按教材章节概念、性质与典型习题人工编写，每题标明章节来源；不是程序随机生成，也不是官方真题。',
  },
  db: {
    id: 'db',
    short: '数据库',
    name: '数据库原理',
    english: 'Database Systems',
    desc: '数据库系统与数据模型、关系代数与 SQL、视图与完整性、规范化理论、事务与数据库设计',
    textbook: '《数据库原理（第四版）》（张红娟、傅婷婷，西安电子科技大学出版社）',
    modules: DB_MODULES,
    allQuestions: DB_ALL_QUESTIONS,
    mock: DB_MOCK,
    sourceNote:
      '知识卡依据《数据库原理（第四版）》第 1—9 章整理；5 个知识点 × 3 档 × 10 题 = 150 道固定题，按教材章节概念、例题与 04735 公开试题人工整理，每题标明出处；不是程序随机生成，也不是官方真题。',
  },
};

export function getSubject(id: SubjectId): Subject {
  return SUBJECTS[id];
}

export function subjectOf(id: string): Subject {
  return SUBJECTS[id as SubjectId] ?? SUBJECTS.network;
}