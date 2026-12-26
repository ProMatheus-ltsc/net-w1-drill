import { LEVELS, TIER_ORDER, type Module, type TierId } from '../data/subjects';
import { emptyModuleProgress, todayKey, type ModuleProgress, type StudyState } from './study';

export function getModuleProgress(state: StudyState, moduleId: number): ModuleProgress {
  return state.progress[String(moduleId)] ?? emptyModuleProgress();
}
export function learnedCount(state: StudyState) {
  return state.learned.length;
}
export function wrongCount(state: StudyState) {
  return Object.keys(state.wrong).length;
}
export function tierUnlocked(state: StudyState, moduleId: number, tier: TierId) {
  if (tier === 'basic') return true;
  const mp = getModuleProgress(state, moduleId);
  if (tier === 'improve') return mp.basic.passed;
  return mp.improve.passed;
}
/**
 * 阶梯解锁（学位英语 60 个单点节点）：标了 gatePrev 的节点，需前一节点三档全部过关才解锁；
 * 其它科目 / 无 gatePrev 的模块始终解锁。逐级依赖保证 1→60 顺序学、不跳坑。
 */
export function nodeUnlocked(state: StudyState, modules: Module[], moduleId: number) {
  const idx = modules.findIndex((m) => m.id === moduleId);
  if (idx <= 0) return idx === 0;
  const mod = modules[idx];
  if (!mod.gatePrev) return true;
  const prev = modules[idx - 1];
  return modulePassedCount(state, prev.id) === TIER_ORDER.length;
}
/** 节点是否三档全部过关（= 该单点知识点学完 / 当日打卡条件） */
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
    // 阶梯节点未解锁（前一节点未三档全过）时跳过，等前一节点完成后再进入
    if (mod.gatePrev && !nodeUnlocked(state, modules, mod.id)) continue;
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
export function planUnits(state: StudyState, modules: Module[]) {
  const done = learnedCount(state) + passedCount(state, modules) + (state.mockBest > 0 ? 1 : 0);
  const total = modules.length + totalTiers(modules) + 1;
  return { done, total, pct: Math.min(100, Math.round((done / total) * 100)) };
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
export function weakTopics(state: StudyState) {
  return Object.entries(state.topicStats)
    .map(([name, stat]) => ({
      name,
      ...stat,
      acc: stat.total > 0 ? stat.correct / stat.total : 0,
    }))
    .sort((a, b) => a.acc - b.acc);
}
export function nextAdvice(state: StudyState, modules: Module[], mock: { pass: number; questions: unknown[] }) {
  if (learnedCount(state) < modules.length) return `先把剩下的 ${modules.length - learnedCount(state)} 张知识卡看完，并完成每张卡的小练。`;
  if (wrongCount(state) > 0) return `错题本还有 ${wrongCount(state)} 道待复习；先把它们连续答对 2 次移出，再开新关卡。`;
  const task = nextTask(state, modules);
  if (task) {
    if (!tierUnlocked(state, task.moduleId, task.tier)) return `继续完成「${task.moduleTitle}」的${LEVELS[task.tier].name}，逐档解锁。`;
    return `下一个推荐任务：「${task.moduleTitle}」的${LEVELS[task.tier].name}；每个知识点都要完成基础、提升、挑战三档。`;
  }
  if (state.mockBest < mock.pass) return `${modules.length} 个知识点关卡已全部通关；模考还没到 ${mock.pass}/${mock.questions.length}，先看模考错题再重考。`;
  return '本科目所有知识点的三档关卡和模考都已达标；保持每天复习错题，等待课堂讲评。';
}