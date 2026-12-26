import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Module } from './course';
import type { Question, TierId } from './types';
import { TIER_ORDER } from './course';
import { SUBJECTS } from './subjects';
import { nodeUnlocked } from '../state/selectors';
import { emptyState, normalizeRoot, normalizeState, emptyRoot } from '../state/study';
import {
  CURRENT_TOPIC_QUEUE,
  EN_BASE_BASIC_IDS,
  EN_BASE_CATEGORY,
  EN_BASE_CONSOLIDATE_IDS,
  EN_BASE_MASTERED_EVIDENCE,
  EN_BASE_MASTERED_IDS,
  EN_BOOST_MODULES,
  QUEUE_ORIGIN_LABEL,
  WEEKLY_TOPIC_QUEUES,
  buildTopicQueue,
  type QueueTopicRef,
} from './english-boost';
import { EN_BOOST_NEXT_MODULES, mergeBoostTopics } from './english-boost-next';
import { EN_PREREQS } from './prereqs';
import {
  ALL_ENGLISH_MOCKS,
  WEEKLY_MOCK_PAPERS,
  isPaperUnlocked,
  mockConfigForPaper,
  objectiveForPaper,
  subjectiveForPaper,
  thisSaturdayMockConfig,
  unlockBeijingDate,
  weeklyMockReminder,
} from './english-weekly-mocks';
import {
  dayStateFor,
  isEnglishTaskMet,
  missedItems,
  resolveEnglishTasksForDate,
  type ProgressLookup,
} from './daily-plan';
import { ENGLISH_QUESTIONS } from './english';
import { GradingPanel } from '../components/GradingPanel';
import { EnglishMockHistory } from '../components/EnglishMockHistory';
import type { EnglishSubmission } from './english-subjective';

const pass3 = { basic: true, improve: true, challenge: true };
const passProg = (ids: number[]) => {
  const out: Record<number, { basic: boolean; improve: boolean; challenge: boolean }> = {};
  for (const id of ids) out[id] = pass3;
  return out;
};

