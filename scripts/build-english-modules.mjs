#!/usr/bin/env node
/**
 * 学位英语「60 个单点知识点 + 三档单点小练」数据校验与生成。
 *
 * 输入（人工/并行编写的内容源稿）：
 *   src/data/english-bank/m1..m7.json          7 大方法模块知识卡（→ EN_METHOD_CARDS，方法总览用）
 *   src/data/english-bank/nodes/n01-05.json …  12 份 × 5 = 60 个单点节点（每节点：精炼单点卡 + 读后小练 1 题 + 基础/提升/挑战各 4 题）
 * 输出：
 *   src/data/english-modules.ts（只读生成物，勿手改；改 JSON 后重跑本脚本）
 *
 * 用法：
 *   node scripts/build-english-modules.mjs                      校验全部并生成
 *   node scripts/build-english-modules.mjs --check              只校验不写文件
 *   node scripts/build-english-modules.mjs --check-file <path>  只校验单份节点文件（写作者自检用）
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BANK_DIR = resolve(ROOT, 'src/data/english-bank');
const NODES_DIR = resolve(BANK_DIR, 'nodes');
const OUT_FILE = resolve(ROOT, 'src/data/english-modules.ts');
const ARGV = process.argv.slice(2);
const CHECK_ONLY = ARGV.includes('--check');
const CHECK_FILE_IDX = ARGV.indexOf('--check-file');
const CHECK_FILE = CHECK_FILE_IDX >= 0 ? ARGV[CHECK_FILE_IDX + 1] : null;

const TIERS = ['basic', 'improve', 'challenge'];
export const EN_TIER_SIZE = 4;
export const EN_TIER_PASS = 3; // 4 题答对 3 题过关（约 3/4）

export const ENGLISH_MODULE_SPEC = {
  1: { no: '01', title: '词汇辨析与词组搭配', preview: 'full', nodes: 8, kps: ['en-06', 'en-07', 'en-23', 'en-24'] },
  2: { no: '02', title: '语法基石：时态、语态与非谓语', preview: 'basic', nodes: 8, kps: ['en-08', 'en-09', 'en-10', 'en-22'] },
  3: { no: '03', title: '从句与特殊句式', preview: 'basic', nodes: 11, kps: ['en-11', 'en-12', 'en-13', 'en-14', 'en-15', 'en-16'] },
  4: { no: '04', title: '完形填空：语境与搭配', preview: 'basic', nodes: 6, kps: ['en-26', 'en-27'] },
  5: { no: '05', title: '阅读理解：定位、主旨、推断与词义', preview: 'basic', nodes: 9, kps: ['en-02', 'en-03', 'en-04', 'en-05'] },
  6: { no: '06', title: '翻译：英译汉与汉译英', preview: 'basic', nodes: 8, kps: ['en-17', 'en-18', 'en-28', 'en-29'] },
  7: { no: '07', title: '短文写作与考场策略', preview: 'basic', nodes: 10, kps: ['en-19', 'en-20', 'en-21', 'en-25'] },
};

export const SYLLABUS_NAMES = {
  'en-02': '阅读理解主旨题',
  'en-03': '阅读理解细节题',
  'en-04': '阅读理解推断题',
  'en-05': '阅读速度与长难句',
  'en-06': '词汇辨析',
  'en-07': '词组搭配',
  'en-08': '时态',
  'en-09': '语态',
  'en-10': '非谓语动词',
  'en-11': '定语从句',
  'en-12': '名词性从句',
  'en-13': '状语从句',
  'en-14': '虚拟语气',
  'en-15': '倒装与强调',
  'en-16': '主谓一致',
  'en-17': '英译汉词义选择',
  'en-18': '英译汉句法转换',
  'en-19': '短文写作结构',
  'en-20': '议论文写作',
  'en-21': '应用文写作',
  'en-22': '常见语法错误',
  'en-23': '词汇 4400 领会',
  'en-24': '词汇 2000 运用',
  'en-25': '考试时间分配',
  'en-26': '完形填空语境理解',
  'en-27': '完形填空词汇与搭配',
  'en-28': '汉译英句子翻译',
  'en-29': '汉译英表达准确性',
};

const SYLLABUS_MODULE = {};
for (const [id, spec] of Object.entries(ENGLISH_MODULE_SPEC)) {
  for (const kp of spec.kps) SYLLABUS_MODULE[kp] = Number(id);
}

export const SOURCE_LABELS = {
  mini: '本节点·读后小练（自编，非官方真题）',
  basic: '本节点·基础小练（自编，非官方真题）',
  improve: '本节点·提升小练（自编，非官方真题）',
  challenge: '本节点·挑战小练（自编，非官方真题）',
};

const ALLOWED_TAGS = new Set(['h3', 'p', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'b', 'em', 'code', 'div', 'details', 'summary', 'br', 'blockquote']);
const FORBIDDEN_CONTENT = [/<script/i, /<style/i, /<img/i, /<svg/i, /<iframe/i, /<a\b/i, /https?:\/\//i, /\son[a-z]+\s*=/i, /javascript:/i];

const errors = [];
const warnings = [];
const fail = (where, msg) => errors.push(`[${where}] ${msg}`);
const warn = (where, msg) => warnings.push(`[${where}] ${msg}`);

function chineseCount(text) {
  return (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
}
const pad2 = (n) => String(n).padStart(2, '0');

function checkHtmlSafety(where, html, allowedTags = ALLOWED_TAGS) {
  for (const re of FORBIDDEN_CONTENT) if (re.test(html)) fail(where, `html has forbidden pattern ${re}`);
  const tags = [...html.matchAll(/<\/?([a-zA-Z0-9]+)/g)].map((m) => m[1].toLowerCase());
  for (const t of tags) if (!allowedTags.has(t)) fail(where, `html uses tag <${t}>`);
  if (/(?<!非)官方真题/.test(html)) fail(where, 'claims official exam paper');
}

/** 单点知识卡：精炼、只讲一个点（一句话方法 + 正例 + 反例 + 判据/自问 + 错因 + 下一步） */
function checkNodeCard(node, who) {
  const content = node.content;
  if (typeof content !== 'string' || content.length < 100) return fail(who, 'content too short');
  const cn = chineseCount(content);
  if (cn < 100 || cn > 650) fail(who, `card Chinese length ${cn} outside hard range 100-650`);
  else if (cn < 130 || cn > 480) warn(who, `card Chinese length ${cn} outside recommended 130-480`);
  checkHtmlSafety(who, content);
  const NEED = [
    ['一句话', '一句话方法'],
    ['正例', '正例'],
    ['反例', '反例'],
    ['判据', '判据'],
    ['自问', '自问'],
    ['错因', '常见错因'],
    ['下一步', '下一步'],
    ['note-box', 'note-box 错因框'],
    ['details', 'details 想一想'],
  ];
  for (const [needle, label] of NEED) {
    if (!content.includes(needle)) fail(who, `card missing section: ${label} (${needle})`);
  }
  // 下一步必须指向下一个节点（第 60 个指向整卷模考/复盘）
  const nextPart = content.slice(content.lastIndexOf('下一步'));
  if (node.id < 60) {
    const next = node.id + 1;
    const re = new RegExp(`(?:第\\s*0?${next}(?!\\d)|节点\\s*0?${next}(?!\\d)|node\\s*0?${next}(?!\\d))`);
    if (!re.test(nextPart)) fail(who, `下一步 must point to next node ${next} (e.g. 第 ${next} 个节点)`);
  } else if (!/整卷|模考|复盘|复习/.test(nextPart)) {
    fail(who, 'node 60 下一步 must point to 整卷模考/复盘');
  }
}

