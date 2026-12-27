import type { TierId } from '../data/types';
import type { LocalMockRecord, MockAnswersMap, MockWrongMap } from '../data/mock-types';
import { normalizeMockPaperSnapshot, normalizeMockWrongMap } from '../data/mock-engine';

export type { TierId } from '../data/types';

export type WrongItem = { count: number; streak: number; due: number; last: number; tag: string };
export type TopicStat = { correct: number; total: number };
export type Attempt = {
  type: 'tier' | 'wrong' | 'mock' | 'paper';
  moduleId?: number;
  tier?: TierId | 'wrong';
  /** 整卷型科目（学位英语）按部分练习时的部分 id，如 part1 / part2 / part3 */
  part?: string;
  score: number;
  total: number;
  seconds: number;
  at: number;
};
export type MockLast = { score: number; total: number; seconds: number; at: number; auto: boolean };
export type TierState = { best: number; passed: boolean; attempts: number };
export type ModuleProgress = Record<TierId, TierState>;

export type StudyState = {
  version: 4;
  learned: number[];
  mini: Record<string, { selected: number; correct: boolean }>;
  progress: Record<string, ModuleProgress>;
  wrong: Record<string, WrongItem>;
  attempts: Attempt[];
  topicStats: Record<string, TopicStat>;
  daily: Record<string, number>;
  mockBest: number;
  mockLast: MockLast | null;
  /** 学位英语节点题库结构版本：60 = 60 个单点节点（每档 4 题）；缺省为旧 7 模块，加载时只重置节点进度、保留模考与错题统计 */
  nodeSchema?: number;
  /** 英语周模拟交卷标记：paperId → 首次确认交卷的 ISO 时间（与 D1 english_submissions 双向核对，跨刷新保留） */
  weeklyMockSubmittedAt?: Record<string, string>;
  /** 每日英语任务快照：YYYY-MM-DD → 编码（如 b:61 / m:english-mock-3 / r:english-mock-3 / c:done），仅固化今天及过去日期 */
  dailyTaskSnapshot?: Record<string, string>;
  /** 新版随机模考：本学科本地快照与作答记录（最多 10 条），与专项三档进度隔离 */
  mockHistory?: LocalMockRecord[];
  /** 模考自动题错题本（独立于 state.wrong，多选/填空 pool id 不进专项错题） */
  mockWrong?: MockWrongMap;
  /** 新版自动判分部分最高得分（满分 50） */
  mockAutoBest?: number;
  /** 新版经 AI 批改确认的整卷最高总分（满分 100） */
  mockFullBest?: number;
};

export type SubjectId = 'network' | 'ds' | 'db' | 'english';
/** 每日打卡记录：key 为计划目标日期（YYYY-MM-DD）。 */
export type CheckinEntry = {
  /** 打卡时间戳（毫秒） */
  at: number;
  /** 本次打卡覆盖的专业课节点 key：`${subject}:${moduleId}` */
  nodes: string[];
  /** 补卡时记录实际补卡日期（YYYY-MM-DD）；当天按时打卡时为空 */
  makeupFrom?: string;
  /** 专业课分组是否已打卡（旧版仅含 at/nodes 的记录视为两组均已打卡） */
  csChecked?: boolean;
  /** 学位英语分组是否已打卡 */
  englishChecked?: boolean;
  /** 手动确认的英语任务 key（如汉译英 2 句、作文等纸面任务「我已完成」） */
  englishDone?: string[];
};
export type CheckinMap = Record<string, CheckinEntry>;
export type RootState = {
  version: 4;
  activeSubject: SubjectId;
  subjects: Record<SubjectId, StudyState>;
  /** 每日打卡记录（跨科目按日期统一记录），默认 {} 向后兼容 */
  checkins: CheckinMap;
};

export const emptyTier = (): TierState => ({ best: 0, passed: false, attempts: 0 });
export const emptyModuleProgress = (): ModuleProgress => ({
  basic: emptyTier(),
  improve: emptyTier(),
  challenge: emptyTier(),
});

export function emptyState(): StudyState {
  return {
    version: 4,
    learned: [],
    mini: {},
    progress: {},
    wrong: {},
    attempts: [],
    topicStats: {},
    daily: {},
    mockBest: 0,
    mockLast: null,
    mockHistory: [],
    mockWrong: {},
  };
}

export function emptyRoot(): RootState {
  return {
    version: 4,
    activeSubject: 'network',
    subjects: { network: emptyState(), ds: emptyState(), db: emptyState(), english: { ...emptyState(), nodeSchema: 60 } },
    checkins: {},
  };
}

