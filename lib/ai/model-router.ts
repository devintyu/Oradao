import Anthropic from '@anthropic-ai/sdk';

export const client = new Anthropic();

export const AI_MODELS = {
  haiku:  'claude-haiku-4-5-20251001',
  sonnet: 'claude-sonnet-4-6',
  opus:   'claude-opus-4-6',
} as const;

const HAIKU_TASKS = [
  'daily-fortune',
  'blog-tags',
  'hashtags',
  'quiz-score',
  'faq-match',
  'social-caption',
  'email-reply',
  'academy-summary',
  'lesson-outline',
  'lesson-quiz',
] as const;

const OPUS_TASKS = [
  'oracle-chat',
  'annual-strategy',
  'vip-deep-reading',
] as const;

export function selectModel(task: string): string {
  if ((HAIKU_TASKS as readonly string[]).includes(task)) return AI_MODELS.haiku;
  if ((OPUS_TASKS  as readonly string[]).includes(task)) return AI_MODELS.opus;
  return AI_MODELS.sonnet;
}

const PRICING: Record<string, { input: number; output: number }> = {
  [AI_MODELS.haiku]:  { input: 0.0008, output: 0.004 },
  [AI_MODELS.sonnet]: { input: 0.003,  output: 0.015 },
  [AI_MODELS.opus]:   { input: 0.015,  output: 0.075 },
};

export function estimateCost(
  task: string,
  inputTokens: number,
  outputTokens: number,
): number {
  const model = selectModel(task);
  const p = PRICING[model];
  return (inputTokens * p.input + outputTokens * p.output) / 1000;
}
