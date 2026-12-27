import { describe, expect, it } from 'vitest';
import type { Module } from '../data/course';
import type { ModuleProgress, StudyState } from './study';
import { emptyModuleProgress, emptyState } from './study';
import {
  learnedCount,
  moduleDoneCount,
  modulePreviewDone,
  mockObjectiveThreshold,
  nextAdvice,
  csMockSummary,
  nextTask,
  nodeCompleted,
  nodeUnlocked,
  prereqModulesFor,
  tierUnlocked,
  unmetPrereqs,
  weakTopics,
  wrongCount,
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

  it('有前置且前置未达标时锁定并返回未达标前置列表；前置达到前置解锁要求后自动解锁', () => {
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

  it('三档全过才计入 moduleDoneCount；仅过基础关（preview-only）不算完成', () => {
    const basicOnly = { ...emptyState(), progress: { '2': mp({ basic: passQ(8) }) } };
    expect(nodeCompleted(basicOnly, 2)).toBe(false);
    expect(moduleDoneCount(basicOnly, modules)).toBe(0);
    const allPass = {
      ...emptyState(),
      progress: { '2': { basic: passQ(8), improve: passQ(8), challenge: passQ(8) } },
    };
    expect(nodeCompleted(allPass, 2)).toBe(true);
    expect(moduleDoneCount(allPass, modules)).toBe(1);
  });
});

describe('英语旧 60 单点统计隔离与弱点榜脏值防御', () => {
  const enModules: Module[] = SUBJECTS.english.modules;

  it('learnedCount 只统计当前 modules 内的 id，旧 60 单点 id 不混入', () => {
    const st = { ...emptyState(), learned: [1, 2, 61, 62, 70] };
    expect(learnedCount(st, enModules)).toBe(3);
    expect(learnedCount(st)).toBe(5);
  });

  it('wrongCount 只统计 allQuestions 中存在的题号；旧 60 单点错题不进入', () => {
    const allQ: Record<string, unknown> = { 'en2-01': {}, 'en2-02': {} };
    const st = {
      ...emptyState(),
      wrong: {
        'old-60-q1': { count: 1, streak: 0, due: 1, last: 1, tag: '' },
        'en2-01': { count: 1, streak: 0, due: 1, last: 1, tag: '' },
        'en2-02': { count: 1, streak: 0, due: 1, last: 1, tag: '' },
      },
    };
    expect(wrongCount(st, allQ)).toBe(2);
    expect(wrongCount(st)).toBe(3);
  });

  it('weakTopics：带 W 前缀键稳健匹配；total<=0 / 非数字脏项被过滤；不在当前 modules 的键不进入；正确率排序安全无 NaN', () => {
    const mod: Module = { ...enModules[0], title: '复杂度与排序' };
    const topicStats = {
      'W1 · 复杂度与排序': { correct: 1, total: 2 },
      '复杂度与排序': { correct: 2, total: 4 },
      '空记录': { correct: 0, total: 0 },
      '脏记录': { correct: 'x', total: null },
      '旧60单点专题': { correct: 3, total: 3 },
    } as unknown as StudyState['topicStats'];
    const state: StudyState = { ...emptyState(), topicStats };
    const topics = weakTopics(state, [mod]);
    expect(topics.every((t) => t.total > 0 && Number.isFinite(t.acc) && Number.isFinite(t.correct))).toBe(true);
    expect(topics.find((t) => t.name === '空记录')).toBeUndefined();
    expect(topics.find((t) => t.name === '脏记录')).toBeUndefined();
    expect(topics.find((t) => t.name === '旧60单点专题')).toBeUndefined();
    expect(topics.map((t) => t.name)).toEqual(['复杂度与排序', '复杂度与排序']);
    // 弱在前：正确率 0.5 并列；acc 不出现 NaN
    expect(topics[0].acc).toBeLessThanOrEqual(topics[1].acc);
    // 不传 modules 时不过滤模块归属
    expect(weakTopics(state).length).toBe(3);
  });
});

describe('模考口径：mockBest 是客观题答对题数，过关线不能错拿总分', () => {
  const csMock = { pass: 80, questions: Array.from({ length: 40 }), objectivePass: 32 };
  const enMock = { pass: 30, questions: Array.from({ length: 50 }) };

  it('mockObjectiveThreshold 优先 objectivePass（客观题数）；英语缺省时回退 pass（本身即客观题正确数）', () => {
    expect(mockObjectiveThreshold(csMock)).toBe(32);
    expect(mockObjectiveThreshold(enMock)).toBe(30);
  });

  function allPassState(mockBest: number) {
    const progress = Object.fromEntries(
      modules.map((m) => [String(m.id), { basic: passQ(8), improve: passQ(8), challenge: passQ(8) }]),
    );
    return { ...emptyState(), learned: modules.map((m) => m.id), wrong: {}, progress, mockBest };
  }

  it('CS 新版随机模考建议按自动判分 50 分与整卷 100 分口径，不混用总分 80 与客观题数', () => {
    const fresh = allPassState(0);
    expect(nextAdvice(fresh, modules, csMock, {})).toContain('随机限时模考');
    const lowAuto = { ...allPassState(0), mockAutoBest: 24 };
    const advice = nextAdvice(lowAuto, modules, csMock, {});
    expect(advice).toContain('24/50');
    expect(advice).toContain('30');
    expect(advice).not.toContain('32/40');
    expect(nextAdvice({ ...allPassState(0), mockAutoBest: 36 }, modules, csMock, {})).toContain('参考线');
    expect(csMockSummary({ ...allPassState(0), mockAutoBest: 36 }).value).toBe('36/50');
    expect(csMockSummary({ ...allPassState(0), mockAutoBest: 36, mockFullBest: 86 }).short).toBe('整卷最佳 86/100');
  });

  it('英语 mock 无 objectivePass 时按 pass=30（客观题正确数）比较，不与总分口径混用', () => {
    expect(nextAdvice(allPassState(29), modules, enMock, {})).toContain('30/50');
    expect(nextAdvice(allPassState(30), modules, enMock, {})).toContain('都已达标');
  });
});
