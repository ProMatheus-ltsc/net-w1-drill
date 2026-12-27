import { describe, expect, it } from 'vitest';
import { SUBJECTS } from './subjects';

type Counts = { exam: number; ncHard: number; authored: number; ncImprove: number; improveAuthored: number };

const EXPECTED: Record<'network' | 'ds' | 'db', Counts> = {
  network: { exam: 77, ncHard: 12, authored: 91, ncImprove: 116, improveAuthored: 64 },
  ds: { exam: 142, ncHard: 0, authored: 78, ncImprove: 171, improveAuthored: 49 },
  db: { exam: 89, ncHard: 3, authored: 108, ncImprove: 160, improveAuthored: 40 },
};

const EXAM_RE = /^\d{4}年(\d{1,2}月)?(408|04735)真题第\d+题$/;

describe('三科挑战/提升关真题装配', () => {
  it('挑战关来源只能是 408/04735 真题、牛客真题难题或如实标注的自编综合应用题', () => {
    for (const id of ['network', 'ds', 'db'] as const) {
      const c: Counts = { exam: 0, ncHard: 0, authored: 0, ncImprove: 0, improveAuthored: 0 };
      for (const mod of SUBJECTS[id].modules) {
        expect(mod.levels.challenge).toHaveLength(10);
        expect(mod.levels.improve).toHaveLength(10);
        for (const q of mod.levels.challenge) {
          if (EXAM_RE.test(q.source)) c.exam += 1;
          else if (q.source === '牛客网真题·难题') c.ncHard += 1;
          else {
            expect(q.source, `${q.id} 挑战关来源必须如实标注或为真题`).toBe('本节点知识卡·综合应用题（自编）');
            c.authored += 1;
          }
        }
        for (const q of mod.levels.improve) {
          if (q.source.startsWith('牛客网专项练习·')) c.ncImprove += 1;
          else {
            expect(q.source, `${q.id} 提升关来源必须为牛客专项练习或自编过渡题`).toBe('本节点知识卡·过渡题（自编）');
            c.improveAuthored += 1;
          }
        }
      }
      expect(c, id).toEqual(EXPECTED[id]);
      // 每科挑战关优先排列真题/牛客难题，自编题只用于兜底
      const allChallenge = SUBJECTS[id].modules.flatMap((m) => m.levels.challenge);
      expect(allChallenge.some((q) => EXAM_RE.test(q.source))).toBe(true);
    }
  });

  it('基础关保持教材同步题，不被真题装配改动', () => {
    let total = 0;
    for (const id of ['network', 'ds', 'db'] as const) {
      for (const mod of SUBJECTS[id].modules) {
        for (const q of mod.levels.basic) {
          total += 1;
          expect(EXAM_RE.test(q.source), `${q.id} 基础关不应被替换为真题`).toBe(false);
          expect(q.source).not.toMatch(/综合应用题|过渡题/);
          expect(q.source.length).toBeGreaterThan(0);
        }
      }
    }
    expect(total).toBe(632);
  });
});
