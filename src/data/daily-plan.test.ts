import { describe, expect, it } from 'vitest';
import {
  PLAN_DAYS,
  PLAN_END,
  PLAN_NODES,
  PLAN_START,
  PLAN_TOTAL_DAYS,
  allDayStates,
  canCheckin,
  currentWeekend,
  dayStateFor,
  diffDays,
  makeCheckinEntry,
  makeFullCheckinEntry,
  makeGroupCheckinEntry,
  canGroupCheckin,
  isEnglishTaskMet,
  isNodeRequirementMet,
  missedKnowledgeSummary,
  withManualEnglishDone,
  missedItems,
  planDayNumber,
  planProgress,
  resolveEnglishTasksForDate,
  weekendMakeupList,
  type ProgressLookup,
} from './daily-plan';

const allPass: ProgressLookup = { english: {} };
for (const n of PLAN_NODES) {
  allPass[n.subject] = allPass[n.subject] ?? {};
  allPass[n.subject]![n.moduleId] = { basic: true, improve: true, challenge: true };
}
for (let id = 1; id <= 200; id += 1) allPass.english![id] = { basic: true, improve: true, challenge: true };
allPass.submittedPaperIds = ['english-mock-2', 'english-mock-3', 'english-mock-4', 'english-mock-5'];

describe('60 天每日计划数据', () => {
  it('日期连续 60 天，2026-12-27 起至 2027-02-24 止', () => {
    expect(PLAN_DAYS).toHaveLength(PLAN_TOTAL_DAYS);
    expect(PLAN_DAYS[0].date).toBe(PLAN_START);
    expect(PLAN_DAYS[PLAN_DAYS.length - 1].date).toBe(PLAN_END);
    expect(diffDays(PLAN_START, PLAN_END)).toBe(59);
    for (let i = 1; i < PLAN_DAYS.length; i += 1) {
      expect(diffDays(PLAN_DAYS[i - 1].date, PLAN_DAYS[i].date)).toBe(1);
      expect(PLAN_DAYS[i].index).toBe(PLAN_DAYS[i - 1].index + 1);
    }
    expect(PLAN_DAYS[0].weekday).toBe(0); // 2026-12-27 周日
  });

  it('60 个节点全覆盖且不重复：计网 18、数据结构 22、数据库 20', () => {
    expect(PLAN_NODES).toHaveLength(60);
    const keys = new Set(PLAN_NODES.map((n) => n.key));
    expect(keys.size).toBe(60);
    const count = (s: string) => PLAN_NODES.filter((n) => n.subject === s).length;
    expect(count('network')).toBe(18);
    expect(count('ds')).toBe(22);
    expect(count('db')).toBe(20);
    const assigned = PLAN_DAYS.flatMap((d) => d.nodes.map((n) => n.key));
    expect(assigned).toHaveLength(60);
    expect(new Set(assigned).size).toBe(60);
    expect([...assigned].sort()).toEqual([...keys].sort());
  });

  it('每天固定 1 个专业节点：周日同样排新节点，不把两天节点压到同一天，也不单独留复盘缓冲日', () => {
    for (const day of PLAN_DAYS) {
      expect(day.kind).toBe('study');
      expect(day.nodes).toHaveLength(1);
      expect(day.minutes).toBeGreaterThanOrEqual(8);
      expect(day.minutes).toBeLessThanOrEqual(12);
    }
    const sundays = PLAN_DAYS.filter((d) => d.weekday === 0);
    expect(sundays.length).toBeGreaterThanOrEqual(9);
    for (const sun of sundays) expect(sun.nodes).toHaveLength(1);
    // 原先把两个节点压到同一天的 2026-12-30 和原本空档的周日 2027-01-03 都只排 1 个
    expect(PLAN_DAYS.find((d) => d.date === '2026-12-30')!.nodes).toHaveLength(1);
    expect(PLAN_DAYS.find((d) => d.date === '2027-01-03')!.nodes).toHaveLength(1);
  });
});

