import { NET_W3_MODULES } from './network-w3';
import { NET_W4_MODULES } from './network-w4';
import type { Module } from './course';
import type { Question } from './types';

/** 细分节点 11—18（11—14 网络层地址与路由，15—18 传输层/应用层/安全与无线） */
export const W34_MODULES: Module[] = [
  ...NET_W3_MODULES,
  ...NET_W4_MODULES,
];

export const W34_ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of W34_MODULES) {
  for (const q of [...mod.levels.basic, ...mod.levels.improve, ...mod.levels.challenge]) W34_ALL_QUESTIONS[q.id] = q;
  W34_ALL_QUESTIONS[mod.mini.id] = mod.mini;
}
