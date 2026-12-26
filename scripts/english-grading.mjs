#!/usr/bin/env node
// 学位英语主观题批改辅助脚本（AI 老师用）
// 用法（CLI 保持完全兼容，默认 remote，--local 仅本机调试）：
//   node scripts/english-grading.mjs pending [--local]                 列出待批改提交（含学生答案）
//   node scripts/english-grading.mjs show <submissionId> [--local]     查看某次提交
//   node scripts/english-grading.mjs grade <submissionId> <grading.json> [--local]
// grading.json 形如：
//   { "total": 50, "max": 60, "summary": "总评",
//     "items": { "en3-51": { "score": 4, "comment": "点评" }, ... "en3-57": { "score": 15, "comment": "点评" } } }
// 约束：7 题都要给分且键恰为对应试卷的 7 题；每题 0—满分；total 必须等于各题 score 之和，max 固定 60。
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
export const MAX_SUFFIX = { 51: 5, 52: 5, 53: 5, 54: 5, 55: 10, 56: 10, 57: 20 };

/** 'english-mock-3' → 'en3'；兼容旧提交无 paper_id 时默认 'en2' */
export function prefixForPaper(paperId) {
  const raw = String(paperId || 'english-mock-2');
  const m = /^english-mock-(\d+)$/.exec(raw);
  if (!m) throw new Error(`非法 paperId：${raw}`);
  return `en${m[1]}`;
}

/** 对应试卷的 7 道主观题满分表：{ 'en3-51': 5, ..., 'en3-57': 20 } */
export function maxTableForPaper(paperId) {
  const prefix = prefixForPaper(paperId);
  return Object.fromEntries(Object.entries(MAX_SUFFIX).map(([no, max]) => [`${prefix}-${no}`, max]));
}

/** 纯校验函数：按 paperId 校验批改 JSON，合法返回原对象，非法抛错 */
export function validateGradingForPaper(g, paperId = 'english-mock-2') {
  const MAX = maxTableForPaper(paperId);
  if (!g || typeof g !== 'object') throw new Error('批改内容必须为 JSON 对象');
  if (g.max !== 60) throw new Error('max 必须为 60');
  if (typeof g.summary !== 'string' || !g.summary.trim()) throw new Error('summary 不能为空');
  const expectedKeys = Object.keys(MAX);
  const gotKeys = Object.keys(g.items ?? {}).sort();
  const wantKeys = [...expectedKeys].sort();
  if (gotKeys.length !== wantKeys.length || gotKeys.some((k, i) => k !== wantKeys[i])) {
    throw new Error(`items 键必须恰为 ${wantKeys.join(', ')}（当前为 ${gotKeys.join(', ') || '空'}）`);
  }
  let sum = 0;
  for (const [k, max] of Object.entries(MAX)) {
    const item = g.items[k];
    if (typeof item.score !== 'number' || !Number.isFinite(item.score) || item.score < 0 || item.score > max) {
      throw new Error(`${k} 分数应在 0—${max}`);
    }
    if (typeof item.comment !== 'string' || !item.comment.trim()) throw new Error(`${k} 缺少点评`);
    sum += item.score;
  }
  if (Math.round(sum * 10) / 10 !== g.total) throw new Error(`total=${g.total} 与各题之和 ${sum} 不一致`);
  return g;
}

function d1(sql, local = false, json = true) {
  const out = execFileSync('npx', ['wrangler', 'd1', 'execute', 'net-w1-drill-db', ...(local ? ['--local'] : ['--remote']), ...(json ? ['--json'] : []), '--command', sql], {
    cwd: repo,
    encoding: 'utf8',
    maxBuffer: 50 * 1024 * 1024,
  });
  if (!json) return out;
  try {
    return JSON.parse(out)[0].results;
  } catch {
    const start = out.indexOf('[');
    return JSON.parse(out.slice(start))[0].results;
  }
}
const esc = (v) => String(v).replaceAll("'", "''");
const rowPaperId = (r) => r.paper_id || r.paperId || 'english-mock-2';

export function runCli(argv) {
  const [cmd, ...rawArgs] = argv;
  const local = rawArgs.includes('--local');
  const args = rawArgs.filter((a) => a !== '--local');

  if (cmd === 'pending') {
    const rows = d1(`SELECT s.id, u.email, u.nickname, s.paper_id, s.source, s.submitted_at AS submittedAt, s.answers_json AS answersJson, s.objective_json AS objectiveJson
      FROM english_submissions s JOIN users u ON u.id = s.user_id
      WHERE s.status = 'pending' ORDER BY s.submitted_at ASC LIMIT 20`, local);
    if (!rows.length) { console.log('没有待批改的主观题提交。'); process.exit(0); }
    for (const r of rows) {
      const pid = rowPaperId(r);
      const MAX = maxTableForPaper(pid);
      console.log(`\n=== ${r.id} | ${r.nickname} <${r.email}> | ${pid} | ${r.source} | ${r.submittedAt}`);
      if (r.objectiveJson) console.log('客观题：', r.objectiveJson);
      const answers = JSON.parse(r.answersJson);
      for (const k of Object.keys(MAX)) console.log(`- ${k}: ${answers[k] ?? '（未作答）'}`);
    }
    return;
  }
  if (cmd === 'show') {
    const id = args[0];
    const rows = d1(`SELECT s.id, u.email, u.nickname, s.paper_id, s.source, s.status, s.answers_json AS answersJson, s.objective_json AS objectiveJson, s.grading_json AS gradingJson, s.submitted_at AS submittedAt, s.graded_at AS gradedAt
      FROM english_submissions s JOIN users u ON u.id = s.user_id WHERE s.id = '${esc(id)}'`, local);
    if (!rows.length) { console.error('未找到提交：' + id); process.exit(1); }
    console.log(JSON.stringify({ ...rows[0], paperId: rowPaperId(rows[0]) }, null, 2));
    return;
  }
  if (cmd === 'grade') {
    const id = args[0];
    const file = args[1];
    if (!id || !file) { console.error('用法：grade <submissionId> <grading.json> [--local]'); process.exit(1); }
    const g = JSON.parse(readFileSync(file, 'utf8'));
    // 先查出该行 paper_id，再按对应套卷校验 7 题键与分值
    const exists = d1(`SELECT id, paper_id FROM english_submissions WHERE id = '${esc(id)}'`, local);
    if (!exists.length) throw new Error('未找到提交：' + id);
    const pid = rowPaperId(exists[0]);
    validateGradingForPaper(g, pid);
    const sql = `UPDATE english_submissions SET status='graded', grading_json='${esc(JSON.stringify(g))}', graded_at='${new Date().toISOString()}' WHERE id='${esc(id)}'`;
    d1(sql, local);
    console.log(`已回写批改结果：${id}（${pid}），主观题 ${g.total}/60（${local ? 'local' : 'remote'}）`);
    return;
  }
  console.log('用法：');
  console.log('  node scripts/english-grading.mjs pending [--local]');
  console.log('  node scripts/english-grading.mjs show <submissionId> [--local]');
  console.log('  node scripts/english-grading.mjs grade <submissionId> <grading.json> [--local]');
  process.exit(cmd ? 1 : 0);
}

const invokedPath = process.argv[1] ? pathToFileURL(process.argv[1]).href : '';
if (invokedPath && import.meta.url === invokedPath) {
  runCli(process.argv.slice(2));
}
