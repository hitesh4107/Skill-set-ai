import { useCallback, useState } from "react";
import type { SkillGapResult } from "../types/skillGap";
import { skillGapProvider } from "../services/skillGap";

export function useSkillGap() {
  const [result, setResult] = useState<SkillGapResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(async (resumeText: string, targetRole?: string): Promise<SkillGapResult | null> => {
    if (!resumeText?.trim()) {
      setError("Paste your resume before running the skill gap analysis.");
      return null;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await skillGapProvider.analyze(resumeText, targetRole);
      setResult(data);
      return data;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Skill gap analysis failed. Please try again.";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setLoading(false);
    setError(null);
  }, []);

  return {
    result,
    loading,
    error,
    provider: skillGapProvider.label,
    analyze,
    reset,
  };
}
