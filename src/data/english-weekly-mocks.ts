import type { Question } from './types';
import { ENGLISH_PAPER, ENGLISH_QUESTIONS, type EnglishPaper } from './english';
import { ENGLISH_SUBJECTIVE, type SubjectiveItem } from './english-subjective';
import { ENGLISH_PAPER_3, ENGLISH_SUBJECTIVE_3, ENGLISH_QUESTIONS_3 } from './english-mock3';
import { ENGLISH_PAPER_4, ENGLISH_SUBJECTIVE_4, ENGLISH_QUESTIONS_4 } from './english-mock4';
import { ENGLISH_PAPER_5, ENGLISH_SUBJECTIVE_5, ENGLISH_QUESTIONS_5 } from './english-mock5';

export type WeeklyMockConfig = {
  paperId: string;
  title: string;
  subtitle: string;
  /** 定时解锁时间（带 +08:00 偏移的 ISO，可用 Date.parse 精确比较毫秒） */
  unlockAt: string;
  /** 考窗文案，如 '2027-01-02（周六）14:00—16:00' */
  windowLabel: string;
  /** 题目 ID 前缀（带末尾短横，如 'en3-'） */
  questionPrefix: string;
  paper: EnglishPaper;
  subjective: SubjectiveItem[];
  questions: Question[];
};

export type AllMockConfig = Omit<WeeklyMockConfig, 'unlockAt' | 'windowLabel'> & {
  /** 卷二随时可练，unlockAt 为 null 表示立即可考 */
  unlockAt: string | null;
  windowLabel: string;
  timed: boolean;
};

/** 卷二（可随时重做的基准平行模拟卷） */
export const ENGLISH_MOCK_2_CONFIG: AllMockConfig = {
  paperId: 'english-mock-2',
  title: ENGLISH_PAPER.title,
  subtitle: ENGLISH_PAPER.subtitle,
  unlockAt: null,
  windowLabel: '随时可考 · 可重做',
  questionPrefix: 'en2-',
  paper: ENGLISH_PAPER,
  subjective: ENGLISH_SUBJECTIVE,
  questions: ENGLISH_QUESTIONS,
  timed: false,
};

/**
 * 周模拟卷统一注册表：每周六 14:00（+08:00）定时解锁一套。
 * 扩展后续周卷只往本数组追加配置项（paperId 'english-mock-N' ↔ 前缀 'enN-'），解锁/做题/提交/批改/提醒全部遍历本表。
 */
export const WEEKLY_MOCK_PAPERS: WeeklyMockConfig[] = [
  {
    paperId: 'english-mock-3',
    title: ENGLISH_PAPER_3.title,
    subtitle: ENGLISH_PAPER_3.subtitle,
    unlockAt: '2027-01-02T14:00:00+08:00',
    windowLabel: '2027-01-02（周六）14:00—16:00',
    questionPrefix: 'en3-',
    paper: ENGLISH_PAPER_3,
    subjective: ENGLISH_SUBJECTIVE_3,
    questions: ENGLISH_QUESTIONS_3,
  },
  {
    paperId: 'english-mock-4',
    title: ENGLISH_PAPER_4.title,
    subtitle: ENGLISH_PAPER_4.subtitle,
    unlockAt: '2027-01-09T14:00:00+08:00',
    windowLabel: '2027-01-09（周六）14:00—16:00',
    questionPrefix: 'en4-',
    paper: ENGLISH_PAPER_4,
    subjective: ENGLISH_SUBJECTIVE_4,
    questions: ENGLISH_QUESTIONS_4,
  },
  {
    paperId: 'english-mock-5',
    title: ENGLISH_PAPER_5.title,
    subtitle: ENGLISH_PAPER_5.subtitle,
    unlockAt: '2027-01-16T14:00:00+08:00',
    windowLabel: '2027-01-16（周六）14:00—16:00',
    questionPrefix: 'en5-',
    paper: ENGLISH_PAPER_5,
    subjective: ENGLISH_SUBJECTIVE_5,
    questions: ENGLISH_QUESTIONS_5,
  },
];

/** 全部英语限时模考卷（卷二在前 + 周模拟注册表顺序） */
export const ALL_ENGLISH_MOCKS: AllMockConfig[] = [
  ENGLISH_MOCK_2_CONFIG,
  ...WEEKLY_MOCK_PAPERS.map((w) => ({ ...w, timed: true as const })),
];

