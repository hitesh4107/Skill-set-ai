import { useCallback, useState } from "react";
import type { RoadmapDuration, RoadmapResult } from "../types/roadmap";
import { roadmapProvider } from "../services/roadmap";

export function useRoadmap() {
  const [results, setResults] = useState<Partial<Record<RoadmapDuration, RoadmapResult>>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(
    async (resumeText: string, duration: RoadmapDuration, targetRole?: string): Promise<RoadmapResult | null> => {
      if (!resumeText?.trim()) {
        setError("Paste your resume before generating a roadmap.");
        return null;
      }

      setLoading(true);
      setError(null);

      try {
        const data = await roadmapProvider.analyze(resumeText, duration, targetRole);
        setResults((previous) => ({ ...previous, [duration]: data }));
        return data;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Roadmap generation failed. Please try again.";
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setResults({});
    setLoading(false);
    setError(null);
  }, []);

  return {
    results,
    loading,
    error,
    provider: roadmapProvider.label,
    analyze,
    reset,
  };
}
