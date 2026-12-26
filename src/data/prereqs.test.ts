import { describe, expect, it } from 'vitest';
import { CS_PREREQS, EN_PREREQS } from './prereqs';
import { SUBJECTS, TIER_ORDER } from './subjects';
import { emptyState } from '../state/study';
import { nodeUnlocked, tierUnlocked } from '../state/selectors';
import { SUBJECTS as SUBJ_MAP, type SubjectId } from './subjects';

function topoSort(modules: { id: number; prereq?: number[] }[]): number[] {
  const order: number[] = [];
  const state = new Map<number, 0 | 1 | 2>(); // 0 unvisited, 1 visiting, 2 done
  const visit = (id: number) => {
    const s = state.get(id) ?? 0;
    if (s === 2) return;
    if (s === 1) throw new Error(`前置依赖存在环，涉及模块 ${id}`);
    state.set(id, 1);
    const mod = modules.find((m) => m.id === id)!;
    for (const p of mod.prereq ?? []) visit(p);
    state.set(id, 2);
    order.push(id);
  };
  for (const m of modules) visit(m.id);
  return order;
}

describe('四科前置关系表：合法、无环、有初始开放节点、同层分支不死串', () => {
  it('prereq id 全部属于本科目、无自依赖、全部无环，初始均有开放节点且按拓扑推进可全部解锁', () => {
    for (const sid of ['network', 'ds', 'db', 'english'] as SubjectId[]) {
      const modules = SUBJECTS[sid].modules;
      const ids = new Set(modules.map((m) => m.id));
      for (const m of modules) {
        expect(Array.isArray(m.prereq)).toBe(true);
        for (const p of m.prereq!) {
          expect(ids.has(p)).toBe(true);
          expect(p).not.toBe(m.id);
        }
      }
      const order = topoSort(modules);
      expect(order).toHaveLength(modules.length);

      // 初始解锁集合 = 无前置节点（不得全锁死）
      const st0 = emptyState();
      const initialOpen = modules.filter((m) => nodeUnlocked(st0, modules, m.id)).map((m) => m.id);
      expect(initialOpen.length).toBeGreaterThan(0);
      expect(initialOpen.every((id) => (modules.find((m) => m.id === id)!.prereq ?? []).length === 0)).toBe(true);

      // 按拓扑顺序逐步把前置标记达标，每个节点最终都能解锁（说明依赖可满足）
      const st = { ...st0, progress: {} as Record<string, never> };
      for (const id of order) {
        expect(nodeUnlocked(st, modules, id)).toBe(true);
        const m = modules.find((x) => x.id === id)!;
        const prog: Record<string, unknown> = {};
        for (const t of TIER_ORDER) prog[t] = { best: m.levels[t].length, passed: true, attempts: 1 };
        (st.progress as Record<string, unknown>)[String(id)] = prog;
      }
    }
  });

  it('各科目前置规模与初始开放数量符合设计（有前置模块不少、有独立分支）', () => {
    const countLocked0 = (sid: SubjectId) =>
      SUBJECTS[sid].modules.filter((m) => !nodeUnlocked(emptyState(), SUBJECTS[sid].modules, m.id)).length;
    expect(CS_PREREQS.network[1]).toEqual([]);
    expect(CS_PREREQS.network[3]).toEqual([]);
    expect(countLocked0('network')).toBe(16); // 18 个中 1、3 初始开放
    expect(countLocked0('ds')).toBe(21);
    expect(countLocked0('db')).toBe(19);
    expect(countLocked0('english')).toBe(55); // 70 模块中 55 个非 mastered 后续节点锁定；10 提分 + 4 mastered + 节点1 初始开放
    expect(EN_PREREQS[2]).toEqual([1]);
    expect(EN_PREREQS[60]).toEqual([59]);
    // 前置指向同层多条分支，不全部串成一条链
    expect(CS_PREREQS.ds[13]).toEqual([12]);
    expect(CS_PREREQS.db[13]).toEqual([11, 12]);
    expect(CS_PREREQS.db[15]).toEqual([4, 14]);
  });

  it('档位内不锁：即使模块有前置未达标，tierUnlocked 仍为 true；topic 与档位题数规则全站一致', () => {
    for (const sid of ['network', 'ds', 'db', 'english'] as SubjectId[]) {
      const s = SUBJECTS[sid];
      const expectedLen = sid === 'english' ? 4 : 10;
      const allIds: string[] = [];
      for (const m of s.modules) {
        expect(tierUnlocked(emptyState(), m.id, 'basic')).toBe(true);
        expect(tierUnlocked(emptyState(), m.id, 'improve')).toBe(true);
        expect(tierUnlocked(emptyState(), m.id, 'challenge')).toBe(true);
        for (const tier of TIER_ORDER) {
          expect(m.levels[tier]).toHaveLength(expectedLen);
          for (const q of m.levels[tier]) {
            expect(q.topic).toBe(m.title);
            expect(q.topic).not.toMatch(/^W[12] · /);
            allIds.push(q.id);
          }
        }
      }
      expect(new Set(allIds).size).toBe(allIds.length); // 档位题 ID 全局唯一
    }
  });
});
