#!/usr/bin/env node
// 三科专业课限时模考综合应用题批改辅助脚本（AI 老师用）
// 用法：
//   node scripts/mock-grading.mjs pending [--local]                     列出待批改的模考提交（含学生综合题作答）
//   node scripts/mock-grading.mjs show <submissionId> [--local]         查看某次提交
//   node scripts/mock-grading.mjs grade <submissionId> <grading.json> [--local]
// grading.json 形如（每科 3 题，每题 20 分，共 60 分）：
//   { "essayMax": 60, "essayScore": 42, "summary": "总评",
//     "items": [
//       { "questionId": "net-essay-1", "score": 15, "max": 20, "comment": "点评", "hitPoints": ["…"], "missedPoints": ["…"] },
//       … 3 题
//     ] }
// 约束：items 必须正好覆盖该卷 3 道综合题；每题 0—20；essayScore 必须等于各题 score 之和；essayMax 固定 60。
// 回写后 grading_json 中会合并客观题得分，得到整卷 total（满分 100）。
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const [cmd, ...rawArgs] = process.argv.slice(2);
const local = rawArgs.includes('--local');
const args = rawArgs.filter((a) => a !== '--local');

const ESSAY_IDS = {
  'network-mock': ['net-essay-1', 'net-essay-2', 'net-essay-3'],
  'ds-mock': ['ds-essay-1', 'ds-essay-2', 'ds-essay-3'],
  'db-mock': ['db-essay-1', 'db-essay-2', 'db-essay-3'],
};
const ESSAY_MAX = 20;
const ESSAY_TOTAL = 60;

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
    const start = out.indexOf('[');
    return JSON.parse(out.slice(start))[0].results;
  }
}
const esc = (v) => String(v).replaceAll("'", "''");

if (cmd === 'pending') {
  const rows = d1(`SELECT s.id, u.email, u.nickname, s.paper_id AS paperId, s.submitted_at AS submittedAt, s.objective_json AS objectiveJson, s.essay_answers_json AS essayAnswersJson
    FROM mock_submissions s JOIN users u ON u.id = s.user_id
    WHERE s.status = 'pending' ORDER BY s.submitted_at ASC LIMIT 20`);
  if (!rows.length) { console.log('没有待批改的模考综合题提交。'); process.exit(0); }
  for (const r of rows) {
    console.log(`\n=== ${r.id} | ${r.nickname} <${r.email}> | ${r.paperId} | ${r.submittedAt}`);
    console.log('客观题：', r.objectiveJson);
    const answers = JSON.parse(r.essayAnswersJson);
    for (const k of ESSAY_IDS[r.paperId] ?? []) console.log(`- ${k}（满分 ${ESSAY_MAX}）: ${answers[k] ?? '（未作答）'}`);
  }
} else if (cmd === 'show') {
  const id = args[0];
  if (!id) { console.error('用法：show <submissionId> [--local]'); process.exit(1); }
  const rows = d1(`SELECT s.id, u.email, u.nickname, s.paper_id AS paperId, s.status, s.objective_json AS objectiveJson, s.objective_answers_json AS objectiveAnswersJson, s.essay_answers_json AS essayAnswersJson, s.grading_json AS gradingJson, s.submitted_at AS submittedAt, s.graded_at AS gradedAt
    FROM mock_submissions s JOIN users u ON u.id = s.user_id WHERE s.id = '${esc(id)}'`);
  if (!rows.length) { console.error('未找到提交：' + id); process.exit(1); }
  console.log(JSON.stringify(rows[0], null, 2));
} else if (cmd === 'grade') {
  const id = args[0];
  const file = args[1];
  if (!id || !file) { console.error('用法：grade <submissionId> <grading.json> [--local]'); process.exit(1); }
  const g = JSON.parse(readFileSync(file, 'utf8'));
  if (g.essayMax !== ESSAY_TOTAL) throw new Error('essayMax 必须为 60');
  if (typeof g.summary !== 'string' || !g.summary.trim()) throw new Error('summary 不能为空');
  const exists = d1(`SELECT id, paper_id AS paperId, objective_json AS objectiveJson FROM mock_submissions WHERE id = '${esc(id)}'`);
  if (!exists.length) throw new Error('未找到提交：' + id);
  const paperId = exists[0].paperId;
  const expected = ESSAY_IDS[paperId] ?? [];
  const items = Array.isArray(g.items) ? g.items : [];
  if (items.length !== expected.length) throw new Error(`${paperId} 需要 ${expected.length} 道综合题的评分`);
  let sum = 0;
  const normalized = [];
  for (const qid of expected) {
    const item = items.find((it) => it.questionId === qid);
    if (!item) throw new Error(`缺少 ${qid} 的评分`);
    if (typeof item.score !== 'number' || item.score < 0 || item.score > ESSAY_MAX) throw new Error(`${qid} 分数应在 0—${ESSAY_MAX}`);
    if (typeof item.comment !== 'string' || !item.comment.trim()) throw new Error(`${qid} 缺少点评`);
    sum += item.score;
    normalized.push({
      questionId: item.questionId,
      score: item.score,
      max: ESSAY_MAX,
      comment: item.comment,
      hitPoints: Array.isArray(item.hitPoints) ? item.hitPoints : [],
      missedPoints: Array.isArray(item.missedPoints) ? item.missedPoints : [],
    });
  }
  if (Math.round(sum * 10) / 10 !== g.essayScore) throw new Error(`essayScore=${g.essayScore} 与各题之和 ${sum} 不一致`);
  let objective = {};
  try { objective = JSON.parse(exists[0].objectiveJson || '{}'); } catch { objective = {}; }
  const objectiveScore = Number(objective.score) || 0;
  const grading = {
    essayScore: g.essayScore,
    essayMax: ESSAY_TOTAL,
    objectiveScore,
    objectiveMax: 40,
    total: Math.round((objectiveScore + Number(g.essayScore)) * 10) / 10,
    fullScore: 100,
    pass: 80,
    summary: g.summary,
    items: normalized,
  };
  const sql = `UPDATE mock_submissions SET status='graded', grading_json='${esc(JSON.stringify(grading))}', graded_at='${new Date().toISOString()}' WHERE id='${esc(id)}'`;
  d1(sql);
  console.log(`已回写批改结果：${id}（${paperId}），综合题 ${g.essayScore}/60，整卷 ${grading.total}/100（${local ? 'local' : 'remote'}）`);
} else {
  console.log('用法：');
  console.log('  node scripts/mock-grading.mjs pending [--local]');
  console.log('  node scripts/mock-grading.mjs show <submissionId> [--local]');
  console.log('  node scripts/mock-grading.mjs grade <submissionId> <grading.json> [--local]');
  process.exit(cmd ? 1 : 0);
}
