import { describe, expect, it } from 'vitest';
import { SUBJECTS } from './subjects';
import { W2_ALL_QUESTIONS, W2_COVERAGE, W2_MOCK, W2_MODULES, W2_SYLLABUS } from './network-w2';
import { SYLLABUS } from './syllabus';

const CARD_TITLES = ['数据通信与性能指标', '传输介质与复用', '数据交换：电路、报文、分组', '网络互联设备与层次', '以太网、CSMA/CD 与 VLAN'];
const TIERS = ['basic', 'improve', 'challenge'] as const;
const norm = (s: string) => s.replace(/\s+/g, '');

describe('计网 W2 专项固定题库（王依然 2027-01-02 课前讲义 5 张知识卡）', () => {
  it('对齐 W2 五张知识卡：5 个节点同序同名，每节点三档各 10 题', () => {
    const w2 = SUBJECTS.networkW2;
    expect(w2.modules).toHaveLength(5);
    expect(w2.modules.map((m) => m.title)).toEqual(CARD_TITLES);
    expect(w2.modules.map((m) => m.no)).toEqual(['01', '02', '03', '04', '05']);
    // 与 W1 同口径：01/04/05 简单节点三档全过，02/03 复杂节点课前只要求基础关
    expect(w2.modules.map((m) => m.preview)).toEqual(['full', 'basic', 'basic', 'full', 'full']);
    for (const mod of w2.modules) {
      for (const tier of TIERS) {
        expect(mod.levels[tier], `${mod.no}/${tier}`).toHaveLength(10);
        for (const q of mod.levels[tier]) {
          expect(q.options).toHaveLength(4);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(4);
          expect(q.source.length).toBeGreaterThan(0);
          expect(q.explain.length).toBeGreaterThan(10);
          expect(q.topic).toBe(mod.title);
          expect(q.syllabusId, `${q.id} missing syllabusId`).toMatch(/^networkW2-(0[1-9]|1\d|2[0-5])$/);
        }
      }
      expect(mod.mini.options).toHaveLength(4);
      expect(mod.mini.id).toMatch(/^w2m[1-5]$/);
    }
    expect(W2_MOCK.questions).toHaveLength(20);
    expect(W2_MOCK.questions.every((q) => q && q.options.length === 4)).toBe(true);
  });

  it('题源如实标注：基础=知识卡教材同步；提升=知识卡过渡题/牛客专项练习；挑战=408 真题 28 道 + 自编综合应用题 22 道', () => {
    let exam408 = 0;
    let authoredChallenge = 0;
    let authoredBasic = 0;
    let authoredImprove = 0;
    let nowcoder = 0;
    for (const mod of SUBJECTS.networkW2.modules) {
      for (const q of mod.levels.basic) {
        expect(q.source).toMatch(/^本节点知识卡·教材同步补写（教材第/);
        authoredBasic += 1;
      }
      for (const q of mod.levels.improve) {
        const okNowcoder = q.source === '牛客网专项练习·计算机网络';
        const okTransition = q.source === '本节点知识卡·过渡题（自编）';
        expect(okNowcoder || okTransition, `${q.id} bad improve source ${q.source}`).toBe(true);
        if (okNowcoder) nowcoder += 1;
        else authoredImprove += 1;
      }
      for (const q of mod.levels.challenge) {
        if (/^\d{4}年408真题第\d+题$/.test(q.source)) exam408 += 1;
        else {
          expect(q.source, `${q.id} bad challenge source`).toBe('本节点知识卡·综合应用题（自编）');
          expect(q.syllabusId, `${q.id} authored challenge needs syllabusId`).toBeTruthy();
          authoredChallenge += 1;
        }
      }
    }
    expect(exam408).toBe(28);
    expect(authoredChallenge).toBe(22);
    expect(authoredBasic).toBe(50);
    expect(authoredImprove).toBe(46);
    expect(nowcoder).toBe(4);
    expect(exam408 + authoredChallenge).toBe(50);
    // 每节点挑战关 10 题不重复；全部 150 题题干不重复
    const stems = SUBJECTS.networkW2.modules.flatMap((m) => TIERS.flatMap((t) => m.levels[t].map((q) => norm(q.q))));
    expect(new Set(stems).size).toBe(150);
  });

  it('挑战关 408 真题出处不可与题库池矛盾，含原卷题图的题已如实标注', () => {
    const w2 = SUBJECTS.networkW2;
    const exams = w2.modules.flatMap((m) => m.levels.challenge.filter((q) => q.source.includes('408真题')));
    // 2017—2026 年 15 道 + 2014—2016 年备用年份 13 道；每题年份题号唯一
    expect(new Set(exams.map((q) => q.source)).size).toBe(exams.length);
    const recent = exams.filter((q) => /^(2017|2018|2019|2020|2021|2022|2023|2024|2025|2026)年/.test(q.source));
    expect(recent.length).toBe(15);
    const figs = w2.modules.flatMap((m) => TIERS.flatMap((t) => m.levels[t].filter((q) => q.figure)));
    expect(figs.length).toBe(9);
    for (const q of figs) expect(q.source).toMatch(/^\d{4}年408真题第\d+题$/);
  });

  it('25 个知识卡知识点（每节点 5 个）在三档核心题中全覆盖，且题→知识点映射合法', () => {
    const w2 = SUBJECTS.networkW2;
    expect(Object.keys(W2_COVERAGE).sort()).toEqual(['1', '2', '3', '4', '5']);
    for (const mod of w2.modules) {
      const cov = W2_COVERAGE[String(mod.id)];
      expect(cov.title).toBe(mod.title);
      const kpIds = new Set(cov.kps.map((k) => k.id));
      expect([...kpIds].sort()).toEqual(['K1', 'K2', 'K3', 'K4', 'K5']);
      for (const tier of TIERS) {
        expect(cov.tiers[tier]).toEqual(mod.levels[tier].map((q) => q.id));
      }
      const core = TIERS.flatMap((t) => mod.levels[t]);
      expect(Object.keys(cov.questionKps).sort()).toEqual(core.map((q) => q.id).sort());
      for (const q of core) {
        const kps = cov.questionKps[q.id];
        expect(kps.length, `${q.id} kp mapping`).toBeGreaterThan(0);
        for (const k of kps) expect(kpIds.has(k), `${q.id} -> ${k} out of card`).toBe(true);
      }
      const covered = new Set(Object.values(cov.questionKps).flat());
      expect([...covered].sort()).toEqual(['K1', 'K2', 'K3', 'K4', 'K5']);
      // 基础关每个知识点至少 2 题；提升关与挑战关也必须覆盖全部 5 个知识点
      for (const k of kpIds) {
        const basicHits = cov.tiers.basic.filter((id) => cov.questionKps[id].includes(k));
        expect(basicHits.length, `basic ${k}`).toBeGreaterThanOrEqual(2);
        expect(cov.tiers.improve.some((id) => cov.questionKps[id].includes(k)), `improve ${k}`).toBe(true);
        expect(cov.tiers.challenge.some((id) => cov.questionKps[id].includes(k)), `challenge ${k}`).toBe(true);
      }
      // 自编题清单与来源一致
      for (const id of cov.authored.basic) expect(W2_ALL_QUESTIONS[id].source.startsWith('本节点知识卡·教材同步补写（')).toBe(true);
      for (const id of cov.authored.improve) expect(W2_ALL_QUESTIONS[id].source).toBe('本节点知识卡·过渡题（自编）');
      for (const id of cov.authored.challenge) expect(W2_ALL_QUESTIONS[id].source).toBe('本节点知识卡·综合应用题（自编）');
      for (const id of cov.nowcoderReuse) expect(W2_ALL_QUESTIONS[id].source).toBe('牛客网专项练习·计算机网络');
      for (const id of cov.exam408) expect(W2_ALL_QUESTIONS[id].source).toMatch(/^\d{4}年408真题第\d+题$/);
    }
  });

  it('W2 知识卡 25 个知识点注册进 SYLLABUS，每节点 5 个、全部已覆盖', () => {
    expect(W2_SYLLABUS).toHaveLength(25);
    expect(SYLLABUS.networkW2).toBe(W2_SYLLABUS);
    expect(W2_SYLLABUS.every((p, i) => p.id === `networkW2-${String(i + 1).padStart(2, '0')}`)).toBe(true);
    expect(W2_SYLLABUS.every((p) => p.status === 'covered' && p.card.length > 10)).toBe(true);
    for (let m = 1; m <= 5; m += 1) {
      expect(W2_SYLLABUS.filter((p) => p.moduleId === m)).toHaveLength(5);
    }
  });
});
