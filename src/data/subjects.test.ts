import { describe, expect, it } from 'vitest';
import { SUBJECT_ORDER, SUBJECTS, TIER_ORDER } from './subjects';
import { REBUILT_COVERAGE, type RebuiltModuleCoverage } from './coverage';
import { emptyModuleProgress, emptyRoot, emptyState, normalizeRoot } from '../state/study';
import { modulePreviewDone, previewDoneCount } from '../state/selectors';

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
      expect(s.mock.questions.every((q) => q && q.options.length === 4)).toBe(true);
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

  it('requires all tiers for simple modules and basic only for complex modules as preview', () => {
    const net = SUBJECTS.network;
    expect(net.modules.map((m) => m.preview)).toEqual(['full', 'full', 'basic', 'full', 'basic']);
    expect(SUBJECTS.ds.modules.map((m) => m.preview)).toEqual(['full', 'basic', 'basic', 'basic', 'basic']);
    expect(SUBJECTS.db.modules.map((m) => m.preview)).toEqual(['full', 'basic', 'full', 'basic', 'basic']);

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

  it('uses Nowcoder transitional questions for improve tiers (self-authored card transitions only in rebuilt modules)', () => {
    for (const id of SUBJECT_ORDER) {
      const modules = SUBJECTS[id].modules;
      const improve = modules.flatMap((m) => m.levels.improve);
      const challenge = modules.flatMap((m) => m.levels.challenge);
      expect(improve).toHaveLength(50);
      for (const mod of modules) {
        const rebuilt = Boolean((REBUILT_COVERAGE as Partial<Record<string, Record<number, RebuiltModuleCoverage>>>)[id]?.[mod.id]);
        for (const q of mod.levels.improve) {
          if (rebuilt) {
            // 重建节点允许“牛客题 + 如实标注的卡内自编过渡题”两种来源
            expect(q.source.startsWith('牛客网专项练习·') || q.source === '本节点知识卡·过渡题（自编）').toBe(true);
          } else {
            expect(q.source).toMatch(/^牛客网专项练习·/);
          }
        }
      }
      const challengeStems = new Set(challenge.map((q) => q.q.replace(/\s+/g, '')));
      expect(improve.some((q) => challengeStems.has(q.q.replace(/\s+/g, '')))).toBe(false);
    }
  });

  it('challenge tiers use only real exam questions or declared Nowcoder hard questions', () => {
    const nowcoderNodes = new Set(['network-01', 'network-02', 'network-03', 'network-04', 'network-05', 'db-01', 'db-02', 'db-03']);
    let nowcoderCount = 0;
    for (const id of SUBJECT_ORDER) {
      const modules = SUBJECTS[id].modules;
      expect(modules.flatMap((m) => m.levels.challenge)).toHaveLength(50);
      for (const mod of modules) {
        const allowedNowcoder = nowcoderNodes.has(`${id}-${String(mod.id).padStart(2, '0')}`);
        for (const q of mod.levels.challenge) {
          if (q.source === '牛客网真题·难题') {
            expect(allowedNowcoder, `${id}-${mod.id} ${q.id} nowcoder not allowed`).toBe(true);
            nowcoderCount += 1;
          } else {
            expect(q.source).toMatch(/\d{4}年(\d{1,2}月)?(408|04735)真题第\d+题/);
          }
        }
      }
    }
    expect(nowcoderCount).toBe(51);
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

        // 每档 10 题，且题目 ID 与重建清单逐一对应
        const all = TIER_ORDER.flatMap((tier) => mod.levels[tier]);
        for (const tier of TIER_ORDER) {
          expect(mod.levels[tier]).toHaveLength(10);
          expect(mod.levels[tier].map((q) => q.id)).toEqual(cov.tiers[tier]);
        }
        expect(Object.keys(cov.questionKps).sort()).toEqual(all.map((q) => q.id).sort());

        // 严格在卡内：每题至少命中 1 个本节点 KP，且所有 KP 编号都在冻结范围内
        for (const q of all) {
          const kps = cov.questionKps[q.id];
          expect(kps, `${q.id} missing kp mapping`).toBeTruthy();
          expect(kps.length).toBeGreaterThan(0);
          for (const k of kps) expect(kpIds.has(k), `${q.id} -> ${k} out of card`).toBe(true);
        }

        // 覆盖全部知识点：30 题合起来每个 KP 至少被 1 道题覆盖
        const covered = new Set(Object.values(cov.questionKps).flat());
        expect(cov.kps.filter((k) => !covered.has(k.id))).toEqual([]);

        // 无重复题干（同模块三档之间）
        const stems = all.map((q) => q.q.replace(/\s+/g, ''));
        expect(new Set(stems).size).toBe(30);

        // 来源符合：basic 教材同步；improve 牛客或如实标注的卡内过渡题；challenge 准确年份/题号真题
        for (const q of mod.levels.basic) expect(q.source).toMatch(/^(《|教材第|本节点知识卡·教材同步补写|牛客博客《计算机网络试题库》)/);
        for (const q of mod.levels.improve) {
          expect(q.source.startsWith('牛客网专项练习·') || q.source === '本节点知识卡·过渡题（自编）').toBe(true);
        }
        for (const q of mod.levels.challenge) {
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
        const nowcoderChallenge = mod.levels.challenge.filter((q) => q.source === '牛客网真题·难题');
        if (cov.challengeKind === 'exam') {
          expect(nowcoderChallenge).toHaveLength(0);
        } else {
          expect(nowcoderChallenge.length).toBeGreaterThan(0);
          for (const q of nowcoderChallenge) expect(cov.evidence[q.id]).toBeTruthy();
        }

        // 非复用（教材补写 / 卡内过渡）题目已在 authored 清单如实登记，且 source 与登记一致
        const authoredBasic = mod.levels.basic.filter((q) => cov.authored.basic.includes(q.id));
        const authoredImprove = mod.levels.improve.filter((q) => cov.authored.improve.includes(q.id));
        expect(authoredBasic).toHaveLength(cov.authored.basic.length);
        expect(authoredImprove).toHaveLength(cov.authored.improve.length);
        for (const q of authoredImprove) expect(q.source).toBe('本节点知识卡·过渡题（自编）');
      }
    }
  });
});
