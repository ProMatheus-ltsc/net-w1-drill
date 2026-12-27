import { describe, expect, it } from 'vitest';
import { SUBJECTS } from '../data/subjects';
import { emptyState, type StudyState } from './study';
import { learnedCount, wrongCount } from './selectors';
import {
  diagnoseModules,
  dailyTrend,
  englishPaperSummaries,
  filterAttempts,
  moduleRows,
  mockTopicSet,
  resolveTopicTopics,
  tierBreakdown,
  topicRow,
  weightedAccuracy,
  type TopicRow,
} from './report-analytics';

const netModules = SUBJECTS.network.modules;
const enModules = SUBJECTS.english.modules;

function passTier(best: number) {
  return { best, passed: true, attempts: 1 };
}
function failTier(best: number) {
  return { best, passed: false, attempts: 1 };
}

function stateWithProgress(progress: StudyState['progress']): StudyState {
  return { ...emptyState(), progress };
}

describe('节点/专题完成口径', () => {
  it('三档全部 passed 才算完成；只过基础/提升档不计完成，preview 不影响完成判定', () => {
    const mod = netModules[0];
    const onlyBasic = stateWithProgress({
      [String(mod.id)]: { basic: passTier(8), improve: failTier(5), challenge: failTier(4) },
    });
    const partial = stateWithProgress({
      [String(mod.id)]: { basic: passTier(8), improve: passTier(8), challenge: failTier(6) },
    });
    const allPass = stateWithProgress({
      [String(mod.id)]: { basic: passTier(8), improve: passTier(8), challenge: passTier(8) },
    });

    const rowsOnly = moduleRows(onlyBasic, netModules, new Map(), {
      unlocked: () => true,
      prereqNames: () => [],
    });
    const rowsPartial = moduleRows(partial, netModules, new Map(), {
      unlocked: () => true,
      prereqNames: () => [],
    });
    const rowsAll = moduleRows(allPass, netModules, new Map(), {
      unlocked: () => true,
      prereqNames: () => [],
    });

    const rowOnly = rowsOnly.find((r) => r.module.id === mod.id)!;
    const rowPartial = rowsPartial.find((r) => r.module.id === mod.id)!;
    const rowAll = rowsAll.find((r) => r.module.id === mod.id)!;

    expect(rowOnly.done).toBe(false);
    expect(rowOnly.passedTiers).toBe(1);
    expect(rowPartial.done).toBe(false);
    expect(rowPartial.passedTiers).toBe(2);
    expect(rowAll.done).toBe(true);
    expect(rowAll.passedTiers).toBe(3);

    // preview 只用于前置解锁，不参与完成判定：full / basic 两种 preview 结论一致
    const fullPreview = { ...mod, preview: 'full' as const };
    const basicPreview = { ...mod, preview: 'basic' as const };
    const list = [fullPreview, basicPreview];
    const st = stateWithProgress({
      [String(mod.id)]: { basic: passTier(8), improve: failTier(5), challenge: failTier(4) },
    });
    const rowsPreview = moduleRows(st, list, new Map(), { unlocked: () => true, prereqNames: () => [] });
    expect(rowsPreview.every((r) => r.done === false)).toBe(true);
  });

  it('tierBreakdown 统计每档已过档数、练习次数与平均最佳正确率', () => {
    const m1 = netModules[0];
    const m2 = netModules[1];
    const st = stateWithProgress({
      [String(m1.id)]: { basic: passTier(8), improve: failTier(5), challenge: failTier(4) },
      [String(m2.id)]: { basic: passTier(9), improve: passTier(8), challenge: failTier(6) },
    });
    const tiers = tierBreakdown(st, netModules);
    const basic = tiers.find((t) => t.tier === 'basic')!;
    const improve = tiers.find((t) => t.tier === 'improve')!;
    expect(basic.passed).toBe(2);
    expect(basic.attempts).toBe(2);
    expect(improve.passed).toBe(1);
    expect(improve.avgBest).toBeGreaterThan(0);
  });
});

