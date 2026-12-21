export interface FutureJobRole {
  id: string;
  title: string;
  category: string;
  keySkills: string[];
  description: string;
  whyNow: string;
  salaryRange?: string;
  growthRate?: string;
}

export interface JobRecommendation {
  id: string;
  title: string;
  matchScore: number;
  requiredSkills: string[];
  missingSkills: string[];
  recommendation: string;
}

export interface JobRecommendationsResult {
  role: FutureJobRole;
  recommendations: JobRecommendation[];
  summary: string;
  generatedAt: string;
}

export interface JobsProvider {
  readonly id: string;
  readonly label: string;
  analyze(resumeText: string): Promise<JobRecommendationsResult>;
}