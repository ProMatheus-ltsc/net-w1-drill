import { describe, expect, it } from 'vitest';
import { EN_ALL_QUESTIONS, EN_MODULES } from './english-modules';
import { ENGLISH_SYLLABUS, englishModuleSyllabus } from './english-syllabus';
import { ENGLISH_QUESTIONS } from './english';
import { SUBJECTS, TIER_ORDER } from './subjects';
import { emptyModuleProgress, emptyState } from '../state/study';
import { modulePassedCount, nextTask, tierUnlocked } from '../state/selectors';

const ZPD_ORDER = [
  '词汇辨析与词组搭配',
  '语法基石：时态、语态与非谓语',
  '从句与特殊句式',
  '完形填空：语境与搭配',
  '阅读理解：定位、主旨、推断与词义',
  '翻译：英译汉与汉译英',
  '短文写作与考场策略',
];

const LABELS: Record<string, string> = {
  mini: '本节点知识卡·读后小练（自编，非官方真题）',
  basic: '本节点知识卡·基础自测（自编，非官方真题）',
  improve: '本节点知识卡·过渡题（自编，非官方真题）',
  challenge: '本节点知识卡·综合应用题（自编，非官方真题）',
};

const chinese = (text: string) => (text.match(/[\u4e00-\u9fff]/g) ?? []).length;

