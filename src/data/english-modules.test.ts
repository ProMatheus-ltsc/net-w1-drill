import { describe, expect, it } from 'vitest';
import {
  EN_ALL_QUESTIONS,
  EN_METHOD_CARDS,
  EN_NODES,
  EN_NODE_COUNT,
  EN_QUESTIONS_PER_TIER,
  EN_TIER_PASS,
  EN_TIER_QUESTION_COUNT,
} from './english-modules';
import { ENGLISH_SYLLABUS } from './english-syllabus';
import { ENGLISH_QUESTIONS } from './english';
import { SUBJECTS, TIER_ORDER, passLine } from './subjects';
import { emptyModuleProgress, emptyRoot, emptyState, normalizeEnglishState, normalizeRoot, normalizeState, todayKey } from '../state/study';
import { modulePassedCount, nextTask, nodeCompleted, nodeUnlocked, tierUnlocked } from '../state/selectors';
import { enCompletedCount, enProjectedFinish, enRecordCheckin, enRecordReview, enRemainingDays, enStreak, enTodayChecked, enTodayNode, enTotalCheckinDays } from '../state/english';

// 7 大方法模块（方法总纲）顺序：词汇 → 语法 → 从句 → 完形 → 阅读 → 翻译 → 写作与策略
const ZPD_ORDER = [
  '词汇辨析与词组搭配',
  '语法基石：时态、语态与非谓语',
  '从句与特殊句式',
  '完形填空：语境与搭配',
  '阅读理解：定位、主旨、推断与词义',
  '翻译：英译汉与汉译英',
  '短文写作与考场策略',
];

// 每个单点知识点的唯一考纲归属（60 节点表）
const NODE_SYLLABUS: Record<number, string> = {
  1: 'en-06', 2: 'en-24', 3: 'en-23', 4: 'en-06', 5: 'en-23', 6: 'en-07', 7: 'en-07', 8: 'en-07',
  9: 'en-08', 10: 'en-08', 11: 'en-08', 12: 'en-09', 13: 'en-10', 14: 'en-10', 15: 'en-22', 16: 'en-22',
  17: 'en-11', 18: 'en-11', 19: 'en-11', 20: 'en-12', 21: 'en-12', 22: 'en-13', 23: 'en-13', 24: 'en-14', 25: 'en-14', 26: 'en-15', 27: 'en-16',
  28: 'en-26', 29: 'en-26', 30: 'en-26', 31: 'en-27', 32: 'en-27', 33: 'en-26',
  34: 'en-03', 35: 'en-03', 36: 'en-03', 37: 'en-02', 38: 'en-02', 39: 'en-04', 40: 'en-04', 41: 'en-05', 42: 'en-05',
  43: 'en-18', 44: 'en-17', 45: 'en-17', 46: 'en-18', 47: 'en-18', 48: 'en-28', 49: 'en-28', 50: 'en-29',
  51: 'en-19', 52: 'en-19', 53: 'en-19', 54: 'en-20', 55: 'en-20', 56: 'en-21', 57: 'en-21', 58: 'en-25', 59: 'en-25', 60: 'en-25',
};

const MODULE_NODE_COUNTS = [8, 8, 11, 6, 9, 8, 10];

const LABELS: Record<string, string> = {
  mini: '本节点·读后小练（自编，非官方真题）',
  basic: '本节点·基础小练（自编，非官方真题）',
  improve: '本节点·提升小练（自编，非官方真题）',
  challenge: '本节点·挑战小练（自编，非官方真题）',
};