describe('英语旧 60 单点数据隔离', () => {
  it('旧 learned / wrong / topicStats 不进入当前专题统计；当前专题与模考题型保留', () => {
    const current = enModules[0];
    const currentQ = current.levels.basic[0].id;
    const mockTopics = mockTopicSet(SUBJECTS.english.mock.questions, []);
    const mockTopic = [...mockTopics][0];

    const st: StudyState = {
      ...emptyState(),
      learned: [1, 2, 3, 60, current.id], // 旧 1—60 混入
      wrong: {
        'en-old-q1': { count: 1, streak: 0, due: 1, last: 1, tag: '' }, // 旧 60 题面，不在当前题库
        [currentQ]: { count: 1, streak: 0, due: 1, last: 1, tag: '' },
      },
      topicStats: {
        '旧60单点·语法选择': { correct: 3, total: 4 },
        '旧60单点·阅读': { correct: 2, total: 3 },
        [current.title]: { correct: 7, total: 10 },
        ...(mockTopic ? { [mockTopic]: { correct: 5, total: 8 } } : {}),
      },
    };

    // 已读知识卡只数当前模块 id
    expect(learnedCount(st, enModules)).toBe(1);
    // 错题只认当前题库题面
    expect(wrongCount(st, SUBJECTS.english.allQuestions)).toBe(1);

    const resolved = resolveTopicTopics(enModules, st.topicStats, {
      isEnglish: true,
      mockTopics,
    });
    const moduleNames = resolved.moduleRows.map((r) => r.name);
    const mockNames = resolved.mockRows.map((r) => r.name);
    expect(moduleNames).toContain(current.title);
    if (mockTopic) expect(mockNames).toContain(mockTopic);
    // 旧 60 键被排除
    expect(moduleNames).not.toContain('旧60单点·语法选择');
    expect(mockNames).not.toContain('旧60单点·阅读');
    expect(resolved.excluded).toBeGreaterThanOrEqual(2);
  });

  it('专业课 topicStats 只保留当前模块标题，无关旧键排除', () => {
    const m = netModules[0];
    const st: StudyState = {
      ...emptyState(),
      topicStats: {
        [m.title]: { correct: 8, total: 10 },
        '历史遗留专题': { correct: 1, total: 2 },
      },
    };
    const resolved = resolveTopicTopics(netModules, st.topicStats, { isEnglish: false });
    expect(resolved.moduleRows.map((r) => r.name)).toContain(m.title);
    expect(resolved.excluded).toBe(1);
  });
});

describe('正确率与薄弱筛选', () => {
  it('加权正确率按正确数之和 / 作答数之和，不按专题数平均', () => {
    const rows: TopicRow[] = [
      { name: 'A', correct: 1, total: 10, acc: 0.1, small: false },
      { name: 'B', correct: 9, total: 10, acc: 0.9, small: false },
    ];
    const w = weightedAccuracy(rows);
    expect(w.correct).toBe(10);
    expect(w.total).toBe(20);
    expect(w.acc).toBeCloseTo(0.5);
  });

  it('薄弱行 acc<0.8 标红；样本 <5 标记 small；未作答行样本为 0', () => {
    const rows = [
      topicRow('薄弱专题', 3, 5), // 0.6，样本 5
      topicRow('样本少专题', 1, 2), // 0.5，样本少
      topicRow('扎实专题', 9, 10),
    ];
    const byName = Object.fromEntries(rows.map((r) => [r.name, r]));
    expect(byName['薄弱专题'].acc).toBeCloseTo(0.6);
    expect(byName['薄弱专题'].small).toBe(false);
    expect(byName['样本少专题'].small).toBe(true);
    expect(byName['扎实专题'].acc).toBeCloseTo(0.9);
    const weak = rows.filter((r) => r.acc < 0.8);
    expect(weak.map((r) => r.name)).toEqual(['薄弱专题', '样本少专题']);
    const blank = topicRow('未作答', 0, 0);
    expect(blank.total).toBe(0);
    expect(blank.acc).toBe(0);
  });
});

describe('近 N 天练习量汇总', () => {
  it('近 7 天 / 近 30 天返回总量、日均、有练习天数与日期范围', () => {
    const now = new Date('2027-01-02T12:00:00').getTime();
    const daily: StudyState['daily'] = {};
    for (let i = 0; i < 7; i += 1) {
      const d = new Date(now - i * 86400000);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      daily[key] = i === 0 ? 3 : 2;
    }
    const week = dailyTrend(daily, 7, now);
    expect(week.rows).toHaveLength(7);
    expect(week.total).toBe(15);
    expect(week.activeDays).toBe(7);
    expect(week.avg).toBeCloseTo(15 / 7);
    expect(week.rangeLabel).toContain('~');

    const month = dailyTrend(daily, 30, now);
    expect(month.rows).toHaveLength(30);
    expect(month.activeDays).toBe(7);
    expect(month.total).toBe(15);
  });
});

