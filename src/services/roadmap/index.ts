import type { RoadmapProvider } from "../../types/roadmap";
import { MockRoadmapProvider } from "./MockRoadmapProvider";
import { GeminiRoadmapProvider } from "./GeminiRoadmapProvider";

const DEFAULT_PROVIDER = "mock";

function resolveProvider(): RoadmapProvider {
  const providerId =
    import.meta.env.VITE_ROADMAP_PROVIDER ||
    import.meta.env.VITE_ANALYSIS_PROVIDER ||
    DEFAULT_PROVIDER;

  if (providerId === "gemini") {
    return new GeminiRoadmapProvider();
  }
  return new MockRoadmapProvider();
}

export const roadmapProvider = resolveProvider();
