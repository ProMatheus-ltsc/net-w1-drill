#!/usr/bin/env node
/**
 * 生成并校验学位英语「知识点 + 三档练习」数据：
 *   src/data/english-bank/m1.json … m7.json（人工/并行编写的内容源稿）
 *     → 校验（题量、题号、考点覆盖、答案分布、来源标签、去重、知识卡 HTML 安全）
 *     → 生成 src/data/english-modules.ts（只读数据文件，勿手改；改 JSON 后重跑本脚本）。
 *
 * 用法：node scripts/build-english-modules.mjs [--check]
 *   --check 只校验不写文件。
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BANK_DIR = resolve(ROOT, 'src/data/english-bank');
const OUT_FILE = resolve(ROOT, 'src/data/english-modules.ts');
const CHECK_ONLY = process.argv.includes('--check');

const TIERS = ['basic', 'improve', 'challenge'];

export const ENGLISH_MODULE_SPEC = {
  1: { no: '01', title: '词汇辨析与词组搭配', preview: 'full', kps: ['en-06', 'en-07', 'en-23', 'en-24'] },
  2: { no: '02', title: '语法基石：时态、语态与非谓语', preview: 'basic', kps: ['en-08', 'en-09', 'en-10', 'en-22'] },
  3: { no: '03', title: '从句与特殊句式', preview: 'basic', kps: ['en-11', 'en-12', 'en-13', 'en-14', 'en-15', 'en-16'] },
  4: { no: '04', title: '完形填空：语境与搭配', preview: 'basic', kps: ['en-26', 'en-27'] },
  5: { no: '05', title: '阅读理解：定位、主旨、推断与词义', preview: 'basic', kps: ['en-02', 'en-03', 'en-04', 'en-05'] },
  6: { no: '06', title: '翻译：英译汉与汉译英', preview: 'basic', kps: ['en-17', 'en-18', 'en-28', 'en-29'] },
  7: { no: '07', title: '短文写作与考场策略', preview: 'basic', kps: ['en-19', 'en-20', 'en-21', 'en-25'] },
};

export const SOURCE_LABELS = {
  mini: '本节点知识卡·读后小练（自编，非官方真题）',
  basic: '本节点知识卡·基础自测（自编，非官方真题）',
  improve: '本节点知识卡·过渡题（自编，非官方真题）',
  challenge: '本节点知识卡·综合应用题（自编，非官方真题）',
};

const ALLOWED_TAGS = new Set(['h3', 'p', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'b', 'em', 'code', 'div', 'details', 'summary', 'br']);
const FORBIDDEN_CONTENT = [/<script/i, /<style/i, /<img/i, /<svg/i, /<iframe/i, /<a\b/i, /https?:\/\//i, /\son[a-z]+\s*=/i, /javascript:/i];
const FORBIDDEN_CLASS = ['topo', 'fig', 'osi', 'flow'];

const errors = [];
const warnings = [];
const fail = (mod, msg) => errors.push(`[m${mod}] ${msg}`);
const warn = (mod, msg) => warnings.push(`[m${mod}] ${msg}`);

function chineseCount(text) {
  return (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
}

function checkQuestion(mod, q, tier, expectId, kps) {
  const where = `${tier} ${q?.id ?? '(no id)'}`;
  if (!q || typeof q !== 'object') return fail(mod, `${where} is not an object`);
  if (q.id !== expectId) fail(mod, `${where} id should be ${expectId}`);
  if (q.topic !== ENGLISH_MODULE_SPEC[mod].title) fail(mod, `${where} topic should equal module title`);
  if (typeof q.q !== 'string' || q.q.trim().length < 4) fail(mod, `${where} empty q`);
  if (!Array.isArray(q.options) || q.options.length !== 4) fail(mod, `${where} needs 4 options`);
  else {
    if (q.options.some((o) => typeof o !== 'string' || !o.trim())) fail(mod, `${where} blank option`);
    if (new Set(q.options.map((o) => o.trim())).size !== 4) fail(mod, `${where} duplicate options`);
    if (q.options.some((o) => /^[A-D][.、)]\s*/.test(o))) fail(mod, `${where} option must not carry A./B. prefix`);
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) fail(mod, `${where} answer must be 0..3`);
  if (q.source !== SOURCE_LABELS[tier === 'mini' ? 'mini' : tier]) fail(mod, `${where} bad source: ${q.source}`);
  if (typeof q.explain !== 'string' || chineseCount(q.explain) < 28) fail(mod, `${where} explain too short (needs Chinese explanation with method steps, >=28 chars)`);
  if (!kps.includes(q.syllabusId)) fail(mod, `${where} syllabusId ${q.syllabusId} not in module kps ${kps.join(',')}`);
  if ((q.passage === undefined) !== (q.passageLabel === undefined)) fail(mod, `${where} passage and passageLabel must appear together`);
  if (q.passage !== undefined) {
    if (typeof q.passage !== 'string' || q.passage.trim().length < 20) fail(mod, `${where} passage too short`);
    if (typeof q.passageLabel !== 'string' || !q.passageLabel.trim()) fail(mod, `${where} passageLabel empty`);
  }
  // 任何字段都不得把题目称为官方真题（允许“非官方真题”）
  const text = JSON.stringify(q);
  if (/(?<!非)官方真题/.test(text)) fail(mod, `${where} claims official exam paper`);
}

