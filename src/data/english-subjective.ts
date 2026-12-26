/** 学位英语模拟卷（二）主观题：汉译英 4 题、英译汉 2 题、短文写作 1 篇，共 60 分。 */

export type SubjectivePartId = 'part4' | 'part5' | 'part6';

export type SubjectivePart = {
  id: SubjectivePartId;
  no: string;
  name: string;
  brief: string;
  minutes: number;
  maxScore: number;
};

export type SubjectiveItem = {
  id: string;
  partId: SubjectivePartId;
  /** 卷面题号：51—56；短文写作为第 57 题 */
  no: number;
  prompt: string;
  maxScore: number;
  /** 给分点（来自《答案与解析》） */
  points: string[];
  /** 参考译文 / 参考框架 */
  reference: string[];
  tip: string;
  /** 写作最少词数要求（仅写作题） */
  minWords?: number;
};

export const SUBJECTIVE_PARTS: SubjectivePart[] = [
  { id: 'part4', no: 'Part IV', name: '汉译英', brief: '4 题 × 5 分 = 20 分 · 建议 15 分钟', minutes: 15, maxScore: 20 },
  { id: 'part5', no: 'Part V', name: '英译汉', brief: '2 题 × 10 分 = 20 分 · 建议 20 分钟', minutes: 20, maxScore: 20 },
  { id: 'part6', no: 'Part VI', name: '短文写作', brief: '1 题 × 20 分 = 20 分 · 建议 15 分钟', minutes: 15, maxScore: 20 },
];

export const SUBJECTIVE_PART_MAP: Record<SubjectivePartId, SubjectivePart> = Object.fromEntries(
  SUBJECTIVE_PARTS.map((part) => [part.id, part]),
) as Record<SubjectivePartId, SubjectivePart>;

export const ENGLISH_SUBJECTIVE: SubjectiveItem[] = [
  {
    id: 'en2-51',
    partId: 'part4',
    no: 51,
    prompt: '据说这家公司明年将在上海开设一家新的分公司。',
    maxScore: 5,
    points: ['It is said that', 'will open / is going to open', 'a new branch', 'in Shanghai', 'next year'],
    reference: [
      'It is said that the company will open a new branch in Shanghai next year.',
      '可接受：It is said that the company is going to set up a new branch in Shanghai next year.',
    ],
    tip: '重点看句子结构、时态、主谓一致和关键词是否准确。',
  },
  {
    id: 'en2-52',
    partId: 'part4',
    no: 52,
    prompt: '我们应该养成每天读书的好习惯。',
    maxScore: 5,
    points: ['should', 'develop / form a good habit of', 'reading', 'every day'],
    reference: [
      'We should develop the good habit of reading every day.',
      '可接受：We should form a good habit of reading every day.',
    ],
    tip: '“养成好习惯”用 develop / form a good habit of doing sth.。',
  },
  {
    id: 'en2-53',
    partId: 'part4',
    no: 53,
    prompt: '由于天气恶劣，航班晚了两个小时。',
    maxScore: 5,
    points: ['because of / because', 'bad weather', 'the flight', 'was delayed / was put off', 'for two hours'],
    reference: [
      'Because of the bad weather, the flight was delayed for two hours.',
      '可接受：The flight was put off for two hours because the weather was bad.',
    ],
    tip: '注意被动语态 was delayed / was put off 与 for two hours。',
  },
  {
    id: 'en2-54',
    partId: 'part4',
    no: 54,
    prompt: '无论你遇到什么困难，都不要轻易放弃。',
    maxScore: 5,
    points: ['whatever / no matter what', 'difficulties', 'meet / face', "don't give up easily"],
    reference: [
      "Whatever difficulties you meet, don't give up easily.",
      '可接受：No matter what difficulties you face, never give up easily.',
    ],
    tip: 'whatever / no matter what 引导让步状语从句。',
  },
  {
    id: 'en2-55',
    partId: 'part5',
    no: 55,
    prompt:
      "Volunteering is a way to give back to society. It does not always mean giving money. In fact, what many organizations need most is people's time and skills. By helping others, volunteers also gain a lot. They meet new people, learn new skills and often feel happier because they know they are making a difference.",
    maxScore: 10,
    points: [
      'give back to society',
      'does not always mean giving money',
      'what many organizations need most',
      'time and skills',
      'gain a lot',
      'make a difference',
    ],
    reference: [
      '志愿服务是一种回馈社会的方式。它并不总是意味着捐钱。事实上，许多组织最需要的是人们的时间和技能。通过帮助他人，志愿者也收获很多。他们认识新朋友、学习新技能，而且常常因为知道自己正在带来改变而感到更快乐。',
    ],
    tip: '重点看主干是否完整、意思是否通顺、有无明显漏译。',
  },
  {
    id: 'en2-56',
    partId: 'part5',
    no: 56,
    prompt:
      'Time is fair to everyone. Whether you are rich or poor, you have only twenty-four hours a day. However, some people always seem to have enough time for work, study and rest, while others are often in a hurry. The difference is not how much time they have, but how they use it. Making a simple plan and focusing on one thing at a time can help us make better use of our time.',
    maxScore: 10,
    points: [
      'fair to everyone',
      'whether...or...',
      'enough time for work, study and rest',
      'in a hurry',
      'not...but...',
      'focus on one thing at a time',
      'make better use of',
    ],
    reference: [
      '时间对每个人都是公平的。无论你是富有还是贫穷，一天都只有二十四小时。然而，有些人似乎总有足够的时间去工作、学习和休息，而另一些人却总是匆匆忙忙。区别不在于他们拥有多少时间，而在于他们如何使用时间。做一个简单的计划，并一次专注于一件事，可以帮助我们更好地利用时间。',
    ],
    tip: '注意 not...but... 与 while 的对比关系要译出来。',
  },
  {
    id: 'en2-57',
    partId: 'part6',
    no: 57,
    prompt:
      'Write an essay of about 120 words on the topic "How to Keep Healthy". Your essay should include:\n1. the importance of keeping healthy;\n2. ways to keep healthy (for example, diet, exercise and rest);\n3. your suggestions to students.',
    maxScore: 20,
    points: ['内容要点：3 个要点是否都写到（约 8 分）', '结构与衔接：是否有清楚的开头、主体、结尾，是否使用连接词（约 6 分）', '语言准确性：语法、拼写、用词是否基本正确（约 6 分）'],
    reference: [
      'Health is the most important thing in our lives. Without good health, we can hardly study or work well.',
      'A healthy body helps us enjoy life and concentrate on our studies.',
      'First, we should eat more vegetables and fruit and less junk food. Second, we should exercise regularly, such as running or walking for thirty minutes a day. Third, we need enough sleep and should not stay up late.',
      'For students, we should keep a balance between study and rest and stay in a good mood.',
      'If we form these good habits, we can stay healthy and live a happier life.',
    ],
    tip: '按 3 个要点分段展开；参考框架不要求逐句相同。',
    minWords: 120,
  },
];

