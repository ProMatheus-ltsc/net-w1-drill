import type { Module } from './course';
import type { TierId } from './types';
import { BOOST_61_65 } from './english-boost-a';
import { BOOST_66_70 } from './english-boost-b';
import { EN_BOOST_NEXT_MODULES } from './english-boost-next';
import { EN_BOOST_EXTRA_A } from './english-boost-extra-a';
import { EN_BOOST_EXTRA_B } from './english-boost-extra-b';
import { EN_BOOST_EXTRA_66 } from './english-boost-extra-66';
import { EN_BOOST_EXTRA_67 } from './english-boost-extra-67';
import { EN_BOOST_EXTRA_68 } from './english-boost-extra-68';

const EXTRA_TIERS: Record<number, Record<TierId, unknown[]>> = {
  ...EN_BOOST_EXTRA_A,
  66: EN_BOOST_EXTRA_66,
  67: EN_BOOST_EXTRA_67,
  68: EN_BOOST_EXTRA_68,
  ...EN_BOOST_EXTRA_B,
};

function withExtraTiers(m: Module): Module {
  const extra = EXTRA_TIERS[m.id];
  if (!extra) return m;
  return {
    ...m,
    tip: m.tip.replace('三档各 4 题、每档答对 3 题过关', '三档各 10 题、每档答对 8 题过关'),
    levels: {
      basic: [...m.levels.basic, ...(extra.basic as typeof m.levels.basic)],
      improve: [...m.levels.improve, ...(extra.improve as typeof m.levels.improve)],
      challenge: [...m.levels.challenge, ...(extra.challenge as typeof m.levels.challenge)],
    },
  };
}

/** 首轮 10 个失分提分技巧专题（id 61—70，每档扩充至 10 题 + mini 1 题，preview=full） */
export const EN_BOOST_MODULES: Module[] = [...BOOST_61_65, ...BOOST_66_70].map(withExtraTiers);

export type BaseCategory = 'mastered' | 'consolidate' | 'basic';

/** 「已掌握 · 免重复」显式清单（宁精勿滥；仅据 12-26 模考证据，不伪造 D1 进度） */
export const EN_BASE_MASTERED_IDS: number[] = [34, 37, 38, 52];
export const EN_BASE_MASTERED_EVIDENCE: Record<number, string> = {
  34: '12-26 模考细节题 8/11，先题后文圈定位词方法已基本掌握',
  37: '12-26 模考主旨题 3/3，首尾段与段首句定位主旨方法已掌握',
  38: '12-26 模考主旨题 3/3，高频词与范围判断方法已掌握',
  52: '12-26 模考写作三要点齐全、First/Second/Third 三段结构已掌握（80→120 词扩容见专题 68）',
};

export const EN_BASE_CONSOLIDATE_IDS: number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 12, 15, 16, 21, 24, 28, 29, 30, 31, 32, 33, 35, 36, 39, 40, 41, 42, 43, 44, 46, 47, 49, 50, 54, 55, 59, 60,
];
export const EN_BASE_BASIC_IDS: number[] = [
  9, 10, 11, 13, 14, 17, 18, 19, 20, 22, 23, 25, 26, 27, 45, 48, 51, 53, 56, 57, 58,
];

export const EN_BASE_CATEGORY: Record<number, BaseCategory> = Object.fromEntries([
  ...EN_BASE_MASTERED_IDS.map((id) => [id, 'mastered' as const]),
  ...EN_BASE_CONSOLIDATE_IDS.map((id) => [id, 'consolidate' as const]),
  ...EN_BASE_BASIC_IDS.map((id) => [id, 'basic' as const]),
]);

/** 首轮提分优先级序列（12-26 模考 58 分诊断：汉译英失分最大 → 词块 → 推断 → 词义 → 写作扩容 → 写作零失误 → 英译汉 → 态度 → 语法三剑客 → 完形与时间表） */
export const EN_BOOST_PRIORITY: number[] = [61, 62, 64, 65, 68, 69, 67, 66, 63, 70];

export type QueueTopicRef = {
  /** 实际练习用的模块 id（首轮 61—70，或后续新增定制专题 id 71+） */
  moduleId: number;
  /** 来源标签，供 UI 展示与追溯 */
  origin: 'initial' | 'carried' | 'new' | 'merged';
  /** 合并了哪些专题（如重复合并时记录来源说明） */
  mergedNote?: string;
  /** 该专题在本次模考下的提分优先级权重（越大越优先，用于排序） */
  priority: number;
};

export type PlannedTopicSpec = {
  /** 若复用已有专题（合并或延续）填原 moduleId */
  moduleId?: number;
  /** 若确需新建，分配新 id（>=71，全库递增不重复） */
  newIdHint?: number;
  title: string;
  /** 本轮按最新模考算出的优先级权重 */
  priority: number;
  origin: 'carried' | 'new' | 'merged';
  /** 指定合并进哪个已有专题（新旧重复的填已有原 id） */
  mergeIntoId?: number;
  mergedNote?: string;
  isDuplicateOfPassed?: boolean;
};

