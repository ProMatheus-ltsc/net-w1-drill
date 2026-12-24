import { describe, expect, it } from 'vitest';
import { ESSAY_408 } from './essay-408';

const VALID_USES = ['课堂练习', '课后作业', '两者均可'] as const;

describe('408 大题 · 课堂练习 / 课后作业', () => {
  it('收录 30 道：数据结构 20、计算机网络 10，ref 全局唯一', () => {
    expect(ESSAY_408).toHaveLength(30);
    const refs = ESSAY_408.map((e) => e.ref);
    expect(new Set(refs).size).toBe(refs.length);
    const ds = ESSAY_408.filter((e) => e.subject === 'ds');
    const network = ESSAY_408.filter((e) => e.subject === 'network');
    expect(ds).toHaveLength(20);
    expect(network).toHaveLength(10);
  });

  it('年份覆盖 2017–2026，每年 DS 41/42、Network 47 齐全', () => {
    const years = new Set(ESSAY_408.map((e) => e.year));
    for (let y = 2017; y <= 2026; y += 1) expect(years.has(y)).toBe(true);
    for (const e of ESSAY_408) {
      if (e.subject === 'ds') expect([41, 42]).toContain(e.qno);
      else expect(e.qno).toBe(47);
    }
  });

  it('每条题干、子问、参考答案、评分要点均非空，子问题面与答案齐全', () => {
    for (const e of ESSAY_408) {
      expect(e.stem.trim().length).toBeGreaterThan(0);
      expect(e.subQuestions.length).toBeGreaterThan(0);
      for (const sq of e.subQuestions) {
        expect(sq.label.trim().length).toBeGreaterThan(0);
        expect(sq.prompt.trim().length).toBeGreaterThan(0);
        expect(sq.answer.trim().length).toBeGreaterThan(0);
      }
      expect(e.answerFull.trim().length).toBeGreaterThan(0);
      expect(e.scoringPoints.length).toBeGreaterThan(0);
      expect(e.scoringPoints.every((p) => p.trim().length > 0)).toBe(true);
    }
  });

  it('用途标注合法，且至少包含课堂练习与课后作业两类', () => {
    const uses = new Set(ESSAY_408.map((e) => e.suggestedUse));
    for (const u of uses) expect(VALID_USES).toContain(u);
    expect(uses.has('课堂练习')).toBe(true);
    expect(uses.has('课后作业')).toBe(true);
    const byUse = (u: (typeof VALID_USES)[number]) => ESSAY_408.filter((e) => e.suggestedUse === u).length;
    expect(byUse('课堂练习')).toBeGreaterThan(0);
    expect(byUse('课后作业')).toBeGreaterThan(0);
  });

  it('模块号 1–5、难度 1–5，figureDependent 为布尔值', () => {
    for (const e of ESSAY_408) {
      expect(e.module).toBeGreaterThanOrEqual(1);
      expect(e.module).toBeLessThanOrEqual(5);
      expect(e.difficulty).toBeGreaterThanOrEqual(1);
      expect(e.difficulty).toBeLessThanOrEqual(5);
      expect(typeof e.figureDependent).toBe('boolean');
    }
  });

  it('evidenceUrl 为 http(s) 链接，原卷与第二来源链接格式合规', () => {
    const httpRe = /^https?:\/\//;
    for (const e of ESSAY_408) {
      expect(e.evidenceUrl).toMatch(httpRe);
      expect(e.paperUrl).toMatch(httpRe);
      if (e.secondSourceUrl) expect(e.secondSourceUrl).toMatch(httpRe);
      expect(e.sourceTitle.trim().length).toBeGreaterThan(0);
      expect(e.score.trim().length).toBeGreaterThan(0);
    }
  });

  it('ref 与 年份 / 题号一致', () => {
    for (const e of ESSAY_408) {
      expect(e.ref).toBe(`408-${e.year}-${e.qno}`);
    }
  });
});
