import { WEEKLY_MOCK_PAPERS } from './english-weekly-mocks';
import { describe, expect, it } from 'vitest';
import { SUBJECT_ORDER, SUBJECTS, TIER_ORDER, TIER_SUBJECTS } from './subjects';
import { SYLLABUS } from './syllabus';
import { MOCK_ESSAY_QUESTIONS } from './mock-essay';
import { emptyModuleProgress, emptyRoot, emptyState, normalizeRoot } from '../state/study';
import { modulePreviewDone, previewDoneCount } from '../state/selectors';

describe('multi-subject fixed question bank（三科 60 节点 + 40 客观 + 3 综合）', () => {
  it('has 3 tier subjects: network 18 nodes, ds 22 nodes, db 20 nodes (60 in total), each 3 tiers × 10 questions', () => {
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db', 'english']);
    expect(TIER_SUBJECTS).toEqual(['network', 'ds', 'db']);
    expect((SUBJECTS as Record<string, unknown>).networkW2).toBeUndefined();

    // 计网 18 个节点：W1 01—05、W2 06—10、W3 11—14、W4 15—18
    expect(SUBJECTS.network.modules.map((m) => m.id)).toEqual(Array.from({ length: 18 }, (_, i) => i + 1));
    // 模块标题不带 W1/W2/W3/W4 周次前缀，四科统一
    for (const subj of Object.values(SUBJECTS)) {
      expect(subj.modules.every((m) => !/^W\d+/.test(m.title))).toBe(true);
    }

    // 数据结构 22 个节点、数据库 20 个节点，id 连续
    expect(SUBJECTS.ds.modules.map((m) => m.id)).toEqual(Array.from({ length: 22 }, (_, i) => i + 1));
    expect(SUBJECTS.db.modules.map((m) => m.id)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
    expect(SUBJECTS.network.modules.length + SUBJECTS.ds.modules.length + SUBJECTS.db.modules.length).toBe(60);

    for (const id of TIER_SUBJECTS) {
      const s = SUBJECTS[id];
      expect(s.kind).toBe('tiers');
      for (const mod of s.modules) {
        for (const tier of TIER_ORDER) {
          if (tier === 'basic') expect(mod.levels[tier].length, `${id}-${mod.id} ${tier}`).toBeGreaterThanOrEqual(10);
          else expect(mod.levels[tier], `${id}-${mod.id} ${tier}`).toHaveLength(10);
        }
        expect(mod.mini.options).toHaveLength(4);
        expect(mod.mini.answer).toBeGreaterThanOrEqual(0);
        expect(mod.mini.answer).toBeLessThan(4);
      }
      // 限时模考：40 客观 × 1 分 + 3 综合 × 20 分 = 100 分 / 60 分钟 / 目标 80 分
      expect(s.mock.questions).toHaveLength(40);
      expect(s.mock.minutes).toBe(60);
      expect(s.mock.pass).toBe(80);
      expect(s.mock.fullScore).toBe(100);
      expect(s.mock.objectiveScore).toBe(40);
      expect(s.mock.essayScore).toBe(60);
      expect(s.mock.objectivePass).toBe(32);
      expect(s.mock.essays).toHaveLength(3);
      for (const e of s.mock.essays ?? []) {
        expect(e.points).toBe(20);
        expect(e.scoringPoints.reduce((n, p) => n + p.score, 0)).toBe(20);
        expect(e.subQuestions.length).toBeGreaterThanOrEqual(2);
        expect(e.subQuestions.length).toBeLessThanOrEqual(4);
        expect(e.referenceAnswer.length).toBeGreaterThan(50);
        expect(e.stem.length).toBeGreaterThan(30);
      }
      expect(new Set(s.mock.questions.map((q) => q.id)).size).toBe(40);
      expect(s.mock.questions.every((q) => q && q.options.length === 4)).toBe(true);
      const all = Object.values(s.allQuestions);
      const tierTotal = s.modules.reduce((n, m) => n + TIER_ORDER.reduce((sum, tier) => sum + m.levels[tier].length, 0), 0);
      expect(all).toHaveLength(tierTotal + s.modules.length);
      for (const q of all) {
        expect(q.options).toHaveLength(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(4);
        expect(q.source.length).toBeGreaterThan(0);
        expect(q.explain.length).toBeGreaterThan(0);
      }
    }
    expect(MOCK_ESSAY_QUESTIONS).toHaveLength(9);

    // 学位英语：提分专题（首轮 10 个）× 3 档 × 4 题 + 每专题 1 道 mini，另保留模拟卷（二）整卷限时模考 50 题与周模拟客观题
    const en = SUBJECTS.english;
    expect(en.kind).toBe('tiers');
    expect(en.modules).toHaveLength(10);
    expect(en.modules.every((m) => m.id > 60)).toBe(true);
    for (const mod of en.modules) {
      for (const tier of TIER_ORDER) expect(mod.levels[tier]).toHaveLength(10);
      expect(mod.mini.options).toHaveLength(4);
      expect(mod.mini.source).toContain('非官方真题');
    }
    expect(en.mock.questions).toHaveLength(50);
    expect(en.mock.minutes).toBe(120);
    expect(Object.values(en.allQuestions)).toHaveLength(en.modules.reduce((sum, m) => sum + 1 + m.levels.basic.length + m.levels.improve.length + m.levels.challenge.length, 0) + 50 + WEEKLY_MOCK_PAPERS.length * 50);
    expect(en.paper!.questionIds).toHaveLength(50);
    expect(en.paper!.parts.map((p) => p.questionIds.length)).toEqual([20, 20, 10]);
    for (const q of Object.values(en.allQuestions)) {
      expect(q.options).toHaveLength(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(4);
      expect(q.source).toContain('非官方真题');
      expect(q.explain.length).toBeGreaterThan(0);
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
    expect(Object.keys(root.subjects).sort()).toEqual(['db', 'ds', 'english', 'network']);
    expect(normalizeRoot(emptyRoot())).toEqual(emptyRoot());
  });

  it('requires all tiers for full-preview modules and basic only for the rest', () => {
    expect(SUBJECTS.network.modules.map((m) => m.preview)).toEqual([
      'full', 'basic', 'basic', 'full', 'basic',
      'basic', 'full', 'full', 'basic', 'basic',
      'full', 'basic', 'basic', 'basic',
      'full', 'basic', 'basic', 'basic',
    ]);
    expect(SUBJECTS.ds.modules.every((m) => m.preview === 'basic')).toBe(true);
    expect(SUBJECTS.db.modules.every((m) => m.preview === 'basic')).toBe(true);

    const net = SUBJECTS.network;
    const passedAllButChallenge = { ...emptyModuleProgress(), basic: { best: 9, passed: true, attempts: 1 }, improve: { best: 9, passed: true, attempts: 1 } };
    const basicOnly = { ...emptyModuleProgress(), basic: { best: 9, passed: true, attempts: 1 } };
    let state = { ...emptyState(), progress: { '1': passedAllButChallenge, '3': basicOnly } };
    expect(modulePreviewDone(state, net.modules[0])).toBe(false);
    expect(modulePreviewDone(state, net.modules[2])).toBe(true);
    expect(previewDoneCount(state, net.modules)).toBe(1);
    state = {
      ...state,
      progress: { ...state.progress, '1': { ...passedAllButChallenge, challenge: { best: 8, passed: true, attempts: 1 } } },
    };
    expect(modulePreviewDone(state, net.modules[0])).toBe(true);
    expect(previewDoneCount(state, net.modules)).toBe(2);
  });

  it('uses declared card transitions or Nowcoder questions for improve tiers', () => {
    for (const id of TIER_SUBJECTS) {
      const modules = SUBJECTS[id].modules;
      const improve = modules.flatMap((m) => m.levels.improve);
      const challenge = modules.flatMap((m) => m.levels.challenge);
      expect(improve.length).toBe(modules.length * 10);
      for (const mod of modules) {
        for (const q of mod.levels.improve) {
          expect(q.source.startsWith('牛客网专项练习·') || q.source === '本节点知识卡·过渡题（自编）', `${q.id} ${q.source}`).toBe(true);
        }
      }
      const key = (q: { q: string; options: string[] }) => `${q.q.replace(/\s+/g, '')}|${q.options.map((o) => o.replace(/\s+/g, '')).join('|')}`;
      const challengeKeys = new Set(challenge.map(key));
      expect(improve.some((q) => challengeKeys.has(key(q)))).toBe(false);
    }
  });

  it('challenge tiers use real exam questions or declared authored syllabus applications with valid syllabusId', () => {
    for (const id of TIER_SUBJECTS) {
      const modules = SUBJECTS[id].modules;
      expect(modules.flatMap((m) => m.levels.challenge)).toHaveLength(modules.length * 10);
      const validIds = new Set(SYLLABUS[id].map((p) => p.id));
      for (const mod of modules) {
        for (const q of mod.levels.challenge) {
          if (q.source === '本节点知识卡·综合应用题（自编）' || q.source === '牛客网真题·难题') {
            // 新增的 60 节点（W3/W4 11—18、ds、db）自编挑战题必须挂 syllabusId；W1/W2 旧模块保留原标注
            if (id !== 'network' || mod.id >= 11) {
              expect(q.syllabusId, `${q.id} authored challenge must carry syllabusId`).toBeTruthy();
            }
          } else {
            expect(q.source, `${q.id} ${q.source}`).toMatch(/\d{4}年(\d{1,2}月)?(408|04735)真题第\d+题/);
          }
          // W1/W2 模块的挑战题沿用知识卡局部考纲编号（net-w1-xx / net-w2-xx）；W3/W4 与 ds/db 使用官方 25 点编号
          if (q.syllabusId) {
            const local = /^net-w[12]-\d{2}$/.test(q.syllabusId);
            expect(local || validIds.has(q.syllabusId), `${q.id} bad syllabusId ${q.syllabusId}`).toBe(true);
          }
        }
      }
    }
  });

  it('keeps all 25 official syllabus points mapped into each subject and injects no extra questions', () => {
    for (const id of TIER_SUBJECTS) {
      const points = SYLLABUS[id];
      const modules = SUBJECTS[id].modules;
      expect(points).toHaveLength(25);
      expect(points.every((p) => p.moduleId != null)).toBe(true);
      for (const p of points) {
        expect(modules.find((m) => m.id === p.moduleId), `${p.id} -> module ${p.moduleId}`).toBeTruthy();
        expect(p.status, `${p.id} should be marked covered`).toBe('covered');
        expect(p.card.length).toBeGreaterThan(10);
      }
      for (const mod of modules) {
        for (const tier of TIER_ORDER) {
          if (tier === 'basic') expect(mod.levels[tier].length).toBeGreaterThanOrEqual(10);
          else expect(mod.levels[tier]).toHaveLength(10);
        }
      }
    }
  });
});
