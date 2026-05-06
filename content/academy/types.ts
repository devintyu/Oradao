export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number; // index of correct option
}

export interface LessonContent {
  slug: string;
  pathSlug: string;
  title: string;
  accessTier: 'free' | 'seeker' | 'initiate' | 'oracle';
  orderIndex: number;
  estimatedMinutes: number;
  summary: string;
  keyTakeaways: string[];
  quiz: QuizQuestion[];
  content: string; // Markdown
}
