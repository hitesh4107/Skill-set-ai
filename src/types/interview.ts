export type InterviewCategory = "Behavioral" | "Technical" | "Coding" | "Company";

export type InterviewDifficulty = "Easy" | "Medium" | "Hard";

export interface InterviewQuestion {
  id: string;
  category: InterviewCategory;
  title: string;
  description: string;
  difficulty: InterviewDifficulty;
  tags: string[];
  companies?: string[];
  suggestedTime: string;
  answer: string;
}