function checkQuestion(node, q, tier, expectId) {
  const who = `node${pad2(node.id)} ${tier}`;
  if (!q || typeof q !== 'object') return fail(who, 'question is not an object');
  if (q.id !== expectId) fail(who, `id should be ${expectId} (got ${q?.id})`);
  if (q.topic !== node.title) fail(who, `topic should equal node title「${node.title}」`);
  if (typeof q.q !== 'string' || q.q.trim().length < 4) fail(who, 'empty q');
  if (!Array.isArray(q.options) || q.options.length !== 4) fail(who, 'needs 4 options');
  else {
    if (q.options.some((o) => typeof o !== 'string' || !o.trim())) fail(who, 'blank option');
    if (new Set(q.options.map((o) => String(o).trim())).size !== 4) fail(who, 'duplicate options');
    if (q.options.some((o) => /^[A-D][.、)]\s*/.test(o))) fail(who, 'option must not carry A./B. prefix');
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) fail(who, 'answer must be 0..3');
  if (q.source !== SOURCE_LABELS[tier]) fail(who, `bad source: ${q.source}`);
  if (typeof q.explain !== 'string' || chineseCount(q.explain) < 28) fail(who, 'explain too short (needs >=28 Chinese chars with method steps)');
  else if (!/(①|→|先|第一步|步骤)/.test(q.explain)) fail(who, 'explain must show method steps (①/→/先/步骤)');
  if (q.syllabusId !== node.syllabusId) fail(who, `syllabusId ${q.syllabusId} must equal node syllabusId ${node.syllabusId}`);
  if ((q.passage === undefined) !== (q.passageLabel === undefined)) fail(who, 'passage and passageLabel must appear together');
  if (q.passage !== undefined) {
    if (typeof q.passage !== 'string' || q.passage.trim().length < 20) fail(who, 'passage too short');
    if (typeof q.passageLabel !== 'string' || !q.passageLabel.trim()) fail(who, 'passageLabel empty');
  }
  const text = JSON.stringify(q);
  if (/(?<!非)官方真题/.test(text)) fail(who, 'claims official exam paper');
}

