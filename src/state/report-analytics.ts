import { TIER_ORDER, type Module, type Question, type TierId } from '../data/subjects';
import type { Attempt, StudyState } from './study';

/**
 * 学习报告 / 数据分析页纯函数层。
 * 口径硬约束：
 * - 节点/专题完成 = 基础 + 提升 + 挑战三档全部 passed；preview 只用于前置解锁判定，不计入完成；
 * - 「已读知识卡」与「三档全过节点数」分开统计，已读不等于通关；
 * - 英语旧 60 单点的 learned / wrong / topicStats 不进入当前专题统计，旧键一律排除；
 * - 所有数字带分母与时间口径，样本量过小（<5）单独标注。
 */

export const SMALL_SAMPLE = 5;
export const WEAK_ACC = 0.8;

export type TopicRow = {
  name: string;
  correct: number;
  total: number;
  /** 正确数 / 作答数，total=0 时为 0 */
  acc: number;
  /** 样本量少于 5，结论仅供参考 */
  small: boolean;
};

export function topicRow(name: string, correct: number, total: number): TopicRow {
  return rowOf(name, { correct, total });
}

function rowOf(name: string, stat: { correct: number; total: number }): TopicRow {
  const total = Number(stat.total) || 0;
  const correct = Number(stat.correct) || 0;
  return {
    name,
    correct,
    total,
    acc: total > 0 ? correct / total : 0,
    small: total < SMALL_SAMPLE,
  };
}

/** 汇总一组专题行的加权正确率：正确数之和 / 作答数之和。 */
export function weightedAccuracy(rows: TopicRow[]): { correct: number; total: number; acc: number } {
  const correct = rows.reduce((n, r) => n + r.correct, 0);
  const total = rows.reduce((n, r) => n + r.total, 0);
  return { correct, total, acc: total > 0 ? correct / total : 0 };
}

/** 合法专题标题集合（当前模块 title）。 */
export function moduleTitles(modules: Module[]): Set<string> {
  return new Set(modules.map((m) => m.title));
}

/** 模考客观题题型合法键：当前科模考题 + 周模拟卷题目的 topic 并集。 */
export function mockTopicSet(mockQuestions: Question[], weeklyQuestions: Question[]): Set<string> {
  const set = new Set<string>();
  for (const q of [...mockQuestions, ...weeklyQuestions]) {
    if (q.topic) set.add(q.topic);
  }
  return set;
}

export type ResolvedTopics = {
  /** 当前模块/专题对应的正确率行（含未作答占位行由 UI 补） */
  moduleRows: TopicRow[];
  /** 模考客观题题型维度行（仅英语，键来自模考题与周卷题目） */
  mockRows: TopicRow[];
  /** 被排除的旧键数量（旧 60 单点名、无法识别的历史键） */
  excluded: number;
};

/**
 * 过滤 topicStats：
 * - 专业课：只保留当前模块标题；
 * - 英语：模块标题进 moduleRows，模考题型键进 mockRows，其余旧 60 单点名等一律排除。
 */
export function resolveTopicTopics(
  modules: Module[],
  topicStats: StudyState['topicStats'],
  opts: { isEnglish: boolean; mockTopics?: Set<string> },
): ResolvedTopics {
  const titles = moduleTitles(modules);
  const mockTopics = opts.mockTopics ?? new Set<string>();
  const moduleRows: TopicRow[] = [];
  const mockRows: TopicRow[] = [];
  let excluded = 0;
  for (const [name, stat] of Object.entries(topicStats)) {
    if (titles.has(name)) {
      moduleRows.push(rowOf(name, stat));
    } else if (opts.isEnglish && mockTopics.has(name)) {
      mockRows.push(rowOf(name, stat));
    } else {
      excluded += 1;
    }
  }
  moduleRows.sort((a, b) => a.acc - b.acc);
  mockRows.sort((a, b) => a.acc - b.acc);
  return { moduleRows, mockRows, excluded };
}

export type TierStat = {
  tier: TierId;
  passed: number;
  attempts: number;
  /** 仅统计已作答档的平均最佳正确率（无作答档为 0，避免未练模块稀释） */
  avgBest: number;
  total: number;
  passLine: number;
};

/** 三档维度拆解：每档已过档数、练习次数、平均最佳正确率。 */
export function tierBreakdown(state: StudyState, modules: Module[]): TierStat[] {
  return TIER_ORDER.map((tier) => {
    let passed = 0;
    let attempts = 0;
    let bestSum = 0;
    let total = 0;
    let attemptedCount = 0;
    for (const mod of modules) {
      const mp = state.progress[String(mod.id)];
      const t = mp?.[tier];
      const qLen = mod.levels[tier]?.length ?? 0;
      total += qLen;
      if (!t) continue;
      if (t.passed) passed += 1;
      attempts += t.attempts;
      if (t.attempts > 0 && qLen > 0) { bestSum += t.best / qLen; attemptedCount += 1; }
    }
    return {
      tier,
      passed,
      attempts,
      avgBest: attemptedCount > 0 ? bestSum / attemptedCount : 0,
      total,
      passLine: 8,
    };
  });
}

