import type { Module } from './course';
import type { Question } from './types';

/**
 * 固定模考题抽取：按模块轮流取“基础×2 + 提升×1 + 挑战×1”，不随机。
 * 60 题对应标准考试 60 分钟（业务课笔试每科 1 小时），保证每个知识点模块都被覆盖。
 */
export function buildMockQuestions(modules: Module[], total = 60): Question[] {
  const plan: Array<['basic' | 'improve' | 'challenge', number]> = [
    ['basic', 0],
    ['basic', 1],
    ['improve', 0],
    ['challenge', 0],
    ['basic', 2],
    ['basic', 3],
    ['improve', 1],
    ['challenge', 1],
  ];
  const picked: Question[] = [];
  for (const [tier, idx] of plan) {
    for (const mod of modules) {
      if (picked.length >= total) return picked;
      const q = mod.levels[tier][idx];
      if (q) picked.push(q);
    }
  }
  return picked;
}
