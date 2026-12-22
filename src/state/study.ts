export type TierId = 'basic' | 'improve' | 'challenge';

export type WrongItem = { count: number; streak: number; due: number; last: number; tag: string };
export type TopicStat = { correct: number; total: number };
export type Attempt = {
  type: 'tier' | 'wrong' | 'mock';
  tier?: TierId | 'wrong';
  score: number;
  total: number;
  seconds: number;
  at: number;
};
export type MockLast = { score: number; total: number; seconds: number; at: number; auto: boolean };
export type TierState = { best: number; passed: boolean; attempts: number };

export type StudyState = {
  version: 2;
  learned: number[];
  mini: Record<string, { selected: number; correct: boolean }>;
  tiers: Record<TierId, TierState>;
  wrong: Record<string, WrongItem>;
  attempts: Attempt[];
  topicStats: Record<string, TopicStat>;
  daily: Record<string, number>;
  mockBest: number;
  mockLast: MockLast | null;
};

const emptyTier = (): TierState => ({ best: 0, passed: false, attempts: 0 });

export function emptyState(): StudyState {
  return {
    version: 2,
    learned: [],
    mini: {},
    tiers: { basic: emptyTier(), improve: emptyTier(), challenge: emptyTier() },
    wrong: {},
    attempts: [],
    topicStats: {},
    daily: {},
    mockBest: 0,
    mockLast: null,
  };
}

export function normalizeState(value: unknown): StudyState {
  const base = emptyState();
  if (!value || typeof value !== 'object') return base;
  const d = value as Partial<StudyState>;
  return {
    ...base,
    learned: Array.isArray(d.learned) ? d.learned.filter((n) => typeof n === 'number') : [],
    mini: d.mini && typeof d.mini === 'object' ? d.mini : {},
    tiers: {
      basic: { ...emptyTier(), ...(d.tiers?.basic ?? {}) },
      improve: { ...emptyTier(), ...(d.tiers?.improve ?? {}) },
      challenge: { ...emptyTier(), ...(d.tiers?.challenge ?? {}) },
    },
    wrong: d.wrong && typeof d.wrong === 'object' ? d.wrong : {},
    attempts: Array.isArray(d.attempts) ? d.attempts.slice(0, 30) : [],
    topicStats: d.topicStats && typeof d.topicStats === 'object' ? d.topicStats : {},
    daily: d.daily && typeof d.daily === 'object' ? d.daily : {},
    mockBest: Number(d.mockBest) || 0,
    mockLast: d.mockLast ?? null,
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