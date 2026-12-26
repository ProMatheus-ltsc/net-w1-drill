import { api } from './client';
import type { EnglishSubmission, MockObjectiveResult, SubmissionSource } from '../data/english-subjective';

export async function submitEnglishAnswers(input: {
  source: SubmissionSource;
  answers: Record<string, string>;
  objective?: MockObjectiveResult;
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