describe('第二阶段：10 个提分专题 61—70 与 60 基础单点分类', () => {
  it('61—70 标题逐字正确、每档 4 题 + mini 1 题、preview=full、prereq 为空且装配在 60 单点之前', () => {
    const expTitles = [
      '汉译英四步法与“绝不空题”保命术',
      '高频固定搭配词块与词性排除速选',
      '语法三剑客：被动语态、宾语从句语序、wish 虚拟',
      '阅读推断题：一步推导法与“原文原句”陷阱',
      '阅读词义猜测题：上下文五大线索法',
      '阅读观点态度题：褒贬词定位与选项词库',
      '英译汉：四层剥洋葱断句与短语意译',
      '写作 120 词扩容术：观点＋原因＋例子三步扩',
      '写作零失误检查清单与高频替换词块',
      '完形三步定位法与 120 分钟考场时间表',
    ];
    expect(EN_BOOST_MODULES.map((m) => m.title)).toEqual(expTitles);
    expect(EN_BOOST_MODULES.map((m) => m.id)).toEqual([61, 62, 63, 64, 65, 66, 67, 68, 69, 70]);
    const base = emptyState();
    const allMods = SUBJECTS.english.modules;
    for (const m of EN_BOOST_MODULES) {
      expect(m.preview).toBe('full');
      expect(m.prereq ?? []).toEqual([]);
      expect(nodeUnlocked(base, allMods, m.id)).toBe(true);
      expect(m.levels.basic).toHaveLength(4);
      expect(m.levels.improve).toHaveLength(4);
      expect(m.levels.challenge).toHaveLength(4);
      const qs = [m.mini, ...m.levels.basic, ...m.levels.improve, ...m.levels.challenge];
      expect(new Set(qs.map((q) => q.id)).size).toBe(13);
      for (const q of qs) {
        expect(q.topic).toBe(m.title);
        expect(q.options).toHaveLength(4);
        expect(q.source).toContain('非官方真题');
        expect(q.explain.length).toBeGreaterThanOrEqual(20);
      }
      for (const id of [64, 65, 66].filter((x) => x === m.id)) {
        for (const q of qs) {
          expect(q.passage).toBeTruthy();
          expect(q.passageLabel).toBeTruthy();
        }
      }
      const h3s = m.content.match(/<h3/g) ?? [];
      expect(h3s).toHaveLength(4);
      expect(m.content).toContain('<table');
      expect(m.content).toContain('<svg');
      expect(m.content).not.toContain('<a ');
    }
    // 装配顺序：NEXT(0) → BOOST(61..70) → 60 基础单点(1..60)
    expect(allMods).toHaveLength(EN_BOOST_NEXT_MODULES.length + 10 + 60);
    expect(allMods.slice(EN_BOOST_NEXT_MODULES.length, EN_BOOST_NEXT_MODULES.length + 10).map((m) => m.id)).toEqual([61, 62, 63, 64, 65, 66, 67, 68, 69, 70]);
    // allQuestions 包含全部模块题 + 卷二 50 + 周卷三/四/五 各 50
    expect(Object.keys(SUBJECTS.english.allQuestions)).toHaveLength(allMods.length * 13 + 50 + WEEKLY_MOCK_PAPERS.length * 50);
    for (const w of WEEKLY_MOCK_PAPERS) {
      for (const q of w.questions) expect(SUBJECTS.english.allQuestions[q.id]).toBe(q);
    }
    // 卷二原样保留：mock 50 题、120 分钟
    expect(SUBJECTS.english.mock.questions).toHaveLength(50);
    expect(SUBJECTS.english.mock.minutes).toBe(120);
  });

  it('mastered 4 节点免重复、前置链跳过 mastered、三分类互斥且并集 1—60', () => {
    expect(EN_BASE_MASTERED_IDS).toEqual([34, 37, 38, 52]);
    const mSet = new Set<number>(EN_BASE_MASTERED_IDS);
    const cSet = new Set<number>(EN_BASE_CONSOLIDATE_IDS);
    const bSet = new Set<number>(EN_BASE_BASIC_IDS);
    expect(EN_BASE_CONSOLIDATE_IDS).toHaveLength(35);
    expect(EN_BASE_BASIC_IDS).toHaveLength(21);
    expect([...mSet].some((x) => cSet.has(x) || bSet.has(x))).toBe(false);
    expect(EN_BASE_CONSOLIDATE_IDS.some((x) => bSet.has(x))).toBe(false);
    expect([...mSet, ...cSet, ...bSet].sort((a, b) => a - b)).toEqual(Array.from({ length: 60 }, (_, i) => i + 1));
    for (const id of EN_BASE_MASTERED_IDS) {
      expect(EN_PREREQS[id]).toEqual([]);
      expect(EN_BASE_CATEGORY[id]).toBe('mastered');
      expect(EN_BASE_MASTERED_EVIDENCE[id]).toBeTruthy();
    }
    // 非 mastered 链跳过 34 / 37 / 38 / 52
    expect(EN_PREREQS[35]).toEqual([33]); // 34 mastered 跳过
    expect(EN_PREREQS[36]).toEqual([35]);
    expect(EN_PREREQS[39]).toEqual([36]); // 37、38 mastered 跳过
    expect(EN_PREREQS[53]).toEqual([51]); // 52 mastered 跳过
    // 60 单点初始锁定 55 个；mastered 节点不置灰、过 33 直接解锁 35 无需先过 34
    const enMods = SUBJECTS.english.modules;
    const st0 = emptyState();
    const lockedIds = enMods.filter((m) => !nodeUnlocked(st0, enMods, m.id)).map((m) => m.id);
    expect(lockedIds).toHaveLength(55);
    for (const id of EN_BASE_MASTERED_IDS) expect(nodeUnlocked(st0, enMods, id)).toBe(true);
    const st33 = {
      ...st0,
      progress: {
        '33': {
          basic: { best: 4, passed: true, attempts: 1 },
          improve: { best: 4, passed: true, attempts: 1 },
          challenge: { best: 4, passed: true, attempts: 1 },
        },
      },
    };
    expect(nodeUnlocked(st33, enMods, 34)).toBe(true);
    expect(nodeUnlocked(st33, enMods, 35)).toBe(true);
  });
});

