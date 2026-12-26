import type { Module } from './course';

/**
 * 显式前置知识点表（本科目内 moduleId；无前置模块记为 []，在组装模块时挂载到 Module.prereq）。
 * 图必须无环、前置 id 全部属于本科目、有初始开放节点；同层/独立分支不强行串成死链。
 * 解锁判据：前置模块达到预习要求（modulePreviewDone：preview==='basic' 过基础关，preview==='full' 三档全过）。
 */
export const CS_PREREQS: Record<'network' | 'ds' | 'db', Record<number, number[]>> = {
  network: {
    1: [],
    2: [1],
    3: [],
    4: [1],
    5: [4],
    6: [3],
    7: [6],
    8: [6],
    9: [5, 8],
    10: [9],
    11: [5],
    12: [11],
    13: [12],
    14: [13],
    15: [14],
    16: [15],
    17: [16],
    18: [17],
  },
  ds: {
    1: [],
    2: [1],
    3: [2],
    4: [3],
    5: [3],
    6: [3],
    7: [2],
    8: [2],
    9: [3],
    10: [9],
    11: [10],
    12: [10],
    13: [12],
    14: [9],
    15: [14],
    16: [15],
    17: [15],
    18: [15],
    19: [2],
    20: [19],
    21: [2],
    22: [21],
  },
  db: {
    1: [],
    2: [1],
    3: [2],
    4: [3],
    5: [3],
    6: [5],
    7: [6],
    8: [7],
    9: [5],
    10: [3],
    11: [10],
    12: [1],
    13: [11, 12],
    14: [6],
    15: [4, 14],
    16: [8],
    17: [16],
    18: [17],
    19: [17],
    20: [16],
  },
};

/**
 * 学位英语前置规则（与「已掌握免重复」+ 滚动提分专题一致）：
 * - 提分专题（首轮 61—70 及后续定制 71+）恒无前置 `[]`，直接可练；
 * - `mastered` 基础单点（34/37/38/52，标「已掌握·免重复」）`prereq: []`，永不阻塞后续节点；
 * - 其余 56 个非 mastered 基础单点按 id 升序链式指向前一个非 mastered 节点（第 1 个非 mastered 即节点 1 为 `[]`），跳过 mastered 防死锁。
 */
import { EN_BASE_MASTERED_IDS } from './english-boost';

const EN_NON_MASTERED_IDS = Array.from({ length: 60 }, (_, i) => i + 1).filter(
  (id) => !EN_BASE_MASTERED_IDS.includes(id),
);

export const EN_PREREQS: Record<number, number[]> = {
  ...Object.fromEntries(
    EN_NON_MASTERED_IDS.map((id, idx) => [id, idx === 0 ? [] : [EN_NON_MASTERED_IDS[idx - 1]]]),
  ),
  ...Object.fromEntries(EN_BASE_MASTERED_IDS.map((id) => [id, []])),
};

/** 为英语模块列表（NEXT 定制专题 + 首轮 61—70 + 60 基础单点）原地挂载 prereq */
export function attachEnglishPrereqs(modules: Module[]): Module[] {
  for (const m of modules) {
    m.prereq = m.id > 60 ? [] : (EN_PREREQS[m.id] ?? []).slice();
  }
  return modules;
}

/** 在静态模块配置对象上挂载 prereq（原地赋值保持对象引用一致，避免影响引用相等断言） */
export function attachPrereqs(modules: Module[], table: Record<number, number[]>): Module[] {
  for (const m of modules) m.prereq = (table[m.id] ?? []).slice();
  return modules;
}
