import { describe, expect, it } from 'vitest';
import { SUBJECT_ORDER, SUBJECTS, TIER_ORDER, TIER_SUBJECTS } from './subjects';
import { REBUILT_COVERAGE, type RebuiltModuleCoverage } from './coverage';
import { SYLLABUS } from './syllabus';
import { W2_COVERAGE } from './network-w2';
import { emptyModuleProgress, emptyRoot, emptyState, normalizeRoot } from '../state/study';
import { modulePreviewDone, previewDoneCount } from '../state/selectors';

describe('multi-subject fixed question bank', () => {
  it('has 3 tier subjects (network 10 modules W1+W2, ds/db 5 modules, three tiers, 20-question mock) plus English tiers subject (7 modules × 3 tiers + mock paper)', () => {
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db', 'english']);
    expect(TIER_SUBJECTS).toEqual(['network', 'ds', 'db']);
    // 「计网 W2」不再是独立科目/独立卡片
    expect((SUBJECTS as Record<string, unknown>).networkW2).toBeUndefined();
    expect(SUBJECTS.network.modules.map((m) => m.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(SUBJECTS.network.modules.slice(0, 5).every((m) => m.title.startsWith('W1 · '))).toBe(true);
    expect(SUBJECTS.network.modules.slice(5).every((m) => m.title.startsWith('W2 · '))).toBe(true);
    for (const id of TIER_SUBJECTS) {
      const s = SUBJECTS[id];
      expect(s.kind).toBe('tiers');
      expect(s.modules).toHaveLength(id === 'network' ? 10 : 5);
      for (const mod of s.modules) {
        for (const tier of TIER_ORDER) {
          expect(mod.levels[tier].length).toBeGreaterThanOrEqual(10);
        }
        expect(mod.mini.options).toHaveLength(4);
        expect(mod.mini.answer).toBeGreaterThanOrEqual(0);
        expect(mod.mini.answer).toBeLessThan(4);
      }
      expect(s.mock.questions).toHaveLength(20);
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
    // 学位英语：同样为「知识点 + 三档练习」（7 模块 × 3 档 × 10 题 + 每模块 1 道读后小练），另保留模拟卷（二）整卷限时模考 50 题
    const en = SUBJECTS.english;
    expect(en.kind).toBe('tiers');
    expect(en.modules).toHaveLength(7);
    for (const mod of en.modules) {
      for (const tier of TIER_ORDER) expect(mod.levels[tier]).toHaveLength(10);
      expect(mod.mini.options).toHaveLength(4);
      expect(mod.mini.source).toContain('非官方真题');
    }
    expect(en.mock.questions).toHaveLength(50);
    expect(Object.values(en.allQuestions)).toHaveLength(7 * 30 + 7 + 50);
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

  it('requires all tiers for simple modules and basic only for complex modules as preview', () => {
    const net = SUBJECTS.network;
    // W1 模块 01—05：提升/挑战关为后续课次内容，课前统一只要求基础关；
    // W2 模块 06—10：02/03 三档全过，01/04/05 挑战关含 408 计算/图题，课前只要求基础关
    expect(net.modules.map((m) => m.preview)).toEqual(['basic', 'basic', 'basic', 'basic', 'basic', 'basic', 'full', 'full', 'basic', 'basic']);
    expect(SUBJECTS.ds.modules.map((m) => m.preview)).toEqual(['full', 'basic', 'basic', 'basic', 'basic']);
    expect(SUBJECTS.db.modules.map((m) => m.preview)).toEqual(['full', 'basic', 'full', 'basic', 'basic']);

    const passedAllButChallenge = { ...emptyModuleProgress(), basic: { best: 9, passed: true, attempts: 1 }, improve: { best: 9, passed: true, attempts: 1 } };
    const basicOnly = { ...emptyModuleProgress(), basic: { best: 9, passed: true, attempts: 1 } };
    let state = { ...emptyState(), progress: { '7': passedAllButChallenge, '3': basicOnly } };
    expect(modulePreviewDone(state, net.modules[0])).toBe(false);
    expect(modulePreviewDone(state, net.modules[6])).toBe(false);
    expect(modulePreviewDone(state, net.modules[2])).toBe(true);
    expect(previewDoneCount(state, net.modules)).toBe(1);

    state = {
      ...state,
      progress: { ...state.progress, '7': { ...passedAllButChallenge, challenge: { best: 8, passed: true, attempts: 1 } } },
    };
    expect(modulePreviewDone(state, net.modules[6])).toBe(true);
    expect(previewDoneCount(state, net.modules)).toBe(2);
  });

  it('uses Nowcoder transitional questions or declared card transitions for improve tiers', () => {
    for (const id of TIER_SUBJECTS) {
      const modules = SUBJECTS[id].modules;
      const improve = modules.flatMap((m) => m.levels.improve);
      const challenge = modules.flatMap((m) => m.levels.challenge);
      expect(improve.length).toBeGreaterThanOrEqual(50);
      for (const mod of modules) {
        for (const q of mod.levels.improve) {
          // 允许“牛客题 + 如实标注的卡内自编过渡题”两种来源
          expect(q.source.startsWith('牛客网专项练习·') || q.source === '本节点知识卡·过渡题（自编）').toBe(true);
        }
      }
      const challengeStems = new Set(challenge.map((q) => q.q.replace(/\s+/g, '')));
      expect(improve.some((q) => challengeStems.has(q.q.replace(/\s+/g, '')))).toBe(false);
    }
  });

  it('challenge tiers use real exam questions, declared Nowcoder hard questions, or declared authored syllabus applications', () => {
    const nowcoderNodes = new Set(['network-01', 'db-02']);
    let nowcoderCount = 0;
    for (const id of TIER_SUBJECTS) {
      const modules = SUBJECTS[id].modules;
      expect(modules.flatMap((m) => m.levels.challenge).length).toBeGreaterThanOrEqual(50);
      for (const mod of modules) {
        const allowedNowcoder = nowcoderNodes.has(`${id}-${String(mod.id).padStart(2, '0')}`);
        for (const q of mod.levels.challenge) {
          if (q.source === '牛客网真题·难题') {
            expect(allowedNowcoder, `${id}-${mod.id} ${q.id} nowcoder not allowed`).toBe(true);
            nowcoderCount += 1;
          } else if (q.source === '本节点知识卡·综合应用题（自编）') {
            expect(q.syllabusId, `${q.id} authored challenge must carry syllabusId`).toBeTruthy();
          } else {
            expect(q.source).toMatch(/\d{4}年(\d{1,2}月)?(408|04735)真题第\d+题/);
          }
        }
      }
    }
    expect(nowcoderCount).toBe(11);
  });

  it('rebuilt modules are strictly in-card, cover every knowledge point, and carry compliant sources', () => {
    const rebuiltSubjects = Object.keys(REBUILT_COVERAGE) as (keyof typeof REBUILT_COVERAGE)[];
    for (const subject of rebuiltSubjects) {
      for (const [moduleNo, cov] of Object.entries(REBUILT_COVERAGE[subject]) as [
        string,
        (typeof REBUILT_COVERAGE)[typeof subject][number],
      ][]) {
        const mod = SUBJECTS[subject].modules[Number(moduleNo) - 1];
        expect(mod).toBeTruthy();
        expect(mod.id).toBe(Number(moduleNo));
        const kpIds = new Set(cov.kps.map((k) => k.id));
        expect(kpIds.size).toBeGreaterThan(0);

        // 每档至少保留 10 道核心题；考纲补齐题追加在核心题之后，核心题 ID 与重建清单逐一对应
        const core = TIER_ORDER.flatMap((tier) => mod.levels[tier].slice(0, cov.tiers[tier].length));
        for (const tier of TIER_ORDER) {
          expect(mod.levels[tier].length).toBeGreaterThanOrEqual(cov.tiers[tier].length);
          expect(mod.levels[tier].slice(0, cov.tiers[tier].length).map((q) => q.id)).toEqual(cov.tiers[tier]);
        }
        expect(Object.keys(cov.questionKps).sort()).toEqual(core.map((q) => q.id).sort());

        // 严格在卡内：核心题至少命中 1 个本节点 KP，且所有 KP 编号都在冻结范围内
        for (const q of core) {
          const kps = cov.questionKps[q.id];
          expect(kps, `${q.id} missing kp mapping`).toBeTruthy();
          expect(kps.length).toBeGreaterThan(0);
          for (const k of kps) expect(kpIds.has(k), `${q.id} -> ${k} out of card`).toBe(true);
        }

        // 覆盖全部知识点：核心 30 题合起来每个 KP 至少被 1 道题覆盖
        const covered = new Set(Object.values(cov.questionKps).flat());
        expect(cov.kps.filter((k) => !covered.has(k.id))).toEqual([]);

        // 无重复题干（同模块核心三档之间）
        const stems = core.map((q) => q.q.replace(/\s+/g, ''));
        expect(new Set(stems).size).toBe(30);

        // 来源符合：basic 教材同步；improve 牛客或如实标注的卡内过渡题；challenge 准确年份/题号真题
        const coreBasic = mod.levels.basic.slice(0, cov.tiers.basic.length);
        const coreImprove = mod.levels.improve.slice(0, cov.tiers.improve.length);
        const coreChallenge = mod.levels.challenge.slice(0, cov.tiers.challenge.length);
        for (const q of coreBasic) expect(q.source).toMatch(/^(《|教材第|本节点知识卡·教材同步补写|牛客博客《计算机网络试题库》)/);
        for (const q of coreImprove) {
          expect(q.source.startsWith('牛客网专项练习·') || q.source === '本节点知识卡·过渡题（自编）').toBe(true);
        }
        for (const q of coreChallenge) {
          if (cov.challengeKind === 'exam') {
            expect(q.source).toMatch(/\d{4}年(\d{1,2}月)?(408|04735)真题第\d+题/);
          } else {
            const isExam = /\d{4}年(\d{1,2}月)?(408|04735)真题第\d+题/.test(q.source);
            const isNowcoder = q.source === '牛客网真题·难题';
            expect(isExam || isNowcoder, `${q.id} bad challenge source: ${q.source}`).toBe(true);
            if (isNowcoder) {
              expect(cov.evidence[q.id], `${q.id} missing evidenceUrl`).toBeTruthy();
              expect(cov.evidence[q.id]).toMatch(/nowcoder\.(com|net)/);
            }
          }
        }
        const nowcoderChallenge = coreChallenge.filter((q) => q.source === '牛客网真题·难题');
        if (cov.challengeKind === 'exam') {
          expect(nowcoderChallenge).toHaveLength(0);
        } else {
          expect(nowcoderChallenge.length).toBeGreaterThan(0);
          for (const q of nowcoderChallenge) expect(cov.evidence[q.id]).toBeTruthy();
        }

        // 非复用（教材补写 / 卡内过渡）题目已在 authored 清单如实登记，且 source 与登记一致
        const authoredBasic = coreBasic.filter((q) => cov.authored.basic.includes(q.id));
        const authoredImprove = coreImprove.filter((q) => cov.authored.improve.includes(q.id));
        expect(authoredBasic).toHaveLength(cov.authored.basic.length);
        expect(authoredImprove).toHaveLength(cov.authored.improve.length);
        for (const q of authoredImprove) expect(q.source).toBe('本节点知识卡·过渡题（自编）');
      }
    }
  });

  it('integrates all 25 syllabus points into the 5 knowledge modules and gives every new point three-tier questions', () => {
    for (const id of TIER_SUBJECTS) {
      const points = SYLLABUS[id];
      const modules = SUBJECTS[id].modules;
      expect(points).toHaveLength(25);
      expect(points.every((p) => p.moduleId != null)).toBe(true);
      for (const mod of modules) {
        if (points.some((p) => p.moduleId === mod.id)) continue;
        // 计网 W2 模块 06—10 不重复挂官方 25 考点，知识点覆盖在 W2_COVERAGE 校验
        expect(id).toBe('network');
        expect(W2_COVERAGE[String(mod.id)], `network module ${mod.id} missing W2 coverage`).toBeTruthy();
      }
      const newPoints = points.filter((p) => p.status === 'missing');
      for (const p of newPoints) {
        const mod = modules.find((m) => m.id === p.moduleId);
        expect(mod, `${p.id} has no module`).toBeTruthy();
        for (const tier of TIER_ORDER) {
          const tagged = mod!.levels[tier].filter((q) => q.syllabusId === p.id);
          expect(tagged, `${p.id} missing ${tier} question`).toHaveLength(1);
          expect(tagged[0].options).toHaveLength(4);
          expect(tagged[0].explain.length).toBeGreaterThan(0);
          expect(SUBJECTS[id].allQuestions[tagged[0].id]).toBeTruthy();
        }
      }
    }
    expect(TIER_SUBJECTS.reduce((n, id) => n + SYLLABUS[id].filter((p) => p.status === 'missing').length, 0)).toBe(28);
  });
});
