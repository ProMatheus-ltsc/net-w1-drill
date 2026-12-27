import { describe, expect, it } from 'vitest';
import { SUBJECTS } from './subjects';
import { DB_MOCK_POOL, DB_EXTRA_MOCK_ESSAYS } from './mock-pool-db';

const MODULE_TITLES = new Map(SUBJECTS.db.modules.map((m) => [m.id, m.title]));
const norm = (s: string) => s.replace(/\s+/g, '');

const byKind = (kind: string) => DB_MOCK_POOL.filter((q) => q.kind === kind);

describe('数据库原理限时模考题库池 DB_MOCK_POOL', () => {
  it('池长度 ≥ 200，且 20 个模块全覆盖', () => {
    expect(DB_MOCK_POOL.length).toBeGreaterThanOrEqual(200);
    const moduleIds = new Set(DB_MOCK_POOL.map((q) => q.moduleId));
    for (let id = 1; id <= 20; id += 1) {
      expect(moduleIds.has(id), `缺少模块 ${id}`).toBe(true);
    }
    expect(moduleIds.size).toBe(20);
  });

  it('每个模块各题型满足下限：single≥3、multi≥2、judge≥2、fill≥2、concept≥1', () => {
    for (let id = 1; id <= 20; id += 1) {
      const mod = DB_MOCK_POOL.filter((q) => q.moduleId === id);
      const count = (kind: string) => mod.filter((q) => q.kind === kind).length;
      expect(count('single'), `模块 ${id} single`).toBeGreaterThanOrEqual(3);
      expect(count('multi'), `模块 ${id} multi`).toBeGreaterThanOrEqual(2);
      expect(count('judge'), `模块 ${id} judge`).toBeGreaterThanOrEqual(2);
      expect(count('fill'), `模块 ${id} fill`).toBeGreaterThanOrEqual(2);
      expect(count('concept'), `模块 ${id} concept`).toBeGreaterThanOrEqual(1);
    }
  });

  it('topic 逐字等于 SUBJECTS.db 对应模块 title', () => {
    for (const q of DB_MOCK_POOL) {
      expect(q.topic, `${q.id} topic`).toBe(MODULE_TITLES.get(q.moduleId));
    }
  });

  it('id 与 stem 无重复，subjectId 均为 db，explain/source 非空', () => {
    const ids = DB_MOCK_POOL.map((q) => q.id);
    const stems = DB_MOCK_POOL.map((q) => norm(q.stem));
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(stems).size).toBe(stems.length);
    for (const q of DB_MOCK_POOL) {
      expect(q.subjectId).toBe('db');
      expect(q.explain.length).toBeGreaterThan(0);
      expect(q.source.length).toBeGreaterThan(0);
      expect(/^db-mp-\d{4}$/.test(q.id), `${q.id} id 格式`).toBe(true);
    }
  });

  it('single：4 个互不相同选项，answer 为 0—3 合法下标，正确下标分布 ≤40%', () => {
    const singles = byKind('single');
    expect(singles.length).toBeGreaterThanOrEqual(60);
    const dist = [0, 0, 0, 0];
    for (const q of singles) {
      expect(q.options, `${q.id} options`).toHaveLength(4);
      expect(new Set(q.options).size, `${q.id} 选项重复`).toBe(4);
      expect(typeof q.answer).toBe('number');
      const ans = q.answer as number;
      expect(ans).toBeGreaterThanOrEqual(0);
      expect(ans).toBeLessThan(4);
      dist[ans] += 1;
    }
    const maxRatio = Math.max(...dist) / singles.length;
    expect(maxRatio).toBeLessThanOrEqual(0.4);
  });

  it('multi：恰好 4 个不同选项，answer 为升序、长度 2 或 3 的索引数组', () => {
    const multis = byKind('multi');
    expect(multis.length).toBeGreaterThanOrEqual(40);
    for (const q of multis) {
      expect(q.options, `${q.id} options`).toHaveLength(4);
      expect(new Set(q.options).size, `${q.id} 选项重复`).toBe(4);
      const ans = q.answer as number[];
      expect(Array.isArray(ans)).toBe(true);
      expect(ans.length).toBeGreaterThanOrEqual(2);
      expect(ans.length).toBeLessThanOrEqual(3);
      expect([...ans].sort((a, b) => a - b)).toEqual(ans);
      for (const idx of ans) {
        expect(idx).toBeGreaterThanOrEqual(0);
        expect(idx).toBeLessThan(4);
      }
    }
  });

  it('judge：answer 为 0/1，正误占比均衡（正确 35%—65%）', () => {
    const judges = byKind('judge');
    expect(judges.length).toBeGreaterThanOrEqual(40);
    let correct = 0;
    for (const q of judges) {
      expect(q.answer === 0 || q.answer === 1, `${q.id} judge answer`).toBe(true);
      if (q.answer === 0) correct += 1;
    }
    const ratio = correct / judges.length;
    expect(ratio).toBeGreaterThanOrEqual(0.35);
    expect(ratio).toBeLessThanOrEqual(0.65);
  });

  it('fill：acceptedAnswers 非空且至少 1 个等价写法', () => {
    const fills = byKind('fill');
    expect(fills.length).toBeGreaterThanOrEqual(40);
    for (const q of fills) {
      expect(Array.isArray(q.acceptedAnswers), `${q.id} acceptedAnswers`).toBe(true);
      expect(q.acceptedAnswers!.length).toBeGreaterThanOrEqual(1);
      expect(q.acceptedAnswers!.every((a) => a.length > 0)).toBe(true);
    }
  });

  it('concept：referencePoints 3—5 条且每条 ≤25 字，referenceAnswer 非空', () => {
    const concepts = byKind('concept');
    expect(concepts.length).toBeGreaterThanOrEqual(20);
    for (const q of concepts) {
      expect(q.referencePoints, `${q.id} referencePoints`).toBeDefined();
      expect(q.referencePoints!.length).toBeGreaterThanOrEqual(3);
      expect(q.referencePoints!.length).toBeLessThanOrEqual(5);
      for (const p of q.referencePoints!) {
        expect(p.length).toBeLessThanOrEqual(25);
      }
      expect(q.referenceAnswer!.length).toBeGreaterThan(0);
    }
  });
});

