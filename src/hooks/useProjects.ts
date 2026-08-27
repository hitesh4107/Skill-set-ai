import { useCallback, useState } from "react";
import type { RecommendedProjectsResult } from "../types/projects";
import { projectsProvider } from "../services/projects";

export function useProjects() {
  const [result, setResult] = useState<RecommendedProjectsResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(
    async (resumeText: string, targetRole?: string): Promise<RecommendedProjectsResult | null> => {
      if (!resumeText?.trim()) {
        setError("Paste your resume before getting project recommendations.");
        return null;
      }

      setLoading(true);
      setError(null);
      setResult(null);

      try {
        const data = await projectsProvider.analyze(resumeText, targetRole);
        setResult(data);
        return data;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Project recommendations failed. Please try again.";
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setResult(null);
    setLoading(false);
    setError(null);
  }, []);

  return {
    result,
    loading,
    error,
    provider: projectsProvider.label,
    analyze,
    reset,
  };
}
