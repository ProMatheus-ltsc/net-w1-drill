import { LEVELS, TIER_ORDER, type Module, type TierId } from '../data/subjects';
import { emptyModuleProgress, todayKey, type ModuleProgress, type StudyState } from './study';
import { MOCK_BLUEPRINT } from '../data/mock-types';

export function getModuleProgress(state: StudyState, moduleId: number): ModuleProgress {
  return state.progress[String(moduleId)] ?? emptyModuleProgress();
}
export function learnedCount(state: StudyState, modules?: Module[]) {
  if (!modules) return state.learned.length;
  const ids = new Set(modules.map((m) => m.id));
  return state.learned.filter((id) => ids.has(id)).length;
}
export function wrongCount(state: StudyState, allQuestions?: Record<string, unknown>) {
  const keys = Object.keys(state.wrong);
  return allQuestions ? keys.filter((id) => Boolean(allQuestions[id])).length : keys.length;
}
/**
 * 同一知识点内部的三档不锁定：只要知识点已解锁（或从节点内进入），三档均可直接练习。
 * 知识点之间的前置关系由 nodeUnlocked 按 Module.prereq 判定。
 */
export function tierUnlocked(state: StudyState, moduleId: number, tier: TierId) {
  void state;
  void moduleId;
  void tier;
  return true;
}
export function prereqModulesFor(modules: Module[], mod: Module): Module[] {
  if (!mod.prereq || mod.prereq.length === 0) return [];
  return mod.prereq.map((id) => modules.find((m) => m.id === id)).filter((m): m is Module => Boolean(m));
}

/** 尚未达到前置解锁要求的前置模块列表（供 UI 提示「需先过：xxx」） */
export function unmetPrereqs(state: StudyState, modules: Module[], mod: Module): Module[] {
  return prereqModulesFor(modules, mod).filter((p) => !modulePreviewDone(state, p));
}

/**
 * 知识点之间前置锁定：无 prereq 或 prereq 为空 → 直接解锁；
 * 否则全部前置模块都达到前置解锁要求（modulePreviewDone：basic 过基础关、full 三档全过）才解锁。
 */
export function nodeUnlocked(state: StudyState, modules: Module[], moduleId: number): boolean {
  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) return false;
  return prereqModulesFor(modules, mod).every((p) => modulePreviewDone(state, p));
}
/** 节点三档全部过关（供完成度与打卡判定展示使用） */
export function nodeCompleted(state: StudyState, moduleId: number) {
  return modulePassedCount(state, moduleId) === TIER_ORDER.length;
}
export function nextTierForModule(state: StudyState, moduleId: number): TierId | null {
  const mp = getModuleProgress(state, moduleId);
  for (const tier of TIER_ORDER) if (!mp[tier].passed) return tier;
  return null;
}
export function modulePassedCount(state: StudyState, moduleId: number) {
  const mp = getModuleProgress(state, moduleId);
  return TIER_ORDER.filter((tier) => mp[tier].passed).length;
}
export function previewTiers(mod: Module): TierId[] {
  return mod.preview === 'full' ? TIER_ORDER : ['basic'];
}
export function isPreviewTier(mod: Module, tier: TierId): boolean {
  return previewTiers(mod).includes(tier);
}
export function modulePreviewDone(state: StudyState, mod: Module) {
  return previewTiers(mod).every((tier) => getModuleProgress(state, mod.id)[tier].passed);
}
export function previewDoneCount(state: StudyState, modules: Module[]) {
  return modules.filter((mod) => modulePreviewDone(state, mod)).length;
}
export function passedCount(state: StudyState, modules: Module[]) {
  return modules.reduce((n, mod) => n + modulePassedCount(state, mod.id), 0);
}
export function totalTiers(modules: Module[]) {
  return modules.length * TIER_ORDER.length;
}
export function moduleDoneCount(state: StudyState, modules: Module[]) {
  return modules.filter((mod) => modulePassedCount(state, mod.id) === TIER_ORDER.length).length;
}
export function nextTask(state: StudyState, modules: Module[]): { moduleId: number; moduleTitle: string; tier: TierId; to: string } | null {
  for (const mod of modules) {
    if (!nodeUnlocked(state, modules, mod.id)) continue;
    const tier = nextTierForModule(state, mod.id);
    if (tier) {
      return {
        moduleId: mod.id,
        moduleTitle: mod.title,
        tier,
        to: `/practice/${mod.id}/${tier}`,
      };
    }
  }
  return null;
}
export function last7(state: StudyState) {
  const rows = [];
  for (let i = 6; i >= 0; i -= 1) {
    const ts = Date.now() - i * 86400000;
    const key = todayKey(ts);
    const d = new Date(ts);
    rows.push({
      key,
      count: state.daily[key] ?? 0,
      label: i === 0 ? '今天' : `${d.getMonth() + 1}/${d.getDate()}`,
    });
  }
  return rows;
}
/** 主题统计键去掉旧版「W1 · 」「W2 · 」等周次前缀，与模块标题做稳健匹配 */
function cleanTopicName(name: string): string {
  return name.replace(/^W\d+ · /, '').trim();
}

export type WeakTopic = { name: string; correct: number; total: number; acc: number };