describe('第二阶段：滚动专题队列 buildTopicQueue 与 mergeBoostTopics', () => {
  it('初始队列顺序为 61,62,64,65,68,69,67,66,63,70 且 origin=initial，priority 降序，标签齐全', () => {
    expect(CURRENT_TOPIC_QUEUE.map((q) => q.moduleId)).toEqual([61, 62, 64, 65, 68, 69, 67, 66, 63, 70]);
    expect(CURRENT_TOPIC_QUEUE.every((q) => q.origin === 'initial')).toBe(true);
    for (let i = 1; i < CURRENT_TOPIC_QUEUE.length; i += 1) {
      expect(CURRENT_TOPIC_QUEUE[i - 1].priority).toBeGreaterThan(CURRENT_TOPIC_QUEUE[i].priority);
    }
    expect(Object.keys(QUEUE_ORIGIN_LABEL).sort()).toEqual(['carried', 'initial', 'merged', 'new']);
  });

  it('自检例：上轮 4 未过 + 新批 10 个（2 个 mergeIntoId 指向其中 2 个）→ 队列 12 个、被合并原 id 保留且 origin=merged，已过关旧项出队', () => {
    const prev: QueueTopicRef[] = [
      { moduleId: 61, priority: 100, origin: 'initial' },
      { moduleId: 62, priority: 90, origin: 'initial' },
      { moduleId: 64, priority: 80, origin: 'initial' },
      { moduleId: 65, priority: 70, origin: 'initial' },
      { moduleId: 68, priority: 60, origin: 'initial' },
    ];
    const passed = new Set([68]); // 68 已过关 → 默认出队
    const batch = [
      { moduleId: 61, mergeIntoId: 61, title: '汉译英新句型', priority: 120, origin: 'merged' as const, mergedNote: '汉译英新句型错因' },
      { moduleId: 64, mergeIntoId: 64, title: '推断新陷阱', priority: 95, origin: 'merged' as const, mergedNote: '推断新陷阱' },
      // 其余 8 个为新角度专题
      ...Array.from({ length: 8 }, (_, i) => ({ moduleId: 80 + i, title: `新角度专题${i + 1}`, priority: 85 - i * 5, origin: 'new' as const })),
    ];
    const next = buildTopicQueue(prev, batch, (id) => passed.has(id));
    expect(next).toHaveLength(12); // 4 未过 + 8 新角度（2 个合并原专题不额外增数）
    const ids = next.map((q) => q.moduleId);
    expect(new Set(ids).size).toBe(12);
    expect(ids).toContain(61);
    expect(ids).toContain(64);
    expect(ids).not.toContain(68);
    const m61 = next.find((q) => q.moduleId === 61)!;
    expect(m61.origin).toBe('merged');
    expect(m61.priority).toBe(120); // max(prev 100, new 120)
    // 未过关但未合并的旧专题 origin=carried
    expect(next.find((q) => q.moduleId === 62)!.origin).toBe('carried');
    // 新角度分配 ≥71 新 id（moduleId 80+ 可用时优先 hint）
    const newOnes = next.filter((q) => q.origin === 'new');
    expect(newOnes.length).toBe(8);
    expect(newOnes.every((q) => q.moduleId >= 71)).toBe(true);
    // priority 降序排列
    for (let i = 1; i < next.length; i += 1) expect(next[i - 1].priority).toBeGreaterThanOrEqual(next[i].priority);
    // 若新角度不带 moduleId/hint 可用（如默认从 61 冲突 id 传入），自动分配 ≥71 不冲突新 id
    const noHint = buildTopicQueue([], [{ moduleId: 61, title: 'A', priority: 50, origin: 'new' }, { moduleId: 62, title: 'B', priority: 40, origin: 'new' }], () => false);
    expect(noHint.map((q) => q.moduleId)).toEqual([71, 72]);
    expect(noHint.every((q) => q.origin === 'new')).toBe(true);
  });

  const fakeMod = (id: number, title: string): Module => {
    const mkQ = (qid: string): Question => ({ id: qid, topic: title, q: `${title}专属题干${qid}`, options: ['A 项', 'B 项', 'C 项', 'D 项'], answer: 0, explain: '这是测试解析内容不少于二十个中文字符', source: '测试自编（非官方真题）' });
    const tierQ = (p: string) => [1, 2, 3, 4].map((n) => mkQ(`${p}${n}`));
    return {
      id, no: String(id), title, sub: '测试副标题', minutes: '30 分钟', source: '测试自编（非官方真题）',
      content: `<h3>口诀</h3><p>${title}原讲解</p>`, tip: '原提示', preview: 'full', prereq: [999],
      mini: mkQ(`m${id}`),
      levels: { basic: tierQ(`b${id}-`), improve: tierQ(`i${id}-`), challenge: tierQ(`c${id}-`) } as Record<TierId, Question[]>,
    } as Module;
  };

  it('mergeBoostTopics：合并保留原 id/no/title/prereq/preview 且每档恰 4 题 + 合并标记，新主题分配 ≥71 唯一 id 且全库题 id 不冲突', () => {
    const m1 = fakeMod(61, '专题A');
    const m2 = fakeMod(62, '专题B');
    const merged = mergeBoostTopics([m1, m2], [
      { module: fakeMod(71, '新变式A'), mergeIntoId: 61, mergeDate: '2027-01-02' },
      { module: fakeMod(61, '全新角度C'), mergeDate: '2027-01-02' }, // 提议 id 61 冲突且未 mergeIntoId → 应分配 ≥71 新 id
      { module: fakeMod(62, '专题B'), mergeDate: '2027-01-02' }, // 同标题不重复追加
    ]);
    expect(merged.map((m) => m.id)).toEqual([61, 62, 71]);
    const a = merged[0];
    expect(a.id).toBe(61);
    expect(a.no).toBe('61');
    expect(a.title).toBe('专题A');
    expect(a.prereq).toEqual([999]); // 前置不重置
    expect(a.preview).toBe('full');
    expect(a.content).toContain('已吸收 2027-01-02 周模拟同类错因更新');
    expect(a.levels.basic).toHaveLength(4);
    expect(a.levels.improve).toHaveLength(4);
    expect(a.levels.challenge).toHaveLength(4);
    expect([a.mini, ...a.levels.basic, ...a.levels.improve, ...a.levels.challenge].every((q) => q.topic === '专题A')).toBe(true);
    expect(merged[2].title).toBe('全新角度C');
    expect(merged[2].prereq).toEqual([]);
    const allIds = merged.flatMap((m) => [m.mini, ...m.levels.basic, ...m.levels.improve, ...m.levels.challenge].map((q) => q.id));
    expect(new Set(allIds).size).toBe(allIds.length);
    // 二次合并同一日期内容不重复叠同样 stamp
    const again = mergeBoostTopics(merged, [{ module: fakeMod(75, '另一变式'), mergeIntoId: 61, mergeDate: '2027-01-09' }]);
    expect(again[0].content).toContain('已吸收 2027-01-02');
    expect(again[0].content).toContain('已吸收 2027-01-09');
  });
});

