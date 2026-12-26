import { describe, expect, it } from 'vitest';
import { emptyState, normalizeRoot, type Attempt, type StudyState } from './study';

const tier = (best: number, passed: boolean, attempts: number) => ({ best, passed, attempts });
const emptyTier = tier(0, false, 0);
const progressOf = (basic: ReturnType<typeof tier>) => ({ basic, improve: emptyTier, challenge: emptyTier });

const w1Progress = progressOf(tier(9, true, 2));
const w2Progress1 = progressOf(tier(8, true, 1));
const w2Progress2 = progressOf(tier(5, false, 1));
const w1Attempt: Attempt = { type: 'tier', moduleId: 1, tier: 'basic', score: 9, total: 10, seconds: 60, at: 1000 };
const w2Attempt: Attempt = { type: 'tier', moduleId: 1, tier: 'basic', score: 8, total: 10, seconds: 50, at: 2000 };

describe('旧版独立「计网W2」状态一次性迁移到 network 模块 06—10', () => {
  it('把旧 subjects.networkW2 并入 network 6—10，保留 W1 记录，且迁移结果幂等', () => {
    const network: StudyState = {
      ...emptyState(),
      learned: [1],
      progress: { '1': w1Progress },
      wrong: { cn1c03: { count: 1, streak: 0, due: 100, last: 100, tag: '' } },
      mini: { m1: { selected: 1, correct: true } },
      attempts: [w1Attempt],
      topicStats: { 网络体系结构: { correct: 1, total: 1 } },
      daily: { '2026-12-23': 3 },
      mockBest: 10,
      mockLast: { score: 10, total: 20, seconds: 300, at: 1000, auto: false },
    };
    const w2: StudyState = {
      ...emptyState(),
      learned: [1, 2],
      progress: { '1': w2Progress1, '2': w2Progress2 },
      wrong: { w2n1b01: { count: 1, streak: 0, due: 200, last: 200, tag: '' } },
      mini: { w2m1: { selected: 2, correct: false } },
      attempts: [w2Attempt],
      topicStats: { 数据通信与性能指标: { correct: 4, total: 5 } },
      daily: { '2026-12-23': 2, '2026-12-24': 1 },
      mockBest: 14,
      mockLast: { score: 14, total: 20, seconds: 280, at: 1500, auto: false },
    };
    // 旧版 v4：4 个科目，当前科目停在 networkW2
    const root = normalizeRoot({ version: 4, activeSubject: 'networkW2', subjects: { network, networkW2: w2, ds: emptyState(), db: emptyState() } });

    expect(root.activeSubject).toBe('network');
    expect(Object.keys(root.subjects).sort()).toEqual(['db', 'ds', 'english', 'network']);
    expect((root.subjects as Record<string, unknown>).networkW2).toBeUndefined();

    const n = root.subjects.network;
    // W1 的 1—5 记录原样保留，W2 模块 1—5 → 6—10
    expect(n.learned).toEqual([1, 6, 7]);
    expect(n.progress['1']).toEqual(w1Progress);
    expect(n.progress['6']).toEqual(w2Progress1);
    expect(n.progress['7']).toEqual(w2Progress2);
    expect(n.wrong.cn1c03.count).toBe(1);
    expect(n.wrong.w2n1b01.count).toBe(1);
    expect(n.mini.m1.correct).toBe(true);
    expect(n.mini.w2m1).toEqual({ selected: 2, correct: false });
    // 做题记录：W2 的 moduleId +5，且较新的排在前面
    expect(n.attempts.map((a) => [a.moduleId, a.at])).toEqual([[6, 2000], [1, 1000]]);
    // 知识点统计：旧 W2 主题名映射到新模块标题「W2 · …」，W1 主题原样保留
    expect(n.topicStats).toEqual({ 网络体系结构: { correct: 1, total: 1 }, 'W2 · 数据通信与性能指标': { correct: 4, total: 5 } });
    expect(n.daily).toEqual({ '2026-12-23': 5, '2026-12-24': 1 });
    expect(n.mockBest).toBe(14);
    expect(n.mockLast?.at).toBe(1500);
    // 幂等：再次 normalize 不丢模块 6—10 进度，也不再出现 networkW2
    expect(normalizeRoot(root)).toEqual(root);
  });

  it('冲突时取较优/合并：已通过保持通过、最高分取大、次数相加，错题与知识点统计合并', () => {
    const network: StudyState = {
      ...emptyState(),
      learned: [6],
      progress: { '6': progressOf(tier(7, false, 2)) },
      wrong: { w2n1b01: { count: 1, streak: 1, due: 500, last: 500, tag: 'A' } },
      topicStats: { 'W2 · 数据通信与性能指标': { correct: 1, total: 2 } },
      daily: { '2026-12-24': 1 },
      mockBest: 12,
      mockLast: { score: 12, total: 20, seconds: 300, at: 1000, auto: false },
    };
    const w2: StudyState = {
      ...emptyState(),
      learned: [1],
      progress: { '1': progressOf(tier(8, true, 1)) },
      wrong: { w2n1b01: { count: 2, streak: 0, due: 300, last: 300, tag: '' } },
      topicStats: { 数据通信与性能指标: { correct: 4, total: 5 } },
      daily: { '2026-12-24': 2 },
      mockBest: 15,
      mockLast: { score: 15, total: 20, seconds: 260, at: 1200, auto: false },
    };
    const root = normalizeRoot({ version: 4, activeSubject: 'network', subjects: { network, networkW2: w2, ds: emptyState(), db: emptyState() } });
    const n = root.subjects.network;
    expect(n.learned).toEqual([6]);
    expect(n.progress['6'].basic).toEqual({ best: 8, passed: true, attempts: 3 });
    expect(n.wrong.w2n1b01).toMatchObject({ count: 3, streak: 1, due: 500, last: 500, tag: 'A' });
    expect(n.topicStats['W2 · 数据通信与性能指标']).toEqual({ correct: 5, total: 7 });
    expect(n.daily['2026-12-24']).toBe(3);
    expect(n.mockBest).toBe(15);
    expect(n.mockLast?.score).toBe(15);
  });

  it('没有旧 networkW2 时保持三科结构不变（不进迁移分支也会被规范化）', () => {
    const root = normalizeRoot({ version: 4, activeSubject: 'db', subjects: { network: emptyState(), ds: emptyState(), db: emptyState() } });
    expect(root.activeSubject).toBe('db');
    expect(Object.keys(root.subjects).sort()).toEqual(['db', 'ds', 'english', 'network']);
    // 旧 activeSubject 值无效（如历史遗留）时回落到计网
    expect(normalizeRoot({ version: 4, activeSubject: 'unknown', subjects: {} }).activeSubject).toBe('network');
  });
});
