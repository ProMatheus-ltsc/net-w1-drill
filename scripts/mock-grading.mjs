#!/usr/bin/env node
// 三科专业课限时模考人工题（概念默写 + 综合应用题）批改辅助脚本（AI 老师用）
// 用法（CLI 保持兼容，默认 remote，--local 仅本机调试）：
//   node scripts/mock-grading.mjs pending [--local]                     列出待批改的模考提交（含学生作答与参考要点）
//   node scripts/mock-grading.mjs show <submissionId> [--local]         查看某次提交
//   node scripts/mock-grading.mjs grade <submissionId> <grading.json> [--local]
// grading.json 形如（新卷人工题满分 50；旧记录 legacy 满分 60）：
//   { "essayMax": 50, "essayScore": 32, "summary": "总评",
//     "items": [
//       { "questionId": "net-mp-0001", "score": 4, "max": 5, "comment": "点评", "hitPoints": ["…"], "missedPoints": ["…"] },
//       { "questionId": "net-essay-4", "score": 20, "max": 20, "comment": "点评", "hitPoints": ["…"], "missedPoints": ["…"] }
//     ] }
// 约束：items 必须正好覆盖该卷人工题；每题 0—满分；essayScore 必须等于各题 score 之和。
// 回写后 grading_json 合并自动题得分，得到整卷 total（满分 100）。
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve as resolvePath } from 'node:path';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');

// 旧记录（无 paper_snapshot_json）legacy 回退：每科 3 道综合题，每题 20 分，共 60 分。
const ESSAY_IDS = {
  'network-mock': ['net-essay-1', 'net-essay-2', 'net-essay-3'],
  'ds-mock': ['ds-essay-1', 'ds-essay-2', 'ds-essay-3'],
  'db-mock': ['db-essay-1', 'db-essay-2', 'db-essay-3'],
};
const LEGACY_ESSAY_MAX = 20;
const LEGACY_MANUAL_TOTAL = 60;

const round1 = (v) => Math.round(Number(v) * 10) / 10;