describe('缺卡判定 / 周末补卡 / 进度对比', () => {
  const today = '2026-12-30'; // 第 4 天（周三）；12-27 至 12-29 三天均为学习日

  it('昨天及更早未打卡 → missed；今天进行中、未来 upcoming 都不算缺卡', () => {
    expect(dayStateFor('2026-12-27', today, {}, {})!.status).toBe('missed');
    expect(dayStateFor('2026-12-28', today, {}, {})!.status).toBe('missed');
    expect(dayStateFor('2026-12-29', today, {}, {})!.status).toBe('missed');
    expect(dayStateFor('2026-12-30', today, {}, {})!.status).toBe('today');
    expect(dayStateFor('2026-12-31', today, {}, {})!.status).toBe('upcoming');
    expect(missedItems(today, {}, {}).map((i) => i.date)).toEqual(['2026-12-27', '2026-12-28', '2026-12-29']);
    expect(planDayNumber(today)).toBe(4);
  });

  it('未达标不允许打卡；达标后可打卡，打卡后缺卡消除', () => {
    expect(canCheckin('2026-12-27', today, {}, {})).toBe(false);
    expect(canCheckin('2026-12-27', today, {}, allPass)).toBe(true);
    const entry = makeCheckinEntry('2026-12-27', today, PLAN_DAYS[0].nodes, 1234);
    expect(entry).toEqual({ at: 1234, nodes: PLAN_DAYS[0].nodes.map((n) => n.key), makeupFrom: today });
    const checkins = { '2026-12-27': entry };
    expect(dayStateFor('2026-12-27', today, checkins, allPass)!.status).toBe('makeup');
    expect(missedItems(today, checkins, allPass).map((i) => i.date)).toEqual(['2026-12-28', '2026-12-29']);
  });

  it('缺卡节点的未完成节点汇入最近周末补卡清单，补卡后变已补卡', () => {
    const list = weekendMakeupList(today, {}, {});
    expect(list.weekend).toEqual(currentWeekend(today));
    expect(list.weekend.saturday).toBe('2027-01-02');
    expect(list.items.map((i) => i.date)).toEqual(['2026-12-27', '2026-12-28', '2026-12-29']);
    expect(list.totalNodes).toBe(PLAN_DAYS[0].nodes.length + PLAN_DAYS[1].nodes.length + PLAN_DAYS[2].nodes.length);
    expect(list.totalMinutes).toBeGreaterThan(0);
    expect(list.isWeekendNow).toBe(false);

    const day28 = PLAN_DAYS[1];
    const checkins = { '2026-12-28': makeCheckinEntry('2026-12-28', today, day28.nodes, 2000) };
    const st = dayStateFor('2026-12-28', today, checkins, allPass)!;
    expect(st.status).toBe('makeup');
    expect(st.makeupFrom).toBe(today);
    expect(st.checked).toBe(true);
    const after = weekendMakeupList(today, checkins, allPass);
    expect(after.items.map((i) => i.date)).toEqual(['2026-12-27', '2026-12-29']);
  });

  it('周末当天缺卡催办；未来日期永远不算缺卡（周日有 1 个英语单点任务，未打卡过天判 missed）', () => {
    const sat = '2027-01-02'; // 周六
    const list = weekendMakeupList(sat, {}, {});
    expect(list.isWeekendNow).toBe(true);
    expect(list.weekend.saturday).toBe(sat);
    expect(list.items.every((i) => i.date < sat)).toBe(true);
    for (const st of allDayStates(sat, {}, {})) {
      if (st.date > sat) expect(st.status).toBe('upcoming');
      if (st.date === sat) expect(st.status).toBe('today');
    }
    expect(getRestStatus()).toBe('missed');
  });

  function getRestStatus() {
    return dayStateFor('2026-12-28', '2027-01-05', {}, {})!.status;
  }

  it('进度对比：计划应完成 vs 实际完成节点数（超前/落后）', () => {
    const p0 = planProgress(today, {}, {});
    expect(p0.dayNumber).toBe(4);
    expect(p0.plannedNodes).toBe(PLAN_DAYS.slice(0, 4).reduce((n, d) => n + d.nodes.length, 0));
    expect(p0.completedNodes).toBe(0);
    expect(p0.overdueNodes).toBe(PLAN_DAYS.slice(0, 3).reduce((n, d) => n + d.nodes.length, 0));
    expect(p0.delta).toBe(-p0.overdueNodes);
    expect(p0.missedDays).toBe(3);
    expect(p0.pendingMakeupNodes).toBe(PLAN_DAYS.slice(0, 3).reduce((n, d) => n + d.nodes.length, 0));

    const p1 = planProgress(today, {}, allPass);
    expect(p1.completedNodes).toBe(60);
    expect(p1.delta).toBe(60 - p0.overdueNodes);
    expect(planProgress('2027-02-24', {}, allPass).plannedNodes).toBe(60);
    expect(planProgress('2027-03-01', {}, allPass).dayNumber).toBe(61);
  });
});

