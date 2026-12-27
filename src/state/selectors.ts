import { LEVELS, TIER_ORDER, type Module, type TierId } from '../data/subjects';
import { emptyModuleProgress, todayKey, type ModuleProgress, type StudyState } from './study';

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

/** 尚未达到预习要求的前置模块列表（供 UI 提示「需先过：xxx」） */
export function unmetPrereqs(state: StudyState, modules: Module[], mod: Module): Module[] {
  return prereqModulesFor(modules, mod).filter((p) => !modulePreviewDone(state, p));
}

/**
 * 知识点之间前置锁定：无 prereq 或 prereq 为空 → 直接解锁；
 * 否则全部前置模块都达到预习要求（modulePreviewDone：basic 过基础关、full 三档全过）才解锁。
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
export function weakTopics(state: StudyState, modules?: Module[]) {
  const allowed = modules ? new Set(modules.map((m) => m.title)) : null;
  return Object.entries(state.topicStats)
    .filter(([name]) => !allowed || allowed.has(name))
    .map(([name, stat]) => ({
      name,
      ...stat,
      acc: stat.total > 0 ? stat.correct / stat.total : 0,
    }))
    .sort((a, b) => a.acc - b.acc);
}
export function nextAdvice(state: StudyState, modules: Module[], mock: { pass: number; questions: unknown[]; objectivePass?: number }, allQuestions?: Record<string, unknown>) {
  const learnedNow = learnedCount(state, modules);
  if (learnedNow < modules.length) return `先把剩下的 ${modules.length - learnedNow} 张知识卡看完，并完成每张卡的小练。`;
  const wrongNow = wrongCount(state, allQuestions);
  if (wrongNow > 0) return `错题本还有 ${wrongNow} 道待复习；先把它们连续答对 2 次移出，再开新关卡。`;
  const task = nextTask(state, modules);
  if (task) {
    return `下一个推荐任务：「${task.moduleTitle}」的${LEVELS[task.tier].name}（已解锁，可直接进入；建议先练基础关）；建议把同一知识点的基础、提升、挑战三档都过关。`;
  }
  const objectivePass = mock.objectivePass ?? mock.pass;
  if (state.mockBest < objectivePass) return `${modules.length} 个知识点关卡已全部通关；模考客观题还没到 ${objectivePass}/${mock.questions.length}，先看模考错题再重考。`;
  return '本科目所有知识点的三档关卡和模考都已达标；保持每天复习错题，等待课堂讲评。';
}