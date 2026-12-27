import { describe, expect, it } from 'vitest';
import { DS_MOCK_POOL, DS_EXTRA_MOCK_ESSAYS } from './mock-pool-ds';
import { SUBJECTS } from './subjects';
import type { MockPoolItem } from './mock-types';

const dsModules = SUBJECTS.ds.modules;
const titleById = new Map(dsModules.map((m) => [m.id, m.title]));

function byKind(items: MockPoolItem[], kind: MockPoolItem['kind']): MockPoolItem[] {
  return items.filter((q) => q.kind === kind);
}

describe('DS 限时模考题库池：规模与模块覆盖', () => {
  it('池长度 ≥ 220，且题型齐全', () => {
    expect(DS_MOCK_POOL.length).toBeGreaterThanOrEqual(220);
    const kinds = new Set(DS_MOCK_POOL.map((q) => q.kind));
    expect(kinds).toEqual(new Set(['single', 'multi', 'judge', 'fill', 'concept']));
  });

  it('22 个模块全覆盖，topic 与 SUBJECTS.ds.modules 的 title 逐字一致', () => {
    expect(dsModules).toHaveLength(22);
    const usedModuleIds = new Set(DS_MOCK_POOL.map((q) => q.moduleId));
    for (const mod of dsModules) {
      expect(usedModuleIds.has(mod.id)).toBe(true);
    }
    for (const q of DS_MOCK_POOL) {
      expect(titleById.get(q.moduleId)).toBe(q.topic);
      expect(q.subjectId).toBe('ds');
    }
  });

  it('每个模块满足题型下限：single≥3、multi≥2、judge≥2、fill≥2、concept≥1', () => {
    for (const mod of dsModules) {
      const items = DS_MOCK_POOL.filter((q) => q.moduleId === mod.id);
      expect(byKind(items, 'single').length).toBeGreaterThanOrEqual(3);
      expect(byKind(items, 'multi').length).toBeGreaterThanOrEqual(2);
      expect(byKind(items, 'judge').length).toBeGreaterThanOrEqual(2);
      expect(byKind(items, 'fill').length).toBeGreaterThanOrEqual(2);
      expect(byKind(items, 'concept').length).toBeGreaterThanOrEqual(1);
    }
  });

  it('池内 id 与 stem 均无重复', () => {
    const ids = DS_MOCK_POOL.map((q) => q.id);
    const stems = DS_MOCK_POOL.map((q) => q.stem);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(stems).size).toBe(stems.length);
  });

  it('所有题目的 explain 与 source 非空', () => {
    for (const q of DS_MOCK_POOL) {
      expect(q.explain.trim().length).toBeGreaterThan(0);
      expect(q.source.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('DS 题库池：各题型答案合法性', () => {
  const singles = byKind(DS_MOCK_POOL, 'single');
  const multis = byKind(DS_MOCK_POOL, 'multi');
  const judges = byKind(DS_MOCK_POOL, 'judge');
  const fills = byKind(DS_MOCK_POOL, 'fill');
  const concepts = byKind(DS_MOCK_POOL, 'concept');

  it('单选：恰好 4 个互不相同选项，answer 为 0—3 整数；正确下标分布均匀（单一标注 ≤40%）', () => {
    const counts = [0, 0, 0, 0];
    for (const q of singles) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(typeof q.answer).toBe('number');
      expect(q.answer as number).toBeGreaterThanOrEqual(0);
      expect(q.answer as number).toBeLessThanOrEqual(3);
      counts[q.answer as number] += 1;
    }
    for (const c of counts) {
      expect(c / singles.length).toBeLessThanOrEqual(0.4);
    }
  });

  it('多选：恰好 4 个不同选项，answer 为 2—3 个升序索引，且均合法、非全选', () => {
    for (const q of multis) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      const ans = q.answer as number[];
      expect(ans.length).toBeGreaterThanOrEqual(2);
      expect(ans.length).toBeLessThanOrEqual(3);
      expect([...ans].sort((a, b) => a - b)).toEqual(ans);
      for (const a of ans) {
        expect(a).toBeGreaterThanOrEqual(0);
        expect(a).toBeLessThanOrEqual(3);
      }
      expect(ans).not.toHaveLength(4);
    }
  });

  it('判断：answer 为 0 或 1；正确占比在 35%—65% 之间', () => {
    let correct = 0;
    for (const q of judges) {
      expect([0, 1]).toContain(q.answer);
      if (q.answer === 0) correct += 1;
    }
    const ratio = correct / judges.length;
    expect(ratio).toBeGreaterThanOrEqual(0.35);
    expect(ratio).toBeLessThanOrEqual(0.65);
  });

  it('填空：acceptedAnswers 非空，且每项为非空字符串', () => {
    for (const q of fills) {
      expect(Array.isArray(q.acceptedAnswers)).toBe(true);
      expect(q.acceptedAnswers!.length).toBeGreaterThanOrEqual(1);
      for (const a of q.acceptedAnswers!) {
        expect(a.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('概念：referencePoints 3—5 条，referenceAnswer 非空', () => {
    for (const q of concepts) {
      expect(q.referencePoints).toBeDefined();
      expect(q.referencePoints!.length).toBeGreaterThanOrEqual(3);
      expect(q.referencePoints!.length).toBeLessThanOrEqual(5);
      expect(q.referenceAnswer!.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('DS 额外综合应用题', () => {
  it('3 道题 id、no、paperId、subject、points 正确', () => {
    expect(DS_EXTRA_MOCK_ESSAYS).toHaveLength(3);
    expect(DS_EXTRA_MOCK_ESSAYS.map((e) => e.id)).toEqual(['ds-essay-4', 'ds-essay-5', 'ds-essay-6']);
    expect(DS_EXTRA_MOCK_ESSAYS.map((e) => e.no)).toEqual([4, 5, 6]);
    for (const e of DS_EXTRA_MOCK_ESSAYS) {
      expect(e.paperId).toBe('ds-mock');
      expect(e.subject).toBe('ds');
      expect(e.points).toBe(20);
      expect(e.subQuestions.length).toBeGreaterThanOrEqual(3);
      expect(e.scoringPoints.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('评分点之和严格等于 20，stem 与 referenceAnswer 含 HTML 标签', () => {
    for (const e of DS_EXTRA_MOCK_ESSAYS) {
      const sum = e.scoringPoints.reduce((s, p) => s + p.score, 0);
      expect(sum).toBe(20);
      expect(e.stem).toMatch(/<(p|pre|table|ul|li|b|code)\b/);
      expect(e.referenceAnswer).toMatch(/<(p|pre|table|ul|li|b|code)\b/);
      expect(e.note.trim().length).toBeGreaterThan(0);
      expect(e.syllabusIds.length).toBeGreaterThanOrEqual(1);
    }
  });
});
