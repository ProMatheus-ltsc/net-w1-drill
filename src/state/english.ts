import { TIER_ORDER, type Module } from '../data/course';
import { modulePassedCount } from './selectors';
import { todayKey, type CheckinDay, type StudyState } from './study';

/**
 * 学位英语「60 个单点知识点 + 每日打卡」规则：
 * - 节点按 1→60 阶梯排列，前一节点三档（基础 / 提升 / 挑战，各 4 题，答对 3 题过关）全部过关，下一节点才解锁；
 * - 每天推进 1 个新节点：今日节点 = 第一个还没三档全过的节点；当天把它三档全部过关 = 自动记为今日已打卡；
 * - 另设 1 个可选任务：回看昨天（上一节点知识卡）或错题重练（完成一次错题重练即勾上）；
 * - 每日最低学习量：1 张知识卡 + 3 档小练（12 题）+ 1 道读后小练，约 15—20 分钟。
 * 打卡记录与其它进度一起存进 StudyState.checkin，随现有登录账号 / 本机 localStorage 同步（不涉及其它三科）。
 */
export const EN_NODE_TOTAL = 60;
/** 打卡起点：2026-12-27 */
export const EN_CHECKIN_START = '2026-12-27';
/** 官方考试日期尚未通知（保持 null → 页面显示「以官方通知为准」）；通知后填 'YYYY-MM-DD' 即自动显示距考试天数 */
export const EN_EXAM_DATE: string | null = null;
export const EN_DAILY_MINUTES = '15—20 分钟';

export function enAddDays(day: string, delta: number): string {
  const [y, m, d] = day.split('-').map(Number);
  const dt = new Date(y, (m ?? 1) - 1, d ?? 1);
  dt.setDate(dt.getDate() + delta);
  return todayKey(dt.getTime());
}

/** to - from 的天数差（按本地日历日） */
export function enDayDiff(from: string, to: string): number {
  const [fy, fm, fd] = from.split('-').map(Number);
  const [ty, tm, td] = to.split('-').map(Number);
  const a = new Date(fy, fm - 1, fd).getTime();
  const b = new Date(ty, tm - 1, td).getTime();
  return Math.round((b - a) / 86400000);
}

/** 已三档全过的节点编号（升序） */
export function enCompletedNodes(state: StudyState, nodes: Module[]): number[] {
  return nodes.filter((m) => modulePassedCount(state, m.id) === TIER_ORDER.length).map((m) => m.id);
}

export function enCompletedCount(state: StudyState, nodes: Module[]): number {
  return enCompletedNodes(state, nodes).length;
}

/** 今日节点：第一个还没三档全过的节点；全部学完则返回第 60 个（进入复习 / 模考） */
export function enTodayNode(state: StudyState, nodes: Module[]): { node: Module; isReview: boolean } {
  const first = nodes.find((m) => modulePassedCount(state, m.id) !== TIER_ORDER.length);
  if (first) return { node: first, isReview: false };
  return { node: nodes[nodes.length - 1], isReview: true };
}

export function enTodayChecked(state: StudyState, day: string = todayKey()): CheckinDay | null {
  return state.checkin?.[day] ?? null;
}

/** 连续打卡天数：从今天（今天未打卡则从昨天）往前连续数 */
export function enStreak(state: StudyState, today: string = todayKey()): number {
  const days = state.checkin ?? {};
  let cursor = days[today] ? today : enAddDays(today, -1);
  let n = 0;
  while (days[cursor]) {
    n += 1;
    cursor = enAddDays(cursor, -1);
  }
  return n;
}

/** 累计打卡天数 */
export function enTotalCheckinDays(state: StudyState): number {
  return Object.keys(state.checkin ?? {}).length;
}

/** 剩余节点数（按每天 1 个，至少还要这么多天） */
export function enRemainingDays(state: StudyState, nodes: Module[]): number {
  return Math.max(0, nodes.length - enCompletedCount(state, nodes));
}

/** 按每天 1 个新节点，预计完成第 60 个节点的日期（YYYY-MM-DD） */
export function enProjectedFinish(state: StudyState, nodes: Module[], today: string = todayKey()): string {
  const left = enRemainingDays(state, nodes);
  return left <= 0 ? today : enAddDays(today, left - 1);
}

/** 距考试天数（考试日未通知时返回 null） */
export function enDaysToExam(today: string = todayKey()): number | null {
  if (!EN_EXAM_DATE) return null;
  return Math.max(0, enDayDiff(today, EN_EXAM_DATE));
}

/** 最近 N 天（升序，最后一个是今天） */
export function enRecentDays(count: number, today: string = todayKey()): string[] {
  const out: string[] = [];
  for (let i = count - 1; i >= 0; i -= 1) out.push(enAddDays(today, -i));
  return out;
}

/** 今日节点首次三档全过 → 写入今日打卡（同一天只记一次，不覆盖已有记录） */
export function enRecordCheckin(state: StudyState, nodeId: number, at: number = Date.now()): StudyState {
  const day = todayKey(at);
  const checkin = state.checkin ?? {};
  if (checkin[day]) return state;
  return { ...state, checkin: { ...checkin, [day]: { nodeId, at, review: false } } };
}

/** 可选任务：今天已打卡后完成一次错题重练 → 给今天的记录打上 review 勾 */
export function enRecordReview(state: StudyState, at: number = Date.now()): StudyState {
  const day = todayKey(at);
  const checkin = state.checkin ?? {};
  const cur = checkin[day];
  if (!cur || cur.review) return state;
  return { ...state, checkin: { ...checkin, [day]: { ...cur, review: true } } };
}