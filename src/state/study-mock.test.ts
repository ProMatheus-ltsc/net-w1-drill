import { describe, expect, it } from 'vitest';
import { emptyState, normalizeRoot, normalizeState } from './study';
import type { LocalMockRecord, MockPaperId, MockPaperSnapshot } from '../data/mock-types';

function makeSnapshot(id: string, subjectId: 'network' | 'ds' | 'db' = 'network'): MockPaperSnapshot {
  return {
    schema: 1,
    id,
    paperId: `${subjectId}-mock` as MockPaperId,
    subjectId,
    createdAt: '2026-12-27T08:00:00.000Z',
    minutes: 60,
    fullScore: 100,
    passScore: 80,
    autoMax: 50,
    autoReferenceScore: 30,
    manualMax: 50,
    items: [
      {
        id: 'q1',
        moduleId: 1,
        topic: '网络体系结构',
        kind: 'single',
        points: 1,
        stem: '题干',
        options: ['选项一', '选项二', '选项三', '选项四'],
        correctIndices: [1],
        explain: '解析',
        source: 'test',
      },
    ],
  };
}

function makeRecord(id: string, over: Partial<LocalMockRecord> = {}): LocalMockRecord {
  return {
    id,
    paperId: 'network-mock',
    snapshot: makeSnapshot(id),
    answers: { q1: 2, q2: [1, 3] },
    autoScore: 20,
    autoMax: 50,
    autoCorrect: 12,
    autoTotal: 40,
    wrongIds: ['q2'],
    seconds: 300,
    startedAt: 1000,
    submittedAt: 2000,
    ...over,
  };
}

describe('新版随机模考字段持久化与规范化', () => {
  it('emptyState 默认给出空模考历史与模考错题本', () => {
    const s = emptyState();
    expect(s.mockHistory).toEqual([]);
    expect(s.mockWrong).toEqual({});
  });

  it('合法模考记录被保留，作答/错题列表/自评与批改缓存原样留存', () => {
    const rec = makeRecord('r1', {
      conceptSelfScores: { c1: 3 },
      grading: { status: 'graded', total: 72, manualScore: 22, manualMax: 50, summary: '要点基本齐全' },
    });
    const s = normalizeState({ ...emptyState(), mockHistory: [rec] });
    expect(s.mockHistory).toHaveLength(1);
    expect(s.mockHistory![0].answers).toEqual({ q1: 2, q2: [1, 3] });
    expect(s.mockHistory![0].wrongIds).toEqual(['q2']);
    expect(s.mockHistory![0].conceptSelfScores).toEqual({ c1: 3 });
    expect(s.mockHistory![0].grading?.total).toBe(72);
  });

  it('按 id 去重，且本地历史最多保留 10 条', () => {
    const recs = Array.from({ length: 13 }, (_, i) => makeRecord(`r${i}`));
    recs.push(makeRecord('r1')); // 与首条重复
    const s = normalizeState({ ...emptyState(), mockHistory: recs });
    expect(s.mockHistory!.length).toBeLessThanOrEqual(10);
    expect(new Set(s.mockHistory!.map((r) => r.id)).size).toBe(s.mockHistory!.length);
  });

  it('非法记录（缺 id、快照无法规范化、非对象）被丢弃', () => {
    const s = normalizeState({
      ...emptyState(),
      mockHistory: [
        null,
        { id: 123, snapshot: null },
        { id: 'bad', snapshot: { schema: 1 }, answers: [] },
        makeRecord('ok'),
      ],
    });
    expect(s.mockHistory!.map((r) => r.id)).toEqual(['ok']);
  });

  it('规范化幂等：二次 normalize 不改变结构与数值', () => {
    const first = normalizeState({
      ...emptyState(),
      mockHistory: [makeRecord('r1'), makeRecord('r2')],
      mockWrong: { p1: { poolId: 'p1', count: 2, streak: 1, last: 1000 } },
      mockAutoBest: 24,
      mockFullBest: 71,
    });
    expect(normalizeState(first)).toEqual(first);
  });

  it('模考错题本经规范化保留条目；非法值丢弃', () => {
    const s = normalizeState({
      ...emptyState(),
      mockWrong: {
        p1: { poolId: 'p1', count: 2, streak: 1, last: 1000 },
        p2: { count: 'x', streak: -1, last: null },
      },
    });
    expect(s.mockWrong?.p1).toMatchObject({ count: 2, streak: 1 });
    expect(s.mockWrong?.p2).toBeUndefined();
  });

  it('mockAutoBest/mockFullBest 仅保留有限非负数；非法值省略', () => {
    const s = normalizeState({ ...emptyState(), mockAutoBest: NaN, mockFullBest: -3, mockAutoBest2: 9 });
    expect(s.mockAutoBest).toBeUndefined();
    expect(s.mockFullBest).toBeUndefined();
    const ok = normalizeState({ ...emptyState(), mockAutoBest: 31, mockFullBest: 80 });
    expect(ok.mockAutoBest).toBe(31);
    expect(ok.mockFullBest).toBe(80);
  });

  it('根级规范化携带模考字段，且不影响既有四科结构', () => {
    const root = normalizeRoot({
      version: 4,
      activeSubject: 'network',
      subjects: { network: { ...emptyState(), mockHistory: [makeRecord('x')] }, ds: emptyState(), db: emptyState(), english: emptyState() },
    });
    expect(root.subjects.network.mockHistory).toHaveLength(1);
    expect(root.subjects.ds.mockHistory).toEqual([]);
    expect(root.subjects.ds.mockWrong).toEqual({});
    expect(Object.keys(root.subjects).sort()).toEqual(['db', 'ds', 'english', 'network']);
  });
});
