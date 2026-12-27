/**
 * 三科专业课限时模考抽题 / 判分纯函数层。
 * 只依赖纯数据模块：mock-types、三科题库池、综合应用题题库；
 * 严禁 import study.ts / subjects.ts（避免循环依赖）。
 */
import {
  MOCK_BLUEPRINT,
  type MockAnswerValue,
  type MockAnswersMap,
  type MockItemKind,
  type MockPaperId,
  type MockPaperItem,
  type MockPaperSnapshot,
  type MockPoolItem,
  type MockSubjectId,
  type MockQuestionKind,
  type MockWrongMap,
} from './mock-types';
import { MOCK_ESSAY_QUESTIONS, type MockEssayQuestion } from './mock-essay';
import * as networkPoolModule from './mock-pool-network';
import * as dsPoolModule from './mock-pool-ds';
import * as dbPoolModule from './mock-pool-db';

function pickPool(mod: unknown, name: string): MockPoolItem[] {
  const value = (mod as Record<string, unknown> | null)?.[name];
  return Array.isArray(value) ? (value as MockPoolItem[]) : [];
}
function pickEssays(mod: unknown, name: string): MockEssayQuestion[] {
  const value = (mod as Record<string, unknown> | null)?.[name];
  return Array.isArray(value) ? (value as MockEssayQuestion[]) : [];
}

const NETWORK_MOCK_POOL = pickPool(networkPoolModule, 'NETWORK_MOCK_POOL');
const DS_MOCK_POOL = pickPool(dsPoolModule, 'DS_MOCK_POOL');
const DB_MOCK_POOL = pickPool(dbPoolModule, 'DB_MOCK_POOL');
const NETWORK_EXTRA_MOCK_ESSAYS = pickEssays(networkPoolModule, 'NETWORK_EXTRA_MOCK_ESSAYS');
const DS_EXTRA_MOCK_ESSAYS = pickEssays(dsPoolModule, 'DS_EXTRA_MOCK_ESSAYS');
const DB_EXTRA_MOCK_ESSAYS = pickEssays(dbPoolModule, 'DB_EXTRA_MOCK_ESSAYS');

const AUTO_KINDS: ReadonlySet<MockItemKind> = new Set(['single', 'multi', 'judge', 'fill']);
const MANUAL_KINDS: ReadonlySet<MockItemKind> = new Set(['concept', 'essay']);
const ALL_KINDS: MockItemKind[] = ['single', 'multi', 'judge', 'fill', 'concept', 'essay'];

const SUBJECT_TO_PAPER: Record<MockSubjectId, MockPaperId> = {
  network: 'network-mock',
  ds: 'ds-mock',
  db: 'db-mock',
};

/** 题库注册表：三科客观题/概念题池。 */
export const MOCK_POOLS: Record<MockSubjectId, MockPoolItem[]> = {
  network: NETWORK_MOCK_POOL,
  ds: DS_MOCK_POOL,
  db: DB_MOCK_POOL,
};

/** 综合应用题池：各科现有 3 题 + extra 3 题 = 6 题。 */
export const MOCK_ESSAY_POOLS: Record<MockSubjectId, MockEssayQuestion[]> = {
  network: [
    ...MOCK_ESSAY_QUESTIONS.filter((q) => q.subject === 'network'),
    ...NETWORK_EXTRA_MOCK_ESSAYS,
  ],
  ds: [
    ...MOCK_ESSAY_QUESTIONS.filter((q) => q.subject === 'ds'),
    ...DS_EXTRA_MOCK_ESSAYS,
  ],
  db: [
    ...MOCK_ESSAY_QUESTIONS.filter((q) => q.subject === 'db'),
    ...DB_EXTRA_MOCK_ESSAYS,
  ],
};

// ---------------------------------------------------------------------------
// 随机与工具
// ---------------------------------------------------------------------------

function defaultRng(): number {
  return Math.random();
}

