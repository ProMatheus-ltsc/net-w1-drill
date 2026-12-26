import type { SelfStudyEntry } from './types';
import { NETWORK_STUDY_1 } from './network-part1';
import { NETWORK_STUDY_2 } from './network-part2';
import { NETWORK_STUDY_3 } from './network-part3';
import { DS_STUDY_1 } from './ds-part1';
import { DS_STUDY_2 } from './ds-part2';
import { DS_STUDY_3 } from './ds-part3';
import { DS_STUDY_4 } from './ds-part4';
import { DB_STUDY_1 } from './db-part1';
import { DB_STUDY_2 } from './db-part2';
import { DB_STUDY_3 } from './db-part3';
import { DB_STUDY_4 } from './db-part4';

export type { SelfStudyEntry, StudySection, StudyExample, StudyPitfall, StudyCheck } from './types';

/** 60 个节点的自习精讲，key 为 `${subjectId}:${moduleId}` */
export const SELF_STUDY: Record<string, SelfStudyEntry> = {
  ...NETWORK_STUDY_1,
  ...NETWORK_STUDY_2,
  ...NETWORK_STUDY_3,
  ...DS_STUDY_1,
  ...DS_STUDY_2,
  ...DS_STUDY_3,
  ...DS_STUDY_4,
  ...DB_STUDY_1,
  ...DB_STUDY_2,
  ...DB_STUDY_3,
  ...DB_STUDY_4,
};

export function getSelfStudy(subjectId: string, moduleId: number): SelfStudyEntry | undefined {
  return SELF_STUDY[`${subjectId}:${moduleId}`];
}
