export interface QuestionOption {
  id: string;
  text: string;
  scores: Record<string, number>; // maps archetype key -> points (e.g. { poet: 3, strategist: 1 })
}

export interface Question {
  id: number;
  scenario?: string; // context setting
  question: string;
  options: QuestionOption[];
}

export interface TraitScore {
  label: string;
  value: number; // percentage 0 - 100
  color: string;
}

export interface TestResult {
  id: string;
  name: string;
  subTitle: string;
  eraOrCategory: string;
  emoji: string;
  badge: string;
  keywords: string[];
  summary: string;
  story: string;
  traits: TraitScore[];
  strengths: string[];
  cautions: string[];
  bestMatch: {
    name: string;
    description: string;
    emoji: string;
  };
  worstMatch: {
    name: string;
    description: string;
    emoji: string;
  };
  advice: string;
}

export interface PsychologicalTest {
  id: string;
  title: string;
  subTitle: string;
  description?: string;
  category: 'past-life' | 'animal' | 'superpower' | 'healing' | 'romance' | 'villain' | 'wealth' | 'unconscious' | 'social';
  categoryLabel: string;
  coverEmoji: string;
  coverGradient: string;
  estimatedMinutes: number;
  questionCount: number;
  participantsCount: number;
  trendingRank?: number;
  tags: string[];
  questions: Question[];
  results: Record<string, TestResult>;
  calculateResult: (selectedAnswers: Record<number, string>) => TestResult;
}

export interface UserTestHistoryItem {
  id: string;
  testId: string;
  testTitle: string;
  resultId: string;
  resultName: string;
  resultEmoji: string;
  timestamp: number;
}

export interface UserComment {
  id: string;
  testId: string;
  resultName: string;
  nickname: string;
  content: string;
  timestamp: number;
  likes: number;
}
