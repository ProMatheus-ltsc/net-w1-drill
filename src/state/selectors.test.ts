import { describe, expect, it } from 'vitest';
import { tierUnlocked } from './selectors';
import { emptyState } from './study';
import { SUBJECTS, TIER_ORDER } from '../data/subjects';

describe('三档无前置锁定：任何知识点、任何档位一律解锁', () => {
  it('四科所有模块在零基础未做任何前置关卡时，basic/improve/challenge 的 tierUnlocked 均为 true', () => {
    for (const id of ['network', 'ds', 'db', 'english'] as const) {
      const state = emptyState();
      for (const mod of SUBJECTS[id].modules) {
        for (const tier of TIER_ORDER) {
          expect(tierUnlocked(state, mod.id, tier)).toBe(true);
        }
      }
    }
  });
});