/** 校验单个节点（含 1 道读后小练 + 3 档 × 4 题） */
function checkNode(node) {
  const id = node?.id;
  if (!Number.isInteger(id) || id < 1 || id > 60) { fail(`node${id}`, 'id must be 1..60'); return; }
  const who = `node${pad2(id)}`;
  if (node.no !== pad2(id)) fail(who, `no should be ${pad2(id)}`);
  if (!(node.syllabusId in SYLLABUS_MODULE)) { fail(who, `unknown syllabusId ${node.syllabusId}`); return; }
  const expectModule = SYLLABUS_MODULE[node.syllabusId];
  if (node.moduleId !== expectModule) fail(who, `moduleId ${node.moduleId} should be ${expectModule} (owner of ${node.syllabusId})`);
  const spec = ENGLISH_MODULE_SPEC[expectModule];
  if (node.moduleTitle !== spec.title) fail(who, `moduleTitle should be「${spec.title}」`);
  if (node.moduleNo !== spec.no) fail(who, `moduleNo should be ${spec.no}`);
  if (node.syllabusName !== SYLLABUS_NAMES[node.syllabusId]) fail(who, `syllabusName should be「${SYLLABUS_NAMES[node.syllabusId]}」`);
  for (const key of ['title', 'sub', 'minutes', 'source', 'tip']) {
    if (typeof node[key] !== 'string' || !node[key].trim()) fail(who, `missing ${key}`);
  }
  if (typeof node.sub === 'string' && node.sub.length > 44) warn(who, `sub too long (${node.sub.length} chars), keep <=40`);
  if (typeof node.tip === 'string' && chineseCount(node.tip) > 60) warn(who, `tip too long (${chineseCount(node.tip)} Chinese chars), keep <=60`);
  if (typeof node.source === 'string' && !/非官方真题/.test(node.source)) fail(who, 'source must contain「非官方真题」');
  if (typeof node.source === 'string' && /(?<!非)官方真题/.test(node.source)) fail(who, 'source claims official exam paper');
  checkNodeCard(node, who);
  checkQuestion(node, node.mini, 'mini', `en${pad2(id)}m`);

  const levels = node.levels ?? {};
  for (const tier of TIERS) {
    const list = levels[tier];
    if (!Array.isArray(list) || list.length !== EN_TIER_SIZE) {
      fail(who, `${tier} must have exactly ${EN_TIER_SIZE} questions (got ${Array.isArray(list) ? list.length : 'none'})`);
      continue;
    }
    const letter = tier === 'basic' ? 'b' : tier === 'improve' ? 'i' : 'c';
    list.forEach((q, i) => checkQuestion(node, q, tier, `en${pad2(id)}${letter}${pad2(i + 1)}`));
    // 答案分布：4 题恰好 0/1/2/3 各一次
    const dist = [0, 0, 0, 0];
    for (const q of list) if (Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3) dist[q.answer] += 1;
    if (dist.join('/') !== '1/1/1/1') fail(who, `${tier} answer distribution ${dist.join('/')} must be exactly 1/1/1/1 (each of A-D once)`);
    // 同篇材料一致
    const groups = new Map();
    for (const q of list) {
      if (!q.passage) continue;
      if (!groups.has(q.passageLabel)) groups.set(q.passageLabel, new Set());
      groups.get(q.passageLabel).add(q.passage);
    }
    for (const [label, set] of groups) {
      if (set.size > 1) fail(who, `${tier} passageLabel "${label}" has ${set.size} different passage texts`);
    }
  }
  // 节点内题干去重（mini + 三档）：带篇章材料的完形/阅读题按「题干 + 该题共用原文」判重（同一篇同号填空不同节点各有独立原文，不算重复）
  const seen = new Set();
  const all = [node.mini, ...TIERS.flatMap((t) => (Array.isArray(levels[t]) ? levels[t] : []))];
  for (const q of all) {
    const stem = String(q?.q ?? '').replace(/\s+/g, '').toLowerCase();
    if (!stem) continue;
    const key = q?.passage ? `${stem}||${String(q.passage).replace(/\s+/g, '').toLowerCase()}` : stem;
    if (seen.has(key)) fail(who, `duplicate stem in node: ${String(q.q).slice(0, 48)}`);
    seen.add(key);
  }
}

