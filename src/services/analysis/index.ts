import type { AnalysisProgress, AnalysisProvider, ResumeAnalysis } from "../../types/analysis";
import { MockAnalysisProvider } from "./MockAnalysisProvider";
import { GeminiAnalysisProvider } from "./GeminiAnalysisProvider";

const DEFAULT_PROVIDER = "mock";

function resolveProvider(): AnalysisProvider {
  const providerId = import.meta.env.VITE_ANALYSIS_PROVIDER || DEFAULT_PROVIDER;

  if (providerId === "gemini") {
    return new GeminiAnalysisProvider();
  }
  return new MockAnalysisProvider();
}

export const analysisProvider = resolveProvider();

export function analyzeResume(
  resumeText: string,
  onProgress?: (progress: AnalysisProgress) => void,
  targetRole?: string
): Promise<ResumeAnalysis> {
  return analysisProvider.analyze(resumeText, onProgress, targetRole);
}
