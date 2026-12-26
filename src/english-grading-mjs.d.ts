declare module '*english-grading.mjs' {
  export const MAX_SUFFIX: Record<number, number>;
  export function prefixForPaper(paperId?: string): string;
  export function maxTableForPaper(paperId?: string): Record<string, number>;
  export function validateGradingForPaper(g: unknown, paperId?: string): unknown;
  export function runCli(argv: string[]): unknown;
}