const chinese = (text: string) => (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
const norm = (s: string) => s.replace(/\s+/g, '').toLowerCase();

describe('学位英语 60 个单点知识点 + 三档单点小练（ZPD 阶梯 1→60）', () => {
  it('60 个节点按 1→60 连续排列，每节点标 gatePrev 阶梯解锁，并按 7 大方法模块（8/8/11/6/9/8/10）归属', () => {
    expect(EN_NODE_COUNT).toBe(60);
    expect(EN_NODES).toHaveLength(60);
    expect(EN_NODES.map((n) => n.id)).toEqual(Array.from({ length: 60 }, (_, i) => i + 1));
    expect(EN_NODES.map((n) => n.no)).toEqual(Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(2, '0')));
    expect(EN_NODES.every((n) => n.gatePrev === true)).toBe(true);
    expect(EN_NODES.every((n) => n.preview === 'basic')).toBe(true);
    expect(new Set(EN_NODES.map((n) => n.title)).size).toBe(60);
    for (let mod = 1; mod <= 7; mod += 1) {
      expect(EN_NODES.filter((n) => n.moduleId === mod).length, `method module ${mod} nodes`).toBe(MODULE_NODE_COUNTS[mod - 1]);
    }
    // 节点顺序与所属大模块递进一致（模块 1 节点在前，模块 7 在后）
    const moduleSeq = EN_NODES.map((n) => n.moduleId);
    expect([...moduleSeq].sort((a, b) => a - b)).toEqual(moduleSeq);

    // 7 张方法总纲卡（保留方法导向体系）+ 每张卡承接 60 节点
    expect(EN_METHOD_CARDS).toHaveLength(7);
    expect(EN_METHOD_CARDS.map((c) => c.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(EN_METHOD_CARDS.map((c) => c.title)).toEqual(ZPD_ORDER);
    for (const card of EN_METHOD_CARDS) {
      expect(chinese(card.content), `method card ${card.id}`).toBeGreaterThanOrEqual(800);
      for (const kw of ['先接上你已经会的', '方法总览', '步骤', '判据', '错因', '考场', '下一步', '<table']) {
        expect(card.content, `method card ${card.id} missing ${kw}`).toContain(kw);
      }
    }
  });

  it('考纲 28 点（en-02…en-29）全部覆盖且每个节点只归属一个考纲点（与拆分表逐节点一致）', () => {
    expect(ENGLISH_SYLLABUS).toHaveLength(28);
    expect(ENGLISH_SYLLABUS.map((p) => p.id).sort()).toEqual(Array.from({ length: 28 }, (_, i) => `en-${String(i + 2).padStart(2, '0')}`));
    for (const node of EN_NODES) {
      expect(node.syllabusId, `node ${node.id} syllabus`).toBe(NODE_SYLLABUS[node.id]);
      expect(ENGLISH_SYLLABUS.some((p) => p.id === node.syllabusId)).toBe(true);
      expect(node.syllabusName.trim().length).toBeGreaterThan(1);
      expect(node.moduleNo).toBe(String(node.moduleId).padStart(2, '0'));
      expect(node.moduleTitle).toBe(ZPD_ORDER[node.moduleId - 1]);
    }
    const covered = new Set(EN_NODES.map((n) => n.syllabusId));
    expect(covered.size).toBe(28);
  });

  it('每节点 1 张精炼单点卡（一句话方法 + 正例 + 反例 + 判据自问 + 常见错因 + 下一步）+ 1 道读后小练 + 三档各 4 题固定小练', () => {
    expect(EN_QUESTIONS_PER_TIER).toBe(4);
    expect(EN_TIER_PASS).toBe(3);
    expect(passLine(4)).toBe(3);
    expect(passLine(10)).toBe(8);
    expect(EN_TIER_QUESTION_COUNT).toBe(60 * 3 * 4);

    for (const node of EN_NODES) {
      // 单点知识卡：精炼（不要长文导致学不懂）
      const cn = chinese(node.content);
      expect(cn, `node ${node.id} card chinese`).toBeGreaterThanOrEqual(100);
      expect(cn, `node ${node.id} card chinese`).toBeLessThanOrEqual(650);
      expect(node.content).not.toMatch(/<script|<style|<img|<svg|<iframe|<a\b|https?:\/\//i);
      for (const kw of ['一句话', '正例', '反例', '判据', '自问', '常见错因', '下一步', 'note-box', 'details']) {
        expect(node.content, `node ${node.id} card missing ${kw}`).toContain(kw);
      }
      expect(node.tip.trim().length).toBeGreaterThan(6);
      expect(node.source).toContain('非官方真题');
      // 下一步：指向下一个节点；第 60 个指向整卷模考 / 复盘
      const nextPart = node.content.slice(node.content.lastIndexOf('下一步'));
      if (node.id < 60) expect(nextPart, `node ${node.id} next`).toMatch(new RegExp(`(?:第\\s*0?${node.id + 1}(?!\\d)|节点\\s*0?${node.id + 1}(?!\\d))`));
      else expect(nextPart).toMatch(/整卷|模考|复盘|复习/);

      // 读后小练
      const mini = node.mini;
      expect(mini.id).toBe(`en${node.no}m`);
      expect(mini.topic).toBe(node.title);
      expect(mini.syllabusId).toBe(node.syllabusId);
      expect(mini.source).toBe(LABELS.mini);
      expect(mini.options).toHaveLength(4);
      expect(new Set(mini.options).size).toBe(4);
      expect(chinese(mini.explain)).toBeGreaterThanOrEqual(28);
      expect(mini.explain).toMatch(/(①|→|先|步骤)/);

      // 三档 4 题固定小练
      for (const tier of TIER_ORDER) {
        const list = node.levels[tier];
        expect(list, `node ${node.id} ${tier}`).toHaveLength(4);
        const letter = tier === 'basic' ? 'b' : tier === 'improve' ? 'i' : 'c';
        expect(list.map((q) => q.id)).toEqual(Array.from({ length: 4 }, (_, i) => `en${node.no}${letter}${String(i + 1).padStart(2, '0')}`));
        const dist = [0, 0, 0, 0];
        for (const q of list) {
          dist[q.answer] += 1;
          expect(q.topic).toBe(node.title);
          expect(q.syllabusId).toBe(node.syllabusId);
          expect(q.source).toBe(LABELS[tier]);
          expect(q.options).toHaveLength(4);
          expect(new Set(q.options.map((o) => o.trim())).size).toBe(4);
          expect(q.options.every((o) => o.trim().length > 0 && !/^[A-D][.、)]\s*/.test(o))).toBe(true);
          expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4).toBe(true);
          expect(chinese(q.explain), `node ${node.id} ${q.id} explain`).toBeGreaterThanOrEqual(28);
          expect(q.explain, `node ${node.id} ${q.id} explain steps`).toMatch(/(①|→|先|步骤)/);
          expect(q.source).toContain('非官方真题');
          expect((q.passage === undefined) === (q.passageLabel === undefined)).toBe(true);
        }
        // 答案分布均衡：每档 4 题恰好 A/B/C/D 各一次
        expect(dist.join('/'), `node ${node.id} ${tier} answer spread`).toBe('1/1/1/1');
        // 同一材料下的多题共用同一段原文
        const groups = new Map<string, Set<string>>();
        for (const q of list) {
          if (!q.passage) continue;
          const label = q.passageLabel!;
          if (!groups.has(label)) groups.set(label, new Set());
          groups.get(label)!.add(q.passage!);
        }
        for (const [label, set] of groups) expect(set.size, `node ${node.id} ${tier} ${label}`).toBe(1);
      }
    }
  });

  it('60 节点共 780 题（720 三档 + 60 读后小练），题号唯一且不与整卷模拟卷（二）冲突', () => {
    expect(Object.keys(EN_ALL_QUESTIONS)).toHaveLength(60 * 13);
    expect(Object.keys(EN_ALL_QUESTIONS)).toHaveLength(EN_TIER_QUESTION_COUNT + 60);
    expect(Object.keys(EN_ALL_QUESTIONS).some((id) => /^en2-/.test(id))).toBe(false);
    expect(Object.keys(EN_ALL_QUESTIONS).every((id) => /^en\d{2}[bic]/.test(id) || /^en\d{2}m$/.test(id))).toBe(true);
    expect(new Set(Object.keys(EN_ALL_QUESTIONS)).size).toBe(EN_TIER_QUESTION_COUNT + 60);
  });

  it('题干全局去重（60 节点之间 + 与模拟卷（二）客观题），且不出现“官方真题”表述、不混入主观题', () => {
    const mockStems = new Set(ENGLISH_QUESTIONS.map((q) => norm(q.q)));
    const seen = new Set<string>();
    for (const node of EN_NODES) {
      const all = [node.mini, ...TIER_ORDER.flatMap((t) => node.levels[t])];
      for (const q of all) {
        // 带篇章的完形/阅读题按「题干 + 原文」判重（同一填空模板配不同原文不算重复）
        const key = q.passage ? `${norm(q.q)}||${norm(q.passage)}` : norm(q.q);
        expect(seen.has(key), `duplicate stem in ${node.id} ${q.id}: ${q.q.slice(0, 40)}`).toBe(false);
        if (!q.passage) expect(mockStems.has(norm(q.q)), `stem duplicates mock paper: ${q.q.slice(0, 40)}`).toBe(false);
        seen.add(key);
      }
    }
    expect(seen.size).toBe(60 * 13);
    const all = JSON.stringify({ nodes: EN_NODES, cards: EN_METHOD_CARDS });
    expect(/(?<!非)官方真题/.test(all)).toBe(false);
    expect(all).not.toContain('真题改编');
    // 翻译 / 写作节点只出四选一客观题，不出主观作文题
    for (const node of EN_NODES.filter((n) => n.moduleId === 6 || n.moduleId === 7)) {
      for (const tier of TIER_ORDER) {
        expect(node.levels[tier].every((q) => q.options.length === 4 && !/写一篇|Write an essay|不少于\s*120\s*词/i.test(q.q))).toBe(true);
      }
    }
  });

  it('英语科目与 60 节点：allQuestions 含 780 道节点题 + 50 道整卷客观题；阶梯解锁：前一节点三档全过才解锁下一节点', () => {
    const en = SUBJECTS.english;
    expect(en.modules).toBe(EN_NODES);
    expect(en.modules).toHaveLength(60);
    expect(en.allQuestions['en01b01']).toBe(EN_NODES[0].levels.basic[0]);
    expect(en.allQuestions['en60c04']).toBe(EN_NODES[59].levels.challenge[3]);
    expect(en.allQuestions['en2-01']).toBe(ENGLISH_QUESTIONS[0]);
    expect(Object.keys(en.allQuestions)).toHaveLength(60 * 13 + 50);
    expect(en.mock.questions).toHaveLength(50);
    for (const node of en.modules) {
      for (const tier of TIER_ORDER) expect(node.levels[tier]).toHaveLength(4);
      expect(node.mini.options).toHaveLength(4);
      expect(node.mini.source).toContain('非官方真题');
    }

    const base = emptyState();
    // 第 1 个节点解锁；第 2 个节点需前一节点三档全过
    expect(nodeUnlocked(base, en.modules, 1)).toBe(true);
    expect(nodeUnlocked(base, en.modules, 2)).toBe(false);
    expect(tierUnlocked(base, 1, 'basic')).toBe(true);
    expect(tierUnlocked(base, 1, 'improve')).toBe(false);
    expect(nextTask(base, en.modules)).toMatchObject({ moduleId: 1, tier: 'basic', to: '/practice/1/basic' });

    const afterBasic = { ...base, progress: { '1': { ...emptyModuleProgress(), basic: passTier('basic') } } };
    expect(tierUnlocked(afterBasic, 1, 'improve')).toBe(true);
    expect(tierUnlocked(afterBasic, 1, 'challenge')).toBe(false);
    expect(modulePassedCount(afterBasic, 1)).toBe(1);
    expect(nodeUnlocked(afterBasic, en.modules, 2)).toBe(false);
    expect(nextTask(afterBasic, en.modules)).toMatchObject({ moduleId: 1, tier: 'improve' });

    const afterAll = {
      ...base,
      progress: { '1': { basic: passTier('basic'), improve: passTier('improve'), challenge: passTier('challenge') } },
    };
    expect(nodeCompleted(afterAll, 1)).toBe(true);
    expect(nodeUnlocked(afterAll, en.modules, 2)).toBe(true);
    expect(nodeUnlocked(afterAll, en.modules, 3)).toBe(false);
    expect(nextTask(afterAll, en.modules)).toMatchObject({ moduleId: 2, tier: 'basic', to: '/practice/2/basic' });
  });

  it('每日打卡：今日节点=第一个未三档全过的节点；三档全过写今日打卡，连续/累计/预计完成可算；可选错题重练只给今天补勾', () => {
    const en = SUBJECTS.english;
    const base = emptyState();
    const day = todayKey();
    const { node, isReview } = enTodayNode(base, en.modules);
    expect(node.id).toBe(1);
    expect(isReview).toBe(false);
    expect(enTodayChecked(base, day)).toBeNull();
    expect(enCompletedCount(base, en.modules)).toBe(0);
    expect(enRemainingDays(base, en.modules)).toBe(60);
    // 预计完成：今天 + 59 天
    const finish = enProjectedFinish(base, en.modules, day);
    expect(finish > day).toBe(true);
    expect(enProjectedFinish(base, en.modules, day)).toBe(finish);

    // 未打卡时错题重练不产生打卡记录
    expect(enTotalCheckinDays(enRecordReview(base))).toBe(0);

    const checked = enRecordCheckin(base, 1);
    expect(enTodayChecked(checked, day)).toMatchObject({ nodeId: 1, review: false });
    expect(enStreak(checked, day)).toBe(1);
    expect(enTotalCheckinDays(checked)).toBe(1);
    // 同一天重复打卡只记一次
    expect(enRecordCheckin(checked, 1)).toBe(checked);
    // 错题重练给今天补勾
    const reviewed = enRecordReview(checked);
    expect(enTodayChecked(reviewed, day)?.review).toBe(true);
    expect(enTotalCheckinDays(reviewed)).toBe(1);
    // 全部 60 节点三档全过后，今日节点进入复习态
    const allDone = {
      ...base,
      progress: Object.fromEntries(en.modules.map((m) => [String(m.id), { basic: passTier('basic'), improve: passTier('improve'), challenge: passTier('challenge') }])),
    };
    expect(enTodayNode(allDone, en.modules).isReview).toBe(true);
    expect(enCompletedCount(allDone, en.modules)).toBe(60);
    expect(enRemainingDays(allDone, en.modules)).toBe(0);
  });

  it('旧 7 模块状态（无 nodeSchema）只重置节点进度，保留模考/打卡/统计；新 60 节点状态原样保留', () => {
    const old = {
      ...emptyState(),
      learned: [1, 2, 3],
      progress: { '1': { basic: { best: 10, passed: true, attempts: 2 }, improve: { best: 0, passed: false, attempts: 0 }, challenge: { best: 0, passed: false, attempts: 0 } } },
      mini: { en1m: { selected: 0, correct: true } },
      mockBest: 31,
      daily: { '2026-12-20': 12 },
    };
    const migrated = normalizeEnglishState(old);
    expect(migrated.nodeSchema).toBe(60);
    expect(migrated.learned).toEqual([]);
    expect(migrated.progress).toEqual({});
    expect(migrated.mini).toEqual({});
    expect(migrated.mockBest).toBe(31);
    expect(migrated.daily).toEqual({ '2026-12-20': 12 });

    const root = normalizeRoot({ version: 4, activeSubject: 'english', subjects: { network: emptyState(), ds: emptyState(), db: emptyState(), english: old } });
    expect(root.subjects.english.nodeSchema).toBe(60);
    expect(root.subjects.english.progress).toEqual({});
    expect(root.subjects.english.mockBest).toBe(31);

    const fresh = emptyRoot();
    expect(fresh.subjects.english.nodeSchema).toBe(60);
    expect(normalizeState({ ...emptyState(), nodeSchema: 60, progress: { '60': emptyModuleProgress() } }).nodeSchema).toBe(60);

    const day = todayKey();
    const kept = normalizeEnglishState({ ...emptyState(), nodeSchema: 60, learned: [1, 2], progress: { '1': emptyModuleProgress() }, checkin: { [day]: { nodeId: 1, at: 1, review: false } } });
    expect(kept.learned).toEqual([1, 2]);
    expect(Object.keys(kept.progress)).toEqual(['1']);
    expect(Object.keys(kept.checkin)).toEqual([day]);
  });
});

function passTier(tier: 'basic' | 'improve' | 'challenge') {
  return { ...emptyModuleProgress()[tier], attempts: 1, best: 3, passed: true };
}