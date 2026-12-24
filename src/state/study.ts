import type { TierId } from '../data/types';

export type { TierId } from '../data/types';

export type WrongItem = { count: number; streak: number; due: number; last: number; tag: string };
export type TopicStat = { correct: number; total: number };
export type Attempt = {
  type: 'tier' | 'wrong' | 'mock';
  moduleId?: number;
  tier?: TierId | 'wrong';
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
};

export type SubjectId = 'network' | 'networkW2' | 'ds' | 'db';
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
  };
}

export function emptyRoot(): RootState {
  return {
    version: 4,
    activeSubject: 'network',
    subjects: { network: emptyState(), networkW2: emptyState(), ds: emptyState(), db: emptyState() },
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

export function normalizeState(value: unknown): StudyState {
  const base = emptyState();
  if (!value || typeof value !== 'object') return base;
  const d = value as Omit<Partial<StudyState>, 'version'> & { version?: number };
  const learned = Array.isArray(d.learned) ? d.learned.filter((n) => typeof n === 'number') : [];
  const mini = d.mini && typeof d.mini === 'object' ? d.mini : {};
  const daily = d.daily && typeof d.daily === 'object' ? d.daily : {};
  // v2 是全局三档状态，题库已按“知识点 × 三档”重组；只保留学习卡与每日记录，避免旧题号错配。
  // v3 为单科（计网）状态，按旧科目并入 network；v4 为当前多科目结构中的单科状态。
  if (d.version !== 3 && d.version !== 4) {
    return { ...base, learned, mini, daily };
  }
  const progress: Record<string, ModuleProgress> = {};
  if (d.progress && typeof d.progress === 'object') {
    for (const [key, value] of Object.entries(d.progress)) {
      if (/^[1-5]$/.test(key)) progress[key] = normalizeModuleProgress(value);
    }
  }
  return {
    ...base,
    learned,
    mini,
    progress,
    wrong: d.wrong && typeof d.wrong === 'object' ? d.wrong : {},
    attempts: Array.isArray(d.attempts) ? d.attempts.slice(0, 30) : [],
    topicStats: d.topicStats && typeof d.topicStats === 'object' ? d.topicStats : {},
    daily,
    mockBest: Number(d.mockBest) || 0,
    mockLast: d.mockLast ?? null,
  };
}

export function normalizeRoot(value: unknown): RootState {
  const base = emptyRoot();
  if (!value || typeof value !== 'object') return base;
  const d = value as Omit<Partial<RootState>, 'version' | 'subjects'> & { version?: number; subjects?: Partial<Record<SubjectId, unknown>> };
  if (d.version === 4 && d.subjects && typeof d.subjects === 'object') {
    const subjects = d.subjects;
    const active: SubjectId =
      d.activeSubject === 'ds' || d.activeSubject === 'db' || d.activeSubject === 'network' || d.activeSubject === 'networkW2'
        ? d.activeSubject
        : 'network';
    return {
      version: 4,
      activeSubject: active,
      subjects: {
        network: normalizeState(subjects.network ?? emptyState()),
        networkW2: normalizeState(subjects.networkW2 ?? emptyState()),
        ds: normalizeState(subjects.ds ?? emptyState()),
        db: normalizeState(subjects.db ?? emptyState()),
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