// ---------- 单文件自检模式（写作者用） ----------
if (CHECK_FILE) {
  const abs = resolve(ROOT, CHECK_FILE);
  let raw;
  try {
    raw = JSON.parse(readFileSync(abs, 'utf8'));
  } catch (e) {
    console.error(`cannot read/parse ${CHECK_FILE}: ${e.message}`);
    process.exit(1);
  }
  if (!Array.isArray(raw)) { console.error('node file must be a JSON array'); process.exit(1); }
  for (const node of raw) checkNode(node);
  if (errors.length) {
    console.error(`Node file FAILED (${errors.length} errors) ${relative(ROOT, abs)}:`);
    for (const e of errors) console.error('  - ' + e);
    process.exit(1);
  }
  if (warnings.length) {
    console.warn(`Warnings (${warnings.length}):`);
    for (const w of warnings) console.warn('  - ' + w);
  }
  console.log(`Node file OK: ${raw.length} nodes (${raw.map((n) => pad2(n.id)).join(', ')}) in ${relative(ROOT, abs)}`);
  process.exit(0);
}

// ---------- 模块方法卡（m1..m7.json → EN_METHOD_CARDS） ----------
const moduleCards = [];
for (const idStr of Object.keys(ENGLISH_MODULE_SPEC)) {
  const mod = Number(idStr);
  const spec = ENGLISH_MODULE_SPEC[mod];
  let raw;
  try {
    raw = JSON.parse(readFileSync(resolve(BANK_DIR, `m${mod}.json`), 'utf8'));
  } catch (e) {
    fail(`m${mod}`, `cannot read/parse m${mod}.json: ${e.message}`);
    continue;
  }
  for (const key of ['title', 'sub', 'minutes', 'source', 'content', 'tip']) {
    if (typeof raw[key] !== 'string' || !raw[key].trim()) fail(`m${mod}`, `missing ${key}`);
  }
  if (raw.title !== spec.title) fail(`m${mod}`, `title should be ${spec.title}`);
  if (typeof raw.content === 'string') {
    checkHtmlSafety(`m${mod}`, raw.content);
    const cn = chineseCount(raw.content);
    if (cn < 800) fail(`m${mod}`, `method card Chinese length ${cn} < 800`);
    for (const kw of ['先接上你已经会的', '方法总览', '步骤', '判据', '错因', '考场', '下一步']) {
      if (!raw.content.includes(kw)) fail(`m${mod}`, `method card missing ${kw}`);
    }
  }
  moduleCards.push({
    id: mod,
    no: spec.no,
    title: raw.title ?? spec.title,
    sub: raw.sub,
    minutes: raw.minutes,
    source: raw.source,
    content: raw.content,
    tip: raw.tip,
    kps: spec.kps,
  });
}

