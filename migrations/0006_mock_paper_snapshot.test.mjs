import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const here = dirname(fileURLToPath(import.meta.url));

function loadMigrations() {
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email_normalized TEXT)');
  const sql0005 = readFileSync(join(here, '0005_mock_submissions.sql'), 'utf8');
  const sql0006 = readFileSync(join(here, '0006_mock_paper_snapshot.sql'), 'utf8');
  db.exec(sql0005);
  db.exec(sql0006);
  return db;
}

describe('0006 mock_paper_snapshot 迁移', () => {
  it('0006 在 0005 之后成功建表，新增 paper_snapshot_json 列', () => {
    const db = loadMigrations();
    const cols = db.prepare("PRAGMA table_info(mock_submissions)").all();
    const names = cols.map((c) => c.name);
    expect(names).toContain('paper_snapshot_json');
    const col = cols.find((c) => c.name === 'paper_snapshot_json');
    expect(col.type.toUpperCase()).toBe('TEXT');
  });

  it('旧行不指定新列，读取为 null；新行写入大 JSON 往返一致', () => {
    const db = loadMigrations();
    db.prepare('INSERT INTO users(id, email_normalized) VALUES(?, ?)').run('u1', 'a@b.com');

    // 旧记录：不写 paper_snapshot_json。
    db.prepare(
      "INSERT INTO mock_submissions(id,user_id,paper_id,objective_json,objective_answers_json,essay_answers_json,status,submitted_at) VALUES(?,?,?,?,?,?,?,?)",
    ).run('msub-old', 'u1', 'network-mock', '{"score":24,"maxScore":40}', null, '{}', 'pending', '2026-12-27T00:00:00.000Z');

    const bigSnapshot = {
      schema: 1,
      id: 'mp-network-mock-xyz',
      paperId: 'network-mock',
      subjectId: 'network',
      createdAt: '2026-12-27T01:00:00.000Z',
      minutes: 60,
      fullScore: 100,
      passScore: 80,
      autoMax: 50,
      autoReferenceScore: 30,
      manualMax: 50,
      items: Array.from({ length: 44 }, (_, i) => ({
        id: `net-item-${i}`,
        moduleId: i % 6,
        topic: `模块 ${i % 6}`,
        kind: 'single',
        points: 1,
        stem: `题干 ${i}`,
        options: ['A', 'B', 'C', 'D'],
        correctIndices: [0],
        explain: '解析',
        source: 'mock-pool',
      })),
    };
    db.prepare(
      "INSERT INTO mock_submissions(id,user_id,paper_id,objective_json,objective_answers_json,essay_answers_json,paper_snapshot_json,status,submitted_at) VALUES(?,?,?,?,?,?,?,?,?)",
    ).run('msub-new', 'u1', 'network-mock', '{"score":30,"maxScore":50}', '{"net-item-0":1}', '{"net-essay-4":"答案"}', JSON.stringify(bigSnapshot), 'pending', '2026-12-27T02:00:00.000Z');

    const oldRow = db.prepare('SELECT paper_snapshot_json AS snapshot FROM mock_submissions WHERE id=?').get('msub-old');
    expect(oldRow.snapshot).toBeNull();

    const newRow = db.prepare('SELECT paper_snapshot_json AS snapshot FROM mock_submissions WHERE id=?').get('msub-new');
    const parsed = JSON.parse(newRow.snapshot);
    expect(parsed).toEqual(bigSnapshot);
    expect(parsed.items).toHaveLength(44);
  });
});
