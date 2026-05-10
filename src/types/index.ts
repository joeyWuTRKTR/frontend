export interface AiFeedback {
  pros: string[];
  cons: string[];
  perspectives: {
    psychologist: string;
    teacher: string;
    parent: string;
  };
}

export interface JournalEntry {
  id: number;
  content: string;
  tags: string[];
  aiFeedback: AiFeedback;
  createdAt: string;
}

export interface TrendData {
  sevenDayAverage: Record<string, number>;
  thirtyDayAverage: Record<string, number>;
  daily: Array<{
    date: string;
    scores: Record<string, number>;
  }>;
}

export const CATEGORY_COLORS: Record<string, string> = {
  Work: '#6366f1',
  Finance: '#10b981',
  Emotion: '#f59e0b',
};
