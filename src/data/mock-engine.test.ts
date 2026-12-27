import { describe, expect, it } from 'vitest';
import {
  applyMockWrongResults,
  createMockPaperFromPool,
  findMockPoolItem,
  gradeAutoItem,
  gradeFillAnswer,
  isAnswered,
  normalizeFillAnswer,
  normalizeMockPaperSnapshot,
  normalizeMockWrongMap,
  paperSectionSummaries,
  scoreMockPaper,
} from './mock-engine';
import type { MockAnswersMap, MockPoolItem, MockQuestionKind } from './mock-types';
import type { MockEssayQuestion } from './mock-essay';

// 确定性伪随机数（mulberry32）
function seededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let seq = 0;
function makeItem(kind: MockQuestionKind, moduleId: number, overrides: Partial<MockPoolItem> = {}): MockPoolItem {
  seq += 1;
  const id = `syn-${kind}-${seq}`;
  const base: MockPoolItem = {
    id,
    subjectId: 'network',
    moduleId,
    topic: `模块${moduleId}`,
    kind,
    stem: `题干 ${id}`,
    explain: '解析',
    source: 'synthetic',
  };
  if (kind === 'single') {
    base.options = ['甲', '乙', '丙', '丁'];
    base.answer = 0;
  } else if (kind === 'multi') {
    base.options = ['甲', '乙', '丙', '丁'];
    base.answer = [0, 1];
  } else if (kind === 'judge') {
    base.answer = 0;
  } else if (kind === 'fill') {
    base.acceptedAnswers = ['62', 'TCP/IP'];
  } else if (kind === 'concept') {
    base.referencePoints = ['要点 A', '要点 B'];
    base.referenceAnswer = '参考表述';
  }
  return { ...base, ...overrides };
}

function buildPool(): MockPoolItem[] {
  const pool: MockPoolItem[] = [];
  const plan: Array<[MockQuestionKind, number]> = [
    ['single', 14],
    ['multi', 14],
    ['judge', 14],
    ['fill', 14],
    ['concept', 6],
  ];
  for (const [kind, n] of plan) {
    for (let i = 0; i < n; i += 1) pool.push(makeItem(kind, i % 7));
  }
  return pool;
}

function makeEssay(id: string): MockEssayQuestion {
  return {
    id,
    paperId: 'network-mock',
    subject: 'network',
    no: 1,
    title: id,
    points: 20,
    stem: `<p>${id} 题干</p>`,
    subQuestions: ['（1）…'],
    referenceAnswer: '<p>参考答案</p>',
    scoringPoints: [{ point: '要点', score: 20 }],
    syllabusIds: [],
    note: '原创综合题',
  };
}

function essays(): MockEssayQuestion[] {
  return ['syn-essay-1', 'syn-essay-2', 'syn-essay-3', 'syn-essay-4'].map(makeEssay);
}

const FIXED_NOW = 1_700_000_000_000;

describe('抽题蓝图与卷面结构', () => {
  it('44 题：10 单选 + 10 多选 + 10 判断 + 10 填空 + 2 概念 + 2 综合；autoMax 50、manualMax 50、fullScore 100', () => {
    const snap = createMockPaperFromPool('network', buildPool(), essays(), { rng: seededRng(1), now: FIXED_NOW });
    expect(snap.items).toHaveLength(44);
    const count = (k: string) => snap.items.filter((i) => i.kind === k).length;
    expect(count('single')).toBe(10);
    expect(count('multi')).toBe(10);
    expect(count('judge')).toBe(10);
    expect(count('fill')).toBe(10);
    expect(count('concept')).toBe(2);
    expect(count('essay')).toBe(2);
    expect(snap.autoMax).toBe(50);
    expect(snap.manualMax).toBe(50);
    expect(snap.fullScore).toBe(100);
    expect(snap.minutes).toBe(60);
    expect(snap.passScore).toBe(80);
    expect(snap.autoReferenceScore).toBe(30);
  });

  it('同一卷内 id 与 stem 均不重复', () => {
    const snap = createMockPaperFromPool('network', buildPool(), essays(), { rng: seededRng(2), now: FIXED_NOW });
    const ids = snap.items.map((i) => i.id);
    const stems = snap.items.map((i) => i.stem);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(stems).size).toBe(stems.length);
  });

  it('确定性 rng + 固定 now 时除 id 外题目与顺序可复现，id 每次不同', () => {
    const pool = buildPool();
    const essayList = essays();
    const a = createMockPaperFromPool('network', pool, essayList, { rng: seededRng(7), now: FIXED_NOW });
    const b = createMockPaperFromPool('network', pool, essayList, { rng: seededRng(7), now: FIXED_NOW });
    expect(a.items).toEqual(b.items);
    expect(a.id).not.toBe(b.id);
  });

  it('传入 excludeIds 时第二次抽题尽量避开上次题目（池充足时 100% 不重叠）', () => {
    const p1 = createMockPaperFromPool('network', buildPool(), essays(), { rng: seededRng(3), now: FIXED_NOW });
    const exclude = p1.items.map((i) => i.id);
    const p2 = createMockPaperFromPool('network', buildPool(), essays(), { excludeIds: exclude, rng: seededRng(4), now: FIXED_NOW });
    const overlap = p2.items.filter((i) => exclude.includes(i.id));
    expect(overlap).toHaveLength(0);
  });

  it('模块均衡：自动题覆盖多个不同模块', () => {
    const snap = createMockPaperFromPool('network', buildPool(), essays(), { rng: seededRng(5), now: FIXED_NOW });
    const auto = snap.items.filter((i) => ['single', 'multi', 'judge', 'fill'].includes(i.kind));
    const modules = new Set(auto.map((i) => i.moduleId));
    expect(modules.size).toBeGreaterThanOrEqual(5);
  });
});