function checkCard(mod, content) {
  if (typeof content !== 'string' || content.length < 100) return fail(mod, 'content too short');
  const cn = chineseCount(content);
  if (cn < 800 || cn > 2400) warn(mod, `knowledge card Chinese length ${cn} outside 800-2400`);
  for (const re of FORBIDDEN_CONTENT) if (re.test(content)) fail(mod, `content has forbidden pattern ${re}`);
  const tags = [...content.matchAll(/<\/?([a-zA-Z0-9]+)/g)].map((m) => m[1].toLowerCase());
  for (const t of tags) if (!ALLOWED_TAGS.has(t)) fail(mod, `content uses tag <${t}>`);
  for (const m of content.matchAll(/class="([^"]+)"/g)) {
    for (const c of m[1].split(/\s+/)) if (FORBIDDEN_CLASS.includes(c)) fail(mod, `content uses class ${c}`);
  }
  // 指导性硬要求：方法总览表 + 步骤 + 判据 + 常见错因 + 考场动作 + 自查/模板 + 思考题 + 下一步
  const NEED_SECTIONS = [
    ['先接上你已经会的', '先接上你已经会的'],
    ['方法总览', '方法总览表'],
    ['步骤', '可执行步骤'],
    ['判据', '判断标准/判据'],
    ['错因', '常见错因'],
    ['考场', '考场动作'],
    ['下一步', '下一步'],
    ['note-box', 'note-box 易错点'],
    ['details', 'details 想一想'],
  ];
  for (const [needle, label] of NEED_SECTIONS) {
    if (!content.includes(needle)) fail(mod, `card missing guidance section: ${label} (${needle})`);
  }
  if (!/<table[\s\S]*<\/table>/i.test(content)) fail(mod, 'card missing method overview table');
  const cnTables = (content.match(/<th/g) ?? []).length;
  if (cnTables < 3) warn(mod, 'card method table has fewer than 3 header cells');
}

const modules = [];
const globalStems = new Map();

