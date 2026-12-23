import { describe, expect, it } from 'vitest';
import { SUBJECT_ORDER, SUBJECTS, TIER_ORDER } from './subjects';
import { emptyRoot, normalizeRoot } from '../state/study';

describe('multi-subject fixed question bank', () => {
  it('has 3 subjects with 5 modules × 3 tiers × 10 fixed questions and 20-question mock', () => {
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db']);
    for (const id of SUBJECT_ORDER) {
      const s = SUBJECTS[id];
      expect(s.modules).toHaveLength(5);
      for (const mod of s.modules) {
        for (const tier of TIER_ORDER) {
          expect(mod.levels[tier]).toHaveLength(10);
        }
        expect(mod.mini.options).toHaveLength(4);
        expect(mod.mini.answer).toBeGreaterThanOrEqual(0);
        expect(mod.mini.answer).toBeLessThan(4);
      }
      expect(s.mock.questions).toHaveLength(20);
      const all = Object.values(s.allQuestions);
      expect(all).toHaveLength(155);
      for (const q of all) {
        expect(q.options).toHaveLength(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(4);
        expect(q.source.length).toBeGreaterThan(0);
        expect(q.explain.length).toBeGreaterThan(0);
      }
    }
  });

  it('uses globally unique question ids across subjects', () => {
    const ids = SUBJECT_ORDER.flatMap((id) => Object.keys(SUBJECTS[id].allQuestions));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('migrates legacy single-subject v3 state into network only and keeps subjects isolated', () => {
    const legacy = {
      version: 3,
      learned: [1, 2],
      mini: {},
      progress: { '1': { basic: { best: 9, passed: true, attempts: 2 }, improve: { best: 0, passed: false, attempts: 0 }, challenge: { best: 0, passed: false, attempts: 0 } } },
      wrong: {},
      attempts: [],
      topicStats: {},
      daily: {},
      mockBest: 12,
      mockLast: null,
    };
    const root = normalizeRoot(legacy);
    expect(root.activeSubject).toBe('network');
    expect(root.subjects.network.learned).toEqual([1, 2]);
    expect(root.subjects.network.progress['1'].basic.passed).toBe(true);
    expect(root.subjects.ds.learned).toEqual([]);
    expect(root.subjects.db.learned).toEqual([]);
    expect(normalizeRoot(emptyRoot())).toEqual(emptyRoot());
  });
});