// ---------- 60 个单点节点（nodes/*.json） ----------
let files = [];
try {
  files = readdirSync(NODES_DIR).filter((f) => /^n\d{2}-\d{2}\.json$/.test(f)).sort();
} catch {
  fail('nodes', `cannot read nodes dir ${NODES_DIR}`);
}
const rawNodes = [];
for (const f of files) {
  try {
    const arr = JSON.parse(readFileSync(resolve(NODES_DIR, f), 'utf8'));
    if (!Array.isArray(arr)) { fail(f, 'node file must be a JSON array'); continue; }
    for (const node of arr) rawNodes.push({ file: f, node });
  } catch (e) {
    fail(f, `cannot read/parse: ${e.message}`);
  }
}
const nodes = rawNodes.map((x) => x.node);
const seenIds = new Set();
for (const { file, node } of rawNodes) {
  if (!Number.isInteger(node?.id)) { fail(file, 'node missing integer id'); continue; }
  if (seenIds.has(node.id)) fail(file, `duplicate node id ${node.id}`);
  seenIds.add(node.id);
  const startRange = Number(file.slice(1, 3));
  const endRange = Number(file.slice(4, 6));
  if (node.id < startRange || node.id > endRange) fail(file, `node id ${node.id} outside file range ${startRange}-${endRange}`);
}
if (seenIds.size !== 60) fail('nodes', `expected 60 nodes, got ${seenIds.size}`);
for (const n of nodes) checkNode(n);

nodes.sort((a, b) => a.id - b.id);
// 节点顺序：1..60 连续
for (let i = 0; i < nodes.length; i += 1) {
  if (nodes[i].id !== i + 1) { fail('nodes', `node ids must be continuous 1..60; position ${i + 1} has id ${nodes[i].id}`); break; }
}
// 每个模块节点数
for (const [idStr, spec] of Object.entries(ENGLISH_MODULE_SPEC)) {
  const mod = Number(idStr);
  const cnt = nodes.filter((n) => n.moduleId === mod).length;
  if (cnt !== spec.nodes) fail(`m${mod}`, `expected ${spec.nodes} nodes, got ${cnt}`);
}
// 考纲 28 点全覆盖（唯一归属 = 每节点一个 syllabusId）
const kpCount = {};
for (const n of nodes) kpCount[n.syllabusId] = (kpCount[n.syllabusId] ?? 0) + 1;
for (const kp of Object.keys(SYLLABUS_NAMES)) {
  if (!kpCount[kp]) fail('syllabus', `syllabus point ${kp} has no node`);
}
// 标题唯一
const titleSeen = new Map();
for (const n of nodes) {
  if (titleSeen.has(n.title)) fail(`node${pad2(n.id)}`, `duplicate node title「${n.title}」 with node${pad2(titleSeen.get(n.title))}`);
  titleSeen.set(n.title, n.id);
}
// 题干全局去重（60 节点全部题目之间 + 与模拟卷（二）客观题）
const mockStems = new Set();
try {
  const mockSrc = readFileSync(resolve(ROOT, 'src/data/english.ts'), 'utf8');
  const stemRe = /\bq:\s*'((?:[^'\\]|\\.)*)'/g;
  let m;
  while ((m = stemRe.exec(mockSrc))) mockStems.add(m[1].replace(/\s+/g, '').toLowerCase());
} catch { /* mock stems optional */ }
const globalStems = new Map();
for (const n of nodes) {
  const all = [n.mini, ...TIERS.flatMap((t) => (Array.isArray(n.levels?.[t]) ? n.levels[t] : []))];
  for (const q of all) {
    const stem = String(q?.q ?? '').replace(/\s+/g, '').toLowerCase();
    if (!stem) continue;
    // 带篇章的题（完形/阅读）以「题干 + 原文」为去重键；同一题干配不同原文允许共用模板（如 Choose the best word for blank 1.）
    const key = q?.passage ? `${stem}||${String(q.passage).replace(/\s+/g, '').toLowerCase()}` : stem;
    if (globalStems.has(key)) fail(`node${pad2(n.id)}`, `duplicate stem with ${globalStems.get(key)}: ${String(q.q).slice(0, 48)}`);
    globalStems.set(key, `node${pad2(n.id)}:${q.id}`);
    if (mockStems.has(stem) && !q?.passage) fail(`node${pad2(n.id)}`, `stem duplicates mock paper: ${String(q.q).slice(0, 48)}`);
  }
}

