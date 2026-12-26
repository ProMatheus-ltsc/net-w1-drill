import { describe, expect, it } from 'vitest';
import { SUBJECTS } from '../subjects';
import { SELF_STUDY, getSelfStudy } from './index';

describe('self-study 自习精讲（60 节点全覆盖）', () => {
  it('covers exactly the 60 nodes of network 18 + ds 22 + db 20', () => {
    expect(Object.keys(SELF_STUDY)).toHaveLength(60);
    for (const sid of ['network', 'ds', 'db'] as const) {
      for (const mod of SUBJECTS[sid].modules) {
        const entry = getSelfStudy(sid, mod.id);
        expect(entry, `${sid}:${mod.id} ${mod.title}`).toBeTruthy();
        expect(entry!.subject).toBe(sid);
        expect(entry!.moduleId).toBe(mod.id);
        expect(entry!.key).toBe(`${sid}:${mod.id}`);
      }
    }
  });

  it('meets the depth contract: overview, steps, sections(examples), keyPoints, formulaBox, pitfalls, selfCheck', () => {
    for (const [key, entry] of Object.entries(SELF_STUDY)) {
      expect(entry.overview.replace(/<[^>]+>/g, '').trim().length, `${key} overview`).toBeGreaterThanOrEqual(80);
      expect(entry.studySteps.length, `${key} steps`).toBeGreaterThanOrEqual(4);
      expect(entry.studySteps.length, `${key} steps`).toBeLessThanOrEqual(6);
      expect(entry.sections.length, `${key} sections`).toBeGreaterThanOrEqual(4);
      expect(entry.sections.length, `${key} sections`).toBeLessThanOrEqual(6);
      const examples = entry.sections.filter((s) => s.example);
      expect(examples.length, `${key} examples`).toBeGreaterThanOrEqual(3);
      for (const sec of entry.sections) {
        expect(sec.heading.length, `${key} heading`).toBeGreaterThan(0);
        expect(sec.detail.replace(/<[^>]+>/g, '').trim().length, `${key} ${sec.heading} detail`).toBeGreaterThanOrEqual(250);
        if (sec.example) {
          expect(sec.example.steps.length, `${key} example steps`).toBeGreaterThanOrEqual(3);
          expect(sec.example.answer.length, `${key} example answer`).toBeGreaterThan(0);
        }
      }
      expect(entry.keyPoints.length, `${key} keyPoints`).toBeGreaterThanOrEqual(4);
      expect(entry.formulaBox.length, `${key} formulaBox`).toBeGreaterThanOrEqual(3);
      expect(entry.pitfalls.length, `${key} pitfalls`).toBeGreaterThanOrEqual(3);
      expect(entry.pitfalls.length, `${key} pitfalls`).toBeLessThanOrEqual(5);
      expect(entry.selfCheck.length, `${key} selfCheck`).toBeGreaterThanOrEqual(3);
      expect(entry.selfCheck.length, `${key} selfCheck`).toBeLessThanOrEqual(5);
      if (entry.svg) {
        expect(entry.svg.trim(), `${key} svg`).toMatch(/^<svg[\s\S]*<\/svg>$/);
        expect(entry.svg, `${key} svg external`).not.toMatch(/<image|href=/);
      }
    }
  });
});