describe('第二阶段：周模拟卷定时解锁、多卷 helpers 与单条合并提醒', () => {
  it('注册表三卷定时为 01-02 / 01-09 / 01-16 周六 14:00+08:00；13:59:59 锁、14:00:00 开；卷二始终可考', () => {
    expect(WEEKLY_MOCK_PAPERS.map((w) => w.paperId)).toEqual(['english-mock-3', 'english-mock-4', 'english-mock-5']);
    expect(WEEKLY_MOCK_PAPERS.map((w) => w.questionPrefix)).toEqual(['en3-', 'en4-', 'en5-']);
    expect(WEEKLY_MOCK_PAPERS.map((w) => w.unlockAt)).toEqual([
      '2027-01-02T14:00:00+08:00',
      '2027-01-09T14:00:00+08:00',
      '2027-01-16T14:00:00+08:00',
    ]);
    for (const w of WEEKLY_MOCK_PAPERS) {
      expect(unlockBeijingDate(w.unlockAt)).toMatch(/^2027-01-(02|09|16)$/);
      expect(isPaperUnlocked(w.paperId, Date.parse(w.unlockAt) - 1000)).toBe(false);
      expect(isPaperUnlocked(w.paperId, Date.parse(w.unlockAt))).toBe(true);
      expect(w.paper.minutes).toBe(120);
      expect(w.questions).toHaveLength(50);
      expect(w.subjective).toHaveLength(7);
      expect(w.subjective.reduce((s, x) => s + x.maxScore, 0)).toBe(60);
    }
    expect(isPaperUnlocked('english-mock-2', 0)).toBe(true);
    expect(mockConfigForPaper('english-mock-4')?.title).toContain('（四）');
    expect(subjectiveForPaper('english-mock-5')).toEqual(mockConfigForPaper('english-mock-5')!.subjective);
    expect(objectiveForPaper('english-mock-3')).toHaveLength(50);
    expect(subjectiveForPaper('english-mock-unknown')).toHaveLength(7); // 未知回退卷二

    // 本周六 14:00 匹配：01-02 有卷三，01-23 未配置返回 undefined
    expect(thisSaturdayMockConfig(Date.parse('2027-01-02T10:00:00+08:00'))?.paperId).toBe('english-mock-3');
    expect(thisSaturdayMockConfig(Date.parse('2027-01-23T10:00:00+08:00'))).toBeUndefined();
  });

  it('合并提醒「仿真模拟周测待完成」：只在最近到期周卷未完成时出现，交卷后消失，卷二交卷不让卷三误判完成', () => {
    const before = Date.parse('2027-01-02T13:59:59+08:00');
    expect(weeklyMockReminder(before, []).show).toBe(false);
    const afterJan2 = Date.parse('2027-01-03T10:00:00+08:00');
    const r1 = weeklyMockReminder(afterJan2, ['english-mock-2']);
    expect(r1.show).toBe(true);
    expect(r1.title).toBe('仿真模拟周测待完成');
    expect(r1.paperId).toBe('english-mock-3');
    // 卷三交卷后强提醒消失
    expect(weeklyMockReminder(afterJan2, ['english-mock-2', 'english-mock-3']).show).toBe(false);

    const afterJan9 = Date.parse('2027-01-09T15:00:00+08:00');
    const r2 = weeklyMockReminder(afterJan9, ['english-mock-2']); // 卷三、卷四都未交
    expect(r2.show).toBe(true);
    expect(r2.paperId).toBe('english-mock-4'); // 指向最近到期那套
    expect(r2.pastDueCount).toBe(1);
    expect(r2.message).toContain('另有 1 套往期模拟可补做');
    // 只交最近到期的卷四 → 强提醒立即消失（更早未考的只附注/在列表补做，不强提醒）
    expect(weeklyMockReminder(afterJan9, ['english-mock-4']).show).toBe(false);
  });
});

