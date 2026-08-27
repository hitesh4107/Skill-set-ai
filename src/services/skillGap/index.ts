import type { SkillGapProvider } from "../../types/skillGap";
import { MockSkillGapProvider } from "./MockSkillGapProvider";
import { GeminiSkillGapProvider } from "./GeminiSkillGapProvider";

const DEFAULT_PROVIDER = "mock";

function resolveProvider(): SkillGapProvider {
  const providerId =
    import.meta.env.VITE_SKILLGAP_PROVIDER ||
    import.meta.env.VITE_ANALYSIS_PROVIDER ||
    DEFAULT_PROVIDER;

  if (providerId === "gemini") {
    return new GeminiSkillGapProvider();
  }
  return new MockSkillGapProvider();
}

export const skillGapProvider = resolveProvider();

export function analyzeSkillGap(resumeText: string, targetRole?: string): ReturnType<SkillGapProvider["analyze"]> {
  return skillGapProvider.analyze(resumeText, targetRole);
}