describe('学位英语知识点 + 三档练习（按最近发展区编排）', () => {
  it('7 个知识点模块按 ZPD 顺序排列：词汇与搭配 → 语法基石 → 从句句式 → 完形 → 阅读 → 翻译 → 写作与考场策略', () => {
    expect(EN_MODULES).toHaveLength(7);
    expect(EN_MODULES.map((m) => m.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(EN_MODULES.map((m) => m.no)).toEqual(['01', '02', '03', '04', '05', '06', '07']);
    expect(EN_MODULES.map((m) => m.title)).toEqual(ZPD_ORDER);
    // 只有起步模块（词汇与搭配）要求三档全通关，其余为综合模块（基础关必过）
    expect(EN_MODULES.filter((m) => m.preview === 'full').map((m) => m.id)).toEqual([1]);
    expect(EN_MODULES.slice(1).every((m) => m.preview === 'basic')).toBe(true);
  });

  it('28 个学位英语考纲考点（en-02…en-29）全部唯一并入 7 个模块，每张知识卡承接前置并指向下一步', () => {
    expect(ENGLISH_SYLLABUS).toHaveLength(28);
    expect(ENGLISH_SYLLABUS.map((p) => p.id).sort()).toEqual(Array.from({ length: 28 }, (_, i) => `en-${String(i + 2).padStart(2, '0')}`));
    const mapped = EN_MODULES.flatMap((m) => englishModuleSyllabus(m.id).map((p) => p.id));
    expect(new Set(mapped).size).toBe(28);
    expect(mapped).toHaveLength(28);
    for (const mod of EN_MODULES) {
      expect(englishModuleSyllabus(mod.id).length, `module ${mod.id} syllabus`).toBeGreaterThanOrEqual(2);
      // 每张卡都要有“先接上你已经会的”与“下一步”，体现最近发展区的前置—支架—后续
      expect(mod.content, `module ${mod.id} card`).toContain('先接上你已经会的');
      expect(mod.content, `module ${mod.id} card`).toContain('下一步');
      expect(mod.content).toContain('note-box');
      expect(mod.content).not.toMatch(/<script|<style|<img|<svg|<iframe|javascript:/i);
      expect(chinese(mod.content)).toBeGreaterThanOrEqual(800);
      expect(mod.tip.trim().length).toBeGreaterThan(6);
      expect(mod.source).toContain('非官方真题');
      // 指导性：方法总览表 + 步骤 + 判据 + 常见错因 + 考场动作 + 模板/自查清单
      for (const kw of ['方法总览', '步骤', '判据', '错因', '考场', '自查', '<table', '<th']) {
        expect(mod.content, `module ${mod.id} card missing ${kw}`).toContain(kw);
      }
      expect(englishModuleSyllabus(mod.id).every((p) => chinese(p.card) >= 40)).toBe(true);
    }
    // 每张卡都提到后续模块的承接关系（最后一张写整卷模考/复盘）
    for (const mod of EN_MODULES.slice(0, -1)) {
      const next = mod.content.slice(mod.content.lastIndexOf('下一步'));
      expect(next, `module ${mod.id} next step`).toMatch(/模块\s*0?\d|下一步|整卷/);
    }
  });

  it('每模块 3 档 × 10 题 + 1 道读后小练；每档覆盖本模块全部考点，题号连续且全局唯一', () => {
    for (const mod of EN_MODULES) {
      const kps = englishModuleSyllabus(mod.id).map((p) => p.id);
      expect(mod.mini.id).toBe(`en${mod.id}m`);
      expect(mod.mini.topic).toBe(mod.title);
      expect(mod.mini.source).toBe(LABELS.mini);
      expect(kps).toContain(mod.mini.syllabusId);
      for (const tier of TIER_ORDER) {
        const list = mod.levels[tier];
        expect(list, `module ${mod.id} ${tier}`).toHaveLength(10);
        const letter = tier === 'basic' ? 'b' : tier === 'improve' ? 'i' : 'c';
        expect(list.map((q) => q.id)).toEqual(Array.from({ length: 10 }, (_, i) => `en${mod.id}${letter}${String(i + 1).padStart(2, '0')}`));
        for (const kp of kps) {
          expect(list.filter((q) => q.syllabusId === kp).length, `module ${mod.id} ${tier} covers ${kp}`).toBeGreaterThanOrEqual(1);
        }
        for (const q of list) {
          expect(q.topic).toBe(mod.title);
          expect(q.source).toBe(LABELS[tier]);
          expect(kps).toContain(q.syllabusId);
          expect(q.options).toHaveLength(4);
          expect(new Set(q.options).size).toBe(4);
          expect(q.options.every((o) => o.trim().length > 0 && !/^[A-D][.、)]\s*/.test(o))).toBe(true);
          expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4).toBe(true);
          expect(chinese(q.explain)).toBeGreaterThanOrEqual(28);
          // 解析要示范方法步骤（编号/箭头/先后顺序）
          expect(q.explain, `module ${mod.id} ${q.id} explain lacks steps`).toMatch(/(①|→|先|第一步|步骤)/);
          expect(q.source).toContain('非官方真题');
          expect((q.passage === undefined) === (q.passageLabel === undefined)).toBe(true);
        }
        // 答案下标分布均衡：每个下标至少 1 次，任一不超过 4 次
        const dist = [0, 0, 0, 0];
        for (const q of list) dist[q.answer] += 1;
        expect(Math.min(...dist), `module ${mod.id} ${tier} answer spread ${dist.join('/')}`).toBeGreaterThanOrEqual(1);
        expect(Math.max(...dist), `module ${mod.id} ${tier} answer spread ${dist.join('/')}`).toBeLessThanOrEqual(4);
      }
    }
    expect(Object.keys(EN_ALL_QUESTIONS)).toHaveLength(7 * 30 + 7);
    // 不与整卷模拟卷（二）题号冲突
    expect(Object.keys(EN_ALL_QUESTIONS).some((id) => /^en2-/.test(id))).toBe(false);
  });

  it('三档 30 题互不重复，也不与模拟卷（二）客观题重复；同一材料下的多题共用同一段原文', () => {
    const stems = new Set<string>();
    const norm = (s: string) => s.replace(/\s+/g, '').toLowerCase();
    for (const q of ENGLISH_QUESTIONS) stems.add(norm(q.q));
    const mockCount = stems.size;
    for (const mod of EN_MODULES) {
      const seen = new Set<string>();
      for (const tier of TIER_ORDER) {
        for (const q of mod.levels[tier]) {
          const key = norm(q.q);
          expect(seen.has(key), `module ${mod.id} duplicate stem: ${q.q.slice(0, 40)}`).toBe(false);
          seen.add(key);
          stems.add(key);
        }
      }
    }
    expect(stems.size).toBe(mockCount + 7 * 30);
    for (const mod of EN_MODULES) {
      for (const tier of TIER_ORDER) {
        const groups = new Map<string, Set<string>>();
        for (const q of mod.levels[tier]) {
          if (!q.passage) continue;
          const label = q.passageLabel!;
          if (!groups.has(label)) groups.set(label, new Set());
          groups.get(label)!.add(q.passage!);
        }
        for (const [label, set] of groups) expect(set.size, `module ${mod.id} ${tier} ${label}`).toBe(1);
      }
    }
  });

  it('题目均为自编模拟题（非官方真题），不出现“官方真题”表述；阅读 / 完形 / 翻译 / 写作模块用材料与四选一形式练', () => {
    const all = JSON.stringify(EN_MODULES);
    expect(/(?<!非)官方真题/.test(all)).toBe(false);
    expect(all).not.toContain('真题改编');
    // 阅读与完形模块的挑战关带篇章材料（四选一客观题）
    const cloze = EN_MODULES.find((m) => m.id === 4)!;
    const reading = EN_MODULES.find((m) => m.id === 5)!;
    expect(cloze.levels.challenge.filter((q) => q.passage).length).toBeGreaterThanOrEqual(5);
    expect(reading.levels.challenge.filter((q) => q.passage).length).toBeGreaterThanOrEqual(5);
    // 翻译与写作模块全部为四选一客观题（4 个选项），不出主观作文题
    for (const id of [6, 7]) {
      const mod = EN_MODULES.find((m) => m.id === id)!;
      for (const tier of TIER_ORDER) {
        expect(mod.levels[tier].every((q) => q.options.length === 4 && !/写一篇|Write an essay|不少于\s*120\s*词/i.test(q.q))).toBe(true);
      }
    }
  });

  it('英语科目与三轮状态：模块 1—7 进度存入 english 子状态，同模块基础关过关后才解锁提升关', () => {
    const en = SUBJECTS.english;
    expect(en.modules).toBe(EN_MODULES);
    expect(en.allQuestions['en1b01']).toBe(EN_MODULES[0].levels.basic[0]);
    expect(en.allQuestions['en7c10']).toBe(EN_MODULES[6].levels.challenge[9]);
    expect(en.allQuestions['en2-01']).toBe(ENGLISH_QUESTIONS[0]);

    const base = emptyState();
    expect(tierUnlocked(base, 1, 'basic')).toBe(true);
    expect(tierUnlocked(base, 1, 'improve')).toBe(false);
    expect(nextTask(base, en.modules)).toMatchObject({ moduleId: 1, tier: 'basic', to: '/practice/1/basic' });

    const afterBasic = {
      ...base,
      progress: {
        '1': {
          ...emptyModuleProgress(),
          basic: { ...emptyModuleProgress().basic, attempts: 1, best: 8, passed: true },
        },
      },
    };
    expect(tierUnlocked(afterBasic, 1, 'improve')).toBe(true);
    expect(tierUnlocked(afterBasic, 1, 'challenge')).toBe(false);
    expect(modulePassedCount(afterBasic, 1)).toBe(1);
    expect(nextTask(afterBasic, en.modules)).toMatchObject({ moduleId: 1, tier: 'improve', to: '/practice/1/improve' });
  });
});