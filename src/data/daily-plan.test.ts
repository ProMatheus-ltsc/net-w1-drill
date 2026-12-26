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
  missedKnowledgeSummary,
  withManualEnglishDone,
  missedItems,
  planDayNumber,
  planProgress,
  weekendMakeupList,
  type ProgressLookup,
} from './daily-plan';

const allPass: ProgressLookup = { english: {} };
for (const n of PLAN_NODES) {
  allPass[n.subject] = allPass[n.subject] ?? {};
  allPass[n.subject]![n.moduleId] = { basic: true, improve: true, challenge: true };
}
for (let id = 1; id <= 60; id += 1) allPass.english![id] = { basic: true, improve: true, challenge: true };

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

  it('每天专业课负荷平缓：每天最多 2 个专业节点，除首日外周日为专业课复盘缓冲日不排新专业节点', () => {
    for (const day of PLAN_DAYS) {
      if (day.weekday === 0 && day.date !== PLAN_START) {
        expect(day.kind).toBe('review');
        expect(day.nodes).toHaveLength(0);
      } else {
        expect(day.kind).toBe('study');
        expect(day.nodes.length).toBeGreaterThanOrEqual(1);
        expect(day.nodes.length).toBeLessThanOrEqual(2);
        expect(day.minutes).toBeGreaterThanOrEqual(8);
        expect(day.minutes).toBeLessThanOrEqual(24);
      }
    }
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
    return dayStateFor('2027-01-03', '2027-01-05', {}, {})!.status;
  }

  it('进度对比：计划应完成 vs 实际完成节点数（超前/落后）', () => {
    const p0 = planProgress(today, {}, {});
    expect(p0.dayNumber).toBe(4);
    expect(p0.plannedNodes).toBe(PLAN_DAYS.slice(0, 4).reduce((n, d) => n + d.nodes.length, 0));
    expect(p0.completedNodes).toBe(0);
    expect(p0.delta).toBe(-p0.plannedNodes);
    expect(p0.missedDays).toBe(3);
    expect(p0.pendingMakeupNodes).toBe(PLAN_DAYS.slice(0, 3).reduce((n, d) => n + d.nodes.length, 0));

    const p1 = planProgress(today, {}, allPass);
    expect(p1.completedNodes).toBe(60);
    expect(p1.delta).toBe(60 - p0.plannedNodes);
    expect(planProgress('2027-02-24', {}, allPass).plannedNodes).toBe(60);
    expect(planProgress('2027-03-01', {}, allPass).dayNumber).toBe(61);
  });
});

describe('英语 60 单点节点每日任务 + 分组/全日打卡 + 两组缺卡与补卡', () => {
  it('2026-12-27 至 2027-02-24 共 60 天每天 1 个英语单点节点（moduleId 1→60 含周日），title 用真实节点标题，三档全过（各 3/4）达标', () => {
    const allEn = PLAN_DAYS.flatMap((d) => d.englishTasks);
    expect(allEn).toHaveLength(60);
    expect(new Set(allEn.map((t) => t.key)).size).toBe(60);
    PLAN_DAYS.forEach((day, i) => {
      expect(day.englishTasks).toHaveLength(1);
      const t = day.englishTasks[0];
      expect(t.subject).toBe('english');
      expect(t.moduleId).toBe(i + 1); // 1→60 与 day.index 一一对应
      expect(t.title).toContain('·');
      expect(t.mode).toBe('station');
      expect(t.tier).toBe('all');
      expect(t.minutes).toBeGreaterThanOrEqual(15);
      expect(t.minutes).toBeLessThanOrEqual(20);
      expect(t.standard).toContain('3/4');
      expect(t.suggestion).toBeTruthy(); // 配套周作业转为非强制文字建议
      expect(day.totalMinutes).toBe(day.minutes + day.englishMinutes);
    });
    expect(PLAN_NODES).toHaveLength(60);
    expect(PLAN_NODES.filter((n) => n.subject === 'network')).toHaveLength(18);
    expect(PLAN_NODES.filter((n) => n.subject === 'ds')).toHaveLength(22);
    expect(PLAN_NODES.filter((n) => n.subject === 'db')).toHaveLength(20);
  });

  it('两组都完成才能全日打卡：英语需三档全部过关（basic+improve+challenge）才判英语任务达标', () => {
    const date = '2026-12-28'; // 周一，day.index=2 → moduleId=2
    const day = PLAN_DAYS.find((d) => d.date === date)!;
    expect(day.englishTasks[0].moduleId).toBe(2);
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

  it('suggestion 选做建议不影响 canCheckin；周日也有 1 个英语节点任务且未打卡过天算缺卡（CS 组无新节点自动满足）', () => {
    const sun = '2027-01-03'; // 周日，day.index=8 → moduleId=8
    const day = PLAN_DAYS.find((d) => d.date === sun)!;
    expect(day.kind).toBe('review');
    expect(day.englishTasks).toHaveLength(1);
    expect(day.englishTasks[0].moduleId).toBe(8);
    const enPass: ProgressLookup = { english: { 8: { basic: true, improve: true, challenge: true } } };

    // 只确认 englishDone（手动兜底）也视为任务已达标
    const manualCk = withManualEnglishDone({}, sun, day.englishTasks[0].key, true, 100);
    expect(isEnglishTaskMet(day.englishTasks[0], {}, manualCk[sun])).toBe(true);
    expect(canGroupCheckin('english', sun, sun, manualCk, {})).toBe(true);

    // 周日过天未打卡 → missed；英语组打卡后即完成（CS 无新节点视为满足）
    expect(dayStateFor(sun, '2027-01-05', {}, {})!.status).toBe('missed');
    const sunCk = { [sun]: makeGroupCheckinEntry('english', sun, '2027-01-05', {}, 200) };
    expect(dayStateFor(sun, '2027-01-05', sunCk, enPass)!.checked).toBe(true);
    expect(dayStateFor(sun, '2027-01-05', sunCk, enPass)!.status).toBe('makeup');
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
