import type { ProjectsProvider, RecommendedProjectsResult } from "../../types/projects";
import { buildRecommendedProjects } from "./mockData";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockProjectsProvider implements ProjectsProvider {
  readonly id = "mock";
  readonly label = "Simulated AI";

  async analyze(resumeText: string, targetRole?: string): Promise<RecommendedProjectsResult> {
    await sleep(500);
    const projects = buildRecommendedProjects(resumeText, targetRole);
    return {
      projects,
      summary: `Here are ${projects.length} portfolio projects tailored to your resume, ordered by how well they reinforce the skills recruiters care about.`,
      generatedAt: new Date().toISOString(),
    };
  }
}