export type ModuleTier = { best: number; passed: boolean; attempts: number };

export type ModuleRow = {
  module: Module;
  unlocked: boolean;
  prereqNames: string[];
  tier: Record<TierId, ModuleTier>;
  done: boolean;
  passedTiers: number;
  topic: TopicRow | null;
  nextTier: TierId | null;
  practiceTo: string;
};

function emptyTier(): ModuleTier {
  return { best: 0, passed: false, attempts: 0 };
}

/** 模块明细表行：解锁状态、三档最佳/过关、专题正确率、下一档直达链接。 */
export function moduleRows(
  state: StudyState,
  modules: Module[],
  topicByTitle: Map<string, TopicRow>,
  opts: { unlocked: (id: number) => boolean; prereqNames: (mod: Module) => string[] },
): ModuleRow[] {
  return modules.map((mod) => {
    const mp = state.progress[String(mod.id)];
    const tier = {
      basic: mp?.basic ?? emptyTier(),
      improve: mp?.improve ?? emptyTier(),
      challenge: mp?.challenge ?? emptyTier(),
    } as Record<TierId, ModuleTier>;
    const passedTiers = TIER_ORDER.filter((t) => tier[t].passed).length;
    const nextTier = TIER_ORDER.find((t) => !tier[t].passed) ?? null;
    return {
      module: mod,
      unlocked: opts.unlocked(mod.id),
      prereqNames: opts.prereqNames(mod),
      tier,
      done: passedTiers === TIER_ORDER.length,
      passedTiers,
      topic: topicByTitle.get(mod.title) ?? null,
      nextTier,
      practiceTo: nextTier ? `/practice/${mod.id}/${nextTier}` : `/practice/${mod.id}/basic`,
    };
  });
}

/** 诊断分类：服务自学闭环（看讲解 → 自测 → 查错因 → 补薄弱 → 模考检验）。 */
export type DiagnosisCategory =
  /** 还没看懂：样本少或正确率极低，建议回看讲解 + 小练 */
  | 'not-understood'
  /** 没练透/似懂非懂：已有作答样本但 <80% 或未三档全过，建议练对应薄弱档 */
  | 'under-practiced'
  /** 反复错/错题回潮：错题次数高或待复习到期，建议错题归因与重练 */
  | 'wrong-repeat'
  /** 可以模考检验：三档全过较扎实，建议限时模考 */
  | 'ready-mock'
  /** 尚未开始：无任何作答与错题 */
  | 'idle';

export type Diagnosis = {
  moduleId: number;
  moduleTitle: string;
  category: DiagnosisCategory;
  reason: string;
  to: string;
  wrongCount: number;
};

const WRONG_REPEAT_COUNT = 2;

/**
 * 按模块生成自学诊断。优先级：ready-mock > wrong-repeat > under-practiced > not-understood > idle。
 * @param wrongByModule 模块 id → 该模块错题列表（题面归属当前科题库）
 */
export function diagnoseModules(rows: ModuleRow[], wrongByModule: Record<number, { count: number; due: number }[]>): Diagnosis[] {
  const out: Diagnosis[] = [];
  for (const row of rows) {
    const wrongs = wrongByModule[row.module.id] ?? [];
    const wrongCount = wrongs.length;
    const repeat = wrongs.some((w) => w.count >= WRONG_REPEAT_COUNT || w.due <= Date.now());
    const total = row.topic?.total ?? 0;
    const acc = row.topic?.acc ?? 0;

    let category: DiagnosisCategory;
    let reason: string;
    if (row.done) {
      category = 'ready-mock';
      reason = '三档全部过关，可安排限时模考检验掌握程度。';
    } else if (repeat) {
      category = 'wrong-repeat';
      reason = wrongCount > 1 ? `有 ${wrongCount} 道错题待归因重练，先把连续答对次数补满再开新档。` : '错题已到复习期或多次回潮，先看错因并重练。';
    } else if (total >= SMALL_SAMPLE && acc < WEAK_ACC) {
      category = 'under-practiced';
      reason = `已作答 ${total} 题、正确率 ${Math.round(acc * 100)}%，似懂非懂，建议练薄弱档。`;
    } else if (total > 0 && acc < 0.5) {
      category = 'not-understood';
      reason = `正确率仅 ${Math.round(acc * 100)}%，先回看讲解与知识卡小练再做题。`;
    } else if (total === 0) {
      category = wrongCount > 0 ? 'under-practiced' : 'idle';
      reason = wrongCount > 0 ? '有待复习错题，先做错题归因与重练。' : '尚未开始本专题，先看讲解完成小练。';
    } else {
      category = 'under-practiced';
      reason = '样本偏少但未三档全过，继续推进对应档位练习。';
    }

    out.push({
      moduleId: row.module.id,
      moduleTitle: row.module.title,
      category,
      reason,
      to: row.practiceTo,
      wrongCount,
    });
  }
  return out;
}