if (errors.length) {
  console.error(`English node bank validation FAILED (${errors.length} errors):`);
  for (const e of errors) console.error('  - ' + e);
  if (warnings.length) {
    console.error(`Warnings (${warnings.length}):`);
    for (const w of warnings) console.warn('  - ' + w);
  }
  process.exit(1);
}
if (warnings.length) {
  console.warn(`Warnings (${warnings.length}):`);
  for (const w of warnings) console.warn('  - ' + w);
}

const questionTotal = nodes.length * (EN_TIER_SIZE * TIERS.length + 1);
const cleanNodes = nodes.map((n) => ({
  ...n,
  preview: 'basic',
  gatePrev: true,
}));
const tsHead = `// 本文件由 scripts/build-english-modules.mjs 根据 src/data/english-bank/nodes/*.json 与 m1..m7.json 生成（只读生成物，勿手改；改源稿后重跑脚本）。
// 学位英语：7 大方法模块（EN_METHOD_CARDS，方法总览）→ 拆成 ${cleanNodes.length} 个单点知识点节点（EN_NODES，按最近发展区 1→60 阶梯，逐节点解锁）。
// 每个节点：1 张精炼单点知识卡 + 1 道读后小练 + 基础/提升/挑战三档固定小练（每档 ${EN_TIER_SIZE} 题，答对 ${EN_TIER_PASS} 题过关，逐档解锁）= ${questionTotal} 题。
// 28 个考纲考点（en-02…en-29）全部唯一归属到节点；题目均为自编模拟题（非官方真题），每题以 syllabusId 标注考点、以 source 如实标注来源。
import type { Module } from './course';
import type { Question, TierId } from './types';

export type EnglishNode = Module & {
  /** 所属大模块（1—7，对应 EN_METHOD_CARDS） */
  moduleId: number;
  moduleNo: string;
  moduleTitle: string;
  /** 本节点唯一归属的考纲点（en-02…en-29 之一） */
  syllabusId: string;
  syllabusName: string;
  /** 阶梯解锁：需前一节点三档全部过关 */
  gatePrev: true;
};

export type EnglishMethodCard = {
  id: number;
  no: string;
  title: string;
  sub: string;
  minutes: string;
  source: string;
  content: string;
  tip: string;
  kps: string[];
};

export const EN_QUESTIONS_PER_TIER = ${EN_TIER_SIZE};
export const EN_TIER_PASS = ${EN_TIER_PASS};

export const EN_METHOD_CARDS: EnglishMethodCard[] = ${JSON.stringify(moduleCards, null, 2)};

type RawEnglishNode = Omit<EnglishNode, 'levels'> & { levels: Record<TierId, Question[]> };

const RAW_NODES: RawEnglishNode[] = ${JSON.stringify(cleanNodes, null, 2)};

export const EN_NODES: EnglishNode[] = RAW_NODES;
/** 兼容别名：EN_MODULES 与 EN_NODES 指向同一 60 个单点节点数组 */
export const EN_MODULES: EnglishNode[] = EN_NODES;

export const EN_ALL_QUESTIONS: Record<string, Question> = {};
for (const node of EN_NODES) {
  for (const tier of ['basic', 'improve', 'challenge'] as const) {
    for (const q of node.levels[tier]) EN_ALL_QUESTIONS[q.id] = q;
  }
  EN_ALL_QUESTIONS[node.mini.id] = node.mini;
}

export const EN_NODE_COUNT = EN_NODES.length;
export const EN_TIER_QUESTION_COUNT = EN_NODES.reduce((n, m) => n + m.levels.basic.length + m.levels.improve.length + m.levels.challenge.length, 0);
`;

if (CHECK_ONLY) {
  console.log(`English node bank OK: ${nodes.length} nodes, ${questionTotal} questions, ${moduleCards.length} method cards (no file written).`);
} else {
  writeFileSync(OUT_FILE, tsHead, 'utf8');
  console.log(`Wrote ${OUT_FILE}: ${nodes.length} nodes, ${questionTotal} questions, ${moduleCards.length} method cards.`);
}