function parseJsonSafe(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * 从提交行解析需要人工批改的题目清单。
 * 新快照行：取快照 items 中 kind 为 concept / essay 的题；
 * 旧记录（无快照）：回退 legacy ESSAY_IDS 3 题，每题 20 分。
 * 返回项：{ id, title, max, stem, referencePoints?, referenceAnswer?, scoringPoints? }
 */
export function expectedManualItems(row) {
  const snapshot = parseJsonSafe(row?.paperSnapshotJson, null);
  const items = Array.isArray(snapshot?.items) ? snapshot.items : [];
  const manual = items.filter((it) => it && (it.kind === 'concept' || it.kind === 'essay'));
  if (manual.length > 0) {
    return manual.map((it) => ({
      id: String(it.id),
      title: typeof it.title === 'string' && it.title ? it.title : String(it.id),
      max: Number(it.points) || 0,
      stem: typeof it.stem === 'string' ? it.stem : '',
      referencePoints: Array.isArray(it.referencePoints) ? it.referencePoints : undefined,
      referenceAnswer: typeof it.referenceAnswer === 'string' ? it.referenceAnswer : undefined,
      scoringPoints: Array.isArray(it.scoringPoints) ? it.scoringPoints : undefined,
    }));
  }
  const legacyIds = ESSAY_IDS[row?.paperId] ?? [];
  return legacyIds.map((id) => ({
    id,
    title: id,
    max: LEGACY_ESSAY_MAX,
    stem: '',
    referencePoints: undefined,
    referenceAnswer: undefined,
    scoringPoints: undefined,
  }));
}

/**
 * 纯校验与构造：把 AI 老师的 grading.json + 提交行校验后合并成回写用 grading 对象。
 * 非法抛错；合法返回回写结果（含 objectiveScore/objectiveMax、subjective 别名、total、fullScore、pass）。
 */
export function buildMockGradingResult(g, row) {
  if (!g || typeof g !== 'object') throw new Error('批改内容必须为 JSON 对象');
  const expected = expectedManualItems(row);
  const manualMax = expected.reduce((s, i) => s + i.max, 0);
  if (Number(g.essayMax) !== manualMax) throw new Error(`essayMax 必须为 ${manualMax}（实际 ${g.essayMax}）`);
  if (typeof g.summary !== 'string' || !g.summary.trim()) throw new Error('summary 不能为空');

  const items = Array.isArray(g.items) ? g.items : [];
  const expectedIds = expected.map((e) => e.id);
  const expectedSet = new Set(expectedIds);
  const gotIds = items.map((it) => it?.questionId);
  const gotSet = new Set(gotIds);
  if (gotIds.length !== expectedIds.length || expectedIds.some((id) => !gotSet.has(id))) {
    throw new Error(`人工题评分必须正好覆盖：${expectedIds.join(', ')}`);
  }

  let sum = 0;
  const normalized = [];
  for (const exp of expected) {
    const item = items.find((it) => it?.questionId === exp.id);
    if (!item) throw new Error(`缺少 ${exp.id} 的评分`);
    const score = Number(item.score);
    if (!Number.isFinite(score) || score < 0 || score > exp.max) {
      throw new Error(`${exp.id} 分数应在 0—${exp.max}（实际 ${item.score}）`);
    }
    if (typeof item.comment !== 'string' || !item.comment.trim()) throw new Error(`${exp.id} 缺少点评`);
    sum += score;
    normalized.push({
      questionId: item.questionId,
      score,
      max: exp.max,
      comment: item.comment,
      hitPoints: Array.isArray(item.hitPoints) ? item.hitPoints : [],
      missedPoints: Array.isArray(item.missedPoints) ? item.missedPoints : [],
    });
  }

  if (round1(sum) !== round1(g.essayScore)) {
    throw new Error(`essayScore=${g.essayScore} 与各题之和 ${round1(sum)} 不一致`);
  }

  const objective = parseJsonSafe(row?.objectiveJson, {});
  const objectiveScore = Number(objective.score) || 0;
  // 新卷自动题满分 50；旧记录 legacy 为 40，缺省按 40 兼容。
  const objectiveMax = Number(objective.maxScore) || 40;

  return {
    essayScore: round1(sum),
    essayMax: manualMax,
    subjectiveScore: round1(sum),
    subjectiveMax: manualMax,
    objectiveScore,
    objectiveMax,
    total: round1(objectiveScore + sum),
    fullScore: 100,
    pass: 80,
    summary: g.summary,
    items: normalized,
  };
}

function d1(sql, json = true) {
  const out = execFileSync('npx', ['wrangler', 'd1', 'execute', 'net-w1-drill-db', ...(localFlag ? ['--local'] : ['--remote']), ...(json ? ['--json'] : []), '--command', sql], {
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

let localFlag = false;

function printReference(exp) {
  if (Array.isArray(exp.referencePoints) && exp.referencePoints.length > 0) {
    console.log(`  得分要点：${exp.referencePoints.join('、')}`);
  }
  if (Array.isArray(exp.scoringPoints) && exp.scoringPoints.length > 0) {
    console.log(`  评分点：${exp.scoringPoints.map((p) => `${p.point}（${p.score} 分）`).join('；')}`);
  }
  if (typeof exp.referenceAnswer === 'string' && exp.referenceAnswer.trim()) {
    console.log(`  参考答案：${exp.referenceAnswer}`);
  }
}

function cmdPending() {
  const rows = d1(`SELECT s.id, u.email, u.nickname, s.paper_id AS paperId, s.submitted_at AS submittedAt, s.objective_json AS objectiveJson, s.essay_answers_json AS essayAnswersJson, s.paper_snapshot_json AS paperSnapshotJson
    FROM mock_submissions s JOIN users u ON u.id = s.user_id
    WHERE s.status = 'pending' ORDER BY s.submitted_at ASC LIMIT 20`);
  if (!rows.length) { console.log('没有待批改的模考提交。'); process.exit(0); }
  for (const r of rows) {
    console.log(`\n=== ${r.id} | ${r.nickname} <${r.email}> | ${r.paperId} | ${r.submittedAt}`);
    console.log('客观题：', r.objectiveJson);
    const answers = parseJsonSafe(r.essayAnswersJson, {});
    const expected = expectedManualItems(r);
    for (const exp of expected) {
      console.log(`- ${exp.id}（${exp.title}，满分 ${exp.max}）: ${answers[exp.id] ?? '（未作答）'}`);
      printReference(exp);
    }
  }
}

function cmdShow(id) {
  if (!id) { console.error('用法：show <submissionId> [--local]'); process.exit(1); }
  const rows = d1(`SELECT s.id, u.email, u.nickname, s.paper_id AS paperId, s.status, s.objective_json AS objectiveJson, s.objective_answers_json AS objectiveAnswersJson, s.essay_answers_json AS essayAnswersJson, s.paper_snapshot_json AS paperSnapshotJson, s.grading_json AS gradingJson, s.submitted_at AS submittedAt, s.graded_at AS gradedAt
    FROM mock_submissions s JOIN users u ON u.id = s.user_id WHERE s.id = '${esc(id)}'`);
  if (!rows.length) { console.error('未找到提交：' + id); process.exit(1); }
  console.log(JSON.stringify(rows[0], null, 2));
}

function cmdGrade(id, file) {
  if (!id || !file) { console.error('用法：grade <submissionId> <grading.json> [--local]'); process.exit(1); }
  const g = JSON.parse(readFileSync(file, 'utf8'));
  const exists = d1(`SELECT id, paper_id AS paperId, objective_json AS objectiveJson, paper_snapshot_json AS paperSnapshotJson FROM mock_submissions WHERE id = '${esc(id)}'`);
  if (!exists.length) throw new Error('未找到提交：' + id);
  const row = exists[0];
  const grading = buildMockGradingResult(g, row);
  const sql = `UPDATE mock_submissions SET status='graded', grading_json='${esc(JSON.stringify(grading))}', graded_at='${new Date().toISOString()}' WHERE id='${esc(id)}'`;
  d1(sql);
  console.log(`已回写批改结果：${id}（${row.paperId}），人工题 ${grading.essayScore}/${grading.essayMax}，整卷 ${grading.total}/100（${localFlag ? 'local' : 'remote'}）`);
}

function main() {
  const [cmd, ...rawArgs] = process.argv.slice(2);
  localFlag = rawArgs.includes('--local');
  const args = rawArgs.filter((a) => a !== '--local');
  if (cmd === 'pending') return cmdPending();
  if (cmd === 'show') return cmdShow(args[0]);
  if (cmd === 'grade') return cmdGrade(args[0], args[1]);
  console.log('用法：');
  console.log('  node scripts/mock-grading.mjs pending [--local]');
  console.log('  node scripts/mock-grading.mjs show <submissionId> [--local]');
  console.log('  node scripts/mock-grading.mjs grade <submissionId> <grading.json> [--local]');
  process.exit(cmd ? 1 : 0);
}

// 仅在直接作为 CLI 运行时执行主流程；被测试/其他脚本 import 时不触发 D1 调用。
const entryPath = fileURLToPath(import.meta.url);
const invokedPath = process.argv[1] ? resolvePath(process.argv[1]) : '';
if (invokedPath === entryPath) {
  main();
}
