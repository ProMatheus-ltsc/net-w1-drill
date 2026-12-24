import { describe, expect, it } from 'vitest';
import { SYLLABUS } from './syllabus';
import { SUBJECT_ORDER, SUBJECTS } from './subjects';

describe('syllabus coverage', () => {
  it('covers all 25 official knowledge points per subject', () => {
    for (const id of SUBJECT_ORDER) {
      const points = SYLLABUS[id];
      expect(points).toHaveLength(25);
      expect(new Set(points.map((p) => p.id)).size).toBe(25);
      const prefix = id === 'network' ? 'net' : id;
      expect(points.every((p, i) => p.id === `${prefix}-${String(i + 1).padStart(2, '0')}`)).toBe(true);
    }
  });

  it('marks partial and missing points with complete supplement cards and quick checks', () => {
    for (const id of SUBJECT_ORDER) {
      for (const p of SYLLABUS[id]) {
        expect(p.name.length).toBeGreaterThan(0);
        expect(p.chapter.length).toBeGreaterThan(0);
        expect(p.card.length).toBeGreaterThan(10);
        if (p.status !== 'covered') {
          expect(p.quick).toBeTruthy();
          expect(p.quick!.options).toHaveLength(4);
          expect(p.quick!.answer).toBeGreaterThanOrEqual(0);
          expect(p.quick!.answer).toBeLessThan(4);
          expect(p.quick!.explain.length).toBeGreaterThan(0);
        }
        if (p.moduleId) {
          expect(p.moduleId).toBeGreaterThanOrEqual(1);
          expect(p.moduleId).toBeLessThanOrEqual(SUBJECTS[id].modules.length);
        }
      }
    }
  });

  it('has explicit supplements for the known gaps', () => {
    const cnGaps = SYLLABUS.network.filter((p) => p.status !== 'covered').map((p) => p.id);
    expect(cnGaps).toContain('net-03');
    expect(cnGaps).toContain('net-23');
    expect(cnGaps).toContain('net-25');
    expect(SYLLABUS.ds.filter((p) => p.status !== 'covered').map((p) => p.id)).toEqual(expect.arrayContaining(['ds-10', 'ds-13', 'ds-14', 'ds-20']));
    expect(SYLLABUS.db.filter((p) => p.status !== 'covered').map((p) => p.id)).toEqual(expect.arrayContaining(['db-21', 'db-24']));
  });
});