describe('专业节点完成口径：基础关通过不等于节点完成', () => {
  const basicOnlyNode = PLAN_NODES.find((n) => n.preview === 'basic')!;
  const fullNode = PLAN_NODES.find((n) => n.preview === 'full')!;

  it('preview=basic 节点仅过基础关不算达标，必须基础+提升+挑战三档全过', () => {
    const basicOnly: ProgressLookup = { [basicOnlyNode.subject]: { [basicOnlyNode.moduleId]: { basic: true, improve: false, challenge: false } } };
    expect(isNodeRequirementMet(basicOnlyNode, basicOnly)).toBe(false);
    const twoTiers: ProgressLookup = { [basicOnlyNode.subject]: { [basicOnlyNode.moduleId]: { basic: true, improve: true, challenge: false } } };
    expect(isNodeRequirementMet(basicOnlyNode, twoTiers)).toBe(false);
    const allTiers: ProgressLookup = { [basicOnlyNode.subject]: { [basicOnlyNode.moduleId]: { basic: true, improve: true, challenge: true } } };
    expect(isNodeRequirementMet(basicOnlyNode, allTiers)).toBe(true);
  });

  it('仅过基础关时 completedNodes 不计入、当天不允许打卡；三档全过才计入并可打卡', () => {
    const day = PLAN_DAYS.find((d) => d.nodes.some((n) => n.preview === 'basic'))!;
    const basicLookup: ProgressLookup = { network: {}, ds: {}, db: {}, english: {} };
    for (const d of PLAN_DAYS) {
      for (const n of d.nodes) {
        basicLookup[n.subject]![n.moduleId] = { basic: true, improve: false, challenge: false };
      }
    }
    expect(planProgress('2026-12-27', {}, basicLookup).completedNodes).toBe(0);
    expect(canCheckin(day.date, day.date, {}, basicLookup)).toBe(false);
    expect(canGroupCheckin('cs', day.date, day.date, {}, basicLookup)).toBe(false);

    const fullLookup: ProgressLookup = { network: {}, ds: {}, db: {}, english: {} };
    for (const d of PLAN_DAYS) {
      for (const n of d.nodes) {
        fullLookup[n.subject]![n.moduleId] = { basic: true, improve: true, challenge: true };
      }
    }
    expect(planProgress('2026-12-27', {}, fullLookup).completedNodes).toBe(60);
    expect(isNodeRequirementMet(fullNode, fullLookup)).toBe(true);
    expect(canGroupCheckin('cs', day.date, day.date, {}, fullLookup)).toBe(true);
  });

  it('未达标缺卡原因明确列出缺少的档位，而不是只按 preview 判定', () => {
    const day = '2026-12-28';
    const list = missedItems('2026-12-30', {}, {});
    const item = list.find((m) => m.date === day)!;
    expect(item.unmetNodes.length).toBe(PLAN_DAYS.find((d) => d.date === day)!.nodes.length);
    expect(item.unmetNodes.every((n) => isNodeRequirementMet(n, {}) === false)).toBe(true);
  });
});

