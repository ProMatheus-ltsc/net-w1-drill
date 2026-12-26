import { describe, expect, it } from 'vitest';
import { passLine } from '../data/course';
import { emptyRoot, emptyModuleProgress, emptyState, normalizeRoot, normalizeState, type Attempt, type StudyState } from './study';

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
    expect(n.topicStats).toEqual({ 网络体系结构: { correct: 1, total: 1 }, '数据通信与性能指标': { correct: 4, total: 5 } });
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
      topicStats: { '数据通信与性能指标': { correct: 1, total: 2 } },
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
    expect(n.topicStats['数据通信与性能指标']).toEqual({ correct: 5, total: 7 });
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

describe('模块进度 1—60 与每日打卡 checkins 的规范化', () => {
  it('normalizeState 保留模块 id 1—200 的三档进度（兼容 CS 1—22、英语 1—60 及提分专题 61—150 与预留至 200），超出范围或非法键丢弃', () => {
    const raw = {
      ...emptyState(),
      progress: {
        '1': w1Progress,
        '10': w1Progress,
        '11': w2Progress1,
        '22': w2Progress1,
        '30': w2Progress1,
        '60': w2Progress1,
        '61': w2Progress1,
        '71': w2Progress1,
        '200': w2Progress1,
        '201': w2Progress1,
        '0': w2Progress1,
        'x': w2Progress1,
      },
    };
    const st = normalizeState(raw);
    expect(Object.keys(st.progress).sort((a, b) => Number(a) - Number(b))).toEqual(['1', '10', '11', '22', '30', '60', '61', '71', '200']);
    expect(st.progress['11']).toEqual(w2Progress1);
    expect(st.progress['22']).toEqual(w2Progress1);
    expect(st.progress['30']).toEqual(w2Progress1);
  });

  it('checkins 缺省为 {}（向后兼容旧数据），合法记录保留、非法记录过滤', () => {
    expect(emptyRoot().checkins).toEqual({});
    const legacy = normalizeRoot({ version: 4, activeSubject: 'ds', subjects: { network: emptyState(), ds: emptyState(), db: emptyState() } });
    expect(legacy.checkins).toEqual({});

    const root = normalizeRoot({
      version: 4,
      activeSubject: 'network',
      subjects: { network: emptyState(), ds: emptyState(), db: emptyState(), english: emptyState() },
      checkins: {
        '2026-12-26': { at: 1000, nodes: ['network:1', 'ds:2'] },
        '2026-12-27': { at: 2000, nodes: ['ds:3'], makeupFrom: '2026-12-28' },
        'bad-key': { at: 1000, nodes: [] },
        '2026-12-29': { at: 0, nodes: ['ds:4'] },
        '2026-12-30': { at: 3000, nodes: 'oops' },
      },
    });
    expect(Object.keys(root.checkins).sort()).toEqual(['2026-12-26', '2026-12-27', '2026-12-30']);
    expect(root.checkins['2026-12-26']).toEqual({ at: 1000, nodes: ['network:1', 'ds:2'] });
    expect(root.checkins['2026-12-27']).toEqual({ at: 2000, nodes: ['ds:3'], makeupFrom: '2026-12-28' });
    expect(root.checkins['2026-12-30']).toEqual({ at: 3000, nodes: [] });
    // 幂等
    expect(normalizeRoot(root)).toEqual(root);
  });
});

describe('checkins 分组与英语确认字段持久化', () => {
  it('保留 csChecked/englishChecked/englishDone，同时兼容旧版 {at,nodes}', () => {
    const root = normalizeRoot({
      version: 4,
      subjects: {},
      checkins: {
        '2026-12-28': { at: 123, nodes: ['network:1'], csChecked: true, englishChecked: false, englishDone: ['english:2026-12-28', 'english:2026-12-28', 42] },
        '2026-12-29': { at: 124, nodes: ['ds:2'], makeupFrom: '2027-01-02' },
      },
    });
    expect(root.checkins['2026-12-28']).toEqual({
      at: 123,
      nodes: ['network:1'],
      csChecked: true,
      englishChecked: false,
      englishDone: ['english:2026-12-28'],
    });
    expect(root.checkins['2026-12-29']).toEqual({ at: 124, nodes: ['ds:2'], makeupFrom: '2027-01-02' });
  });
});

describe('学位英语 nodeSchema=60 迁移与 passLine', () => {
  it('旧 7 模块 progress/learned/mini 迁移时清理，mockBest/wrong/attempts 保留；已带 nodeSchema:60 的进度二次 normalize 不清空', () => {
    const legacyEn = {
      version: 4,
      learned: [1, 2, 3],
      progress: { '1': { basic: { best: 9, passed: true, attempts: 1 } } },
      mini: { en1m: { selected: 0, correct: true } },
      wrong: { 'en2-01': { count: 1, streak: 0, due: 1000, last: 1000, tag: '' } },
      attempts: [{ type: 'mock', score: 33, total: 50, seconds: 100, at: 1000 }],
      mockBest: 33,
    };
    const root1 = normalizeRoot({ version: 4, activeSubject: 'english', subjects: { network: emptyState(), ds: emptyState(), db: emptyState(), english: legacyEn } });
    expect(root1.subjects.english.nodeSchema).toBe(60);
    expect(root1.subjects.english.progress).toEqual({});
    expect(root1.subjects.english.learned).toEqual([]);
    expect(root1.subjects.english.mini).toEqual({});
    expect(root1.subjects.english.mockBest).toBe(33);
    expect(root1.subjects.english.wrong['en2-01'].count).toBe(1);

    // 写入 60 单点节点的进度（含 CS 范围重叠的 22 与英语特有的 35/60），再次 normalize 不能被清空
    const saved = {
      ...root1,
      subjects: {
        ...root1.subjects,
        english: {
          ...root1.subjects.english,
          learned: [35],
          progress: {
            ...root1.subjects.english.progress,
            '35': { ...emptyModuleProgress(), basic: { ...emptyModuleProgress().basic, best: 3, passed: true, attempts: 2 } },
            '60': { ...emptyModuleProgress(), challenge: { ...emptyModuleProgress().challenge, best: 4, passed: true, attempts: 1 } },
          },
          mini: { en35m: { selected: 1, correct: true } },
        },
      },
    };
    const root2 = normalizeRoot(saved);
    expect(root2).toEqual(saved);
    expect(normalizeRoot(root2)).toEqual(root2);
    expect(Object.keys(root2.subjects.english.progress).sort()).toEqual(['35', '60']);
  });

  it('passLine：4 题答对 3 题过关，10 题答对 8 题过关', () => {
    expect(passLine(4)).toBe(3);
    expect(passLine(10)).toBe(8);
  });
});
