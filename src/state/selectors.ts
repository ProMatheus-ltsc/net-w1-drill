import { LEVELS, MOCK, TIER_ORDER, type TierId } from '../data/course';
import { todayKey, type StudyState } from './study';

export function learnedCount(state: StudyState) {
  return state.learned.length;
}
export function wrongCount(state: StudyState) {
  return Object.keys(state.wrong).length;
}
export function passedCount(state: StudyState) {
  return TIER_ORDER.filter((id) => state.tiers[id].passed).length;
}
export function tierUnlocked(state: StudyState, id: TierId) {
  if (id === 'basic') return true;
  if (id === 'improve') return state.tiers.basic.passed;
  return state.tiers.improve.passed;
}
export function nextTier(state: StudyState): TierId | null {
  for (const id of TIER_ORDER) if (!state.tiers[id].passed) return id;
  return null;
}
export function planUnits(state: StudyState) {
  const units =
    learnedCount(state) +
    passedCount(state) +
    (state.mockBest > 0 ? 1 : 0) +
    (state.attempts.length > 0 && wrongCount(state) === 0 ? 1 : 0);
  return { done: units, total: 10, pct: Math.min(100, Math.round((units / 10) * 100)) };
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
  const weak = weakTopics(state).filter((t) => t.total >= 2 && t.acc < 0.8);
  if (learnedCount(state) < 5) return `先把剩下的 ${5 - learnedCount(state)} 张知识卡看完，并完成每张卡的小练。`;
  if (!state.tiers.basic.passed) return `基础关还没过关；先做基础关，达到 ${LEVELS.basic.pass}/10 后再进提升关。`;
  if (wrongCount(state) > 0) return `错题本还有 ${wrongCount(state)} 道待复习；先把它们连续答对 2 次移出，再开新关卡。`;
  if (weak.length) return `正确率偏低的知识点是「${weak[0].name}」；回看对应知识卡，再做一次提升关。`;
  if (!state.tiers.challenge.passed) return '基础与提升已稳，继续完成挑战关，然后做一次限时模考。';
  if (state.mockBest < MOCK.pass) return `模考还没到 ${MOCK.pass}/15；先看模考错题，再重考一次。`;
  return '三档关卡和模考都已达标；保持每天 15 分钟复习错题，等待课堂讲评。';
}