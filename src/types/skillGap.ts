export type Priority = "high" | "medium" | "low";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface SkillCategory {
  id: string;
  label: string;
  color: string;
}

export interface SkillEntry {
  name: string;
  category: string;
  currentLevel: number;
  industryLevel: number;
  priority: Priority;
  difficulty: Difficulty;
  learningTime: string;
}

export interface RadarSkill {
  label: string;
  current: number;
  industry: number;
}

export interface MissingSkill {
  name: string;
  category: string;
  importance: Priority;
  difficulty: Difficulty;
  learningTime: string;
  resources: string[];
}

export interface SkillGapResult {
  categories: SkillCategory[];
  skills: SkillEntry[];
  radar: RadarSkill[];
  missingSkills: MissingSkill[];
  summary: string;
  generatedAt: string;
}

export interface SkillGapProvider {
  readonly id: string;
  readonly label: string;
  analyze(resumeText: string, targetRole?: string): Promise<SkillGapResult>;
}
