import { useCallback, useState } from "react";
import type { AnalysisProgress, AnalysisStage, ResumeAnalysis } from "../types/analysis";
import { analysisProvider } from "../services/analysis";

const STAGE_LABELS: Record<AnalysisStage, string> = {
  reading: "Reading your resume",
  scoring: "Scoring ATS compatibility",
  extracting: "Extracting skills & keywords",
  reviewing: "Reviewing against industry roles",
  complete: "Finalizing report",
};

export function useResumeAnalysis() {
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<AnalysisStage>("reading");
  const [error, setError] = useState<string | null>(null);

  const handleProgress = useCallback((next: AnalysisProgress) => {
    setProgress(next.progress);
    setStage(next.stage);
  }, []);

  const analyze = useCallback(
    async (resumeText: string, targetRole?: string): Promise<ResumeAnalysis | null> => {
      if (!resumeText?.trim()) {
        setError("Paste your resume before running the analysis.");
        return null;
      }

      setLoading(true);
      setError(null);
      setAnalysis(null);
      setProgress(0);
      setStage("reading");

      try {
        const result = await analysisProvider.analyze(resumeText, handleProgress, targetRole);
        setAnalysis(result);
        return result;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Analysis failed. Please try again.";
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [handleProgress]
  );

  const reset = useCallback(() => {
    setAnalysis(null);
    setLoading(false);
    setProgress(0);
    setStage("reading");
    setError(null);
  }, []);

  return {
    analysis,
    loading,
    progress,
    stage,
    stageLabel: STAGE_LABELS[stage],
    error,
    provider: analysisProvider.label,
    analyze,
    reset,
  };
}