export function normalizeCheckins(value: unknown): CheckinMap {
  const out: CheckinMap = {};
  if (!value || typeof value !== 'object') return out;
  for (const [date, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    if (!raw || typeof raw !== 'object') continue;
    const r = raw as Partial<CheckinEntry>;
    const at = Number(r.at);
    if (!Number.isFinite(at) || at <= 0) continue;
    const nodes = Array.isArray(r.nodes) ? r.nodes.filter((n): n is string => typeof n === 'string') : [];
    const englishDone = Array.isArray(r.englishDone) ? r.englishDone.filter((n): n is string => typeof n === 'string') : [];
    out[date] = {
      at,
      nodes,
      ...(typeof r.makeupFrom === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.makeupFrom) ? { makeupFrom: r.makeupFrom } : {}),
      ...(typeof r.csChecked === 'boolean' ? { csChecked: r.csChecked } : {}),
      ...(typeof r.englishChecked === 'boolean' ? { englishChecked: r.englishChecked } : {}),
      ...(r.englishDone !== undefined ? { englishDone: [...new Set(englishDone)] } : {}),
    };
  }
  return out;
}

function finiteNonNeg(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0;
}

/** 规范化新版随机模考本地历史：逐条校验快照/作答/数值字段，按 id 去重，最多保留 10 条；非法记录丢弃。 */
function normalizeMockHistory(raw: unknown): LocalMockRecord[] {
  if (!Array.isArray(raw)) return [];
  const out: LocalMockRecord[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const r = item as Partial<LocalMockRecord>;
    if (typeof r.id !== 'string' || !r.id) continue;
    const snapshot = normalizeMockPaperSnapshot(r.snapshot);
    if (!snapshot) continue;
    const answers = r.answers && typeof r.answers === 'object' && !Array.isArray(r.answers)
      ? (r.answers as MockAnswersMap)
      : {};
    const num = (v: unknown, fallback: number) => (finiteNonNeg(v) ? v : fallback);
    const record: LocalMockRecord = {
      id: r.id,
      paperId: snapshot.paperId,
      snapshot,
      answers,
      autoScore: num(r.autoScore, 0),
      autoMax: num(r.autoMax, snapshot.autoMax),
      autoCorrect: num(r.autoCorrect, 0),
      autoTotal: num(r.autoTotal, snapshot.items.length),
      wrongIds: Array.isArray(r.wrongIds) ? r.wrongIds.filter((x): x is string => typeof x === 'string') : [],
      seconds: num(r.seconds, 0),
      startedAt: num(r.startedAt, 0),
      submittedAt: num(r.submittedAt, 0),
    };
    if (typeof r.submissionId === 'string' && r.submissionId) record.submissionId = r.submissionId;
    if (r.conceptSelfScores && typeof r.conceptSelfScores === 'object') {
      record.conceptSelfScores = { ...r.conceptSelfScores };
    }
    if (r.grading && typeof r.grading === 'object') record.grading = r.grading;
    if (seen.has(record.id)) continue;
    seen.add(record.id);
    out.push(record);
    if (out.length >= 10) break;
  }
  return out;
}

function normalizeModuleProgress(value: unknown): ModuleProgress {
  const src = (value && typeof value === 'object' ? value : {}) as Partial<ModuleProgress>;
  return {
    basic: { ...emptyTier(), ...(src.basic ?? {}) },
    improve: { ...emptyTier(), ...(src.improve ?? {}) },
    challenge: { ...emptyTier(), ...(src.challenge ?? {}) },
  };
}

/** 主题统计键去掉旧版「W1 · 」「W2 · 」等周次前缀，同名合并计数。 */
function normalizeTopicStats(raw: unknown): Record<string, { correct: number; total: number }> {
  const out: Record<string, { correct: number; total: number }> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [key, stat] of Object.entries(raw as Record<string, { correct: number; total: number }>)) {
    if (!stat || typeof stat !== 'object') continue;
    const clean = key.replace(/^W\d+ · /, '');
    const prev = out[clean];
    out[clean] = prev
      ? { correct: prev.correct + (stat.correct || 0), total: prev.total + (stat.total || 0) }
      : { correct: stat.correct || 0, total: stat.total || 0 };
  }
  return out;
}