describe('练习记录筛选与英语试卷聚合', () => {
  it('filterAttempts 按类型分类并保留最多 30 条', () => {
    const attempts = [
      { type: 'tier', moduleId: netModules[0].id, tier: 'basic', score: 8, total: 10, seconds: 60, at: 3000 },
      { type: 'wrong', moduleId: netModules[0].id, tier: 'wrong', score: 2, total: 3, seconds: 40, at: 2000 },
      { type: 'mock', score: 25, total: 40, seconds: 1800, at: 1000 },
    ] as const;
    const tier = filterAttempts([...attempts], 'tier', netModules);
    const wrong = filterAttempts([...attempts], 'wrong', netModules);
    const mock = filterAttempts([...attempts], 'mock', netModules);
    const all = filterAttempts([...attempts], 'all', netModules);
    expect(tier).toHaveLength(1);
    expect(wrong).toHaveLength(1);
    expect(mock).toHaveLength(1);
    expect(all).toHaveLength(3);
    expect(tier[0].tierLabel).toBe('基础关');
    expect(wrong[0].typeLabel).toBe('错题重练');
    expect(mock[0].typeLabel).toBe('限时模考');
  });

  it('englishPaperSummaries 按 paperId 汇总交卷次数、已批改均分/最高分、最近成绩与待批改次数', () => {
    const records = [
      { paperId: 'english-mock-3', objective: { score: 18 }, grading: { total: 42 }, status: 'graded', submittedAt: '2027-01-02T15:00:00' },
      { paperId: 'english-mock-3', objective: { score: 15 }, grading: null, status: 'pending', submittedAt: '2027-01-02T14:00:00' },
      { paperId: 'english-mock-4', objective: { score: 20 }, grading: { total: 45 }, status: 'graded', submittedAt: '2027-01-09T15:00:00' },
    ];
    const summaries = englishPaperSummaries(records, [
      { paperId: 'english-mock-3', title: '卷三' },
      { paperId: 'english-mock-4', title: '卷四' },
      { paperId: 'english-mock-5', title: '卷五' },
    ]);
    const p3 = summaries.find((s) => s.paperId === 'english-mock-3')!;
    const p4 = summaries.find((s) => s.paperId === 'english-mock-4')!;
    const p5 = summaries.find((s) => s.paperId === 'english-mock-5')!;
    expect(p3.submissions).toBe(2);
    expect(p3.graded).toBe(1);
    expect(p3.pending).toBe(1);
    expect(p3.avgScore).toBeCloseTo(60);
    expect(p3.bestScore).toBeCloseTo(60);
    expect(p4.submissions).toBe(1);
    expect(p4.avgScore).toBeCloseTo(65);
    expect(p5.submissions).toBe(0);
    expect(p5.lastLabel).toBe('未交卷');
  });

  it('diagnoseModules 按 ready-mock / wrong-repeat / under-practiced / not-understood / idle 分类', () => {
    const done = netModules[0];
    const weak = netModules[1];
    const fresh = netModules[2];
    const rows = moduleRows(
      stateWithProgress({
        [String(done.id)]: { basic: passTier(8), improve: passTier(8), challenge: passTier(8) },
        [String(weak.id)]: { basic: failTier(4), improve: failTier(0), challenge: failTier(0) },
      }),
      netModules,
      new Map([
        [weak.title, { name: weak.title, correct: 3, total: 10, acc: 0.3, small: false }],
      ]),
      { unlocked: () => true, prereqNames: () => [] },
    );
    const wrongByModule: Record<number, { count: number; due: number }[]> = {
      [weak.id]: [{ count: 2, due: Date.now() }],
    };
    const diag = diagnoseModules(rows, wrongByModule);
    const byId = Object.fromEntries(diag.map((d) => [d.moduleId, d]));
    expect(byId[done.id].category).toBe('ready-mock');
    expect(byId[weak.id].category).toBe('wrong-repeat');
    expect(byId[fresh.id].category).toBe('idle');
    expect(byId[weak.id].to).toContain('/practice/');
  });
});
