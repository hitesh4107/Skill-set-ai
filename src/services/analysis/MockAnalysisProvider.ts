import type {
  AnalysisProgress,
  AnalysisProvider,
  AnalysisStage,
  ResumeAnalysis,
} from "../../types/analysis";
import { buildAnalysis } from "./mockData";

const STEPS: Array<{ stage: AnalysisStage; target: number }> = [
  { stage: "reading", target: 15 },
  { stage: "scoring", target: 40 },
  { stage: "extracting", target: 70 },
  { stage: "reviewing", target: 90 },
];

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockAnalysisProvider implements AnalysisProvider {
  readonly id = "mock";
  readonly label = "Simulated AI";

  async analyze(
    resumeText: string,
    onProgress?: (progress: AnalysisProgress) => void,
    targetRole?: string
  ): Promise<ResumeAnalysis> {
    let current = 0;
    for (const step of STEPS) {
      while (current < step.target) {
        current = Math.min(step.target, current + Math.floor(Math.random() * 8) + 4);
        onProgress?.({ progress: current, stage: step.stage });
        await sleep(140 + Math.random() * 120);
      }
    }

    onProgress?.({ progress: 100, stage: "complete" });
    await sleep(220);

    return buildAnalysis(resumeText, targetRole);
  }
}