export function weakTopics(state: StudyState, modules?: Module[]): WeakTopic[] {
  const allowed = modules ? new Set(modules.map((m) => cleanTopicName(m.title))) : null;
  const rows: WeakTopic[] = [];
  for (const [name, stat] of Object.entries(state.topicStats)) {
    const total = Number(stat?.total);
    const correct = Number(stat?.correct);
    // 脏值防御：缺字段、非数字、total<=0、负 correct 都不计入弱点清单，避免 NaN 或 0/0 合并出脏正确率
    if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(correct) || correct < 0) continue;
    const accRaw = correct / total;
    rows.push({
      name: cleanTopicName(name),
      correct,
      total,
      acc: Number.isFinite(accRaw) ? accRaw : 0,
    });
  }
  const filtered = allowed ? rows.filter((r) => allowed.has(r.name)) : rows;
  return filtered.sort((a, b) => a.acc - b.acc);
}
/**
 * 模考客观题过关线（客观题正确题数口径）。
 * `state.mockBest` 存的是客观题答对题数（correct），不是总分；专业课 `mock.pass` 是总分 80，
 * 不能拿它和题数直接比较，必须优先取 `objectivePass`（客观题参考线 32/40）；英语 `pass` 本身即客观题正确数，缺省回退。
 */
export function mockObjectiveThreshold(mock: { pass: number; questions: unknown[]; objectivePass?: number }): number {
  return mock.objectivePass ?? mock.pass;
}

export function nextAdvice(state: StudyState, modules: Module[], mock: { pass: number; questions: unknown[]; objectivePass?: number }, allQuestions?: Record<string, unknown>) {
  const learnedNow = learnedCount(state, modules);
  if (learnedNow < modules.length) return `先把剩下的 ${modules.length - learnedNow} 张知识卡看完，并完成每张卡的小练。`;
  const wrongNow = wrongCount(state, allQuestions);
  if (wrongNow > 0) return `错题本还有 ${wrongNow} 道待复习；先把它们连续答对 2 次移出，再推进新的三档关卡。`;
  const task = nextTask(state, modules);
  if (task) {
    return `下一个推荐任务：「${task.moduleTitle}」的${LEVELS[task.tier].name}（已解锁，可直接进入；建议先练基础关）；建议把同一知识点的基础、提升、挑战三档都过关。`;
  }
  if (mock.objectivePass != null) {
    const cs = csMockSummary(state);
    if (!cs.taken) {
      if (state.mockBest > 0) return `${modules.length} 个知识点关卡已全部三档通关；你考过旧版模考，建议再体验一次新版随机模考（含多选、判断、填空与概念默写）检验不同题型的得分稳定性。`;
      return `${modules.length} 个知识点关卡已全部三档通关；建议做一次随机限时模考（含单选/多选/判断/填空与概念/综合题）检验整卷掌握。`;
    }
    if (cs.autoBest !== null && cs.autoBest < MOCK_BLUEPRINT.autoReferenceScore) {
      return `知识点关卡已全部三档通关；限时模考自动判分最佳 ${cs.autoBest}/${MOCK_BLUEPRINT.autoMax} 分，还没到参考线 ${MOCK_BLUEPRINT.autoReferenceScore} 分，先去模考错题重做补薄弱再重考。`;
    }
    return `本科目 ${modules.length} 个知识点的三档关卡均已通关${cs.fullBest !== null ? `，AI 批改整卷最佳 ${cs.fullBest}/${MOCK_BLUEPRINT.fullScore} 分` : '，模考自动判分已达参考线'}；可继续定期做限时模考保持手感并回顾错题。`;
  }
  const objectivePass = mockObjectiveThreshold(mock);
  if (state.mockBest < objectivePass) return `专题关卡已全部通关；模考客观题正确数还没到 ${objectivePass}/${mock.questions.length} 题，先看模考错题再重考。`;
  return '本科目所有专题的三档关卡和模考都已达标；保持每天复习错题，定期进行限时模考检验。';
}

/** 三科专业课限时模考成绩展示统一口径：新版自动判分满分 50、AI 批改整卷满分 100，不混用旧 0—40 题数。 */
export function csMockSummary(state: StudyState) {
  const autoMax = MOCK_BLUEPRINT.autoMax;
  const fullMax = MOCK_BLUEPRINT.fullScore;
  const autoBest = Number.isFinite(state.mockAutoBest) ? Number(state.mockAutoBest) : null;
  const fullBest = Number.isFinite(state.mockFullBest) ? Number(state.mockFullBest) : null;
  if (fullBest !== null) {
    return { taken: true, hasFull: true, autoBest, fullBest, label: '整卷最佳', value: `${fullBest}/${fullMax}`, short: `整卷最佳 ${fullBest}/${fullMax}`, detail: autoBest !== null ? `自动判分最佳 ${autoBest}/${autoMax}（AI 批改含概念与综合题）` : 'AI 批改含概念与综合题' };
  }
  if (autoBest !== null) {
    return { taken: true, hasFull: false, autoBest, fullBest: null, label: '自动判分最佳', value: `${autoBest}/${autoMax}`, short: `自动最佳 ${autoBest}/${autoMax}`, detail: `参考线 ${MOCK_BLUEPRINT.autoReferenceScore}/${autoMax}；概念与综合题 AI 批改后生成整卷最佳` };
  }
  return { taken: false, hasFull: false, autoBest: null, fullBest: null, label: '限时模考', value: '—', short: '尚未模考', detail: `自动判分 ${autoMax} 分 + 概念与综合 ${MOCK_BLUEPRINT.manualMax} 分 = 满分 ${fullMax} 分` };
}