describe('数据库原理额外综合应用题 DB_EXTRA_MOCK_ESSAYS', () => {
  it('共 3 题，id/no/paperId/subject/points 正确', () => {
    expect(DB_EXTRA_MOCK_ESSAYS).toHaveLength(3);
    const expected = [
      { id: 'db-essay-4', no: 4 },
      { id: 'db-essay-5', no: 5 },
      { id: 'db-essay-6', no: 6 },
    ];
    DB_EXTRA_MOCK_ESSAYS.forEach((e, i) => {
      expect(e.id).toBe(expected[i].id);
      expect(e.no).toBe(expected[i].no);
      expect(e.paperId).toBe('db-mock');
      expect(e.subject).toBe('db');
      expect(e.points).toBe(20);
    });
  });

  it('scoringPoints 合计严格等于 20，subQuestions 3—4 项', () => {
    for (const e of DB_EXTRA_MOCK_ESSAYS) {
      const sum = e.scoringPoints.reduce((acc, s) => acc + s.score, 0);
      expect(sum, `${e.id} 评分点合计`).toBe(20);
      expect(e.scoringPoints.length).toBeGreaterThanOrEqual(3);
      expect(e.subQuestions.length).toBeGreaterThanOrEqual(3);
      expect(e.subQuestions.length).toBeLessThanOrEqual(4);
    }
  });

  it('stem 与 referenceAnswer 含 HTML 标签，note 为原创自编声明', () => {
    const htmlTag = /<[a-zA-Z/][^>]*>/;
    for (const e of DB_EXTRA_MOCK_ESSAYS) {
      expect(htmlTag.test(e.stem), `${e.id} stem HTML`).toBe(true);
      expect(htmlTag.test(e.referenceAnswer), `${e.id} referenceAnswer HTML`).toBe(true);
      expect(e.syllabusIds.length).toBeGreaterThan(0);
      expect(e.note).toContain('原创自编综合题（模考专用题库池）');
    }
  });
});