/** Fisher-Yates 原地打乱。 */
function shuffleArray<T>(list: T[], rng: () => number): T[] {
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** 蓝图中某题型的默认单题分。 */
function blueprintPoints(kind: MockItemKind): number {
  const section = MOCK_BLUEPRINT.sections.find((s) => s.kind === kind);
  return section ? section.points : 1;
}

let paperCounter = 0;

function makePaperId(paperId: MockPaperId, now: number, rng: () => number): string {
  paperCounter += 1;
  const ts = Math.floor(now).toString(36);
  const suffix = Math.floor(rng() * 0x1000000).toString(36);
  return `mp-${paperId}-${ts}-${paperCounter.toString(36)}-${suffix}`;
}

// ---------------------------------------------------------------------------
// 池题 → 快照题转换
// ---------------------------------------------------------------------------

/** 打乱选项并把正确索引同步重映射到新下标。 */
function remapOptions(options: string[], correct: number[], rng: () => number) {
  const order = options.map((_, i) => i);
  shuffleArray(order, rng);
  const newOptions = order.map((old) => options[old]);
  const oldToNew = new Map<number, number>();
  order.forEach((old, newIdx) => oldToNew.set(old, newIdx));
  const newCorrect = correct.map((o) => oldToNew.get(o) ?? -1).filter((i) => i >= 0);
  newCorrect.sort((a, b) => a - b);
  return { newOptions, newCorrect };
}

/** 把池题转成快照题（错题重做也可按新随机选项顺序再练）。 */
export function poolItemToPaperItem(
  item: MockPoolItem,
  opts?: { rng?: () => number; points?: number },
): MockPaperItem {
  const rng = opts?.rng ?? defaultRng;
  const points = opts?.points ?? item.points ?? blueprintPoints(item.kind);
  const base: MockPaperItem = {
    id: item.id,
    moduleId: Number.isFinite(item.moduleId) ? item.moduleId : 0,
    topic: item.topic ?? '',
    kind: item.kind,
    points,
    stem: item.stem,
    explain: item.explain ?? '',
    source: item.source ?? '',
  };

  if (item.kind === 'single') {
    const correctRaw = typeof item.answer === 'number' ? item.answer : -1;
    const options = item.options ?? [];
    const { newOptions, newCorrect } = remapOptions(options, [correctRaw], rng);
    return { ...base, options: newOptions, correctIndices: newCorrect };
  }
  if (item.kind === 'multi') {
    const correctRaw = Array.isArray(item.answer) ? [...item.answer] : [];
    const options = item.options ?? [];
    const { newOptions, newCorrect } = remapOptions(options, correctRaw, rng);
    return { ...base, options: newOptions, correctIndices: newCorrect };
  }
  if (item.kind === 'judge') {
    const answer = item.answer === 1 ? 1 : 0;
    return { ...base, options: ['正确', '错误'], correctIndices: [answer] };
  }
  if (item.kind === 'fill') {
    return {
      ...base,
      acceptedAnswers: Array.isArray(item.acceptedAnswers) ? [...item.acceptedAnswers] : [],
    };
  }
  // concept
  return {
    ...base,
    referencePoints: Array.isArray(item.referencePoints) ? [...item.referencePoints] : undefined,
    referenceAnswer: item.referenceAnswer,
  };
}

/** 综合应用题题库题 → 快照题。 */
function essayToPaperItem(essay: MockEssayQuestion): MockPaperItem {
  return {
    id: essay.id,
    moduleId: 0,
    topic: essay.title,
    kind: 'essay',
    points: essay.points ?? 20,
    stem: essay.stem,
    title: essay.title,
    referenceAnswer: essay.referenceAnswer,
    subQuestions: [...(essay.subQuestions ?? [])],
    scoringPoints: (essay.scoringPoints ?? []).map((p) => ({ point: p.point, score: p.score })),
    explain: essay.note,
    source: '自编综合应用题（非官方真题）',
    note: essay.note,
  };
}

// ---------------------------------------------------------------------------
// 模块均衡抽题
// ---------------------------------------------------------------------------

function pickBalanced(
  candidates: MockPoolItem[],
  pickedIds: Set<string>,
  pickedCounts: Map<number, number>,
  rng: () => number,
): MockPoolItem | null {
  const available = candidates.filter((i) => !pickedIds.has(i.id) && !pickedIds.has(i.stem));
  if (available.length === 0) return null;
  const groups = new Map<number, MockPoolItem[]>();
  for (const item of available) {
    const list = groups.get(item.moduleId) ?? [];
    list.push(item);
    groups.set(item.moduleId, list);
  }
  const modules = [...groups.keys()];
  const minCount = Math.min(...modules.map((m) => pickedCounts.get(m) ?? 0));
  let tied = modules.filter((m) => (pickedCounts.get(m) ?? 0) === minCount);
  if (tied.length === 0) tied = modules;
  shuffleArray(tied, rng);
  const module = tied[0];
  const bag = groups.get(module)!;
  const idx = Math.floor(rng() * bag.length);
  return bag[idx];
}

interface DrawSectionOpts {
  excludeIds: ReadonlySet<string>;
  pickedIds: Set<string>;
  pickedCounts: Map<number, number>;
  rng: () => number;
}

function drawSection(
  kind: MockQuestionKind,
  count: number,
  pool: MockPoolItem[],
  opts: DrawSectionOpts,
): MockPaperItem[] {
  const { excludeIds, pickedIds, pickedCounts, rng } = opts;
  const candidates = pool.filter((i) => i.kind === kind);
  const preferred = candidates.filter((i) => !excludeIds.has(i.id));
  const reserved = candidates.filter((i) => excludeIds.has(i.id));
  const items: MockPaperItem[] = [];

  for (let n = 0; n < count; n += 1) {
    const hasPreferred = preferred.some((i) => !pickedIds.has(i.id));
    const bag = hasPreferred ? preferred : reserved;
    const picked = pickBalanced(bag, pickedIds, pickedCounts, rng);
    if (!picked) break;
    pickedIds.add(picked.id);
    pickedCounts.set(picked.moduleId, (pickedCounts.get(picked.moduleId) ?? 0) + 1);
    items.push(poolItemToPaperItem(picked, { rng }));
  }
  return items;
}

// ---------------------------------------------------------------------------
// 工厂与抽题入口
// ---------------------------------------------------------------------------

/** 由给定池构造一张完整模考快照（纯工厂，确定性 rng + 固定 now 时除 id 外可复现）。 */
export function createMockPaperFromPool(
  subjectId: MockSubjectId,
  pool: MockPoolItem[],
  essays: MockEssayQuestion[],
  opts?: { excludeIds?: Iterable<string>; rng?: () => number; now?: number },
): MockPaperSnapshot {
  const rng = opts?.rng ?? defaultRng;
  const now = opts?.now ?? Date.now();
  const excludeIds = new Set<string>(opts?.excludeIds ?? []);
  const pickedIds = new Set<string>();
  const pickedCounts = new Map<number, number>();

  const items: MockPaperItem[] = [];
  for (const section of MOCK_BLUEPRINT.sections) {
    if (section.kind === 'essay') {
      // 综合应用题：优先排除上次已考 id；preferred 不足时再从 reserved 补足 2 题。
      const preferred = essays.filter((e) => !excludeIds.has(e.id));
      const reserved = essays.filter((e) => excludeIds.has(e.id));
      const want = section.count;
      const chosen: MockEssayQuestion[] = [];
      for (const bag of [preferred, reserved]) {
        for (const e of shuffleArray([...bag], rng)) {
          if (chosen.length >= want) break;
          if (!chosen.some((c) => c.id === e.id)) chosen.push(e);
        }
      }
      for (const essay of chosen) items.push(essayToPaperItem(essay));
    } else {
      items.push(...drawSection(section.kind, section.count, pool, { excludeIds, pickedIds, pickedCounts, rng }));
    }
  }

  const autoItems = items.filter((i) => AUTO_KINDS.has(i.kind));
  const manualItems = items.filter((i) => MANUAL_KINDS.has(i.kind));
  const autoMax = autoItems.reduce((s, i) => s + i.points, 0);
  const manualMax = manualItems.reduce((s, i) => s + i.points, 0);
  const paperId = SUBJECT_TO_PAPER[subjectId];

  const snapshot: MockPaperSnapshot = {
    schema: 1,
    id: makePaperId(paperId, now, rng),
    paperId,
    subjectId,
    createdAt: new Date(now).toISOString(),
    minutes: MOCK_BLUEPRINT.minutes,
    fullScore: MOCK_BLUEPRINT.fullScore,
    passScore: MOCK_BLUEPRINT.passScore,
    autoMax,
    autoReferenceScore: MOCK_BLUEPRINT.autoReferenceScore,
    manualMax,
    items,
  };
  return snapshot;
}

/** 用注册表中的对应池抽一张卷。 */
export function drawMockPaper(
  subjectId: MockSubjectId,
  opts?: { excludeIds?: Iterable<string>; rng?: () => number; now?: number },
): MockPaperSnapshot {
  return createMockPaperFromPool(
    subjectId,
    MOCK_POOLS[subjectId],
    MOCK_ESSAY_POOLS[subjectId],
    opts,
  );
}

// ---------------------------------------------------------------------------
// 判分
// ---------------------------------------------------------------------------

function arraysEqual(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
  return true;
}

/** 自动题判分：single/multi/judge/fill；concept/essay 不在此判分。 */
export function gradeAutoItem(
  item: MockPaperItem,
  answer: MockAnswerValue | undefined,
): { earned: number; max: number; correct: boolean } {
  const max = item.points;
  if (item.kind === 'single' || item.kind === 'judge') {
    if (typeof answer === 'number' && Number.isInteger(answer)) {
      const correct = item.correctIndices?.[0] === answer;
      return { earned: correct ? max : 0, max, correct };
    }
    return { earned: 0, max, correct: false };
  }
  if (item.kind === 'multi') {
    if (!Array.isArray(answer) || answer.length === 0) return { earned: 0, max, correct: false };
    const sorted = [...new Set(answer.filter((v) => typeof v === 'number' && Number.isInteger(v)))].sort((a, b) => a - b);
    const correct = arraysEqual(sorted, item.correctIndices ?? []);
    return { earned: correct ? max : 0, max, correct };
  }
  if (item.kind === 'fill') {
    const correct = gradeFillAnswer(answer, item.acceptedAnswers ?? []);
    return { earned: correct ? max : 0, max, correct };
  }
  // concept / essay：人工批改，自动题层不判分。
  return { earned: 0, max, correct: false };
}

// ---------------------------------------------------------------------------
// 填空归一与数值等价
// ---------------------------------------------------------------------------

// 注意：保留 . / ^ - + * % = 等运算符与小数点；括号与中英文逗号/分号/冒号统一去除。
const PUNCT_RE = /[，、。；：！？「」『』“”‘’《》【】·…—（）(),;:()]/g;

/** 填空答案归一：NFKC → 小写 → 去空白 → 去常见中英文标点（保留运算符与半角括号）。 */
export function normalizeFillAnswer(input: string): string {
  let s = String(input).normalize('NFKC').toLowerCase();
  s = s.replace(/\s+/g, '');
  s = s.replace(PUNCT_RE, '');
  return s;
}

/** 安全数值/算式解析器（递归下降）：只认数字、小数点、+ - * / ^、括号、0x 十六进制、百分号；其余字符放弃。 */
function parseNumericExpression(text: string): number | null {
  const src = text.trim();
  if (!src) return null;
  let i = 0;

  function peek(): string {
    return src[i];
  }
  function parseAdd(): number | null {
    let left = parseMul();
    if (left === null) return null;
    while (peek() === '+' || peek() === '-') {
      const op = src[i];
      i += 1;
      const right = parseMul();
      if (right === null) return null;
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }
  function parseMul(): number | null {
    let left = parsePow();
    if (left === null) return null;
    while (peek() === '*' || peek() === '/') {
      const op = src[i];
      i += 1;
      const right = parsePow();
      if (right === null) return null;
      if (op === '/') {
        if (right === 0) return null;
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }
  function parsePow(): number | null {
    const base = parseUnary();
    if (base === null) return null;
    if (peek() === '^') {
      i += 1;
      const exp = parsePow();
      if (exp === null) return null;
      return Math.pow(base, exp);
    }
    return base;
  }
  function parseUnary(): number | null {
    if (peek() === '-') {
      i += 1;
      const v = parseUnary();
      return v === null ? null : -v;
    }
    if (peek() === '+') {
      i += 1;
      return parseUnary();
    }
    return parsePrimary();
  }
  function parsePrimary(): number | null {
    if (peek() === '(') {
      i += 1;
      const v = parseAdd();
      if (v === null) return null;
      if (peek() !== ')') return null;
      i += 1;
      return v;
    }
    // 十六进制
    if (src[i] === '0' && (src[i + 1] === 'x' || src[i + 1] === 'X')) {
      let j = i + 2;
      while (j < src.length && /[0-9a-fA-F]/.test(src[j])) j += 1;
      if (j === i + 2) return null;
      const hex = Number.parseInt(src.slice(i + 2, j), 16);
      i = j;
      return hex;
    }
    let j = i;
    while (j < src.length && /[0-9.]/.test(src[j])) j += 1;
    if (j === i) return null;
    const raw = src.slice(i, j);
    if (!/^\d*\.?\d+$/.test(raw)) return null;
    let value = Number(raw);
    i = j;
    if (peek() === '%') {
      i += 1;
      value = value / 100;
    }
    return value;
  }

  const value = parseAdd();
  if (value === null || !Number.isFinite(value) || i !== src.length) return null;
  return value;
}

/** 填空判分：归一字符串相等或数值/简单算式等价即判对。 */
export function gradeFillAnswer(input: unknown, acceptedAnswers: string[]): boolean {
  if (typeof input !== 'string') return false;
  const trimmed = input.trim();
  if (!trimmed) return false;
  const normalizedInput = normalizeFillAnswer(trimmed);
  if (!normalizedInput) return false;

  for (const accepted of acceptedAnswers) {
    if (typeof accepted !== 'string') continue;
    if (normalizeFillAnswer(accepted) === normalizedInput) return true;
  }

  const inputNum = parseNumericExpression(trimmed);
  if (inputNum === null) return false;
  for (const accepted of acceptedAnswers) {
    if (typeof accepted !== 'string') continue;
    const acceptedNum = parseNumericExpression(accepted.trim());
    if (acceptedNum === null) continue;
    if (Number.isFinite(acceptedNum) && Math.abs(inputNum - acceptedNum) <= 1e-6) return true;
  }
  return false;
}

/** 是否已作答。 */
export function isAnswered(item: MockPaperItem, value: MockAnswerValue | undefined): boolean {
  if (item.kind === 'single' || item.kind === 'judge') {
    return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 15;
  }
  if (item.kind === 'multi') {
    return Array.isArray(value) && value.some((v) => typeof v === 'number' && Number.isInteger(v));
  }
  return typeof value === 'string' && value.trim().length > 0;
}

// ---------------------------------------------------------------------------
// 整卷判分与汇总
// ---------------------------------------------------------------------------

export type MockItemScore = { earned: number; max: number; correct: boolean };

export function scoreMockPaper(
  snapshot: MockPaperSnapshot,
  answers: MockAnswersMap,
): {
  autoScore: number;
  autoMax: number;
  autoCorrect: number;
  autoTotal: number;
  byItem: Record<string, MockItemScore>;
  wrongIds: string[];
} {
  const byItem: Record<string, MockItemScore> = {};
  const wrongIds: string[] = [];
  let autoScore = 0;
  let autoCorrect = 0;
  let autoTotal = 0;

  for (const item of snapshot.items) {
    if (!AUTO_KINDS.has(item.kind)) continue;
    const result = gradeAutoItem(item, answers[item.id]);
    byItem[item.id] = result;
    autoTotal += 1;
    autoScore += result.earned;
    if (result.correct) autoCorrect += 1;
    else wrongIds.push(item.id);
  }

  return {
    autoScore,
    autoMax: snapshot.autoMax,
    autoCorrect,
    autoTotal,
    byItem,
    wrongIds,
  };
}

/** 按蓝图 6 类顺序返回快照中实际存在的分组汇总。 */
export function paperSectionSummaries(
  snapshot: MockPaperSnapshot,
): Array<{ kind: MockItemKind; label: string; rule: string; count: number; pointsEach: number; totalPoints: number }> {
  return MOCK_BLUEPRINT.sections
    .map((section) => {
      const items = snapshot.items.filter((i) => i.kind === section.kind);
      const totalPoints = items.reduce((s, i) => s + i.points, 0);
      const pointsEach = items.length > 0 ? totalPoints / items.length : section.points;
      return {
        kind: section.kind,
        label: section.label,
        rule: section.rule,
        count: items.length,
        pointsEach,
        totalPoints,
      };
    })
    .filter((s) => s.count > 0);
}

// ---------------------------------------------------------------------------
// 题库查找
// ---------------------------------------------------------------------------

/** 在三科池中按 id 查找池题。 */
export function findMockPoolItem(id: string): MockPoolItem | undefined {
  for (const subject of Object.keys(MOCK_POOLS) as MockSubjectId[]) {
    const hit = MOCK_POOLS[subject].find((i) => i.id === id);
    if (hit) return hit;
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// 模考错题本
// ---------------------------------------------------------------------------

/** 不可变更新错题本：答对 streak+1，streak≥2 移除；答错计数+1、streak 归零。 */
export function applyMockWrongResults(
  prev: MockWrongMap,
  entries: Array<{ poolId: string; correct: boolean }>,
  now?: number,
): MockWrongMap {
  const result: MockWrongMap = { ...prev };
  const ts = now ?? Date.now();
  for (const entry of entries) {
    const { poolId, correct } = entry;
    if (typeof poolId !== 'string' || !poolId) continue;
    const existing = result[poolId];
    if (correct) {
      const streak = (existing?.streak ?? 0) + 1;
      if (streak >= 2) {
        delete result[poolId];
      } else {
        result[poolId] = {
          poolId,
          count: existing?.count ?? 0,
          streak,
          last: existing?.last ?? ts,
        };
      }
    } else {
      result[poolId] = {
        poolId,
        count: (existing?.count ?? 0) + 1,
        streak: 0,
        last: ts,
      };
    }
  }
  return result;
}

/** 清洗本地持久化的错题本：剔除非法项、数值取整、streak≥2 视为已掌握剔除；幂等。 */
export function normalizeMockWrongMap(raw: unknown): MockWrongMap {
  if (typeof raw !== 'object' || raw === null) return {};
  const result: MockWrongMap = {};
  for (const [key, entry] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof key !== 'string' || !key) continue;
    if (typeof entry !== 'object' || entry === null) continue;
    const e = entry as Record<string, unknown>;
    const count = Math.floor(Number(e.count));
    const streak = Math.floor(Number(e.streak));
    const last = Math.floor(Number(e.last));
    if (!Number.isFinite(count) || count < 0) continue;
    if (!Number.isFinite(streak) || streak < 0) continue;
    if (!Number.isFinite(last) || last < 0) continue;
    if (streak >= 2) continue;
    result[key] = { poolId: key, count, streak, last };
  }
  return result;
}

// ---------------------------------------------------------------------------
// 快照安全清洗
// ---------------------------------------------------------------------------

const VALID_KINDS = new Set<MockItemKind>(ALL_KINDS);

function cleanStringArray(value: unknown): string[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) return undefined;
  const out: string[] = [];
  for (const v of value) {
    if (typeof v !== 'string') return undefined;
    if (v.length > 2000) return undefined;
    out.push(v);
  }
  return out;
}

function cleanScoringPoints(value: unknown): MockPaperItem['scoringPoints'] {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) return undefined;
  const out: { point: string; score: number }[] = [];
  for (const v of value) {
    if (typeof v !== 'object' || v === null) return undefined;
    const obj = v as Record<string, unknown>;
    if (typeof obj.point !== 'string' || !Number.isFinite(Number(obj.score)) || Number(obj.score) < 0) return undefined;
    out.push({ point: obj.point, score: Number(obj.score) });
  }
  return out;
}

/** 清洗本地/后端 JSON 快照；损坏或无法恢复返回 null；幂等。 */
export function normalizeMockPaperSnapshot(raw: unknown): MockPaperSnapshot | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (r.schema !== 1) return null;

  const id = r.id;
  const paperId = r.paperId;
  const subjectId = r.subjectId;
  if (typeof id !== 'string' || !id || id.length > 120) return null;
  if (paperId !== 'network-mock' && paperId !== 'ds-mock' && paperId !== 'db-mock') return null;
  if (subjectId !== 'network' && subjectId !== 'ds' && subjectId !== 'db') return null;
  if (typeof r.createdAt !== 'string' || !r.createdAt) return null;

  if (!Array.isArray(r.items) || r.items.length === 0 || r.items.length > 80) return null;

  const items: MockPaperItem[] = [];
  for (const rawItem of r.items) {
    if (typeof rawItem !== 'object' || rawItem === null) return null;
    const it = rawItem as Record<string, unknown>;
    if (typeof it.id !== 'string' || !it.id || it.id.length > 120) return null;
    if (typeof it.kind !== 'string' || !VALID_KINDS.has(it.kind as MockItemKind)) return null;
    if (typeof it.stem !== 'string' || !it.stem || it.stem.length > 10000) return null;
    const points = Number(it.points);
    if (!Number.isFinite(points) || points < 0) return null;

    let options: string[] | undefined;
    let correctIndices: number[] | undefined;
    if (it.options !== undefined) {
      options = cleanStringArray(it.options);
      if (!options || options.length > 12) return null;
    }
    if (it.correctIndices !== undefined) {
      if (!Array.isArray(it.correctIndices)) return null;
      correctIndices = (it.correctIndices as unknown[]).map((v) => Number(v));
      if (correctIndices.some((v) => !Number.isInteger(v) || v < 0)) return null;
      if (!options) return null;
      if (correctIndices.some((v) => v >= options.length)) return null;
      const unique = new Set(correctIndices);
      if (unique.size !== correctIndices.length) return null;
      correctIndices.sort((a, b) => a - b);
    }

    const acceptedAnswers = cleanStringArray(it.acceptedAnswers);
    const referencePoints = cleanStringArray(it.referencePoints);
    const referenceAnswer = typeof it.referenceAnswer === 'string' ? it.referenceAnswer : undefined;
    const subQuestions = cleanStringArray(it.subQuestions);
    const scoringPoints = cleanScoringPoints(it.scoringPoints);

    const cleaned: MockPaperItem = {
      id: it.id,
      moduleId: Number.isInteger(Number(it.moduleId)) ? Number(it.moduleId) : 0,
      topic: typeof it.topic === 'string' ? it.topic : '',
      kind: it.kind as MockItemKind,
      points,
      stem: it.stem,
      title: typeof it.title === 'string' ? it.title : undefined,
      explain: typeof it.explain === 'string' ? it.explain : '',
      source: typeof it.source === 'string' ? it.source : '',
      note: typeof it.note === 'string' ? it.note : undefined,
    };
    if (options) cleaned.options = options;
    if (correctIndices) cleaned.correctIndices = correctIndices;
    if (acceptedAnswers) cleaned.acceptedAnswers = acceptedAnswers;
    if (referencePoints) cleaned.referencePoints = referencePoints;
    if (referenceAnswer !== undefined) cleaned.referenceAnswer = referenceAnswer;
    if (subQuestions) cleaned.subQuestions = subQuestions;
    if (scoringPoints) cleaned.scoringPoints = scoringPoints;
    items.push(cleaned);
  }

  const autoItems = items.filter((i) => AUTO_KINDS.has(i.kind));
  const manualItems = items.filter((i) => MANUAL_KINDS.has(i.kind));
  const autoMax = autoItems.reduce((s, i) => s + i.points, 0);
  const manualMax = manualItems.reduce((s, i) => s + i.points, 0);

  const snapshot: MockPaperSnapshot = {
    schema: 1,
    id,
    paperId,
    subjectId,
    createdAt: r.createdAt,
    minutes: MOCK_BLUEPRINT.minutes,
    fullScore: MOCK_BLUEPRINT.fullScore,
    passScore: MOCK_BLUEPRINT.passScore,
    autoMax,
    autoReferenceScore: MOCK_BLUEPRINT.autoReferenceScore,
    manualMax,
    items,
  };
  return snapshot;
}
