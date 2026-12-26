import type { TierId } from '../data/types';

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
/** 学位英语每日打卡：YYYY-MM-DD → 当日完成的节点（当日节点三档全部过关自动写）与可选的错题重练完成标记 */
export type CheckinDay = { nodeId: number; at: number; review: boolean };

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
  checkin: Record<string, CheckinDay>;
  /** 学位英语节点题库结构版本：60 = 60 个单点节点（每档 4 题）；旧版 7 模块（每档 10 题）加载时只重置节点进度 */
  nodeSchema?: number;
};

export type SubjectId = 'network' | 'ds' | 'db' | 'english';
export type RootState = {
  version: 4;
  activeSubject: SubjectId;
  subjects: Record<SubjectId, StudyState>;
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
    checkin: {},
  };
}

export function emptyRoot(): RootState {
  return {
    version: 4,
    activeSubject: 'network',
    subjects: {
      network: emptyState(),
      ds: emptyState(),
      db: emptyState(),
      english: { ...emptyState(), nodeSchema: 60 },
    },
  };
}

function normalizeModuleProgress(value: unknown): ModuleProgress {
  const src = (value && typeof value === 'object' ? value : {}) as Partial<ModuleProgress>;
  return {
    basic: { ...emptyTier(), ...(src.basic ?? {}) },
    improve: { ...emptyTier(), ...(src.improve ?? {}) },
    challenge: { ...emptyTier(), ...(src.challenge ?? {}) },
  };
}

function normalizeCheckin(value: unknown): Record<string, CheckinDay> {
  const out: Record<string, CheckinDay> = {};
  if (!value || typeof value !== 'object') return out;
  for (const [day, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Partial<CheckinDay>;
    const nodeId = Number(item.nodeId);
    if (!Number.isInteger(nodeId) || nodeId < 1 || nodeId > 60) continue;
    out[day] = { nodeId, at: Number(item.at) || 0, review: Boolean(item.review) };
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
  const checkin = normalizeCheckin(d.checkin);
  const schema = d.nodeSchema === 60 ? { nodeSchema: 60 } : {};
  // v2 是全局三档状态，题库已按“知识点 × 三档”重组；只保留学习卡与每日记录，避免旧题号错配。
  // v3 为单科（计网）状态，按旧科目并入 network；v4 为当前多科目结构中的单科状态（计网含模块 1—10，W2 并入 6—10；学位英语 1—60 单点节点）。
  if (d.version !== 3 && d.version !== 4) {
    return { ...base, learned, mini, daily, checkin };
  }
  const progress: Record<string, ModuleProgress> = {};
  if (d.progress && typeof d.progress === 'object') {
    for (const [key, value] of Object.entries(d.progress)) {
      if (/^(?:[1-9]|[1-5][0-9]|60)$/.test(key)) progress[key] = normalizeModuleProgress(value);
    }
  }
  return {
    ...base,
    ...schema,
    learned,
    mini,
    progress,
    wrong: d.wrong && typeof d.wrong === 'object' ? d.wrong : {},
    attempts: Array.isArray(d.attempts) ? d.attempts.slice(0, 30) : [],
    topicStats: d.topicStats && typeof d.topicStats === 'object' ? d.topicStats : {},
    daily,
    mockBest: Number(d.mockBest) || 0,
    mockLast: d.mockLast ?? null,
    checkin,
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
    const mapped = topic.startsWith('W2 · ') ? topic : `W2 · ${topic}`;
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
 * 学位英语状态规范化：
 * - nodeSchema === 60：当前 60 个单点节点题库（每档 4 题），原样规范化保留。
 * - 旧版 7 模块题库（每档 10 题，无 nodeSchema）：节点编号与题号已全部换新，重置 learned / progress / mini（避免旧分数按新题量错算），
 *   但保留整卷模考成绩、打卡记录、错题与作答统计（旧题号在错题本里会因找不到题目自动略过）。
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
  const d = value as { version?: number; activeSubject?: unknown; subjects?: Record<string, unknown> };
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
        english: normalizeEnglishState(subjects.english),
      },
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