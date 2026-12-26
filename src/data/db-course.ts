import { DB_EXPAND_A } from './db-expand-a';
import { DB_EXPAND_B } from './db-expand-b';
import { DB_EXPAND_C } from './db-expand-c';
import { DB_EXPAND_D } from './db-expand-d';
import { DB_EXPAND_E } from './db-expand-e';
import type { Module } from './course';
import { buildMockQuestions } from './mock-build';
import { MOCK_PAPER_SPECS } from './mock-essay';
import type { Question } from './types';

/** 数据库原理 20 个细分节点（id 1—20，全部按课前预习设计，preview 均为 basic） */
export const DB_MODULES: Module[] = [
  ...DB_EXPAND_A,
  ...DB_EXPAND_B,
  ...DB_EXPAND_C,
  ...DB_EXPAND_D,
  ...DB_EXPAND_E,
];

export const DB_ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of DB_MODULES) {
  for (const q of [...mod.levels.basic, ...mod.levels.improve, ...mod.levels.challenge]) DB_ALL_QUESTIONS[q.id] = q;
  DB_ALL_QUESTIONS[mod.mini.id] = mod.mini;
}

const dbSpec = MOCK_PAPER_SPECS.db;

export const DB_MOCK = {
  id: dbSpec.paperId,
  name: dbSpec.name,
  pass: dbSpec.pass,
  minutes: dbSpec.minutes,
  fullScore: dbSpec.fullScore,
  objectiveScore: dbSpec.objectiveScore,
  essayScore: dbSpec.essayScore,
  objectivePass: 32,
  questions: buildMockQuestions(DB_MODULES, dbSpec.objectiveCount),
  essays: dbSpec.essays,
};