describe('英语 60 单点节点每日任务 + 分组/全日打卡 + 两组缺卡与补卡', () => {
  it('滚动队列模型静态排期：除春节豁免日外每天 0—1 个英语任务，已配置周六排对应周卷，任务带滚动 kind 编码', () => {
    const allEn = PLAN_DAYS.flatMap((d) => d.englishTasks);
    expect(PLAN_DAYS).toHaveLength(60);
    expect(allEn).toHaveLength(59); // 仅 2027-02-06 春节豁免 0 任务
    for (const day of PLAN_DAYS) {
      if (day.date === '2027-02-06') {
        expect(day.englishTasks).toHaveLength(0);
        continue;
      }
      expect(day.englishTasks).toHaveLength(1);
      const t = day.englishTasks[0];
      expect(t.subject).toBe('english');
      expect(t.key).toBe(`english:${day.date}`);
      expect(day.totalMinutes).toBe(day.minutes + day.englishMinutes);
      if (t.kind === 'weeklyMock') {
        expect(['english-mock-3', 'english-mock-4', 'english-mock-5']).toContain(t.paperId);
        expect(day.date).toMatch(/^2027-01-(02|09|16)$/);
      }
    }
    expect(PLAN_NODES).toHaveLength(60);
  });

  it('两组都完成才能全日打卡：英语需三档全部过关（basic+improve+challenge）才判英语任务达标', () => {
    const date = '2026-12-28'; // 周一，静态队列首个未过提分专题
    const day = PLAN_DAYS.find((d) => d.date === date)!;
    expect(day.englishTasks[0].moduleId).toBeGreaterThanOrEqual(61);
    const csOnlyPass: ProgressLookup = { network: {} };
    for (const n of day.nodes) {
      csOnlyPass.network![n.moduleId] = { basic: true, improve: true, challenge: true };
    }
    expect(canCheckin(date, date, {}, csOnlyPass)).toBe(false);
    expect(canGroupCheckin('cs', date, date, {}, csOnlyPass)).toBe(true);
    let checkins = { [date]: makeGroupCheckinEntry('cs', date, date, {}, 1000) };
    let st = dayStateFor(date, '2026-12-30', checkins, csOnlyPass)!;
    expect(st.csChecked).toBe(true);
    expect(st.englishChecked).toBe(false);
    expect(st.checked).toBe(false);
    expect(st.status).toBe('missed');

    // 只过基础关不算英语任务达标（tier='all' 要求三档全过）
    const partialPass: ProgressLookup = {
      ...csOnlyPass,
      english: { [day.englishTasks[0].moduleId]: { basic: true, improve: false, challenge: true } },
    };
    expect(isEnglishTaskMet(day.englishTasks[0], partialPass, undefined)).toBe(false);
    expect(canGroupCheckin('english', date, '2026-12-30', checkins, partialPass)).toBe(false);

    const fullPass: ProgressLookup = {
      ...csOnlyPass,
      english: { [day.englishTasks[0].moduleId]: { basic: true, improve: true, challenge: true } },
    };
    expect(isEnglishTaskMet(day.englishTasks[0], fullPass, undefined)).toBe(true);
    expect(canGroupCheckin('english', date, '2026-12-30', checkins, fullPass)).toBe(true);
    checkins = { [date]: makeGroupCheckinEntry('english', date, '2026-12-30', checkins, 2000) };
    expect(checkins[date].makeupFrom).toBe('2026-12-30');
    st = dayStateFor(date, '2026-12-30', checkins, fullPass)!;
    expect(st.status).toBe('makeup');
    expect(st.makeupFrom).toBe('2026-12-30');
    expect(missedItems('2026-12-30', checkins, fullPass).some((m) => m.date === date)).toBe(false);
  });

  it('提分专题建议文案不替代三档达标；考后空档期周日过渡回炉任务 nonBlocking 不产生英语缺卡，但专业课仍按每日 1 节点判定', () => {
    // 首考前普通日（2026-12-28）静态任务为提分专题：手动勾选 englishDone 也认已确认（旧兼容口径保留于 entry.englishDone）
    const d28 = '2026-12-28';
    const day = PLAN_DAYS.find((d) => d.date === d28)!;
    const t = day.englishTasks[0];
    const manualCk = withManualEnglishDone({}, d28, t.key, true, 100);
    expect(isEnglishTaskMet(t, {}, manualCk[d28])).toBe(true);

    // 2027-01-03 为卷三考后空档期，动态解析给出最近模拟错题回炉（nonBlocking）
    const sun = '2027-01-03';
    const dyn = resolveEnglishTasksForDate(sun, { today: '2027-01-05', progress: {}, snapshot: {} });
    expect(dyn.tasks).toHaveLength(1);
    expect(dyn.tasks[0].kind).toBe('mockReview');
    expect(dyn.tasks[0].nonBlocking).toBe(true);
    const ctx = { progress: {} as ProgressLookup, snapshot: dyn.snapshot, today: '2027-01-05' };
    const st = dayStateFor(sun, '2027-01-05', {}, {}, ctx)!;
    expect(st.englishAllMet).toBe(true);
    expect(st.englishChecked).toBe(true); // nonBlocking 任务自动满足英语组，不卡人、不制造英语缺卡
    expect(st.allMet).toBe(false); // 周日不再无节点空档，专业课节点未达标仍判缺卡（可周末补做）
    expect(st.status).toBe('missed');
  });

  it('英语节点任务未打卡进入缺卡与周末补卡清单（含真实节点标题），周末补完显示已补卡并保留 makeupFrom', () => {
    const today = '2027-01-03';
    const mon = '2026-12-28';
    const missed = missedItems(today, {}, allPass); // 即使 CS 全过关，英语未打卡仍缺卡
    const monMissed = missed.find((m) => m.date === mon)!;
    expect(monMissed).toBeTruthy();
    expect(monMissed.pendingEnglish.length).toBe(1);
    expect(monMissed.csUnconfirmedOnly).toBe(true);
    const summary = missedKnowledgeSummary(today, {}, allPass);
    expect(summary.englishCount).toBeGreaterThan(0);
    expect(summary.englishTitles.some((t) => t.startsWith('学位英语·') && t.includes('·'))).toBe(true);

    const mk = weekendMakeupList('2027-01-02', {}, allPass);
    expect(mk.isWeekendNow).toBe(true);
    expect(mk.totalEnglish).toBeGreaterThan(0);
    expect(mk.items.some((i) => i.pendingEnglish.length > 0)).toBe(true);

    const day = PLAN_DAYS.find((d) => d.date === mon)!;
    const enProgress: ProgressLookup = {
      english: { [day.englishTasks[0].moduleId]: { basic: true, improve: true, challenge: true } },
    };
    let ck: Record<string, ReturnType<typeof makeGroupCheckinEntry>> = { [mon]: makeGroupCheckinEntry('english', mon, '2027-01-02', {}, 200) };
    expect(dayStateFor(mon, '2027-01-02', ck, enProgress)!.checked).toBe(false); // CS 组尚未补打卡
    ck = { ...ck, [mon]: makeGroupCheckinEntry('cs', mon, '2027-01-02', ck, 300) };
    const st = dayStateFor(mon, '2027-01-02', ck, enProgress)!;
    expect(st.status).toBe('makeup');
    expect(st.makeupFrom).toBe('2027-01-02');
  });
});

