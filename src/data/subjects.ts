import { ALL_QUESTIONS as NET_ALL_QUESTIONS, MOCK as NET_MOCK, MODULES as NET_MODULES, LEVELS, TIER_ORDER, passLine, type Module, type PreviewMode } from './course';
import { DS_ALL_QUESTIONS, DS_MOCK, DS_MODULES } from './ds-course';
import { DB_ALL_QUESTIONS, DB_MOCK, DB_MODULES } from './db-course';
import { W2_ALL_QUESTIONS, W2_MODULES } from './network-w2';
import { W34_ALL_QUESTIONS, W34_MODULES } from './network-w34';
import { buildMockQuestions } from './mock-build';
import { attachPrereqs, CS_PREREQS, attachEnglishPrereqs } from './prereqs';
import { applyCoveragePatches } from './coverage-patches';
import { CS_TIER_OVERRIDES } from './cs-tier-overrides';
import { formatDsModule } from './code-format';
import { MOCK_PAPER_SPECS, type MockEssayQuestion } from './mock-essay';
import { ENGLISH_ALL_QUESTIONS, ENGLISH_PAPER, ENGLISH_QUESTIONS, type EnglishPaper } from './english';
import { EN_METHOD_CARDS } from './english-modules';
import { EN_BOOST_MODULES } from './english-boost';
import { EN_BOOST_NEXT_MODULES } from './english-boost-next';
import { WEEKLY_MOCK_PAPERS } from './english-weekly-mocks';
import type { Question, TierId } from './types';

export { LEVELS, TIER_ORDER, passLine, EN_METHOD_CARDS };
export type { Module, PreviewMode, Question, TierId };

export type SubjectId = 'network' | 'ds' | 'db' | 'english';
export type SubjectKind = 'tiers' | 'paper';