export function mockConfigForPaper(paperId?: string): AllMockConfig | undefined {
  if (!paperId) return undefined;
  return ALL_ENGLISH_MOCKS.find((c) => c.paperId === paperId);
}

export function subjectiveForPaper(paperId?: string): SubjectiveItem[] {
  return mockConfigForPaper(paperId)?.subjective ?? ENGLISH_SUBJECTIVE;
}

export function objectiveForPaper(paperId?: string): Question[] {
  return mockConfigForPaper(paperId)?.questions ?? ENGLISH_QUESTIONS;
}

export function paperForId(paperId?: string): EnglishPaper {
  return mockConfigForPaper(paperId)?.paper ?? ENGLISH_PAPER;
}

/** paperId 'english-mock-N' → 题号前缀 'enN'（不带末尾短横） */
export function prefixForPaperId(paperId: string): string | null {
  const m = /^english-mock-(\d+)$/.exec(paperId);
  return m ? `en${m[1]}` : null;
}

/** 纯时间解锁判定：unlockAt 为 null 恒解锁；否则 Date.now() >= Date.parse(unlockAt) */
export function isPaperUnlocked(paperId: string, nowMs: number = Date.now()): boolean {
  const cfg = mockConfigForPaper(paperId);
  if (!cfg) return false;
  if (!cfg.unlockAt) return true;
  return nowMs >= Date.parse(cfg.unlockAt);
}

/** 北京日期字符串（YYYY-MM-DD），用于把 unlockAt 对齐到「周模拟日」 */
export function unlockBeijingDate(unlockAt: string): string {
  const ms = Date.parse(unlockAt) + 8 * 3600_000;
  return new Date(ms).toISOString().slice(0, 10);
}

export type WeeklyMockReminderInfo = {
  show: boolean;
  title: string;
  message: string;
  paperId?: string;
  pastDueCount: number;
};

/**
 * 单条合并提醒「仿真模拟周测待完成」：
 * 只在最近到期（已解锁的最晚一套周模拟）未完成时强提醒；最近到期交卷后强提醒立即消失；
 * 更早往期未补做的只在文案中附注「另有 N 套往期模拟可补做」，不强弹第二条。
 */
export function weeklyMockReminder(nowMs: number, submittedPaperIds: Iterable<string>): WeeklyMockReminderInfo {
  const doneSet = new Set(submittedPaperIds);
  const unlocked = WEEKLY_MOCK_PAPERS.filter((w) => nowMs >= Date.parse(w.unlockAt)).sort(
    (a, b) => Date.parse(a.unlockAt) - Date.parse(b.unlockAt),
  );
  if (unlocked.length === 0) {
    return { show: false, title: '', message: '', pastDueCount: 0 };
  }
  const latest = unlocked[unlocked.length - 1];
  if (doneSet.has(latest.paperId)) {
    return { show: false, title: '', message: '', pastDueCount: 0 };
  }
  const pastDue = unlocked.slice(0, -1).filter((w) => !doneSet.has(w.paperId));
  const [, m, d] = unlockBeijingDate(latest.unlockAt).split('-').map(Number);
  const base = `本周仿真模拟（${m}月${d}日场）已于周六 14:00 开启，请预留 120 分钟完成（建议 14:00—16:00）`;
  return {
    show: true,
    title: '仿真模拟周测待完成',
    message: pastDue.length > 0 ? `${base}；另有 ${pastDue.length} 套往期模拟可补做` : base,
    paperId: latest.paperId,
    pastDueCount: pastDue.length,
  };
}

/** 本周（北京时间周一到周日）周六 14:00 对应的已配置周模拟卷；未配置（如 1月23日起未加新卷）返回 undefined */
export function thisSaturdayMockConfig(nowMs: number): WeeklyMockConfig | undefined {
  const bj = new Date(nowMs + 8 * 3600_000);
  const weekday = bj.getUTCDay(); // 0 周日 … 6 周六
  const diffToSat = 6 - weekday; // 若今天周六为 0，周日为 6
  const satMs = Date.UTC(bj.getUTCFullYear(), bj.getUTCMonth(), bj.getUTCDate() + diffToSat) - 8 * 3600_000 + 14 * 3600_000;
  return WEEKLY_MOCK_PAPERS.find((w) => Date.parse(w.unlockAt) === satMs);
}
