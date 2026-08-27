import type { SkillGapProvider, SkillGapResult } from "../../types/skillGap";
import { buildSkillGap } from "./mockData";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockSkillGapProvider implements SkillGapProvider {
  readonly id = "mock";
  readonly label = "Simulated AI";

  async analyze(resumeText: string, targetRole?: string): Promise<SkillGapResult> {
    await sleep(650);
    return buildSkillGap(resumeText, targetRole);
  }
}
