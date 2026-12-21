import type { JobsProvider } from "../types/jobs";
import { MockJobsProvider } from "./MockJobsProvider";

const DEFAULT_PROVIDER = "mock";

function resolveProvider(): JobsProvider {
  const providerId = import.meta.env.VITE_JOBS_PROVIDER || DEFAULT_PROVIDER;

  if (providerId === "gemini") {
    // const { GeminiJobsProvider } = await import("./GeminiJobsProvider");
    // return new GeminiJobsProvider();
    return new MockJobsProvider();
  }
  return new MockJobsProvider();
}

export const jobsProvider = resolveProvider();

export function getJobRecommendations(resumeText: string) {
  return jobsProvider.analyze(resumeText);
}