describe('第二阶段：滚动队列每日英语任务解析与快照固化', () => {
  it('首考前普通日取当前队列第一个未三档全过专题并当日固化快照（提前全过不卡人，跨刷新稳定）', () => {
    const d = '2026-12-28';
    const r0 = resolveEnglishTasksForDate(d, { today: d, progress: {}, snapshot: {} });
    expect(r0.tasks).toHaveLength(1);
    expect(r0.tasks[0]).toMatchObject({ moduleId: 61, kind: 'boostTopic', mode: 'station', tier: 'all' });
    expect(r0.code).toBe('b:61');
    expect(r0.snapshot[d]).toBe('b:61');

    // 当天把 61 提前三档全过 → 快照仍锁 61，但 isEnglishTaskMet 变 true（完成态不卡人）
    const lookupDone: ProgressLookup = { english: passProg([61]) };
    const r1 = resolveEnglishTasksForDate(d, { today: d, progress: lookupDone, snapshot: r0.snapshot });
    expect(r1.tasks[0].moduleId).toBe(61);
    expect(isEnglishTaskMet(r1.tasks[0], lookupDone, undefined)).toBe(true);

    // 未来日期不读旧快照、重算最新队列：明天 61 已过则取 62
    const rNext = resolveEnglishTasksForDate('2026-12-29', { today: d, progress: lookupDone, snapshot: r0.snapshot });
    expect(rNext.snapshot['2026-12-29']).toBeUndefined(); // 未来不写快照
    expect(rNext.tasks[0].moduleId).toBe(62);
  });

  it('配置周六排定时模考（交卷判定按对应 paperId，卷二提交不算卷三完成）；未配置周六降级不排模考、春节豁免 0 任务不计缺卡', () => {
    for (const [date, pid] of [['2027-01-02', 'english-mock-3'], ['2027-01-09', 'english-mock-4'], ['2027-01-16', 'english-mock-5']] as const) {
      const r = resolveEnglishTasksForDate(date, { today: date, progress: {}, snapshot: {} });
      expect(r.tasks).toHaveLength(1);
      expect(r.tasks[0].kind).toBe('weeklyMock');
      expect(r.tasks[0].paperId).toBe(pid);
      expect(isEnglishTaskMet(r.tasks[0], { submittedPaperIds: ['english-mock-2'] }, undefined)).toBe(false);
      expect(isEnglishTaskMet(r.tasks[0], { submittedPaperIds: [pid] }, undefined)).toBe(true);
    }
    // 未配置新卷的周六（01-23 / 01-30）不排模考任务 → 不记模考缺卡
    for (const sat of ['2027-01-23', '2027-01-30']) {
      const r = resolveEnglishTasksForDate(sat, { today: sat, progress: {}, snapshot: {} });
      expect(r.tasks.every((t) => t.kind !== 'weeklyMock')).toBe(true);
    }
    // 春节豁免 2027-02-06：0 任务，英语组达标且不产生英语缺卡
    const cny = '2027-02-06';
    const rc = resolveEnglishTasksForDate(cny, { today: '2027-02-10', progress: {}, snapshot: {} });
    expect(rc.tasks).toHaveLength(0);
    const st = dayStateFor(cny, '2027-02-10', {}, {}, { today: '2027-02-10', progress: {}, snapshot: {} })!;
    expect(st.englishCount).toBe(0);
    expect(st.englishAllMet).toBe(true);
    expect(missedItems('2027-02-10', {}, {}, { today: '2027-02-10', progress: {}, snapshot: {} }).find((m) => m.date === cny)?.pendingEnglish ?? []).toHaveLength(0);
  });

  it('考后新队列尚未部署空档期排最近模拟错题回炉（nonBlocking 不产生缺卡）；新队列部署后未来普通日立即切回队列首个未过项', () => {
    const d = '2027-01-03'; // 卷三考后周日
    const rEmpty = resolveEnglishTasksForDate(d, { today: d, progress: {}, snapshot: {} });
    expect(rEmpty.tasks[0].kind).toBe('mockReview');
    expect(rEmpty.tasks[0].nonBlocking).toBe(true);
    expect(isEnglishTaskMet(rEmpty.tasks[0], {}, undefined)).toBe(true);

    // 模拟教师确认后更新队列：WEEKLY_TOPIC_QUEUES 或 CURRENT_TOPIC_QUEUE 变更后，未来普通日立即切到新队列（过去快照不变）
    const snapBefore = { '2027-01-03': rEmpty.code! };
    const weekStart = '2026-12-28'; // 01-03 周一为周起点 addDays('2027-01-03', -0)? 周日 getDay()=0 → weekStart 即当日
    const weekKey = '2027-01-03';
    void weekStart;
    const backupWq = WEEKLY_TOPIC_QUEUES[weekKey];
    try {
      WEEKLY_TOPIC_QUEUES[weekKey] = [
        { moduleId: 67, priority: 110, origin: 'merged' },
        { moduleId: 61, priority: 95, origin: 'carried' },
      ];
      // 01-04 周一 weekStart=01-04（getDay()=1 → 减 1 天）单独写入周 key
      WEEKLY_TOPIC_QUEUES['2027-01-04'] = [
        { moduleId: 67, priority: 110, origin: 'merged' },
        { moduleId: 61, priority: 95, origin: 'carried' },
      ];
      const rMon = resolveEnglishTasksForDate('2027-01-04', { today: '2027-01-03', progress: {}, snapshot: snapBefore });
      expect(rMon.tasks[0]).toMatchObject({ moduleId: 67, kind: 'boostTopic' });
      // 过去日期 01-03 已固化快照不随新队列改变
      const rPast = resolveEnglishTasksForDate('2027-01-03', { today: '2027-01-10', progress: {}, snapshot: snapBefore });
      expect(rPast.code).toBe(rEmpty.code);
    } finally {
      delete WEEKLY_TOPIC_QUEUES['2027-01-04'];
      if (backupWq) WEEKLY_TOPIC_QUEUES[weekKey] = backupWq;
      else delete WEEKLY_TOPIC_QUEUES[weekKey];
    }
  });
});

