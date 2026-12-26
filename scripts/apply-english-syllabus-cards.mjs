#!/usr/bin/env node
/**
 * 把各模块的考纲点操作卡（src/data/english-bank/kps-m1.json … kps-m7.json）
 * 同步进 src/data/english-syllabus.ts 的 card 字段。
 * 只替换 card 字符串，其余元数据（id/name/chapter/priority/moduleId）保持原样。
 * 用法：node scripts/apply-english-syllabus-cards.mjs [--check]
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BANK_DIR = resolve(ROOT, 'src/data/english-bank');
const SYL_FILE = resolve(ROOT, 'src/data/english-syllabus.ts');
const CHECK = process.argv.includes('--check');

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const cards = new Map();
for (let i = 1; i <= 7; i++) {
  const f = resolve(BANK_DIR, `kps-m${i}.json`);
  if (!existsSync(f)) {
    console.error(`missing ${f}`);
    process.exit(1);
  }
  for (const { id, card } of JSON.parse(readFileSync(f, 'utf8'))) {
    if (cards.has(id)) {
      console.error(`duplicate kps id ${id}`);
      process.exit(1);
    }
    cards.set(id, card);
  }
}

let src = readFileSync(SYL_FILE, 'utf8');
let replaced = 0;
src = src.replace(
  /^(\s*\{ id: '(en-\d+)',[^\n]*?card: )'(?:[^'\\]|\\.)*'( \},)$/gm,
  (line, head, id, tail) => {
    if (!cards.has(id)) return line;
    replaced += 1;
    return `${head}'${esc(cards.get(id))}'${tail}`;
  },
);

if (replaced !== cards.size) {
  console.error(`expected to replace ${cards.size} cards, replaced ${replaced}`);
  process.exit(1);
}
if (CHECK) {
  console.log(`English syllabus cards in sync: ${replaced} points (no file written).`);
} else {
  writeFileSync(SYL_FILE, src, 'utf8');
  console.log(`Updated ${SYL_FILE}: ${replaced} cards.`);
}