describe('选项打乱与索引重映射', () => {
  it('单选/多选打乱后正确选项文字与原正确文字一致；判断选项固定为正确/错误', () => {
    const pool = buildPool();
    const snap = createMockPaperFromPool('network', pool, essays(), { rng: seededRng(11), now: FIXED_NOW });
    for (const item of snap.items) {
      const original = pool.find((p) => p.id === item.id);
      if (!original) continue;
      if (item.kind === 'single' || item.kind === 'multi') {
        const ans = Array.isArray(original.answer)
          ? original.answer
          : typeof original.answer === 'number'
            ? [original.answer]
            : [];
        const origCorrectText = ans.map((idx) => original.options?.[idx]);
        const newCorrectText = (item.correctIndices ?? []).map((idx) => item.options?.[idx]);
        expect([...origCorrectText].sort()).toEqual([...newCorrectText].sort());
      }
      if (item.kind === 'judge') {
        expect(item.options).toEqual(['正确', '错误']);
        expect(item.correctIndices).toHaveLength(1);
      }
    }
  });
});

describe('自动题判分', () => {
  it('单选/判断：答对得分，答错或未答 0 分', () => {
    const single = {
      id: 's1', moduleId: 1, topic: 't', kind: 'single' as const, points: 1, stem: 'q',
      options: ['A', 'B', 'C', 'D'], correctIndices: [2], explain: '', source: '',
    };
    expect(gradeAutoItem(single, 2)).toEqual({ earned: 1, max: 1, correct: true });
    expect(gradeAutoItem(single, 0)).toEqual({ earned: 0, max: 1, correct: false });
    expect(gradeAutoItem(single, undefined)).toEqual({ earned: 0, max: 1, correct: false });

    const judge = {
      id: 'j1', moduleId: 1, topic: 't', kind: 'judge' as const, points: 1, stem: 'q',
      options: ['正确', '错误'], correctIndices: [1], explain: '', source: '',
    };
    expect(gradeAutoItem(judge, 1)).toEqual({ earned: 1, max: 1, correct: true });
    expect(gradeAutoItem(judge, 0)).toEqual({ earned: 0, max: 1, correct: false });
  });

  it('多选：完全匹配得分；漏选、错选、多选、空数组、null 一律 0 分', () => {
    const multi = {
      id: 'm1', moduleId: 1, topic: 't', kind: 'multi' as const, points: 2, stem: 'q',
      options: ['A', 'B', 'C', 'D'], correctIndices: [0, 1], explain: '', source: '',
    };
    expect(gradeAutoItem(multi, [0, 1])).toEqual({ earned: 2, max: 2, correct: true });
    expect(gradeAutoItem(multi, [1, 0])).toEqual({ earned: 2, max: 2, correct: true });
    expect(gradeAutoItem(multi, [0])).toEqual({ earned: 0, max: 2, correct: false });
    expect(gradeAutoItem(multi, [0, 1, 2])).toEqual({ earned: 0, max: 2, correct: false });
    expect(gradeAutoItem(multi, [2, 3])).toEqual({ earned: 0, max: 2, correct: false });
    expect(gradeAutoItem(multi, [])).toEqual({ earned: 0, max: 2, correct: false });
    expect(gradeAutoItem(multi, null)).toEqual({ earned: 0, max: 2, correct: false });
  });

  it('concept/essay 不在自动判分层给分', () => {
    const concept = {
      id: 'c1', moduleId: 1, topic: 't', kind: 'concept' as const, points: 5, stem: 'q', explain: '', source: '',
    };
    expect(gradeAutoItem(concept, '文本答案')).toEqual({ earned: 0, max: 5, correct: false });
  });
});