for (const idStr of Object.keys(ENGLISH_MODULE_SPEC)) {
  const mod = Number(idStr);
  const spec = ENGLISH_MODULE_SPEC[mod];
  let raw;
  try {
    raw = JSON.parse(readFileSync(resolve(BANK_DIR, `m${mod}.json`), 'utf8'));
  } catch (e) {
    fail(mod, `cannot read/parse m${mod}.json: ${e.message}`);
    continue;
  }
  if (raw.id !== mod) fail(mod, `id should be ${mod}`);
  if (raw.no !== spec.no) fail(mod, `no should be ${spec.no}`);
  if (raw.title !== spec.title) fail(mod, `title should be ${spec.title}`);
  if (raw.preview !== spec.preview) fail(mod, `preview should be ${spec.preview}`);
  for (const key of ['sub', 'minutes', 'source', 'content', 'tip']) {
    if (typeof raw[key] !== 'string' || !raw[key].trim()) fail(mod, `missing ${key}`);
  }
  if (typeof raw.source === 'string' && /(?<!非)官方真题/.test(raw.source)) fail(mod, 'source claims official exam paper');
  checkCard(mod, raw.content);
  checkQuestion(mod, raw.mini, 'mini', `en${mod}m`, spec.kps);

  const levels = raw.levels ?? {};
  const stemsInModule = new Set();
  for (const tier of TIERS) {
    const list = levels[tier];
    if (!Array.isArray(list) || list.length !== 10) {
      fail(mod, `${tier} must have exactly 10 questions (got ${Array.isArray(list) ? list.length : 'none'})`);
      continue;
    }
    const letter = tier === 'basic' ? 'b' : tier === 'improve' ? 'i' : 'c';
    list.forEach((q, i) => {
      checkQuestion(mod, q, tier, `en${mod}${letter}${String(i + 1).padStart(2, '0')}`, spec.kps);
    });
    // 考点覆盖：每档每个考纲点至少 1 题
    const counts = Object.fromEntries(spec.kps.map((k) => [k, 0]));
    for (const q of list) if (q.syllabusId in counts) counts[q.syllabusId] += 1;
    for (const k of spec.kps) {
      if (counts[k] < 1) fail(mod, `${tier} misses syllabus point ${k}`);
      else if (mod >= 4 && counts[k] < 2) warn(mod, `${tier} only ${counts[k]} question for ${k}`);
    }
    // 答案分布：0..3 各至少 1 次，任一不超过 4 次
    const dist = [0, 0, 0, 0];
    for (const q of list) if (Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3) dist[q.answer] += 1;
    if (dist.some((n) => n < 1)) fail(mod, `${tier} answer distribution ${dist.join('/')} has missing letter`);
    if (dist.some((n) => n > 4)) fail(mod, `${tier} answer distribution ${dist.join('/')} too skewed`);
    // 题干去重（模块内三档 + 全局）
    for (const q of list) {
      const stem = String(q.q ?? '').replace(/\s+/g, '').toLowerCase();
      if (!stem) continue;
      if (stemsInModule.has(stem)) fail(mod, `${tier} duplicate stem in module: ${q.q.slice(0, 48)}`);
      stemsInModule.add(stem);
      if (globalStems.has(stem) && globalStems.get(stem) !== mod) fail(mod, `${q.id} duplicate stem with m${globalStems.get(stem)}: ${q.q.slice(0, 48)}`);
      globalStems.set(stem, mod);
    }
  }
  modules.push(raw);
}

// 考纲点操作卡（kps-m*.json）：覆盖模块全部考纲点，卡片要写“怎么做”
for (const idStr of Object.keys(ENGLISH_MODULE_SPEC)) {
  const mod = Number(idStr);
  const spec = ENGLISH_MODULE_SPEC[mod];
  let kpsRaw;
  try {
    kpsRaw = JSON.parse(readFileSync(resolve(BANK_DIR, `kps-m${mod}.json`), 'utf8'));
  } catch (e) {
    fail(mod, `cannot read/parse kps-m${mod}.json: ${e.message}`);
    continue;
  }
  if (!Array.isArray(kpsRaw)) { fail(mod, 'kps file must be an array'); continue; }
  const ids = kpsRaw.map((x) => x?.id).sort();
  const expectIds = [...spec.kps].sort();
  if (JSON.stringify(ids) !== JSON.stringify(expectIds)) fail(mod, `kps file ids ${ids.join(',')} != ${expectIds.join(',')}`);
  for (const kp of kpsRaw) {
    const card = kp?.card;
    if (typeof card !== 'string' || !card.trim()) { fail(mod, `kps ${kp?.id} empty card`); continue; }
    const cn = chineseCount(card);
    if (cn < 40) fail(mod, `kps ${kp.id} card too short (${cn} Chinese chars, need >=40)`);
    else if (cn < 55 || cn > 150) warn(mod, `kps ${kp.id} card Chinese length ${cn} outside 55-150`);
    for (const re of FORBIDDEN_CONTENT) if (re.test(card)) fail(mod, `kps ${kp.id} card has forbidden pattern ${re}`);
    for (const t of [...card.matchAll(/<\/?([a-zA-Z0-9]+)/g)].map((m) => m[1].toLowerCase())) {
      if (!['b', 'em', 'code'].includes(t)) fail(mod, `kps ${kp.id} card uses tag <${t}> (only b/em/code)`);
    }
    if (/(?<!非)官方真题/.test(card)) fail(mod, `kps ${kp.id} card claims official exam paper`);
  }
}

