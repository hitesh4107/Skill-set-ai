import type {
  Project,
  ProjectDifficulty,
  ProjectsProvider,
  RecommendedProjectsResult,
} from "../../types/projects";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function asDifficulty(value: unknown): ProjectDifficulty {
  return value === "beginner" || value === "intermediate" || value === "advanced"
    ? value
    : "intermediate";
}

function normalizeProjects(value: unknown): Project[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item, index) => {
      const githubUrl = asString(item.githubUrl);
      // Remove projects with invalid/broken GitHub URLs
      const validUrl = githubUrl && githubUrl.startsWith("https://") && githubUrl.length > 10
        ? githubUrl
        : undefined;
      
      return {
        id: asString(item.id) || `project-${index}`,
        title: asString(item.title),
        description: asString(item.description),
        difficulty: asDifficulty(item.difficulty),
        estimatedTime: asString(item.estimatedTime, "2 weeks"),
        skillsLearned: asStringArray(item.skillsLearned),
        techStack: asStringArray(item.techStack),
        githubUrl: validUrl,
        learningOutcome: asString(item.learningOutcome),
      };
    })
    .filter((item) => item.title && item.githubUrl); // Only keep projects with valid titles and GitHub URLs
}

function normalizeResult(raw: unknown): RecommendedProjectsResult {
  const data = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
  const rawProjects = Array.isArray(data.recommendedProjects) ? data.recommendedProjects : [];

  return {
    projects: normalizeProjects(rawProjects),
    summary: asString(data.summary, "Here are projects tailored to your resume."),
    generatedAt: asString(data.generatedAt, new Date().toISOString()),
  };
}

export class GeminiProjectsProvider implements ProjectsProvider {
  readonly id = "gemini";
  readonly label = "Gemini AI";

  async analyze(resumeText: string, targetRole?: string): Promise<RecommendedProjectsResult> {
    const raw = await GeminiService.generateProjects(resumeText, targetRole);
    return normalizeResult(raw);
  }
}