describe('填空归一与数值等价', () => {
  it('大小写、全半角、空格、中英文标点差异判对', () => {
    expect(gradeFillAnswer('tcp/ip', ['TCP/IP'])).toBe(true);
    expect(gradeFillAnswer('ｔｃｐ', ['TCP'])).toBe(true);
    expect(gradeFillAnswer(' T C P / I P ', ['TCP/IP'])).toBe(true);
    expect(gradeFillAnswer('O S I，', ['OSI'])).toBe(true);
    expect(gradeFillAnswer('数据库（DB）', ['数据库(DB)'])).toBe(true);
  });

  it('数值等价：62 / 62.0 / 2^6-2 均可匹配 62', () => {
    expect(gradeFillAnswer('62', ['62'])).toBe(true);
    expect(gradeFillAnswer('62.0', ['62'])).toBe(true);
    expect(gradeFillAnswer('2^6-2', ['62'])).toBe(true);
    expect(gradeFillAnswer('-62', ['-62'])).toBe(true);
    expect(gradeFillAnswer('100%', ['1'])).toBe(true);
  });

  it('非答案字符串、非法表达式判错；解析器不执行任意代码', () => {
    expect(gradeFillAnswer('HTTP', ['TCP/IP'])).toBe(false);
    expect(gradeFillAnswer('alert(1)', ['1'])).toBe(false);
    expect(gradeFillAnswer('62abc', ['62'])).toBe(false);
    expect(gradeFillAnswer(null, ['62'])).toBe(false);
    expect(gradeFillAnswer(undefined, ['62'])).toBe(false);
    expect(gradeFillAnswer({ v: 1 }, ['62'])).toBe(false);
    expect(gradeFillAnswer('   ', ['62'])).toBe(false);
  });

  it('normalizeFillAnswer 去除空白与常见标点，保留运算符', () => {
    expect(normalizeFillAnswer(' T C P ')).toBe('tcp');
    expect(normalizeFillAnswer('2^6-2')).toBe('2^6-2');
    expect(normalizeFillAnswer('a，b。c')).toBe('abc');
  });
});

describe('isAnswered', () => {
  it('按题型判断是否已作答', () => {
    const single = { id: 's', moduleId: 1, topic: '', kind: 'single' as const, points: 1, stem: '', explain: '', source: '' };
    expect(isAnswered(single, 3)).toBe(true);
    expect(isAnswered(single, null)).toBe(false);
    const multi = { id: 'm', moduleId: 1, topic: '', kind: 'multi' as const, points: 2, stem: '', explain: '', source: '' };
    expect(isAnswered(multi, [0, 1])).toBe(true);
    expect(isAnswered(multi, [])).toBe(false);
    const fill = { id: 'f', moduleId: 1, topic: '', kind: 'fill' as const, points: 1, stem: '', explain: '', source: '' };
    expect(isAnswered(fill, ' 文本 ')).toBe(true);
    expect(isAnswered(fill, '')).toBe(false);
  });
});

describe('整卷判分与汇总', () => {
  it('scoreMockPaper 只统计自动题，wrongIds 收集未满分题', () => {
    const snap = createMockPaperFromPool('network', buildPool(), essays(), { rng: seededRng(21), now: FIXED_NOW });
    const answers: MockAnswersMap = {};
    for (const item of snap.items) {
      if (item.kind === 'single' || item.kind === 'judge') answers[item.id] = item.correctIndices?.[0] ?? 0;
      else if (item.kind === 'multi') answers[item.id] = item.correctIndices ?? [0];
      else if (item.kind === 'fill') answers[item.id] = item.acceptedAnswers?.[0] ?? '';
    }
    const result = scoreMockPaper(snap, answers);
    expect(result.autoScore).toBe(result.autoMax);
    expect(result.autoCorrect).toBe(result.autoTotal);
    expect(result.wrongIds).toHaveLength(0);

    const blank = scoreMockPaper(snap, {});
    expect(blank.autoScore).toBe(0);
    expect(blank.wrongIds).toHaveLength(blank.autoTotal);
    expect(blank.autoScore).toBeGreaterThanOrEqual(0);
    expect(blank.autoScore).toBeLessThanOrEqual(snap.autoMax);
  });

  it('paperSectionSummaries 按蓝图顺序分组并精确求和', () => {
    const snap = createMockPaperFromPool('network', buildPool(), essays(), { rng: seededRng(22), now: FIXED_NOW });
    const summaries = paperSectionSummaries(snap);
    expect(summaries.map((s) => s.kind)).toEqual(['single', 'multi', 'judge', 'fill', 'concept', 'essay']);
    expect(summaries.find((s) => s.kind === 'single')?.totalPoints).toBe(10);
    expect(summaries.find((s) => s.kind === 'multi')?.totalPoints).toBe(20);
    expect(summaries.find((s) => s.kind === 'essay')?.totalPoints).toBe(40);
  });
});

