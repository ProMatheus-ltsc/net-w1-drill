export type Question = {
  id: string;
  topic: string;
  q: string;
  options: string[];
  answer: number;
  source: string;
  explain: string;
};

export type TierId = 'basic' | 'improve' | 'challenge';

export type RawQuestion = [
  id: string,
  q: string,
  options: string[],
  answer: number,
  source: string,
  explain: string,
];