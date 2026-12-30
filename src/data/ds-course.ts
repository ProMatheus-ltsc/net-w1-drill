import { DS_EXPAND_A } from './ds-expand-a';
import { DS_EXPAND_B } from './ds-expand-b';
import { DS_EXPAND_C } from './ds-expand-c';
import { DS_EXPAND_D } from './ds-expand-d';
import { DS_EXPAND_E } from './ds-expand-e';
import { DS_EXPAND_F } from './ds-expand-f';
import type { Module } from './course';
import { buildMockQuestions } from './mock-build';
import { MOCK_PAPER_SPECS } from './mock-essay';
import type { Question } from './types';
import { formatDsModule } from './code-format';

/** 数据结构 22 个细分节点（id 1—22，全部按课前预习设计，preview 均为 basic） */
export const DS_MODULES: Module[] = [
  ...DS_EXPAND_A,
  ...DS_EXPAND_B,
  ...DS_EXPAND_C,
  ...DS_EXPAND_D,
  ...DS_EXPAND_E,
  ...DS_EXPAND_F,
].map(formatDsModule);

export const DS_ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of DS_MODULES) {
  for (const q of [...mod.levels.basic, ...mod.levels.improve, ...mod.levels.challenge]) DS_ALL_QUESTIONS[q.id] = q;
  DS_ALL_QUESTIONS[mod.mini.id] = mod.mini;
}

const dsSpec = MOCK_PAPER_SPECS.ds;

export const DS_MOCK = {
  id: dsSpec.paperId,
  name: dsSpec.name,
  pass: dsSpec.pass,
  minutes: dsSpec.minutes,
  fullScore: dsSpec.fullScore,
  objectiveScore: dsSpec.objectiveScore,
  essayScore: dsSpec.essayScore,
  objectivePass: 32,
  questions: buildMockQuestions(DS_MODULES, dsSpec.objectiveCount),
  essays: dsSpec.essays,
};