describe('错题本更新与清洗', () => {
  it('applyMockWrongResults 不可变：答错累计、streak 归零；连续答对 2 次移出', () => {
    let map = applyMockWrongResults({}, [{ poolId: 'q1', correct: false }], 100);
    expect(map.q1).toEqual({ poolId: 'q1', count: 1, streak: 0, last: 100 });
    map = applyMockWrongResults(map, [{ poolId: 'q1', correct: false }], 200);
    expect(map.q1).toEqual({ poolId: 'q1', count: 2, streak: 0, last: 200 });
    map = applyMockWrongResults(map, [{ poolId: 'q1', correct: true }], 300);
    expect(map.q1.streak).toBe(1);
    map = applyMockWrongResults(map, [{ poolId: 'q1', correct: true }], 400);
    expect(map.q1).toBeUndefined();
  });

  it('normalizeMockWrongMap 剔除非法项与 streak≥2，数值取整，幂等', () => {
    const raw = {
      a: { count: 3, streak: 0, last: 100 },
      b: { count: 1, streak: 2, last: 200 },
      c: 'bad',
      d: { count: -1, streak: 0, last: 1 },
      e: { count: 1.6, streak: 0.4, last: 300.9 },
    };
    const cleaned = normalizeMockWrongMap(raw);
    expect(Object.keys(cleaned)).toEqual(['a', 'e']);
    expect(cleaned.e).toEqual({ poolId: 'e', count: 1, streak: 0, last: 300 });
    expect(normalizeMockWrongMap(cleaned)).toEqual(cleaned);
  });
});

describe('快照安全清洗', () => {
  it('正常快照清洗后保留关键字段，且幂等', () => {
    const snap = createMockPaperFromPool('network', buildPool(), essays(), { rng: seededRng(31), now: FIXED_NOW });
    const cleaned = normalizeMockPaperSnapshot(snap);
    expect(cleaned).not.toBeNull();
    expect(cleaned!.items).toHaveLength(44);
    expect(cleaned!.autoMax).toBe(50);
    expect(cleaned!.manualMax).toBe(50);
    expect(normalizeMockPaperSnapshot(cleaned)).toEqual(cleaned);
  });

  it('残缺 / 越界 / 垃圾数据返回 null', () => {
    expect(normalizeMockPaperSnapshot(null)).toBeNull();
    expect(normalizeMockPaperSnapshot('x')).toBeNull();
    expect(normalizeMockPaperSnapshot({ schema: 1 })).toBeNull();

    const snap = createMockPaperFromPool('network', buildPool(), essays(), { rng: seededRng(32), now: FIXED_NOW });
    const badIndex = normalizeMockPaperSnapshot({
      ...snap,
      items: snap.items.map((it, i) => (i === 0 ? { ...it, correctIndices: [99] } : it)),
    });
    expect(badIndex).toBeNull();

    const tooMany = normalizeMockPaperSnapshot({ ...snap, items: Array.from({ length: 81 }, () => snap.items[0]) });
    expect(tooMany).toBeNull();

    const badKind = normalizeMockPaperSnapshot({
      ...snap,
      items: snap.items.map((it, i) => (i === 0 ? { ...it, kind: 'unknown' } : it)),
    });
    expect(badKind).toBeNull();
  });
});

describe('题库查找', () => {
  it('findMockPoolItem 在注册表中查找（真实池接入后可用）', () => {
    const pool = buildPool();
    const hit = findMockPoolItem(pool[0].id);
    // 合成池不在注册表中；真实池接入后该断言会命中对应真实题。
    expect(hit === undefined || hit.id === pool[0].id).toBe(true);
  });
});
