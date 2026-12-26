import { api } from './client';
import type { EnglishSubmission, MockObjectiveResult, SubmissionSource } from '../data/english-subjective';

export async function submitEnglishAnswers(input: {
  source: SubmissionSource;
  answers: Record<string, string>;
  objective?: MockObjectiveResult;
  objectiveAnswers?: Record<string, number | null>;
  paperId?: string;
}): Promise<EnglishSubmission> {
  const data = await api<{ submission: EnglishSubmission }>('/english/submissions', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return data.submission;
}

function buildQuery(source?: SubmissionSource, paperId?: string): string {
  const params = new URLSearchParams();
  if (source) params.set('source', source);
  if (paperId) params.set('paperId', paperId);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export async function latestEnglishSubmission(source?: SubmissionSource, paperId?: string): Promise<EnglishSubmission | null> {
  const query = buildQuery(source, paperId);
  const data = await api<{ submission: EnglishSubmission | null }>(`/english/submissions/latest${query}`);
  return data.submission;
}

/** 历次提交记录（最新在前，最多 20 条）：含学生作答、客观逐题作答与 AI 批改结果 */
export async function listEnglishSubmissions(source?: SubmissionSource, paperId?: string): Promise<EnglishSubmission[]> {
  const query = buildQuery(source, paperId);
  const data = await api<{ submissions: EnglishSubmission[] }>(`/english/submissions${query}`);
  return data.submissions ?? [];
}