export function normalizeState(value: unknown): StudyState {
  const base = emptyState();
  if (!value || typeof value !== 'object') return base;
  const d = value as Omit<Partial<StudyState>, 'version'> & { version?: number };
  const learned = Array.isArray(d.learned) ? d.learned.filter((n) => typeof n === 'number') : [];
  const mini = d.mini && typeof d.mini === 'object' ? d.mini : {};
  const daily = d.daily && typeof d.daily === 'object' ? d.daily : {};
  // v2 是全局三档状态，题库已按“知识点 × 三档”重组；只保留学习卡与每日记录，避免旧题号错配。
  // v3 为单科（计网）状态，按旧科目并入 network；v4 为当前多科目结构中的单科状态（计网 1—18、数据结构 1—22、数据库 1—20；学位英语 60 单点节点 1—60）。
  if (d.version !== 3 && d.version !== 4) {
    return { ...base, learned, mini, daily };
  }
  const progress: Record<string, ModuleProgress> = {};
  if (d.progress && typeof d.progress === 'object') {
    for (const [key, value] of Object.entries(d.progress)) {
      if (/^(?:[1-9]|[1-9][0-9]|1[0-9]{2}|200)$/.test(key)) progress[key] = normalizeModuleProgress(value);
    }
  }
  const weeklyMockSubmittedAt: Record<string, string> = {};
  if (d.weeklyMockSubmittedAt && typeof d.weeklyMockSubmittedAt === 'object') {
    for (const [pid, ts] of Object.entries(d.weeklyMockSubmittedAt)) {
      if (/^english-mock-\d+$/.test(pid) && typeof ts === 'string' && ts.length > 0) weeklyMockSubmittedAt[pid] = ts;
    }
  }
  const dailyTaskSnapshot: Record<string, string> = {};
  if (d.dailyTaskSnapshot && typeof d.dailyTaskSnapshot === 'object') {
    for (const [date, code] of Object.entries(d.dailyTaskSnapshot)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(date) && typeof code === 'string' && /^(b:\d+|m:english-mock-\d+|r:english-mock-\d+|c:done)$/.test(code)) {
        dailyTaskSnapshot[date] = code;
      }
    }
  }
  return {
    ...base,
    ...(d.nodeSchema === 60 ? { nodeSchema: 60 } : {}),
    ...(Object.keys(weeklyMockSubmittedAt).length ? { weeklyMockSubmittedAt } : {}),
    ...(Object.keys(dailyTaskSnapshot).length ? { dailyTaskSnapshot } : {}),
    learned,
    mini,
    progress,
    wrong: d.wrong && typeof d.wrong === 'object' ? d.wrong : {},
    attempts: Array.isArray(d.attempts) ? d.attempts.slice(0, 30) : [],
    topicStats: normalizeTopicStats(d.topicStats),
    daily,
    mockBest: Number(d.mockBest) || 0,
    mockLast: d.mockLast ?? null,
    mockHistory: normalizeMockHistory(d.mockHistory),
    mockWrong: normalizeMockWrongMap(d.mockWrong),
    ...(finiteNonNeg(d.mockAutoBest) ? { mockAutoBest: d.mockAutoBest } : {}),
    ...(finiteNonNeg(d.mockFullBest) ? { mockFullBest: d.mockFullBest } : {}),
  };
}

function mergeModuleProgress(a: ModuleProgress, b: ModuleProgress): ModuleProgress {
  const tier = (x: TierState, y: TierState): TierState => ({
    best: Math.max(x.best, y.best),
    passed: x.passed || y.passed,
    attempts: x.attempts + y.attempts,
  });
  return { basic: tier(a.basic, b.basic), improve: tier(a.improve, b.improve), challenge: tier(a.challenge, b.challenge) };
}

/**
 * 一次性安全迁移：旧版学习站曾把「计网 W2」当成独立第 4 个科目（subjects.networkW2，模块 1—5）。
 * 现在 W2 已并入「计算机网络技术」为模块 06—10，这里把旧 W2 状态映射进 network：模块号 +5，
 * 已有计网 1—5 / 其他科目记录全部保留；冲突时按「通过优先、最高分取大、次数合并」处理。
 */
export function mergeW2IntoNetwork(network: StudyState, w2: StudyState): StudyState {
  const learned = [...network.learned];
  for (const id of w2.learned) {
    if (id >= 1 && id <= 5 && !learned.includes(id + 5)) learned.push(id + 5);
  }
  const progress = { ...network.progress };
  for (const [key, value] of Object.entries(w2.progress)) {
    const n = Number(key);
    if (!Number.isInteger(n) || n < 1 || n > 5) continue;
    const target = String(n + 5);
    progress[target] = progress[target] ? mergeModuleProgress(progress[target], value) : value;
  }
  const mini = { ...network.mini };
  for (const [qid, item] of Object.entries(w2.mini)) {
    const prev = mini[qid];
    mini[qid] = prev ? { selected: item.selected, correct: prev.correct || item.correct } : item;
  }
  const wrong = { ...network.wrong };
  for (const [qid, item] of Object.entries(w2.wrong)) {
    const prev = wrong[qid];
    wrong[qid] = prev
      ? {
          count: prev.count + item.count,
          streak: Math.max(prev.streak, item.streak),
          due: Math.max(prev.due, item.due),
          last: Math.max(prev.last, item.last),
          tag: prev.tag || item.tag,
        }
      : item;
  }
  const w2Attempts = w2.attempts.map((a) =>
    typeof a.moduleId === 'number' && a.moduleId >= 1 && a.moduleId <= 5 ? { ...a, moduleId: a.moduleId + 5 } : a,
  );
  const attempts = [...network.attempts, ...w2Attempts].sort((a, b) => b.at - a.at).slice(0, 30);
  const topicStats = { ...network.topicStats };
  for (const [topic, stat] of Object.entries(w2.topicStats)) {
    const mapped = topic.replace(/^W\d+ · /, '');
    const prev = topicStats[mapped];
    topicStats[mapped] = prev ? { correct: prev.correct + stat.correct, total: prev.total + stat.total } : stat;
  }
  const daily = { ...network.daily };
  for (const [day, count] of Object.entries(w2.daily)) daily[day] = (daily[day] ?? 0) + count;
  const mockLast =
    network.mockLast && w2.mockLast
      ? w2.mockLast.at > network.mockLast.at
        ? w2.mockLast
        : network.mockLast
      : (network.mockLast ?? w2.mockLast);
  return {
    ...network,
    learned,
    progress,
    mini,
    wrong,
    attempts,
    topicStats,
    daily,
    mockBest: Math.max(network.mockBest, w2.mockBest),
    mockLast,
  };
}