describe('第二阶段：进度字段规范化与多卷批改/历史组件', () => {
  it('normalizeState 保留并校验 weeklyMockSubmittedAt 与 dailyTaskSnapshot，幂等且不破坏空态深比较', () => {
    expect(normalizeState(emptyState())).toEqual(emptyState());
    const raw = {
      ...emptyState(),
      weeklyMockSubmittedAt: { 'english-mock-3': '2027-01-02T07:30:00.000Z', 'bad-id': 'x' },
      dailyTaskSnapshot: {
        '2026-12-28': 'b:61',
        '2027-01-02': 'm:english-mock-3',
        '2027-01-03': 'r:english-mock-3',
        '2027-02-06': 'c:done',
        '2027-01-04': 'b:abc',
        'not-date': 'b:62',
      },
    };
    const n1 = normalizeState(raw);
    expect(n1.weeklyMockSubmittedAt).toEqual({ 'english-mock-3': '2027-01-02T07:30:00.000Z' });
    expect(n1.dailyTaskSnapshot).toEqual({
      '2026-12-28': 'b:61',
      '2027-01-02': 'm:english-mock-3',
      '2027-01-03': 'r:english-mock-3',
      '2027-02-06': 'c:done',
    });
    expect(normalizeState(n1)).toEqual(n1);
    const r = normalizeRoot({ version: 4, activeSubject: 'english', subjects: { english: { ...raw, nodeSchema: 60 } } });
    expect(r.subjects.english.weeklyMockSubmittedAt?.['english-mock-3']).toBeTruthy();
    expect(normalizeRoot(r)).toEqual(r);
    expect(normalizeRoot(emptyRoot())).toEqual(emptyRoot());
  });

  it('english-grading.mjs 多卷校验：按行内 paper_id 对应 7 题键名与分值校验，错卷前缀/缺题/总分不符拒绝', async () => {
    const mod: Record<string, any> = await import('../../scripts/english-grading.mjs');
    expect(mod.prefixForPaper('english-mock-3')).toBe('en3');
    expect(mod.prefixForPaper('english-mock-2')).toBe('en2');
    expect(() => mod.prefixForPaper('english-mock-x')).toThrow();
    for (const pid of ['english-mock-2', 'english-mock-3', 'english-mock-4', 'english-mock-5']) {
      const mt = mod.maxTableForPaper(pid) as Record<string, number>;
      const items: Record<string, { score: number; comment: string }> = {};
      let sum = 0;
      for (const [k, mx] of Object.entries(mt)) {
        items[k] = { score: mx - 1, comment: '按给分点已命中，细节补充即可' };
        sum += mx - 1;
      }
      const good = { total: sum, max: 60, summary: '整体良好', items };
      expect(mod.validateGradingForPaper(good, pid)).toBe(good);
      // 用错另一套卷的前缀必须抛错
      const wrongPrefix = pid === 'english-mock-3' ? 'english-mock-4' : 'english-mock-3';
      const badItems = { ...items };
      const firstKey = Object.keys(mt)[0];
      const moveTo = wrongPrefix.replace('english-mock-', 'en') + firstKey.slice(3);
      badItems[moveTo] = badItems[firstKey];
      delete badItems[firstKey];
      expect(() => mod.validateGradingForPaper({ ...good, items: badItems }, pid)).toThrow();
      // 总分不等于各题之和抛错
      expect(() => mod.validateGradingForPaper({ ...good, total: sum + 1 }, pid)).toThrow();
    }
  });

  it('GradingPanel 与 EnglishMockHistory 按 submission.paperId 渲染对应卷四题干、题目与套卷标题，不串卷二/卷三', () => {
    const cfg4 = mockConfigForPaper('english-mock-4')!;
    const fakeSub: EnglishSubmission = {
      id: 'sub-mock4-test',
      source: 'mock',
      paperId: 'english-mock-4',
      submittedAt: '2027-01-09T07:10:00.000Z',
      answers: Object.fromEntries(cfg4.subjective.map((s) => [s.id, 'Student answer for ' + s.id])),
      objectiveAnswers: Object.fromEntries(cfg4.questions.map((q) => [q.id, q.answer])),
      objective: { correct: 40, total: 40, score: 40, maxScore: 40, wrongIds: [] },
      status: 'graded',
      grading: {
        total: 45, max: 60, summary: '卷四批改总评',
        items: Object.fromEntries(cfg4.subjective.map((s) => [s.id, { score: Math.max(1, Math.floor(s.maxScore * 0.7)), comment: '卷四单题点评' }])),
      },
    } as unknown as EnglishSubmission;

    const gHtml = renderToStaticMarkup(createElement(GradingPanel, { submission: fakeSub }));
    expect(gHtml).toContain('学位英语全真模拟卷（四）');
    expect(gHtml).toContain('卷四批改总评');
    const sub4PromptSnippet = cfg4.subjective[0].prompt.slice(0, 12);
    expect(gHtml).toContain(sub4PromptSnippet);
    const otherPrompt = subjectiveForPaper('english-mock-3')[0].prompt.slice(0, 12);
    expect(gHtml).not.toContain(otherPrompt);

    const hHtml = renderToStaticMarkup(createElement(EnglishMockHistory, { submissions: [fakeSub] }));
    expect(hHtml).toContain('学位英语全真模拟卷（四）');
    expect(hHtml).toContain(cfg4.questions[0].q.slice(0, 20));
  });
});