describe('口径一致：英语必做任务分母不纳入不计缺卡的过渡任务', () => {
  it('全周期必做任务数 = 截至计划末日应完成数，且不会因 mockReview 等 nonBlocking 任务而无法达到 100%', () => {
    const today = '2026-12-27';
    const prog = planProgress(today, {}, {});
    const expectedRequired = PLAN_DAYS.flatMap((d) => d.englishTasks).filter((t) => !t.nonBlocking).length;
    expect(expectedRequired).toBe(9); // 6 个首轮提分专题 + 3 套周模拟（静态队列下其余为不计缺卡回炉/达标态）
    expect(prog.totalEnglishPlanned).toBe(expectedRequired);
    expect(prog.plannedEnglish).toBe(1); // 第 1 天只应显示截至今天这 1 项，不再拿全周期 59 项做分母
    expect(prog.totalEnglishPlanned).toBeGreaterThanOrEqual(prog.plannedEnglish);
    const end = planProgress(PLAN_END, {}, {});
    expect(end.totalEnglishPlanned).toBe(end.plannedEnglish);
  });
});

describe('回归：非强制任务不虚增英语已完成数', () => {
  it('第 1 天未做任何英语任务时，已完成=0、已达标任务不提前算、落后/同步不出现超前几十项', () => {
    const prog = planProgress('2026-12-27', {}, {} as never);
    expect(prog.completedEnglish).toBe(0);
    expect(prog.plannedEnglish).toBe(1);
    expect(prog.overdueEnglish).toBe(0);
    expect(prog.englishDelta).toBe(0);
  });
});

