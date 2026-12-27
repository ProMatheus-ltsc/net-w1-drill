import { describe, expect, it } from 'vitest';
import { expectedManualItems, buildMockGradingResult } from './mock-grading.mjs';

function legacyRow(paperId = 'network-mock', objective = { score: 24, maxScore: 40, correct: 12, total: 40 }) {
  return {
    paperId,
    objectiveJson: JSON.stringify(objective),
    paperSnapshotJson: null,
    essayAnswersJson: '{}',
  };
}

function snapshotRow({ conceptPoints = 5, essayPoints = 20, objective = { score: 30, maxScore: 50, correct: 24, total: 40 } } = {}) {
  const snapshot = {
    schema: 1,
    id: 'mp-network-mock-abc',
    paperId: 'network-mock',
    subjectId: 'network',
    createdAt: new Date().toISOString(),
    minutes: 60,
    fullScore: 100,
    passScore: 80,
    autoMax: 50,
    autoReferenceScore: 30,
    manualMax: conceptPoints + essayPoints,
    items: [
      {
        id: 'net-mp-0001',
        moduleId: 1,
        topic: 'OSI 层次',
        kind: 'concept',
        points: conceptPoints,
        stem: '简述 OSI 七层模型。',
        referencePoints: ['物理层', '数据链路层', '网络层'],
        referenceAnswer: '参考表述……',
        explain: '',
        source: 'mock-pool',
      },
      {
        id: 'net-essay-4',
        moduleId: 0,
        topic: '综合应用',
        kind: 'essay',
        points: essayPoints,
        stem: '<p>综合题题干</p>',
        title: '子网划分综合题',
        referenceAnswer: '<p>参考答案</p>',
        subQuestions: ['（1）…'],
        scoringPoints: [{ point: '要点 A', score: 10 }, { point: '要点 B', score: 10 }],
        explain: '',
        source: 'mock-essay',
      },
    ],
  };
  return {
    paperId: 'network-mock',
    objectiveJson: JSON.stringify(objective),
    paperSnapshotJson: JSON.stringify(snapshot),
    essayAnswersJson: '{}',
  };
}

describe('expectedManualItems', () => {
  it('legacy 无快照记录回退到 3 道综合题，每题 20、合计 60', () => {
    const items = expectedManualItems(legacyRow());
    expect(items.map((i) => i.id)).toEqual(['net-essay-1', 'net-essay-2', 'net-essay-3']);
    expect(items.every((i) => i.max === 20)).toBe(true);
    expect(items.reduce((s, i) => s + i.max, 0)).toBe(60);
    expect(items[0].referenceAnswer).toBeUndefined();
  });

  it('新快照行取 concept + essay，保留满分、题干、参考要点与评分点', () => {
    const items = expectedManualItems(snapshotRow());
    expect(items.map((i) => i.id)).toEqual(['net-mp-0001', 'net-essay-4']);
    expect(items.reduce((s, i) => s + i.max, 0)).toBe(25);
    expect(items[0].referencePoints).toEqual(['物理层', '数据链路层', '网络层']);
    expect(items[1].scoringPoints).toHaveLength(2);
    expect(items[1].referenceAnswer).toBe('<p>参考答案</p>');
  });
});

describe('buildMockGradingResult', () => {
  it('legacy 行：essayMax=60，objectiveMax 沿用旧 40，total=客观分+人工分', () => {
    const row = legacyRow('network-mock', { score: 24, maxScore: 40, correct: 12, total: 40 });
    const g = {
      essayMax: 60,
      essayScore: 42,
      summary: '整体尚可',
      items: [
        { questionId: 'net-essay-1', score: 15, max: 20, comment: '要点基本齐全' },
        { questionId: 'net-essay-2', score: 14, max: 20, comment: '部分缺失' },
        { questionId: 'net-essay-3', score: 13, max: 20, comment: '步骤不全' },
      ],
    };
    const result = buildMockGradingResult(g, row);
    expect(result.essayScore).toBe(42);
    expect(result.essayMax).toBe(60);
    expect(result.subjectiveScore).toBe(42);
    expect(result.subjectiveMax).toBe(60);
    expect(result.objectiveScore).toBe(24);
    expect(result.objectiveMax).toBe(40);
    expect(result.total).toBe(66);
    expect(result.fullScore).toBe(100);
    expect(result.pass).toBe(80);
  });

  it('新快照行：objectiveMax 用实际 50 而非硬编码 40，人工满分 25', () => {
    const row = snapshotRow();
    const g = {
      essayMax: 25,
      essayScore: 18,
      summary: '概念要点到位，综合题失分',
      items: [
        { questionId: 'net-mp-0001', score: 5, max: 5, comment: '要点齐全' },
        { questionId: 'net-essay-4', score: 13, max: 20, comment: '计算部分有误' },
      ],
    };
    const result = buildMockGradingResult(g, row);
    expect(result.objectiveMax).toBe(50);
    expect(result.objectiveScore).toBe(30);
    expect(result.essayMax).toBe(25);
    expect(result.total).toBe(48);
  });

  it('essayMax 与快照人工满分不一致时抛错', () => {
    const row = snapshotRow();
    const g = {
      essayMax: 60,
      essayScore: 18,
      summary: 'x',
      items: [
        { questionId: 'net-mp-0001', score: 5, max: 5, comment: 'a' },
        { questionId: 'net-essay-4', score: 13, max: 20, comment: 'b' },
      ],
    };
    expect(() => buildMockGradingResult(g, row)).toThrow(/essayMax/);
  });

  it('漏题或多余题时抛错', () => {
    const row = snapshotRow();
    const base = { essayMax: 25, summary: 'x' };
    const missing = {
      ...base,
      essayScore: 13,
      items: [{ questionId: 'net-essay-4', score: 13, max: 20, comment: 'b' }],
    };
    expect(() => buildMockGradingResult(missing, row)).toThrow(/覆盖/);
    const extra = {
      ...base,
      essayScore: 18,
      items: [
        { questionId: 'net-mp-0001', score: 5, max: 5, comment: 'a' },
        { questionId: 'net-essay-4', score: 13, max: 20, comment: 'b' },
        { questionId: 'net-essay-9', score: 0, max: 20, comment: 'c' },
      ],
    };
    expect(() => buildMockGradingResult(extra, row)).toThrow(/覆盖/);
  });

  it('单题超分或负分抛错', () => {
    const row = snapshotRow();
    const over = {
      essayMax: 25,
      essayScore: 25,
      summary: 'x',
      items: [
        { questionId: 'net-mp-0001', score: 5, max: 5, comment: 'a' },
        { questionId: 'net-essay-4', score: 25, max: 20, comment: 'b' },
      ],
    };
    expect(() => buildMockGradingResult(over, row)).toThrow(/0—20/);
    const negative = {
      essayMax: 25,
      essayScore: -2,
      summary: 'x',
      items: [
        { questionId: 'net-mp-0001', score: -2, max: 5, comment: 'a' },
        { questionId: 'net-essay-4', score: 20, max: 20, comment: 'b' },
      ],
    };
    expect(() => buildMockGradingResult(negative, row)).toThrow(/0—/);
  });

  it('essayScore 与逐项之和不一致时抛错', () => {
    const row = snapshotRow();
    const g = {
      essayMax: 25,
      essayScore: 20,
      summary: 'x',
      items: [
        { questionId: 'net-mp-0001', score: 5, max: 5, comment: 'a' },
        { questionId: 'net-essay-4', score: 13, max: 20, comment: 'b' },
      ],
    };
    expect(() => buildMockGradingResult(g, row)).toThrow(/不一致/);
  });
});
