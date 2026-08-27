import type { RoadmapDuration, RoadmapProvider, RoadmapResult } from "../../types/roadmap";
import { buildRoadmap } from "./mockData";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockRoadmapProvider implements RoadmapProvider {
  readonly id = "mock";
  readonly label = "Simulated AI";

  async analyze(resumeText: string, duration: RoadmapDuration, targetRole?: string): Promise<RoadmapResult> {
    await sleep(600);
    return buildRoadmap(resumeText, duration, targetRole);
  }
}