// 完形/阅读的短文题：同一篇短文下的各题必须带同一份 passage（避免渲染不一致）
for (const raw of modules) {
  for (const tier of TIERS) {
    const groups = new Map();
    for (const q of raw.levels?.[tier] ?? []) {
      if (!q.passage) continue;
      const key = `${q.passageLabel}`;
      if (!groups.has(key)) groups.set(key, new Set());
      groups.get(key).add(q.passage);
    }
    for (const [label, set] of groups) {
      if (set.size > 1) fail(raw.id, `${tier} passageLabel "${label}" has ${set.size} different passage texts`);
    }
  }
}

if (errors.length) {
  console.error(`English bank validation FAILED (${errors.length} errors):`);
  for (const e of errors) console.error('  - ' + e);
  if (warnings.length) {
    console.error(`Warnings (${warnings.length}):`);
    for (const w of warnings) console.error('  - ' + w);
  }
  process.exit(1);
}

if (warnings.length) {
  console.warn(`Warnings (${warnings.length}):`);
  for (const w of warnings) console.warn('  - ' + w);
}

const questionTotal = modules.reduce((n, m) => n + TIERS.reduce((s, t) => s + m.levels[t].length, 0) + 1, 0);
const tsHead = `// 本文件由 scripts/build-english-modules.mjs 根据 src/data/english-bank/m1.json…m7.json 生成（只读数据文件，勿手改；改源稿后重跑脚本）。
// 学位英语知识点模块（按最近发展区 ZPD 编排，7 个模块 × 3 档 × 10 题 + 每模块 1 道小练 = ${questionTotal} 题）：
// 01 词汇辨析与词组搭配 → 02 语法基石：时态、语态与非谓语 → 03 从句与特殊句式 → 04 完形填空：语境与搭配
// → 05 阅读理解：定位、主旨、推断与词义 → 06 翻译：英译汉与汉译英 → 07 短文写作与考场策略。
// 28 个考纲考点（en-02…en-29）全部并入模块；题目均为自编模拟题（非官方真题），每题以 syllabusId 标注考点、以 source 如实标注来源。
import type { Module } from './course';
import type { Question, TierId } from './types';

type RawEnglishModule = Omit<Module, 'levels'> & { levels: Record<TierId, Question[]> };

const RAW_MODULES: RawEnglishModule[] = ${JSON.stringify(modules, null, 2)};

export const EN_MODULES: Module[] = RAW_MODULES;

export const EN_ALL_QUESTIONS: Record<string, Question> = {};
for (const mod of EN_MODULES) {
  for (const tier of ['basic', 'improve', 'challenge'] as const) {
    for (const q of mod.levels[tier]) EN_ALL_QUESTIONS[q.id] = q;
  }
  EN_ALL_QUESTIONS[mod.mini.id] = mod.mini;
}

export const EN_MODULE_COUNT = EN_MODULES.length;
export const EN_TIER_QUESTION_COUNT = EN_MODULES.reduce((n, m) => n + m.levels.basic.length + m.levels.improve.length + m.levels.challenge.length, 0);
`;

if (CHECK_ONLY) {
  console.log(`English bank OK: ${modules.length} modules, ${questionTotal} questions (no file written).`);
} else {
  writeFileSync(OUT_FILE, tsHead, 'utf8');
  console.log(`Wrote ${OUT_FILE}: ${modules.length} modules, ${questionTotal} questions.`);
}