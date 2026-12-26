import { api } from './client';

export type MockPaperId = 'network-mock' | 'ds-mock' | 'db-mock';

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
  /** 综合题得分（满分 60） */
  essayScore: number;
  essayMax: number;
  /** 整卷总分（客观分 + 综合题得分，满分 100） */
  total: number;
  summary?: string;
  items?: MockGradingItem[];
};

export type MockSubmission = {
  id: string;
  paperId: MockPaperId;
  objective: MockObjectiveSummary;
  objectiveAnswers: Record<string, number | null> | null;
  essays: Record<string, string>;
  status: 'pending' | 'graded';
  grading: MockGrading | null;
  submittedAt: string;
  gradedAt: string | null;
};

export async function submitMockSubmission(input: {
  paperId: MockPaperId;
  objective: MockObjectiveSummary;
  objectiveAnswers?: Record<string, number | null>;
  essays: Record<string, string>;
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
