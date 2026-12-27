import { WEEKLY_MOCK_PAPERS } from './english-weekly-mocks';
import { EN_BOOST_MODULES } from './english-boost';
import { describe, expect, it } from 'vitest';
import { ENGLISH_PAPER, ENGLISH_QUESTIONS } from './english';
import { SUBJECTS } from './subjects';
import { emptyState, normalizeRoot } from '../state/study';

const ANSWER_KEY = 'CBDABCDADCACCDBBCBBBBCBDCABCBABCDBCABCDCBABCADCADB';

describe('学位英语模拟卷（二）固定题库', () => {
  it('收录 50 道客观题，编号连续、三部分覆盖完整且顺序与卷面一致', () => {
    expect(ENGLISH_QUESTIONS).toHaveLength(50);
    expect(ENGLISH_QUESTIONS.map((q) => q.id)).toEqual(Array.from({ length: 50 }, (_, i) => `en2-${String(i + 1).padStart(2, '0')}`));
    expect(ENGLISH_PAPER.questionIds).toEqual(ENGLISH_QUESTIONS.map((q) => q.id));
    expect(ENGLISH_PAPER.parts.map((p) => p.questionIds.length)).toEqual([20, 20, 10]);
    expect(ENGLISH_PAPER.parts.flatMap((p) => p.questionIds)).toEqual(ENGLISH_PAPER.questionIds);
    expect(ENGLISH_PAPER.minutes).toBe(120);
    expect(ENGLISH_PAPER.parts.reduce((n, p) => n + p.minutes, 0)).toBe(70);
    expect(ENGLISH_PAPER.pass).toBe(30);
    expect(ENGLISH_PAPER.offline.map((o) => o.name)).toEqual(['Part IV 汉译英', 'Part V 英译汉', 'Part VI 短文写作']);
  });

  it('答案与模拟卷（二）答案速查一致，每题 4 个不重复选项且带解析和非官方来源', () => {
    expect(ENGLISH_QUESTIONS.map((q) => 'ABCD'[q.answer]).join('')).toBe(ANSWER_KEY);
    for (const q of ENGLISH_QUESTIONS) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(4);
      expect(q.options.every((o) => !/^[A-D][.、]\s?/.test(o))).toBe(true);
      expect(q.source).toContain('非官方真题');
      expect(q.explain.length).toBeGreaterThan(4);
    }
  });

  it('阅读理解 20 题带 Passage 1—4 材料，完形填空 10 题带含 41—50 空的全文材料，Part I 无材料', () => {
    const reading = ENGLISH_QUESTIONS.slice(20, 40);
    expect(reading.every((q) => q.passage && q.passageLabel?.startsWith('Passage '))).toBe(true);
    expect(new Set(reading.map((q) => q.passageLabel))).toEqual(new Set(['Passage 1', 'Passage 2', 'Passage 3', 'Passage 4']));
    const cloze = ENGLISH_QUESTIONS.slice(40);
    expect(cloze.every((q) => q.passage && q.passageLabel === 'Cloze · 完形填空')).toBe(true);
    for (const q of cloze) {
      for (const n of [41, 42, 43, 44, 45, 46, 47, 48, 49, 50]) {
        expect(q.passage).toContain(`____${n}____`);
      }
    }
    expect(ENGLISH_QUESTIONS.slice(0, 20).every((q) => !q.passage)).toBe(true);
    // 题型覆盖
    expect(new Set(ENGLISH_QUESTIONS.slice(0, 10).map((q) => q.topic))).toEqual(new Set(['词汇与搭配']));
    expect(new Set(ENGLISH_QUESTIONS.slice(10, 20).map((q) => q.topic))).toEqual(new Set(['语法']));
    expect(new Set(cloze.map((q) => q.topic))).toEqual(new Set(['完形填空']));
    expect(new Set(reading.map((q) => q.topic)).size).toBeGreaterThanOrEqual(4);
  });

  it('英语科目挂载：仅提分专题（每档扩充至 10 题，已去掉 60 基础单点）+ 整卷模考；allQuestions 合并提分题与各套客观题', () => {
    const en = SUBJECTS.english;
    expect(en.kind).toBe('tiers');
    expect(en.modules).toHaveLength(EN_BOOST_MODULES.length);
    expect(en.modules.every((m) => m.id > 60)).toBe(true);
    expect(en.mock.questions).toEqual(ENGLISH_QUESTIONS);
    expect(en.mock.minutes).toBe(120);
    expect(en.mock.pass).toBe(30);
    expect(en.paper?.questionIds).toEqual(ENGLISH_PAPER.questionIds);
    expect(Object.keys(en.allQuestions)).toHaveLength(en.modules.reduce((sum, m) => sum + 1 + m.levels.basic.length + m.levels.improve.length + m.levels.challenge.length, 0) + 50 + WEEKLY_MOCK_PAPERS.length * 50);
    // 三档题库与整卷客观题不共用题号：整卷题目保持 en2-xx，三档为 en{两位节点}{档}{序号} 与 en{两位节点}m
    expect(ENGLISH_QUESTIONS.every((q) => /^en2-\d{2}$/.test(q.id))).toBe(true);
    for (const mod of en.modules) {
      expect(mod.levels.basic).toHaveLength(10);
      expect(mod.levels.improve).toHaveLength(10);
      expect(mod.levels.challenge).toHaveLength(10);
      for (const tier of ['basic', 'improve', 'challenge'] as const) {
        expect(mod.levels[tier].every((q) => !q.id.startsWith('en2-') && en.allQuestions[q.id]?.id === q.id)).toBe(true);
      }
    }
    expect(en.sourceNote).toContain('自编模拟卷');
    expect(en.sourceNote).toContain('主观题');
    expect(en.sourceNote).toContain('提分技巧专题');
  });

  it('旧三科状态规范化时自动补齐空的 english 子状态，且保留已存的英语记录', () => {
    const migrated = normalizeRoot({ version: 4, activeSubject: 'network', subjects: { network: emptyState(), ds: emptyState(), db: emptyState() } });
    expect(migrated.subjects.english).toEqual({ ...emptyState(), nodeSchema: 60 });
    const withEnglish = normalizeRoot({
      version: 4,
      activeSubject: 'english',
      subjects: {
        network: emptyState(),
        ds: emptyState(),
        db: emptyState(),
        english: {
          ...emptyState(),
          wrong: { 'en2-01': { count: 1, streak: 0, due: 1000, last: 1000, tag: '' } },
          topicStats: { 词汇与搭配: { correct: 1, total: 2 } },
          attempts: [{ type: 'paper', part: 'part1', score: 9, total: 20, seconds: 120, at: 1000 }],
          mockBest: 33,
          mockLast: { score: 33, total: 50, seconds: 600, at: 2000, auto: false },
        },
      },
    });
    expect(withEnglish.activeSubject).toBe('english');
    expect(withEnglish.subjects.english.mockBest).toBe(33);
    expect(withEnglish.subjects.english.attempts[0]).toMatchObject({ type: 'paper', part: 'part1', score: 9, total: 20 });
    expect(withEnglish.subjects.english.wrong['en2-01'].count).toBe(1);
    expect(normalizeRoot(withEnglish)).toEqual(withEnglish);
  });
});