export const ENGLISH_SUBJECTIVE_MAP: Record<string, SubjectiveItem> = Object.fromEntries(
  ENGLISH_SUBJECTIVE.map((item) => [item.id, item]),
);

export const ENGLISH_SUBJECTIVE_MAX = 60;
export const ENGLISH_FULL_SCORE = 100;
export const ENGLISH_OBJECTIVE_SCORE = 40;
/** 整卷标准时长 120 分钟：客观题 70 + 主观题 50 */
export const ENGLISH_FULL_MINUTES = 120;
export const ENGLISH_SUBJECTIVE_MINUTES = 50;
/** 整卷参考目标线（合格线以正式通知为准） */
export const ENGLISH_PASS_SCORE = 60;

export type SubjectiveItemGrade = {
  score: number;
  comment: string;
};

export type SubjectiveGrading = {
  total: number;
  max: number;
  summary: string;
  items: Record<string, SubjectiveItemGrade>;
};

export type SubmissionSource = 'subjective' | 'mock';

export type MockObjectiveResult = {
  correct: number;
  total: number;
  score: number;
  maxScore: number;
  seconds: number;
  auto: boolean;
};

export type EnglishSubmission = {
  id: string;
  /** 所属试卷编号（旧提交缺省视为 english-mock-2） */
  paperId?: string;
  source: SubmissionSource;
  answers: Record<string, string>;
  objective: MockObjectiveResult | null;
  /** 整卷模考 50 道客观题的逐题作答（题号 -> 所选选项下标，未作答为 null）；旧提交无此字段为 null */
  objectiveAnswers?: Record<string, number | null> | null;
  status: 'pending' | 'graded';
  grading: SubjectiveGrading | null;
  submittedAt: string;
  gradedAt: string | null;
};

/** 整卷客观题按分值折算（Part I 每题 0.5 分，Part II、III 每题 1 分） */
export function objectiveScoreOf(correctFlags: boolean[]): number {
  const score = correctFlags.reduce((sum, ok, i) => sum + (ok ? (i < 20 ? 0.5 : 1) : 0), 0);
  return Math.round(score * 10) / 10;
}