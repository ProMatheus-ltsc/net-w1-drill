import { describe, expect, it } from 'vitest';
import { SUBJECT_ORDER, SUBJECTS, TIER_SUBJECTS } from './subjects';
import { W2_ALL_QUESTIONS, W2_COVERAGE, W2_MODULES } from './network-w2';

const CARD_TITLES = ['数据通信与性能指标', '传输介质与复用', '数据交换：电路、报文、分组', '网络互联设备与层次', '以太网、CSMA/CD 与 VLAN'];
const TIERS = ['basic', 'improve', 'challenge'] as const;
const norm = (s: string) => s.replace(/\s+/g, '');

/** W2 五张知识卡已并入「计算机网络技术」，作为该科目模块 06—10（id 6—10，标题带「W2 ·」前缀）。 */
const w2Modules = SUBJECTS.network.modules.filter((m) => m.id >= 6 && m.id <= 10);

describe('计网 W2 模块 06—10（并入计算机网络技术，王依然 2027-01-02 课前讲义 5 张知识卡）', () => {
  it('W2 不是独立科目：三科专业课不变，W2 作为计网模块 06—10 存在，W1 模块 01—05 原样保留', () => {
    expect(TIER_SUBJECTS).toEqual(['network', 'ds', 'db']);
    expect(SUBJECT_ORDER).toEqual(['network', 'ds', 'db', 'english']);
    expect((SUBJECTS as Record<string, unknown>).networkW2).toBeUndefined();
    const net = SUBJECTS.network;
    expect(net.modules).toHaveLength(18);
    expect(net.modules.map((m) => m.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
    expect(net.modules.slice(0, 5).every((m) => !m.title.startsWith('W2'))).toBe(true);
    expect(net.modules.slice(0, 5).map((m) => m.no)).toEqual(['01', '02', '03', '04', '05']);
    expect(W2_MODULES.map((m) => m.id)).toEqual([6, 7, 8, 9, 10]);
    expect(w2Modules).toEqual(W2_MODULES);
    // W3—W4 模块 11—18（W3 11—14、W4 15—18）单独挂在同一科目下，不改变 W1/W2 顺序
    expect(net.modules.slice(10).map((m) => m.id)).toEqual([11, 12, 13, 14, 15, 16, 17, 18]);
  });

  it('对齐 W2 五张知识卡：模块 06—10 同序同名（W2 · 前缀），每模块三档各 10 题且都挂在计网科目下', () => {
    expect(w2Modules).toHaveLength(5);
    expect(w2Modules.map((m) => m.title)).toEqual(CARD_TITLES.map((t) => `W2 · ${t}`));
    expect(w2Modules.map((m) => m.no)).toEqual(['06', '07', '08', '09', '10']);
    // 三档全过按知识点难度定：02/03 挑战关为卡内自编概念题→三档全过；01/04/05 含 408 计算/图题→课前只要求基础关
    expect(w2Modules.map((m) => m.preview)).toEqual(['basic', 'full', 'full', 'basic', 'basic']);
    for (const mod of w2Modules) {
      for (const tier of TIERS) {
        expect(mod.levels[tier], `${mod.no}/${tier}`).toHaveLength(10);
        for (const q of mod.levels[tier]) {
          expect(q.options).toHaveLength(4);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(4);
          expect(q.source.length).toBeGreaterThan(0);
          expect(q.explain.length).toBeGreaterThan(10);
          expect(q.topic).toBe(mod.title);
          expect(q.syllabusId, `${q.id} missing syllabusId`).toMatch(/^net-w2-(0[1-9]|1\d|2[0-5])$/);
          // 全部 W2 题都能在「计算机网络技术」科目题库中按 id 取到
          expect(SUBJECTS.network.allQuestions[q.id], `${q.id} not registered in network.allQuestions`).toBeTruthy();
        }
      }
      expect(mod.mini.options).toHaveLength(4);
      expect(mod.mini.id).toMatch(/^w2m[1-5]$/);
      expect(mod.mini.topic).toBe(mod.title);
      expect(SUBJECTS.network.allQuestions[mod.mini.id]).toBeTruthy();
    }
  });

  it('题源如实标注：基础=知识卡教材同步；提升=知识卡过渡题/牛客专项练习；挑战=教材范围内 408 真题 12 道 + 自编综合应用题 38 道', () => {
    let exam408 = 0;
    let authoredChallenge = 0;
    let authoredBasic = 0;
    let authoredImprove = 0;
    let nowcoder = 0;
    for (const mod of w2Modules) {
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
    expect(exam408).toBe(12);
    expect(authoredChallenge).toBe(38);
    expect(authoredBasic).toBe(50);
    expect(authoredImprove).toBe(46);
    expect(nowcoder).toBe(4);
    expect(exam408 + authoredChallenge).toBe(50);
    // 每节点挑战关 10 题不重复；W2 全部 150 题题干不重复
    const stems = w2Modules.flatMap((m) => TIERS.flatMap((t) => m.levels[t].map((q) => norm(q.q))));
    expect(new Set(stems).size).toBe(150);
  });

  it('挑战关 408 真题出处不可与题库池矛盾，含原卷题图的题已如实标注', () => {
    const exams = w2Modules.flatMap((m) => m.levels.challenge.filter((q) => q.source.includes('408真题')));
    // 仅保留教材涉及的 408 真题 12 道（2017—2026 年 6 道 + 2013—2016 年 6 道）；每题年份题号唯一
    expect(exams.length).toBe(12);
    expect(new Set(exams.map((q) => q.source)).size).toBe(exams.length);
    const recent = exams.filter((q) => /^(2017|2018|2019|2020|2021|2022|2023|2024|2025|2026)年/.test(q.source));
    expect(recent.length).toBe(6);
    const figs = w2Modules.flatMap((m) => TIERS.flatMap((t) => m.levels[t].filter((q) => q.figure)));
    expect(figs.length).toBe(6);
    for (const q of figs) expect(q.source).toMatch(/^\d{4}年408真题第\d+题$/);
  });

  it('25 个知识卡知识点（每节点 5 个）在三档核心题中全覆盖，且题→知识点映射合法', () => {
    expect(Object.keys(W2_COVERAGE).sort()).toEqual(['10', '6', '7', '8', '9']);
    for (const mod of w2Modules) {
      const cov = W2_COVERAGE[String(mod.id)];
      expect(cov, `missing W2 coverage for module ${mod.id}`).toBeTruthy();
      expect(mod.title).toBe(`W2 · ${cov.title}`);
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
        // syllabusId（net-w2-01..25）与该题所属模块/知识点一致
        const globalNo = Number(q.syllabusId!.slice(-2));
        expect(Math.floor((globalNo - 1) / 5) + 6, `${q.id} syllabusId module mismatch`).toBe(mod.id);
        const kpNo = `K${((globalNo - 1) % 5) + 1}`;
        expect(kps, `${q.id} syllabusId ${q.syllabusId} not in questionKps`).toContain(kpNo);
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
});
