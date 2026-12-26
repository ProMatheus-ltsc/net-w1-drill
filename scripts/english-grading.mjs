#!/usr/bin/env node
// 学位英语主观题批改辅助脚本（AI 老师用）
// 用法：
//   node scripts/english-grading.mjs pending [--local]                 列出待批改提交（含学生答案）
//   node scripts/english-grading.mjs show <submissionId> [--local]     查看某次提交
//   node scripts/english-grading.mjs grade <submissionId> <grading.json> [--local]
// grading.json 形如：
//   { "total": 50, "max": 60, "summary": "总评",
//     "items": { "en2-51": { "score": 5, "comment": "点评" }, ... "en2-57": { "score": 15, "comment": "点评" } } }
// 约束：7 题都要给分；每题 0—满分；total 必须等于各题 score 之和，max 固定 60。
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const [cmd, ...rawArgs] = process.argv.slice(2);
const local = rawArgs.includes('--local');
const args = rawArgs.filter((a) => a !== '--local');
const MAX = { 'en2-51': 5, 'en2-52': 5, 'en2-53': 5, 'en2-54': 5, 'en2-55': 10, 'en2-56': 10, 'en2-57': 20 };

function d1(sql, json = true) {
  const out = execFileSync('npx', ['wrangler', 'd1', 'execute', 'net-w1-drill-db', ...(local ? ['--local'] : ['--remote']), ...(json ? ['--json'] : []), '--command', sql], {
    cwd: repo,
    encoding: 'utf8',
    maxBuffer: 50 * 1024 * 1024,
  });
  if (!json) return out;
  try {
    return JSON.parse(out)[0].results;
  } catch {
    // wrangler 有时会在 JSON 前打印提示行
    const start = out.indexOf('[');
    return JSON.parse(out.slice(start))[0].results;
  }
}
const esc = (v) => String(v).replaceAll("'", "''");

if (cmd === 'pending') {
  const rows = d1(`SELECT s.id, u.email, u.nickname, s.source, s.submitted_at AS submittedAt, s.answers_json AS answersJson, s.objective_json AS objectiveJson
    FROM english_submissions s JOIN users u ON u.id = s.user_id
    WHERE s.status = 'pending' ORDER BY s.submitted_at ASC LIMIT 20`);
  if (!rows.length) { console.log('没有待批改的主观题提交。'); process.exit(0); }
  for (const r of rows) {
    console.log(`\n=== ${r.id} | ${r.nickname} <${r.email}> | ${r.source} | ${r.submittedAt}`);
    if (r.objectiveJson) console.log('客观题：', r.objectiveJson);
    const answers = JSON.parse(r.answersJson);
    for (const k of Object.keys(MAX)) console.log(`- ${k}: ${answers[k] ?? '（未作答）'}`);
  }
} else if (cmd === 'show') {
  const id = args[0];
  let rows = d1(`SELECT s.id, u.email, u.nickname, s.source, s.status, s.answers_json AS answersJson, s.objective_json AS objectiveJson, s.grading_json AS gradingJson, s.submitted_at AS submittedAt, s.graded_at AS gradedAt
    FROM english_submissions s JOIN users u ON u.id = s.user_id WHERE s.id = '${esc(id)}'`);
  if (!rows.length && args[0] && !args[0].startsWith('sub_')) {
    // 也支持传邮箱前缀或最新一条
  }
  if (!rows.length) { console.error('未找到提交：' + id); process.exit(1); }
  console.log(JSON.stringify(rows[0], null, 2));
} else if (cmd === 'grade') {
  const id = args[0];
  const file = args[1];
  if (!id || !file) { console.error('用法：grade <submissionId> <grading.json> [--local]'); process.exit(1); }
  const g = JSON.parse(readFileSync(file, 'utf8'));
  if (g.max !== 60) throw new Error('max 必须为 60');
  if (typeof g.summary !== 'string' || !g.summary.trim()) throw new Error('summary 不能为空');
  let sum = 0;
  for (const [k, max] of Object.entries(MAX)) {
    const item = g.items?.[k];
    if (!item) throw new Error(`缺少 ${k} 的评分`);
    if (typeof item.score !== 'number' || item.score < 0 || item.score > max) throw new Error(`${k} 分数应在 0—${max}`);
    if (typeof item.comment !== 'string' || !item.comment.trim()) throw new Error(`${k} 缺少点评`);
    sum += item.score;
  }
  if (Math.round(sum * 10) / 10 !== g.total) throw new Error(`total=${g.total} 与各题之和 ${sum} 不一致`);
  const exists = d1(`SELECT id FROM english_submissions WHERE id = '${esc(id)}'`);
  if (!exists.length) throw new Error('未找到提交：' + id);
  const sql = `UPDATE english_submissions SET status='graded', grading_json='${esc(JSON.stringify(g))}', graded_at='${new Date().toISOString()}' WHERE id='${esc(id)}'`;
  d1(sql);
  console.log(`已回写批改结果：${id}，主观题 ${g.total}/60（${local ? 'local' : 'remote'}）`);
} else {
  console.log('用法：');
  console.log('  node scripts/english-grading.mjs pending [--local]');
  console.log('  node scripts/english-grading.mjs show <submissionId> [--local]');
  console.log('  node scripts/english-grading.mjs grade <submissionId> <grading.json> [--local]');
  process.exit(cmd ? 1 : 0);
}
