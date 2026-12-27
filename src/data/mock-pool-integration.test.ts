import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MOCK_ESSAY_POOLS, MOCK_POOLS, drawMockPaper, scoreMockPaper } from './mock-engine';
import type { MockAnswersMap, MockSubjectId } from './mock-types';

const here = dirname(fileURLToPath(import.meta.url));
const POOL_FILES = ['mock-pool-network.ts', 'mock-pool-ds.ts', 'mock-pool-db.ts'];
const poolsReady = POOL_FILES.every((f) => existsSync(join(here, f)));

// 真实池尚未全部就绪时，本文件整体跳过；主会话在池文件落地后统一运行。
const intDescribe = poolsReady ? describe : describe.skip;

const SUBJECTS: MockSubjectId[] = ['network', 'ds', 'db'];

intDescribe('三科真实池接入集成测试', () => {
  it('三个注册表非空，综合应用题池每科至少 2 题', () => {
    for (const subject of SUBJECTS) {
      expect(MOCK_POOLS[subject].length).toBeGreaterThan(0);
      expect(MOCK_ESSAY_POOLS[subject].length).toBeGreaterThanOrEqual(2);
    }
  });

  for (const subject of SUBJECTS) {
    it(`${subject} 连续抽 5 次（链式 excludeIds）：44 题、100 分、无重复 id、模块覆盖充分`, () => {
      let exclude: string[] = [];
      for (let round = 0; round < 5; round += 1) {
        const snap = drawMockPaper(subject, { excludeIds: exclude });
        expect(snap.items).toHaveLength(44);
        expect(snap.fullScore).toBe(100);
        expect(snap.autoMax + snap.manualMax).toBe(100);
        const ids = snap.items.map((i) => i.id);
        expect(new Set(ids).size).toBe(ids.length);

        const auto = snap.items.filter((i) => ['single', 'multi', 'judge', 'fill'].includes(i.kind));
        const modules = new Set(auto.map((i) => i.moduleId));
        expect(modules.size).toBeGreaterThanOrEqual(12);

        // 随机合法作答：判分结果有限且落在 0..autoMax 内。
        const answers: MockAnswersMap = {};
        for (const item of snap.items) {
          if (item.kind === 'single' || item.kind === 'judge') answers[item.id] = item.correctIndices?.[0] ?? 0;
          else if (item.kind === 'multi') answers[item.id] = item.correctIndices ?? [0];
          else if (item.kind === 'fill') answers[item.id] = item.acceptedAnswers?.[0] ?? '';
        }
        const scored = scoreMockPaper(snap, answers);
        expect(Number.isFinite(scored.autoScore)).toBe(true);
        expect(scored.autoScore).toBeGreaterThanOrEqual(0);
        expect(scored.autoScore).toBeLessThanOrEqual(snap.autoMax);
        expect(scored.wrongIds.length).toBeLessThanOrEqual(scored.autoTotal);

        exclude = ids;
      }
    });
  }
});
