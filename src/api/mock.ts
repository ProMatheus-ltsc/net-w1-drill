import { api } from './client';
import type { MockAnswerValue, MockPaperId, MockPaperSnapshot } from '../data/mock-types';

export type { MockPaperId } from '../data/mock-types';

/**
 * 自动判分（单选/多选/判断/填空）汇总。
 * score：自动判分所得分值；maxScore：自动判分满分（新卷 50，旧卷 40）；
 * correct/total：完全答对题数 / 自动题总数。
 */
export type MockObjectiveSummary = {
  correct: number;
  total: number;
  score: number;
  maxScore: number;
  seconds: number;
  auto?: boolean;
};

export type MockGradingItem = {
  questionId: string;
  score: number;
  max: number;
  comment: string;
  hitPoints?: string[];
  missedPoints?: string[];
};

export type MockGrading = {
  /** 人工批改部分得分合计（概念默写 + 综合应用） */
  essayScore: number;
  essayMax: number;
  /** 整卷总分（自动分 + 人工得分，满分 100） */
  total: number;
  /** 自动题得分（回写时回填，兼容旧记录） */
  objectiveScore?: number;
  /** 自动题满分（新卷 50，旧卷 40） */
  objectiveMax?: number;
  /** 人工题得分合计（与 essayScore 同值，语义别名） */
  subjectiveScore?: number;
  /** 人工题满分（新卷 50，旧卷 60） */
  subjectiveMax?: number;
  fullScore?: number;
  pass?: number;
  summary?: string;
  items?: MockGradingItem[];
};

export type MockSubmission = {
  id: string;
  paperId: MockPaperId;
  objective: MockObjectiveSummary;
  objectiveAnswers: Record<string, MockAnswerValue> | null;
  essays: Record<string, string>;
  status: 'pending' | 'graded';
  grading: MockGrading | null;
  submittedAt: string;
  gradedAt: string | null;
  /** 抽题快照（新卷携带；旧记录为 null） */
  paperSnapshot?: MockPaperSnapshot | null;
};

export async function submitMockSubmission(input: {
  paperId: MockPaperId;
  objective: MockObjectiveSummary;
  objectiveAnswers?: Record<string, MockAnswerValue>;
  essays: Record<string, string>;
  paperSnapshot?: MockPaperSnapshot;
}): Promise<MockSubmission> {
  const data = await api<{ submission: MockSubmission }>('/mock/submissions', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return data.submission;
}

export async function latestMockSubmission(paperId?: MockPaperId): Promise<MockSubmission | null> {
  const query = paperId ? `?paperId=${paperId}` : '';
  const data = await api<{ submission: MockSubmission | null }>(`/mock/submissions/latest${query}`);
  return data.submission;
}

export async function listMockSubmissions(paperId?: MockPaperId): Promise<MockSubmission[]> {
  const query = paperId ? `?paperId=${paperId}` : '';
  const data = await api<{ submissions: MockSubmission[] }>(`/mock/submissions${query}`);
  return data.submissions ?? [];
}
