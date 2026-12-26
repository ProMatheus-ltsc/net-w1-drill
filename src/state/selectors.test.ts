import { describe, expect, it } from 'vitest';
import type { Module } from '../data/course';
import type { ModuleProgress } from './study';
import { emptyModuleProgress, emptyState } from './study';
import {
  modulePreviewDone,
  nextAdvice,
  nextTask,
  nodeCompleted,
  nodeUnlocked,
  prereqModulesFor,
  tierUnlocked,
  unmetPrereqs,
} from './selectors';
import { SUBJECTS } from '../data/subjects';

function passQ(n: number) {
  return { best: n, passed: true, attempts: 1 };
}

function mp(partial: Partial<Record<'basic' | 'improve' | 'challenge', { best: number; passed: boolean; attempts: number }>>) {
  const out = { ...emptyModuleProgress() } as ModuleProgress;
  for (const k of Object.keys(partial) as ('basic' | 'improve' | 'challenge')[]) out[k] = partial[k]!;
  return out;
}

const modules: Module[] = SUBJECTS.network.modules;

describe('selectors 前置锁定与模块内三档不锁', () => {
  it('无前置模块直接解锁（prereq undefined 或空数组均不置灰），同一知识点三档 tierUnlocked 恒 true', () => {
    const free1: Module = { ...modules[0], id: 101, prereq: undefined };
    const free2: Module = { ...modules[1], id: 102, prereq: [] };
    const list = [free1, free2];
    expect(nodeUnlocked(emptyState(), list, 101)).toBe(true);
    expect(nodeUnlocked(emptyState(), list, 102)).toBe(true);
    expect(unmetPrereqs(emptyState(), list, free1)).toEqual([]);
    expect(nodeUnlocked(emptyState(), list, 999)).toBe(false);
    for (const t of ['basic', 'improve', 'challenge'] as const) {
      expect(tierUnlocked(emptyState(), 101, t)).toBe(true);
      expect(tierUnlocked({ ...emptyState(), progress: {} }, 102, t)).toBe(true);
    }
  });

  it('有前置且前置未达标时锁定并返回未达标前置列表；前置达到预习要求后自动解锁', () => {
    // 计网 5「封装与设备归层」前置为 4「OSI 七层与 TCP/IP 四层」，而 4 的 preview 是 full（需三档全过）
    expect(modules[3].preview).toBe('full');
    expect(modules[4].prereq).toEqual([4]);
    expect(nodeUnlocked(emptyState(), modules, 5)).toBe(false);
    expect(unmetPrereqs(emptyState(), modules, modules[4]).map((m) => m.id)).toEqual([4]);
    expect(prereqModulesFor(modules, modules[4]).map((m) => m.title)).toEqual(['OSI 七层与 TCP/IP 四层']);

    // 只过基础关不够（preview === 'full' 需三档全过）
    const onlyBasic = { ...emptyState(), progress: { '4': mp({ basic: passQ(8) }) } };
    expect(nodeUnlocked(onlyBasic, modules, 5)).toBe(false);
    // 三档全过后解锁
    const allPass = { ...emptyState(), progress: { '4': { basic: passQ(8), improve: passQ(8), challenge: passQ(8) } } };
    expect(modulePreviewDone(allPass, modules[3])).toBe(true);
    expect(nodeUnlocked(allPass, modules, 5)).toBe(true);
    expect(unmetPrereqs(allPass, modules, modules[4])).toEqual([]);
    // 前置是 basic 类型的模块过基础关即满足（如 12 子网划分 basic ← 11 IPv4 地址 full；6 数据通信 basic ← 3 性能指标 basic）
    expect(modules[5].preview).toBe('basic');
    const prev6Basic = { ...emptyState(), progress: { '3': mp({ basic: passQ(8) }) } };
    expect(nodeUnlocked(prev6Basic, modules, 6)).toBe(true);
  });

  it('nextTask 跳过未解锁模块，只推荐已解锁模块的任务；nextAdvice 不写「无前置锁定」', () => {
    // 初始：1（无前置）与 3（无前置）开放；1 三档全过后仍轮到 2 或 3（均已解锁）
    const t1 = nextTask(emptyState(), modules);
    expect(t1?.moduleId).toBe(1);
    const after1 = {
      ...emptyState(),
      progress: { '1': { basic: passQ(8), improve: passQ(8), challenge: passQ(8) } },
    };
    expect(nodeUnlocked(after1, modules, 2)).toBe(true);
    expect(nodeUnlocked(after1, modules, 9)).toBe(false);
    const t2 = nextTask(after1, modules);
    expect(t2 && nodeUnlocked(after1, modules, t2.moduleId)).toBe(true);
    // 模拟把 1、2、3 全过但 4 未全过（preview=full），5 未解锁，nextTask 不应推荐 5
    const st = {
      ...emptyState(),
      progress: {
        '1': { basic: passQ(8), improve: passQ(8), challenge: passQ(8) },
        '2': { basic: passQ(8), improve: passQ(8), challenge: passQ(8) },
        '3': { basic: passQ(8), improve: passQ(8), challenge: passQ(8) },
        '4': { basic: passQ(8), improve: passQ(8), challenge: passQ(8) },
        '5': mp({ basic: passQ(8) }), // 5 已基础过关但提升/挑战未过；9 前置 5,8（8 未解锁）不应被推荐
      },
    };
    const t3 = nextTask(st, modules);
    expect(t3).not.toBeNull();
    expect(nodeUnlocked(st, modules, t3!.moduleId)).toBe(true);
    expect(nextAdvice(st, modules, SUBJECTS.network.mock)).not.toContain('无前置锁定');
  });

  it('nodeCompleted 表示三档全过', () => {
    const st = { ...emptyState(), progress: { '2': mp({ basic: passQ(8), improve: passQ(8), challenge: passQ(8) }) } };
    expect(nodeCompleted(st, 2)).toBe(true);
    expect(nodeCompleted(st, 3)).toBe(false);
  });
});