describe('planProgress 昨日欠账精确口径：未来提前完成不掩盖昨日缺账', () => {
  const today = '2026-12-30'; // 第 4 天；12-27—12-29 为已结束日期

  it('空进度：兼容旧字段 delta 与精确字段 overdueDelta 同时成立', () => {
    const p = planProgress(today, {}, {});
    expect(p.overdueNodes).toBe(3);
    expect(p.completedNodes).toBe(0);
    expect(p.delta).toBe(-3);
    expect(p.completedDueNodes).toBe(0);
    expect(p.completedOverdueNodes).toBe(0);
    expect(p.overdueDelta).toBe(-3);
    expect(p.completedOverdueEnglish).toBe(0);
    expect(p.overdueEnglishDelta).toBe(-p.overdueEnglish);
  });

  it('未来计划日节点提前三档全过，不会把昨天欠账抹成超前：粗 delta 偏宽，overdueDelta 精确', () => {
    const prog: ProgressLookup = { network: {}, ds: {}, db: {}, english: {} };
    const futureNode = PLAN_NODES[9]; // 第 10 天节点（今天之后）
    prog[futureNode.subject]![futureNode.moduleId] = { basic: true, improve: true, challenge: true };
    const p = planProgress(today, {}, prog);
    expect(p.completedNodes).toBe(1);
    // 旧粗口径：未来提前完成抵了一部分昨日欠账（保留兼容，避免掩盖旧页面行为）
    expect(p.delta).toBe(1 - p.overdueNodes);
    // 精确口径：昨日计划日节点一个都没还
    expect(p.completedDueNodes).toBe(0);
    expect(p.completedOverdueNodes).toBe(0);
    expect(p.overdueDelta).toBe(0 - p.overdueNodes);
  });

  it('allPass：昨日计划节点已还完，overdueDelta 为 0', () => {
    const p = planProgress(today, {}, allPass);
    expect(p.completedOverdueNodes).toBe(p.overdueNodes);
    expect(p.overdueDelta).toBe(0);
    expect(p.completedDueNodes).toBe(p.plannedNodes);
  });

  it('nonBlocking 英语任务即使手动确认也不计入 completedEnglish / completedOverdueEnglish', () => {
    const day = PLAN_DAYS.find((d) => d.date === '2027-01-03')!;
    const t = day.englishTasks[0];
    expect(t.nonBlocking).toBe(true);
    const checkins = { '2027-01-03': { at: 1, nodes: [], englishDone: [t.key] } };
    const p = planProgress('2027-01-05', checkins, {});
    expect(p.completedEnglish).toBe(0);
    expect(p.completedOverdueEnglish).toBe(0);
  });

  it('station 英语任务三档全过计入 completedEnglish；当天不计入 completedOverdueEnglish，次日起计入昨日欠账口径', () => {
    const date = '2026-12-28';
    const day = PLAN_DAYS.find((d) => d.date === date)!;
    const t = day.englishTasks[0];
    expect(t.kind).toBe('boostTopic');
    const prog: ProgressLookup = { english: { [t.moduleId]: { basic: true, improve: true, challenge: true } } };
    // 英语 1 天 1 个专题：12-27 固定 61，12-28 固定下一个专题 62；只过 61 时今天任务不算完成
    const ctx = { progress: prog, snapshot: { '2026-12-27': 'b:61', '2026-12-28': 'b:62' }, today: date };
    const pToday = planProgress(date, {}, prog, ctx);
    expect(pToday.completedEnglish).toBe(1);
    // 12-27 已是截止日之前的日期，其达标任务计入昨日欠账口径；当天 12-28 任务不计 overdue
    expect(pToday.completedOverdueEnglish).toBe(1);
    const pNext = planProgress('2026-12-29', {}, prog, ctx);
    expect(pNext.completedOverdueEnglish).toBe(1);
    expect(pNext.overdueEnglishDelta).toBe(pNext.completedOverdueEnglish - pNext.overdueEnglish);
  });

  it('英语 1 天 1 卡：前一天专题未过关，今天也排下一个专题，不重复占用同一专题', () => {
    const snap = { '2026-12-27': 'b:61' };
    const r28 = resolveEnglishTasksForDate('2026-12-28', { today: '2026-12-28', progress: {}, snapshot: snap });
    expect(r28.tasks[0].moduleId).toBe(62);
    expect(r28.snapshot['2026-12-28']).toBe('b:62');
    // 只完成 61（汉译英）：昨天任务达标，今天任务不达标，今天英语不能打卡
    const prog: ProgressLookup = { english: { 61: { basic: true, improve: true, challenge: true } } };
    const ctx = { progress: prog, snapshot: r28.snapshot, today: '2026-12-28' };
    expect(isEnglishTaskMet(r28.tasks[0], prog, undefined)).toBe(false);
    expect(canGroupCheckin('english', '2026-12-28', '2026-12-28', {}, prog, ctx)).toBe(false);
    const d27 = dayStateFor('2026-12-27', '2026-12-28', {}, prog, ctx)!;
    expect(d27.englishAllMet).toBe(true);
    expect(canGroupCheckin('english', '2026-12-27', '2026-12-28', {}, prog, ctx)).toBe(true);
  });
});