/**
 * 学位英语状态规范化（nodeSchema = 60）：
 * - 已带 nodeSchema === 60：保留现有 60 单点节点的 learned / progress / mini（幂等，不反复清空）；
 * - 旧版 7 模块（无 nodeSchema 或 nodeSchema !== 60）：节点编号与题号全部换新，重置 learned / progress / mini，
 *   保留整卷模考成绩（mockBest/mockLast）、attempts、wrong、topicStats 与 daily。
 */
export function normalizeEnglishState(value: unknown): StudyState {
  const raw = (value && typeof value === 'object' ? value : {}) as { nodeSchema?: unknown };
  const base = normalizeState(value);
  if (raw.nodeSchema === 60) return { ...base, nodeSchema: 60 };
  return { ...base, nodeSchema: 60, learned: [], progress: {}, mini: {} };
}

export function normalizeRoot(value: unknown): RootState {
  const base = emptyRoot();
  if (!value || typeof value !== 'object') return base;
  const d = value as { version?: number; activeSubject?: unknown; subjects?: Record<string, unknown>; checkins?: unknown };
  if (d.version === 4 && d.subjects && typeof d.subjects === 'object') {
    const subjects = d.subjects;
    const networkBase = normalizeState(subjects.network ?? emptyState());
    const w2Raw = subjects.networkW2;
    const network = w2Raw !== undefined && w2Raw !== null ? mergeW2IntoNetwork(networkBase, normalizeState(w2Raw)) : networkBase;
    // 旧 activeSubject === 'networkW2' 的会话切回计网（W2 现为计网模块 06—10）
    const active: SubjectId =
      d.activeSubject === 'ds' || d.activeSubject === 'db' || d.activeSubject === 'english' ? d.activeSubject : 'network';
    return {
      version: 4,
      activeSubject: active,
      subjects: {
        network,
        ds: normalizeState(subjects.ds ?? emptyState()),
        db: normalizeState(subjects.db ?? emptyState()),
        english: normalizeEnglishState(subjects.english ?? { ...emptyState(), nodeSchema: 60 }),
      },
      checkins: normalizeCheckins((d as { checkins?: unknown }).checkins),
    };
  }
  // 旧版 v3 单科状态迁移为计网科目。
  const legacy = normalizeState(value);
  return {
    ...base,
    subjects: { ...base.subjects, network: legacy },
  };
}

export function todayKey(ts: number = Date.now()) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function bumpDaily(state: StudyState): StudyState {
  const key = todayKey();
  return { ...state, daily: { ...state.daily, [key]: (state.daily[key] ?? 0) + 1 } };
}

export function recordTopic(state: StudyState, topic: string, correct: boolean): StudyState {
  const prev = state.topicStats[topic] ?? { correct: 0, total: 0 };
  return {
    ...state,
    topicStats: { ...state.topicStats, [topic]: { correct: prev.correct + (correct ? 1 : 0), total: prev.total + 1 } },
  };
}

export function addWrong(state: StudyState, qid: string): StudyState {
  const prev = state.wrong[qid];
  return {
    ...state,
    wrong: {
      ...state.wrong,
      [qid]: prev
        ? { ...prev, count: prev.count + 1, streak: 0, due: Date.now(), last: Date.now() }
        : { count: 1, streak: 0, due: Date.now(), last: Date.now(), tag: '' },
    },
  };
}

export function percent(done: number, total: number) {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}
export function formatSeconds(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}分${String(s).padStart(2, '0')}秒` : `${s}秒`;
}
export function formatClock(sec: number) {
  const safe = Math.max(0, sec);
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}
export function fmtTime(ts: number) {
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}