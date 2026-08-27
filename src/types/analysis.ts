export type Priority = "high" | "medium" | "low";

export interface ResumeScores {
  resumeScore: number;
  atsScore: number;
  placementReadiness: number;
}

export interface Strength {
  text: string;
  impact: Priority;
}

export interface Weakness {
  text: string;
  impact: Priority;
}

export interface Skill {
  name: string;
  importance: Priority;
}

export interface Improvement {
  section: string;
  issue: string;
  suggestion: string;
  priority: Priority;
}

export interface KeywordMatch {
  keyword: string;
  match: number;
  found: boolean;
}

export interface IndustryReadiness {
  industry: string;
  readiness: number;
  roles: string[];
  note: string;
}

export interface ResumeAnalysis {
  summary: string;
  scores: ResumeScores;
  strengths: Strength[];
  weaknesses: Weakness[];
  missingSkills: Skill[];
  softSkills: Skill[];
  technicalSkills: Skill[];
  improvements: Improvement[];
  keywordMatch: KeywordMatch[];
  industryReadiness: IndustryReadiness[];
  generatedAt: string;
}

export type AnalysisStage =
  | "reading"
  | "scoring"
  | "extracting"
  | "reviewing"
  | "complete";

export interface AnalysisProgress {
  progress: number;
  stage: AnalysisStage;
}

export interface AnalysisProvider {
  readonly id: string;
  readonly label: string;
  analyze(
    resumeText: string,
    onProgress?: (progress: AnalysisProgress) => void,
    targetRole?: string
  ): Promise<ResumeAnalysis>;
}