const INITIAL_PRIORITY_WEIGHTS = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10];

/**
 * 当前生效的滚动提分专题队列（按 priority 从高到低排好的、已去重的列表）。
 * 初始为首轮 10 个专题按首轮诊断优先级排好；后续每周模拟考后由教师确认的新队列更新此处，
 * 同时可同步填写 WEEKLY_TOPIC_QUEUES[周起始日] 与 CURRENT_QUEUE_SOURCE_MOCK。
 */
export const CURRENT_TOPIC_QUEUE: QueueTopicRef[] = EN_BOOST_PRIORITY.map((id, idx) => ({
  moduleId: id,
  origin: 'initial',
  priority: INITIAL_PRIORITY_WEIGHTS[idx],
}));

/**
 * 当前队列对应的最近一次模拟卷 paperId：null 表示当前生效的是 12-26 首考诊断初始队列（尚未吸收某次周模拟新队列）。
 * 当 1月2日考后新队列经教师确认上线时，将此处更新为该次周卷 paperId（如 'english-mock-3'）。
 */
export const CURRENT_QUEUE_SOURCE_MOCK: string | null = null;

/** 可选：按周起始日（周日 YYYY-MM-DD）单独指定该周生效的提分队列；未配置时回退 CURRENT_TOPIC_QUEUE */
export const WEEKLY_TOPIC_QUEUES: Record<string, QueueTopicRef[]> = {};

/**
 * 滚动专题队列纯函数（每轮模拟考后统一算法，首考与后续轮次同模型）：
 * 1. 取上一轮队列中尚未过关项（已过关旧专题默认不再进本轮队列）；
 * 2. 新出的专题方案中带 mergeIntoId 的合并进该原 moduleId（进度保留），未带 mergeIntoId 的分配 71+ 不冲突新 id（origin 'new'）；
 *    未被合并触碰到的未过关旧专题保留在队列中（origin 'carried'）；
 * 3. 按 moduleId 去重（mergedNote 合并、priority 取大），最后按 priority 从高到低排序。
 */
export function buildTopicQueue(
  prevQueue: QueueTopicRef[],
  newBatch: PlannedTopicSpec[],
  isModulePassed: (moduleId: number) => boolean,
): QueueTopicRef[] {
  const byId = new Map<number, QueueTopicRef>();
  const unpassedPrevIds = new Set<number>();
  for (const item of prevQueue) {
    if (isModulePassed(item.moduleId)) continue;
    if (byId.has(item.moduleId)) continue;
    byId.set(item.moduleId, {
      ...item,
      origin: 'carried',
    });
    unpassedPrevIds.add(item.moduleId);
  }

  // 库内已占用 id 集合（新 id 分配时避开 61—70 与已存在的 71+ 定制专题 id，以及本轮未过关延续 id）
  const libraryIds = new Set<number>([
    ...EN_BOOST_MODULES.map((m) => m.id),
    ...EN_BOOST_NEXT_MODULES.map((m) => m.id),
    ...unpassedPrevIds,
  ]);
  const assignedNewIds = new Set<number>();

  for (const spec of newBatch) {
    if (spec.mergeIntoId !== undefined && spec.mergeIntoId !== null) {
      const targetId = spec.mergeIntoId;
      const prev = byId.get(targetId);
      const note = spec.mergedNote?.trim();
      if (prev) {
        const notes = [prev.mergedNote, note].filter((x): x is string => Boolean(x && x.trim()));
        byId.set(targetId, {
          moduleId: targetId,
          origin: 'merged',
          priority: Math.max(prev.priority, spec.priority),
          ...(notes.length ? { mergedNote: [...new Set(notes)].join('；') } : {}),
        });
      } else {
        byId.set(targetId, {
          moduleId: targetId,
          origin: 'merged',
          priority: spec.priority,
          ...(note ? { mergedNote: note } : {}),
        });
      }
      continue;
    }

    // 独立新专题：分配 ≥71 且全库/全队列不冲突的新 id
    const hint = spec.newIdHint ?? spec.moduleId;
    let id = hint !== undefined && hint >= 71 && !libraryIds.has(hint) && !assignedNewIds.has(hint) && !byId.has(hint) ? hint : 71;
    while (libraryIds.has(id) || assignedNewIds.has(id) || byId.has(id)) id += 1;
    assignedNewIds.add(id);
    byId.set(id, {
      moduleId: id,
      origin: 'new',
      priority: spec.priority,
      ...(spec.mergedNote?.trim() ? { mergedNote: spec.mergedNote.trim() } : {}),
    });
  }

  return [...byId.values()].sort((a, b) => b.priority - a.priority || a.moduleId - b.moduleId);
}

/** UI 来源小标签文案 */
export const QUEUE_ORIGIN_LABEL: Record<QueueTopicRef['origin'], string> = {
  initial: '首轮专题',
  carried: '上轮延续',
  new: '本次新增',
  merged: '重复合并·已吸收新错点',
};
