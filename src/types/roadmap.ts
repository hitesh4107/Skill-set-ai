export type RoadmapDuration = 30 | 60 | 90;

export type LeetCodeDifficulty = "easy" | "medium" | "hard";

export type WeekStatus = "completed" | "in-progress" | "upcoming" | "locked";

export interface RoadmapResource {
  title: string;
  source: string;
  duration?: string;
}

export interface LeetCodePlan {
  title: string;
  difficulty: LeetCodeDifficulty;
  count: number;
}

export interface DailyGoal {
  day: number;
  goal: string;
  durationMinutes: number;
  done: boolean;
}

export interface WeekPlan {
  week: number;
  label: string;
  focus: string;
  status: WeekStatus;
  topics: string[];
  projects: string[];
  videos: RoadmapResource[];
  articles: RoadmapResource[];
  leetcode: LeetCodePlan[];
  interviewQuestions: string[];
  dailyGoals: DailyGoal[];
}

export interface RoadmapResult {
  duration: RoadmapDuration;
  totalWeeks: number;
  totalDays: number;
  summary: string;
  weeks: WeekPlan[];
  generatedAt: string;
}

export interface RoadmapProvider {
  readonly id: string;
  readonly label: string;
  analyze(resumeText: string, duration: RoadmapDuration, targetRole?: string): Promise<RoadmapResult>;
}
