import { describe, expect, it } from 'vitest';
import {
  ENGLISH_FULL_MINUTES,
  ENGLISH_FULL_SCORE,
  ENGLISH_OBJECTIVE_SCORE,
  ENGLISH_SUBJECTIVE,
  ENGLISH_SUBJECTIVE_MAX,
  ENGLISH_SUBJECTIVE_MINUTES,
  SUBJECTIVE_PARTS,
  objectiveScoreOf,
} from './english-subjective';
import { ENGLISH_PAPER } from './english';

describe('学位英语模拟卷（二）主观题数据', () => {
  it('7 道主观题：汉译英 4 × 5 + 英译汉 2 × 10 + 写作 1 × 20 = 60 分，题号 51—57 连续', () => {
    expect(ENGLISH_SUBJECTIVE).toHaveLength(7);
    expect(ENGLISH_SUBJECTIVE.map((item) => item.no)).toEqual([51, 52, 53, 54, 55, 56, 57]);
    expect(new Set(ENGLISH_SUBJECTIVE.map((item) => item.id)).size).toBe(7);
    expect(ENGLISH_SUBJECTIVE.reduce((sum, item) => sum + item.maxScore, 0)).toBe(ENGLISH_SUBJECTIVE_MAX);
    expect(ENGLISH_SUBJECTIVE_MAX).toBe(60);
    const byPart = Object.fromEntries(SUBJECTIVE_PARTS.map((p) => [p.id, ENGLISH_SUBJECTIVE.filter((i) => i.partId === p.id).reduce((s, i) => s + i.maxScore, 0)]));
    expect(byPart).toEqual({ part4: 20, part5: 20, part6: 20 });
  });

  it('每道题都有给分点与参考内容，写作题要求 120 词', () => {
    for (const item of ENGLISH_SUBJECTIVE) {
      expect(item.points.length).toBeGreaterThan(0);
      expect(item.reference.length).toBeGreaterThan(0);
      expect(item.tip.length).toBeGreaterThan(4);
    }
    const essay = ENGLISH_SUBJECTIVE.find((item) => item.partId === 'part6')!;
    expect(essay.minWords).toBe(120);
    expect(essay.prompt).toContain('How to Keep Healthy');
    expect(essay.prompt).toContain('the importance of keeping healthy');
  });

  it('整卷口径：满分 100、标准 120 分钟 = 客观建议 70 + 主观建议 50，与试卷元数据一致', () => {
    expect(ENGLISH_FULL_SCORE).toBe(ENGLISH_OBJECTIVE_SCORE + ENGLISH_SUBJECTIVE_MAX);
    expect(ENGLISH_FULL_MINUTES).toBe(120);
    expect(ENGLISH_PAPER.minutes).toBe(ENGLISH_FULL_MINUTES);
    expect(ENGLISH_PAPER.parts.reduce((n, p) => n + p.minutes, 0) + ENGLISH_SUBJECTIVE_MINUTES).toBe(ENGLISH_FULL_MINUTES);
    expect(SUBJECTIVE_PARTS.reduce((n, p) => n + p.minutes, 0)).toBe(ENGLISH_SUBJECTIVE_MINUTES);
  });

  it('客观题按卷面分值折算：Part I 每题 0.5 分，Part II、III 每题 1 分', () => {
    expect(objectiveScoreOf(new Array(50).fill(true))).toBe(40);
    expect(objectiveScoreOf(new Array(50).fill(false))).toBe(0);
    const first20 = new Array(50).fill(false).map((_, i) => i < 20);
    expect(objectiveScoreOf(first20)).toBe(10);
    const last30 = new Array(50).fill(false).map((_, i) => i >= 20);
    expect(objectiveScoreOf(last30)).toBe(30);
    const one = new Array(50).fill(false);
    one[0] = true;
    one[20] = true;
    expect(objectiveScoreOf(one)).toBe(1.5);
  });
});
