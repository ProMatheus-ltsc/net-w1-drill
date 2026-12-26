import { NET_W3_MODULES } from './network-w3';
import { NET_W4_MODULES } from './network-w4';
import type { Module } from './course';
import type { Question } from './types';

/** W3—W4 细分 8 个节点（id 11—18）：W3 = 11—14，W4 = 15—18 */
// 与 W1/W2 标题风格保持一致：W3 节点 11—14 加“W3 · ”前缀，W4 节点 15—18 加“W4 · ”前缀
export const W34_MODULES: Module[] = [
  ...NET_W3_MODULES.map((m) => ({ ...m, title: `W3 · ${m.title}` })),
  ...NET_W4_MODULES.map((m) => ({ ...m, title: `W4 · ${m.title}` })),
];

export const W34_ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of W34_MODULES) {
  for (const q of [...mod.levels.basic, ...mod.levels.improve, ...mod.levels.challenge]) W34_ALL_QUESTIONS[q.id] = q;
  W34_ALL_QUESTIONS[mod.mini.id] = mod.mini;
}
