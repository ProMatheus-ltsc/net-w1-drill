import { describe, expect, it } from 'vitest';
import { SUBJECTS } from './subjects';
import { NETWORK_MOCK_POOL, NETWORK_EXTRA_MOCK_ESSAYS } from './mock-pool-network';
import type { MockPoolItem } from './mock-types';

const pool = NETWORK_MOCK_POOL;
const netModules = SUBJECTS.network.modules;
const titleOf = (moduleId: number): string => netModules.find((m) => m.id === moduleId)!.title;

const KINDS = ['single', 'multi', 'judge', 'fill', 'concept'] as const;
const MIN_BY_KIND: Record<MockPoolItem['kind'], number> = {
  single: 3,
  multi: 2,
  judge: 2,
  fill: 2,
  concept: 1,
};

/** 按模块分组题目 */
const byModule = new Map<number, MockPoolItem[]>();
for (const item of pool) {
  const list = byModule.get(item.moduleId) ?? [];
  list.push(item);
  byModule.set(item.moduleId, list);
}

describe('network 模考题库池：总量与模块覆盖', () => {
  it('池长度 ≥180', () => {
    expect(pool.length).toBeGreaterThanOrEqual(180);
  });

  it('18 个 moduleId 全覆盖，且各模块题型满足下限', () => {
    expect(netModules.map((m) => m.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
    for (let id = 1; id <= 18; id++) {
      const items = byModule.get(id);
      expect(items, `模块 ${id} 应有题目`).toBeDefined();
      const counts = Object.fromEntries(KINDS.map((k) => [k, 0]));
      for (const it of items!) counts[it.kind]++;
      for (const kind of KINDS) {
        expect(counts[kind], `模块 ${id} ${kind} 数量`).toBeGreaterThanOrEqual(MIN_BY_KIND[kind]);
      }
    }
  });

  it('topic 与 subjects.ts 对应模块 title 逐字一致', () => {
    for (const item of pool) {
      expect(item.topic).toBe(titleOf(item.moduleId));
    }
  });

  it('id 与题干均无重复', () => {
    const ids = pool.map((q) => q.id);
    const stems = pool.map((q) => q.stem);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(stems).size).toBe(stems.length);
  });
});

describe('network 模考题库池：各题型字段合法性', () => {
  it('单选：4 个互不相同选项、answer 为 0—3 且正确下标分布 ≤40%', () => {
    const singles = pool.filter((q) => q.kind === 'single');
    const idxCount = [0, 0, 0, 0];
    for (const q of singles) {
      expect(q.options, `${q.id} 选项`).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(typeof q.answer).toBe('number');
      expect(q.answer!).toBeGreaterThanOrEqual(0);
      expect(q.answer!).toBeLessThanOrEqual(3);
      idxCount[q.answer as number]++;
    }
    const max = Math.max(...idxCount);
    expect(max / singles.length).toBeLessThanOrEqual(0.4);
  });

  it('多选：4 个互不相同选项，answer 长度 2 或 3、升序无重复', () => {
    const multis = pool.filter((q) => q.kind === 'multi');
    for (const q of multis) {
      expect(q.options, `${q.id} 选项`).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(Array.isArray(q.answer)).toBe(true);
      const ans = q.answer as number[];
      expect(ans.length).toBeGreaterThanOrEqual(2);
      expect(ans.length).toBeLessThanOrEqual(3);
      expect(new Set(ans).size).toBe(ans.length);
      const sorted = [...ans].sort((a, b) => a - b);
      expect(ans).toEqual(sorted);
      for (const a of ans) {
        expect(a).toBeGreaterThanOrEqual(0);
        expect(a).toBeLessThanOrEqual(3);
      }
    }
  });

  it('判断：answer 为 0/1，正确项占比在 35%—65%', () => {
    const judges = pool.filter((q) => q.kind === 'judge');
    let correct = 0;
    for (const q of judges) {
      expect([0, 1]).toContain(q.answer);
      if (q.answer === 0) correct++;
    }
    const ratio = correct / judges.length;
    expect(ratio).toBeGreaterThanOrEqual(0.35);
    expect(ratio).toBeLessThanOrEqual(0.65);
  });

  it('填空：acceptedAnswers 非空且每项非空字符串', () => {
    const fills = pool.filter((q) => q.kind === 'fill');
    for (const q of fills) {
      expect(Array.isArray(q.acceptedAnswers)).toBe(true);
      expect(q.acceptedAnswers!.length).toBeGreaterThanOrEqual(1);
      for (const a of q.acceptedAnswers!) expect(a.trim().length).toBeGreaterThan(0);
    }
  });

  it('概念：referencePoints 3—5 条、每条 ≤25 字，referenceAnswer 非空', () => {
    const concepts = pool.filter((q) => q.kind === 'concept');
    for (const q of concepts) {
      expect(q.referencePoints, `${q.id} 要点`).toBeDefined();
      expect(q.referencePoints!.length).toBeGreaterThanOrEqual(3);
      expect(q.referencePoints!.length).toBeLessThanOrEqual(5);
      for (const p of q.referencePoints!) expect(p.length).toBeLessThanOrEqual(25);
      expect(q.referenceAnswer?.trim().length).toBeGreaterThan(0);
    }
  });

  it('explain 与 source 非空，来源不伪造真题出处', () => {
    for (const q of pool) {
      expect(q.explain.trim().length).toBeGreaterThan(0);
      expect(q.source.trim().length).toBeGreaterThan(0);
      // 允许自编模拟题或可追溯标注；不接受编造的年份题号
      expect(q.source).not.toMatch(/20\d{2}\s*年\s*408\s*第/);
      expect(q.subjectId).toBe('network');
      expect(q.moduleId).toBeGreaterThanOrEqual(1);
      expect(q.moduleId).toBeLessThanOrEqual(18);
    }
  });
});

describe('network 模考额外综合应用题', () => {
  it('共 3 题，id/no/points 正确', () => {
    expect(NETWORK_EXTRA_MOCK_ESSAYS.map((e) => e.id)).toEqual(['net-essay-4', 'net-essay-5', 'net-essay-6']);
    expect(NETWORK_EXTRA_MOCK_ESSAYS.map((e) => e.no)).toEqual([4, 5, 6]);
    for (const e of NETWORK_EXTRA_MOCK_ESSAYS) {
      expect(e.points).toBe(20);
      expect(e.paperId).toBe('network-mock');
      expect(e.subject).toBe('network');
    }
  });

  it('scoringPoints 3—5 项且分值之和严格等于 20', () => {
    for (const e of NETWORK_EXTRA_MOCK_ESSAYS) {
      expect(e.scoringPoints.length).toBeGreaterThanOrEqual(3);
      expect(e.scoringPoints.length).toBeLessThanOrEqual(5);
      const sum = e.scoringPoints.reduce((s, p) => s + p.score, 0);
      expect(sum).toBe(20);
    }
  });

  it('stem 与 referenceAnswer 含 <p>，且主要标签配对闭合', () => {
    const tagPairs: Array<[string, string]> = [['<p>', '</p>'], ['<ul>', '</ul>'], ['<li>', '</li>'], ['<b>', '</b>']];
    for (const e of NETWORK_EXTRA_MOCK_ESSAYS) {
      expect(e.stem).toContain('<p>');
      expect(e.referenceAnswer).toContain('<p>');
      for (const [open, close] of tagPairs) {
        const openCount = e.stem.split(open).length - 1;
        const closeCount = e.stem.split(close).length - 1;
        expect(openCount, `${e.id} stem ${open}`).toBe(closeCount);
        const ro = e.referenceAnswer.split(open).length - 1;
        const rc = e.referenceAnswer.split(close).length - 1;
        expect(ro, `${e.id} answer ${open}`).toBe(rc);
      }
      expect(e.stem).not.toContain('<script');
      expect(e.subQuestions.length).toBeGreaterThanOrEqual(3);
      expect(e.note.length).toBeGreaterThan(0);
    }
  });
});
