import type { Module } from './course';
import type { Question, TierId } from './types';

/**
 * 考后定制新专题库（预留 id 71—150；与首轮 61—70 区分）。
 * 初始为空：每次周模拟后，新失分角度若不重合现有专题才以 71+ 新 id 追加到这里；
 * 与现有专题重合的失分方法通过 mergeBoostTopics 合并进原专题，不新建重复专题。
 */
export const EN_BOOST_NEXT_MODULES: Module[] = [];

export type MergeIncomingSpec = {
  module: Module;
  /** 与已有专题重合时填该原专题 id，复用原进度与 id */
  mergeIntoId?: number;
  /** 周模拟日期（如 '2027-01-09'），写入「已吸收 YYYY-MM-DD 周模拟同类错因更新」 */
  mergeDate?: string;
};

function withTopic(q: Question, title: string): Question {
  return { ...q, topic: title };
}

function mergeTierQuestions(oldList: Question[], newList: Question[], title: string, keepIds: boolean, reservedIds: Set<string>): Question[] {
  const out: Question[] = [];
  const seenQ = new Set<string>();
  const usedIds = new Set<string>(reservedIds);
  const norm = (s: string) => s.replace(/\s+/g, '').toLowerCase();
  for (const q of newList) {
    const k = norm(q.q) + (q.passage ? `||${norm(q.passage)}` : '');
    if (seenQ.has(k) || out.length >= 10) continue;
    seenQ.add(k);
    let newId = keepIds ? q.id : `${q.id}-m${out.length + 1}`;
    let bump = out.length + 1;
    while (!keepIds && usedIds.has(newId)) {
      bump += 1;
      newId = `${q.id}-m${bump}`;
    }
    usedIds.add(newId);
    out.push({ ...q, topic: title, id: newId });
  }
  for (const q of oldList) {
    if (out.length >= 10) break;
    const k = norm(q.q) + (q.passage ? `||${norm(q.passage)}` : '');
    if (seenQ.has(k) || usedIds.has(q.id)) continue;
    seenQ.add(k);
    usedIds.add(q.id);
    out.push(withTopic(q, title));
  }
  return out.slice(0, 10);
}

/**
 * 提分专题去重合并纯函数：
 * - 带 mergeIntoId 且找到对应原专题：保留原 id / no / title / prereq / preview（原进度不重置），
 *   在 content 追加「已吸收 YYYY-MM-DD 周模拟同类错因更新」标注与融合讲解，
 *   用同源新变式题替换部分同考点旧题，每档仍保留至多 10 题、mini 1 题，topic 统一为原专题 title。
 * - 不带 mergeIntoId（或目标 id 不存在）的新主题：作为新专题追加（要求 id ≥71 且不与现有 id 冲突、title 不重复）。
 */
export function mergeBoostTopics(existing: Module[], incoming: MergeIncomingSpec[]): Module[] {
  const out: Module[] = existing.map((m) => ({ ...m }));
  const otherIds = (own: Question[]) => new Set(out.flatMap((m) => [m.mini, ...m.levels.basic, ...m.levels.improve, ...m.levels.challenge].map((q) => q.id)).filter((id) => !own.some((q) => q.id === id)));
  for (const spec of incoming) {
    const targetId = spec.mergeIntoId;
    const idx = targetId !== undefined ? out.findIndex((m) => m.id === targetId) : -1;
    if (idx >= 0) {
      const prev = out[idx];
      const dateLabel = spec.mergeDate ?? new Date().toISOString().slice(0, 10);
      const stamp = `已吸收 ${dateLabel} 周模拟同类错因更新`;
      const marker = `<div class="merge-update"><b>${stamp}</b></div>`;
      const alreadyMarked = prev.content.includes(stamp);
      const mergedContent = prev.content + (alreadyMarked ? '' : `\n${marker}\n<div class="merge-body">${spec.module.content}</div>`);
      const mergedMini: Question = { ...spec.module.mini, id: prev.mini.id, topic: prev.title };
      out[idx] = {
        ...prev,
        content: mergedContent,
        mini: { ...mergedMini, id: prev.mini.id },
        levels: {
          basic: mergeTierQuestions(prev.levels.basic, spec.module.levels.basic, prev.title, false, otherIds(prev.levels.basic)),
          improve: mergeTierQuestions(prev.levels.improve, spec.module.levels.improve, prev.title, false, otherIds(prev.levels.improve)),
          challenge: mergeTierQuestions(prev.levels.challenge, spec.module.levels.challenge, prev.title, false, otherIds(prev.levels.challenge)),
        } as Record<TierId, Question[]>,
        tip: spec.module.tip || prev.tip,
      };
      continue;
    }
    // 新增定制专题：强制使用合法新 id（≥71 且未被占用），不与已有 title 重复
    const usedIds = new Set(out.map((m) => m.id));
    let id = spec.module.id >= 71 && !usedIds.has(spec.module.id) ? spec.module.id : 71;
    while (usedIds.has(id)) id += 1;
    if (out.some((m) => m.title === spec.module.title)) continue; // 同标题不重复追加
    const prefix = `eb${id}`;
    const reIdTier = (list: Question[], code: string) => list.map((q, i) => ({ ...q, id: `${prefix}${code}${String(i + 1).padStart(2, '0')}`, topic: spec.module.title }));
    out.push({
      ...spec.module,
      id,
      no: String(id),
      prereq: [],
      mini: { ...spec.module.mini, id: `${prefix}m`, topic: spec.module.title },
      levels: {
        basic: reIdTier(spec.module.levels.basic, 'b'),
        improve: reIdTier(spec.module.levels.improve, 'i'),
        challenge: reIdTier(spec.module.levels.challenge, 'c'),
      },
    });
  }
  return out;
}