export type TrendRow = { key: string; label: string; count: number; date: string };

/** 近 N 天练习动作量（state.daily 无题号维度，含历史累计）。 */
export function dailyTrend(daily: StudyState['daily'], days: number, now: number): {
  rows: TrendRow[];
  total: number;
  avg: number;
  activeDays: number;
  rangeLabel: string;
} {
  const rows: TrendRow[] = [];
  let total = 0;
  let activeDays = 0;
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(now - i * 86400000);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const count = Number(daily[key]) || 0;
    if (count > 0) activeDays += 1;
    total += count;
    rows.push({
      key,
      label: i === 0 ? '今天' : `${d.getMonth() + 1}/${d.getDate()}`,
      count,
      date: key,
    });
  }
  const start = rows[0]?.date ?? '';
  const end = rows[rows.length - 1]?.date ?? '';
  const rangeLabel = `${start} ~ ${end}`;
  return { rows, total, avg: days > 0 ? total / days : 0, activeDays, rangeLabel };
}

export type AttemptFilter = 'all' | 'tier' | 'wrong' | 'mock';

export type AttemptView = {
  attempt: Attempt;
  typeLabel: string;
  moduleTitle: string;
  tierLabel: string;
  scoreRate: number;
  dateLabel: string;
};

function typeLabel(a: Attempt): string {
  if (a.type === 'mock') return '限时模考';
  if (a.type === 'paper') return '整卷部分练习';
  if (a.tier === 'wrong') return '错题重练';
  return '三档专项';
}

/** 练习记录筛选：全部 / 三档专项 / 错题重练 / 限时模考；最多保留 30 条。 */
export function filterAttempts(attempts: Attempt[], filter: AttemptFilter, modules: Module[]): AttemptView[] {
  const match = (a: Attempt): boolean => {
    switch (filter) {
      case 'tier':
        return a.type === 'tier' && a.tier !== 'wrong';
      case 'wrong':
        return a.type === 'wrong' || a.tier === 'wrong';
      case 'mock':
        return a.type === 'mock' || a.type === 'paper';
      default:
        return true;
    }
  };
  return attempts
    .filter(match)
    .slice(0, 30)
    .map((a) => {
      const mod = a.moduleId != null ? modules.find((m) => m.id === a.moduleId) : undefined;
      const tierLabel =
        a.type === 'mock' || a.type === 'paper'
          ? '整卷'
          : a.tier === 'wrong'
            ? '错题重练'
            : a.tier
              ? ({ basic: '基础关', improve: '提升关', challenge: '挑战关' } as Record<TierId, string>)[a.tier]
              : '';
      return {
        attempt: a,
        typeLabel: typeLabel(a),
        moduleTitle: mod?.title ?? (a.type === 'mock' ? '整卷模考' : '专项练习'),
        tierLabel,
        scoreRate: a.total > 0 ? a.score / a.total : 0,
        dateLabel: new Date(a.at).toLocaleString('zh-CN', {
          month: 'numeric',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
    });
}

export type PaperSummary = {
  paperId: string;
  title: string;
  submissions: number;
  graded: number;
  pending: number;
  avgScore: number | null;
  bestScore: number | null;
  lastLabel: string;
};

/** 按 paperId 汇总英语模考提交：交卷次数、已批改均分/最高分、最近成绩、待批改次数。 */
export function englishPaperSummaries(
  records: { paperId?: string; objective: { score: number } | null; grading: { total: number } | null; status: string; submittedAt: string }[],
  configs: { paperId: string; title: string }[],
): PaperSummary[] {
  const byPaper = new Map<string, typeof records>();
  for (const r of records) {
    const pid = r.paperId || 'english-mock-2';
    const list = byPaper.get(pid) ?? [];
    list.push(r);
    byPaper.set(pid, list);
  }
  return configs.map((cfg) => {
    const rows = byPaper.get(cfg.paperId) ?? [];
    const graded = rows.filter((r) => r.status === 'graded' && r.objective && r.grading);
    const scores = graded.map((r) => (r.objective?.score ?? 0) + (r.grading?.total ?? 0));
    const avgScore = scores.length > 0 ? scores.reduce((n, s) => n + s, 0) / scores.length : null;
    const bestScore = scores.length > 0 ? Math.max(...scores) : null;
    const last = rows[0];
    const lastLabel = last
      ? last.status === 'graded' && last.objective && last.grading
        ? `${Math.round(((last.objective.score + last.grading.total) * 10)) / 10} / 100（客观 ${last.objective.score} + 主观 ${last.grading.total}）`
        : `客观 ${last.objective?.score ?? 0}/40 · 主观待 AI 批改`
      : '未交卷';
    return {
      paperId: cfg.paperId,
      title: cfg.title,
      submissions: rows.length,
      graded: graded.length,
      pending: rows.length - graded.length,
      avgScore,
      bestScore,
      lastLabel,
    };
  });
}
