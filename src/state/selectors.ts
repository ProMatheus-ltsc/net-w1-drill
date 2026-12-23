import { LEVELS, MODULES, MOCK, TIER_ORDER, type TierId } from '../data/course';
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
export function nextTierForModule(state: StudyState, moduleId: number): TierId | null {
  const mp = getModuleProgress(state, moduleId);
  for (const tier of TIER_ORDER) if (!mp[tier].passed) return tier;
  return null;
}
export function modulePassedCount(state: StudyState, moduleId: number) {
  const mp = getModuleProgress(state, moduleId);
  return TIER_ORDER.filter((tier) => mp[tier].passed).length;
}
export function passedCount(state: StudyState) {
  return MODULES.reduce((n, mod) => n + modulePassedCount(state, mod.id), 0);
}
export const TOTAL_TIERS = MODULES.length * TIER_ORDER.length;
export function moduleDoneCount(state: StudyState) {
  return MODULES.filter((mod) => modulePassedCount(state, mod.id) === TIER_ORDER.length).length;
}
export function nextTask(state: StudyState): { moduleId: number; moduleTitle: string; tier: TierId; to: string } | null {
  for (const mod of MODULES) {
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
export function planUnits(state: StudyState) {
  const done = learnedCount(state) + passedCount(state) + (state.mockBest > 0 ? 1 : 0);
  const total = MODULES.length + TOTAL_TIERS + 1;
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
export function nextAdvice(state: StudyState) {
  if (learnedCount(state) < MODULES.length) return `先把剩下的 ${MODULES.length - learnedCount(state)} 张知识卡看完，并完成每张卡的小练。`;
  if (wrongCount(state) > 0) return `错题本还有 ${wrongCount(state)} 道待复习；先把它们连续答对 2 次移出，再开新关卡。`;
  const task = nextTask(state);
  if (task) {
    if (!tierUnlocked(state, task.moduleId, task.tier)) return `继续完成「${task.moduleTitle}」的${LEVELS[task.tier].name}，逐档解锁。`;
    return `下一个推荐任务：「${task.moduleTitle}」的${LEVELS[task.tier].name}；每个知识点都要完成基础、提升、挑战三档。`;
  }
  if (state.mockBest < MOCK.pass) return `15 个知识点关卡已全部通关；模考还没到 ${MOCK.pass}/${MOCK.questions.length}，先看模考错题再重考。`;
  return '所有知识点的三档关卡和模考都已达标；保持每天复习错题，等待课堂讲评。';
}