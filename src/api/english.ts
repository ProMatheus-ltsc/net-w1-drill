import { api } from './client';
import type { EnglishSubmission, MockObjectiveResult, SubmissionSource } from '../data/english-subjective';

export async function submitEnglishAnswers(input: {
  source: SubmissionSource;
  answers: Record<string, string>;
  objective?: MockObjectiveResult;
  objectiveAnswers?: Record<string, number | null>;
}): Promise<EnglishSubmission> {
  const data = await api<{ submission: EnglishSubmission }>('/english/submissions', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return data.submission;
}

export async function latestEnglishSubmission(source?: SubmissionSource): Promise<EnglishSubmission | null> {
  const query = source ? `?source=${source}` : '';
  const data = await api<{ submission: EnglishSubmission | null }>(`/english/submissions/latest${query}`);
  return data.submission;
}

/** 历次提交记录（最新在前，最多 20 条）：含学生作答、客观逐题作答与 AI 批改结果 */
export async function listEnglishSubmissions(source?: SubmissionSource): Promise<EnglishSubmission[]> {
  const query = source ? `?source=${source}` : '';
  const data = await api<{ submissions: EnglishSubmission[] }>(`/english/submissions${query}`);
  return data.submissions ?? [];
}