export type SubjectMock = {
  id: string;
  name: string;
  /** 目标总分：三科专业课 100 分制取 80 分；学位英语客观题 40 分制取 30 分 */
  pass: number;
  minutes: number;
  /** 客观题（三科专业课 40 题×1 分；学位英语 50 题） */
  questions: Question[];
  /** 综合应用题（三科专业课 3 题×20 分）；学位英语无，主观题见 paper */
  essays?: MockEssayQuestion[];
  /** 满分（三科 100；英语客观题 40） */
  fullScore?: number;
  /** 客观题满分（三科 40；英语 40） */
  objectiveScore?: number;
  /** 综合题满分（三科 60） */
  essayScore?: number;
  /** 客观题过关线（三科 32/40；英语 30） */
  objectivePass?: number;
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

function applyTierOverrides(subject: TierSubjectId, modules: Module[]): Module[] {
  const ov = CS_TIER_OVERRIDES[subject];
  return modules.map((mod) => {
    const o = ov[String(mod.id)];
    if (!o) return mod;
    return {
      ...mod,
      levels: {
        ...mod.levels,
        improve: o.improve.map((q) => ({ ...q, topic: mod.title })),
        challenge: o.challenge.map((q) => ({ ...q, topic: mod.title })),
      },
    };
  });
}

function collectQuestions(modules: Module[]): Record<string, Question> {
  const map: Record<string, Question> = {};
  for (const mod of modules) {
    map[mod.mini.id] = mod.mini;
    for (const tier of TIER_ORDER) {
      for (const q of mod.levels[tier]) map[q.id] = q;
    }
  }
  return map;
}

const NETWORK_MODULES = applyCoveragePatches('network', attachPrereqs(applyTierOverrides('network', [...NET_MODULES, ...W2_MODULES, ...W34_MODULES]), CS_PREREQS.network));
const DS_MODULES_P = applyCoveragePatches('ds', attachPrereqs(applyTierOverrides('ds', DS_MODULES), CS_PREREQS.ds)).map(formatDsModule);
const DB_MODULES_P = applyCoveragePatches('db', attachPrereqs(applyTierOverrides('db', DB_MODULES), CS_PREREQS.db));
const EN_MODULES_P = attachEnglishPrereqs([...EN_BOOST_NEXT_MODULES, ...EN_BOOST_MODULES]);
const boostQuestionMap: Record<string, Question> = {};
for (const mod of [...EN_BOOST_NEXT_MODULES, ...EN_BOOST_MODULES]) {
  for (const q of [mod.mini, ...mod.levels.basic, ...mod.levels.improve, ...mod.levels.challenge]) {
    boostQuestionMap[q.id] = q;
  }
}
const weeklyMockObjectiveMap: Record<string, Question> = {};
for (const w of WEEKLY_MOCK_PAPERS) {
  for (const q of w.questions) weeklyMockObjectiveMap[q.id] = q;
}

export const SUBJECTS: Record<SubjectId, Subject> = {
  network: {
    id: 'network',
    kind: 'tiers',
    short: '计网',
    name: '计算机网络技术',
    english: 'Computer Networks',
    desc: '网络体系与物理层、数据链路层、网络层路由、传输层、应用层与安全排障；共 18 个知识点节点：01—05 网络概述与体系结构、06—10 数据通信与局域网、11—14 IPv4 地址/子网划分/ARP/ICMP/路由转发、15—18 传输层/应用层/网络安全与无线局域网',
    textbook: '《计算机网络技术》（刘五苟，东北师范大学出版社）',
    modules: NETWORK_MODULES,
    allQuestions: collectQuestions(NETWORK_MODULES),
    mock: {
      ...NET_MOCK,
      ...MOCK_PAPER_SPECS.network,
      questions: buildMockQuestions(NETWORK_MODULES, MOCK_PAPER_SPECS.network.objectiveCount),
      essays: MOCK_PAPER_SPECS.network.essays,
      objectivePass: 32,
    },
    sourceNote:
      '知识卡依据《计算机网络技术》（刘五苟，东北师范大学出版社）第 1—9 章及 25 个考纲考点整理；共 18 个知识点节点（模块 01—05 网络基础与体系结构、06—10 数据通信与局域网、11—14 网络层地址与路由、15—18 传输/应用层/安全与无线），每节点 3 档 × 10 题 = 540 题；基础关保持教材同步题，挑战关优先装配 408 历年选择题（教材/知识卡范围内），不足用牛客网真题难题、再不足用如实标注的知识卡综合应用题（自编）兜底，提升关优先牛客网专项练习真题、不足用如实标注的过渡题（自编）兜底；每题标明出处，不冒充官方真题。限时模考采用专用题库池每次随机抽题（含单选、多选、判断、填空、概念默写与综合应用题），满分 100 分、60 分钟、目标 80 分，具体题型分值与判分规则见限时模考页。',
  },
  ds: {
    id: 'ds',
    kind: 'tiers',
    short: '数据结构',
    name: '数据结构',
    english: 'Data Structures',
    desc: '共 22 个知识点节点（按教材章节与自学三档练习编排）：复杂度、顺序表、单链表、循环/双向链表、栈与递归、队列、串与模式匹配、数组矩阵与广义表、树与二叉树基础、遍历与线索二叉树、树/森林与哈夫曼树、BST 与 AVL、B 树与 B+ 树、图的概念与存储、图遍历与连通性、最小生成树、最短路径、拓扑排序与关键路径、顺序/折半/分块查找、散列表、插入/交换/选择排序、归并/基数/外部排序',
    textbook: '《数据结构（C 语言版）》（严蔚敏、吴伟民，清华大学出版社）',
    modules: DS_MODULES_P,
    allQuestions: collectQuestions(DS_MODULES_P),
    mock: { ...DS_MOCK, questions: buildMockQuestions(DS_MODULES_P, MOCK_PAPER_SPECS.ds.objectiveCount) },
    sourceNote:
      '知识卡依据《数据结构（C 语言版）》（严蔚敏、吴伟民）第 1—10 章整理；共 22 个知识点节点，每节点 3 档 × 10 题 = 660 题，另每节点 1 道知识卡小练；基础关保持教材同步题，挑战关优先装配 408 历年选择题（教材/知识卡范围内），不足用牛客网真题难题、再不足用如实标注的知识卡综合应用题（自编）兜底，提升关优先牛客网专项练习真题、不足用如实标注的过渡题（自编）兜底；每题标明出处，不冒充官方真题。限时模考采用专用题库池每次随机抽题（含单选、多选、判断、填空、概念默写与综合应用题），满分 100 分、60 分钟、目标 80 分，具体题型分值与判分规则见限时模考页。',
  },
  db: {
    id: 'db',
    kind: 'tiers',
    short: '数据库',
    name: '数据库原理',
    english: 'Database Systems',
    desc: '共 20 个知识点节点（按教材章节与自学三档练习编排）：数据库系统与数据管理、数据模型与三级模式、关系模型与完整性、关系代数、SQL 数据定义与约束、SQL 单表查询、SQL 分组/连接/子查询、SQL 更新与视图、完整性与触发器、函数依赖与候选键、范式与模式分解、E-R 模型、数据库设计与关系模式转换、索引与存储结构、查询优化、事务与 ACID、并发控制与封锁、死锁与可串行化调度、隔离级别与多粒度封锁、日志/备份与恢复',
    textbook: '《数据库原理（第三版）》（张红娟、傅婷婷，西安电子科技大学出版社）',
    modules: DB_MODULES_P,
    allQuestions: collectQuestions(DB_MODULES_P),
    mock: { ...DB_MOCK, questions: buildMockQuestions(DB_MODULES_P, MOCK_PAPER_SPECS.db.objectiveCount) },
    sourceNote:
      '知识卡依据《数据库原理（第三版）》（张红娟、傅婷婷）第 1—9 章整理；共 20 个知识点节点，每节点 3 档 × 10 题 = 600 题，另每节点 1 道知识卡小练；基础关保持教材同步题，挑战关优先装配自考 04735 历年真题（教材/知识卡范围内），不足用牛客网真题难题、再不足用如实标注的知识卡综合应用题（自编）兜底，提升关优先牛客网专项练习真题、不足用如实标注的过渡题（自编）兜底；每题标明出处，不冒充官方真题。限时模考采用专用题库池每次随机抽题（含单选、多选、判断、填空、概念默写与综合应用题），满分 100 分、60 分钟、目标 80 分，具体题型分值与判分规则见限时模考页。',
  },
  english: {
    id: 'english',
    kind: 'tiers',
    short: '学位英语',
    name: '学位英语',
    english: 'Degree English',
    desc: `12-26 模考 58 分失分诊断定制：${EN_BOOST_NEXT_MODULES.length ? '定制新专题 + ' : ''}${EN_BOOST_MODULES.length} 个提分技巧专题滚动推进（每专题三档各 10 题、答对 8 题过关）；已配置的平行周模拟卷（三/四/五…）每周六 14:00 定时开启，并保留卷二随时重练`,
    textbook: '《成人高等教育本科生学士学位英语水平考试大纲（非英语专业）第二版》',
    modules: EN_MODULES_P,
    allQuestions: { ...boostQuestionMap, ...ENGLISH_ALL_QUESTIONS, ...weeklyMockObjectiveMap },
    mock: {
      id: 'mock',
      name: '模拟卷（二）客观题限时模考',
      pass: ENGLISH_PAPER.pass,
      minutes: ENGLISH_PAPER.minutes,
      questions: ENGLISH_QUESTIONS,
    },
    paper: ENGLISH_PAPER,
    sourceNote:
      '学位英语模拟卷（二）及周模拟卷（三/四/五…）均为按学位办确认题型结构（词汇语法 10 分、阅读 20 分、完形 10 分、汉译英 20 分、英译汉 20 分、写作 20 分）编写的平行难度自编模拟卷（非官方真题，难度参考 CET-4），满分 100 分、标准考试时间 120 分钟；Part IV—VI 共 7 道主观题在整卷限时模考中在线作答，交卷后由 AI 老师按给分点批改。提分技巧专题 61—70 与考后定制专题（id 71+，EN_BOOST_NEXT_MODULES）全部为新编客观题（非官方真题），均不设前置锁定；原 60 个基础单点已从学习、练习、打卡与进度统计中移除。周模拟每周六 14:00（+08:00）定时解锁，重复考点用 mergeBoostTopics 合并进原专题、真正新角度以 71+ 新 id 入 EN_BOOST_NEXT_MODULES。',
  },
};

export function getSubject(id: SubjectId): Subject {
  return SUBJECTS[id];
}

export function subjectOf(id: string): Subject {
  return SUBJECTS[id as SubjectId] ?? SUBJECTS.network;
}