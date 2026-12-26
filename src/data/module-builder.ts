import type { Module, PreviewMode } from './course';
import type { Question, RawQuestion, TierId } from './types';

export type SimpleModuleInput = {
  id: number;
  no: string;
  title: string;
  preview: PreviewMode;
  sub: string;
  minutes: string;
  source: string;
  content: string;
  tip: string;
  mini: Question;
  basic: RawQuestion[];
  improve: RawQuestion[];
  challenge: RawQuestion[];
};

/** 把「基础/提升/挑战」三档原始题目构造成站点 Module（每题 4 个选项，答案下标 0—3）。 */
export function buildModule(input: SimpleModuleInput): Module {
  const topic = input.title;
  const make = (raw: RawQuestion[]): Question[] => raw.map(([id, q, options, answer, source, explain, syllabusId]) => ({
    id,
    topic,
    q,
    options,
    answer,
    source,
    explain,
    ...(syllabusId ? { syllabusId } : {}),
  }));
  const levels = {
    basic: make(input.basic),
    improve: make(input.improve),
    challenge: make(input.challenge),
  } as Record<TierId, Question[]>;
  return {
    id: input.id,
    no: input.no,
    title: input.title,
    sub: input.sub,
    minutes: input.minutes,
    source: input.source,
    content: input.content,
    tip: input.tip,
    mini: input.mini,
    levels,
    preview: input.preview,
  };
}
