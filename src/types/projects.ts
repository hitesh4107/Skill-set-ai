export type ProjectDifficulty = "beginner" | "intermediate" | "advanced";

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: ProjectDifficulty;
  estimatedTime: string;
  skillsLearned: string[];
  techStack: string[];
  githubUrl: string;
  learningOutcome: string;
}

export interface RecommendedProjectsResult {
  projects: Project[];
  summary: string;
  generatedAt: string;
}

export interface ProjectsProvider {
  readonly id: string;
  readonly label: string;
  analyze(resumeText: string, targetRole?: string): Promise<RecommendedProjectsResult>;
}
