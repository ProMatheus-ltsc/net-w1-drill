import { describe, expect, it } from 'vitest';
import { SYLLABUS } from './syllabus';
import { SUBJECT_ORDER, SUBJECTS, TIER_SUBJECTS } from './subjects';

describe('syllabus coverage', () => {
  it('keeps official syllabus data for exactly the 3 subjects (no standalone networkW2 subject)', () => {
    expect(Object.keys(SYLLABUS).sort()).toEqual([...TIER_SUBJECTS].sort());
    expect(TIER_SUBJECTS).toEqual(['network', 'ds', 'db']);
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db', 'english']);
  });

  it('covers all 25 official knowledge points per subject with valid module mapping', () => {
    for (const id of TIER_SUBJECTS) {
      const points = SYLLABUS[id];
      expect(points).toHaveLength(25);
      expect(new Set(points.map((p) => p.id)).size).toBe(25);
      const prefix = id === 'network' ? 'net' : id;
      expect(points.every((p, i) => p.id === `${prefix}-${String(i + 1).padStart(2, '0')}`)).toBe(true);
      for (const p of points) {
        expect(p.name.length).toBeGreaterThan(0);
        expect(p.chapter.length).toBeGreaterThan(0);
        expect(p.card.length).toBeGreaterThan(10);
        expect(p.moduleId).not.toBeNull();
        expect(p.moduleId!).toBeGreaterThanOrEqual(1);
        expect(p.moduleId!).toBeLessThanOrEqual(SUBJECTS[id].modules.length);
        expect(SUBJECTS[id].modules.find((m) => m.id === p.moduleId), `${p.id} -> module ${p.moduleId}`).toBeTruthy();
      }
    }
  });

  it('marks every official point as covered by the 60-node knowledge cards', () => {
    for (const id of TIER_SUBJECTS) {
      expect(SYLLABUS[id].every((p) => p.status === 'covered'), `${id} has uncovered syllabus point`).toBe(true);
    }
  });
});
