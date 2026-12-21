import type { JobsProvider, JobRecommendationsResult } from "../types/jobs";
import { FUTURISTIC_JOB_ROLES } from "../../data/futuristicJobs";

export class MockJobsProvider implements JobsProvider {
  readonly id = "mock";
  readonly label = "Mock Jobs";

  async analyze(resumeText: string): Promise<JobRecommendationsResult> {
    const keywords = this.extractKeywords(resumeText);
    const role = FUTURISTIC_JOB_ROLES[0];

    const recommendations = FUTURISTIC_JOB_ROLES.map(r => {
      const missingSkills = r.keySkills.filter(
        skill => !keywords.some(k => k.includes(skill.toLowerCase()))
      );
      const matchScore = Math.round(100 - missingSkills.length * 5);

      return {
        id: r.id,
        title: r.title,
        matchScore,
        requiredSkills: r.keySkills.slice(0, 5),
        missingSkills: missingSkills.slice(0, 3),
        recommendation: this.generateRecommendation(r.title, missingSkills),
      };
    });

    return {
      role,
      recommendations: recommendations.sort((a, b) => b.matchScore - a.matchScore),
      summary: `Based on your resume, here are the most relevant future job roles for the AI era. These roles combine cutting-edge AI skills with emerging industry needs.`,
      generatedAt: new Date().toISOString(),
    };
  }

  private extractKeywords(text: string): string[] {
    const skills = [
      "python", "machine learning", "deep learning", "tensorflow", "pytorch",
      "nlp", "computer vision", "llm", "gpt", "prompt", "data engineering",
      "cloud", "aws", "azure", "gcp", "docker", "kubernetes",
      "api", "react", "nodejs", "typescript", "javascript"
    ];
    const lowerText = text.toLowerCase();
    return skills.filter(skill => lowerText.includes(skill));
  }

  private generateRecommendation(role: string, missingSkills: string[]): string {
    if (missingSkills.length === 0) {
      return `You're well-suited for $role with your current skill set.`;
    }
    return `Focus on building: ${missingSkills.slice(0, 2).join(", ")} to qualify for $role.`;
  }
}