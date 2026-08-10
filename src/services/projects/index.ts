import type { ProjectsProvider } from "../../types/projects";
import { MockProjectsProvider } from "./MockProjectsProvider";
import { GeminiProjectsProvider } from "./GeminiProjectsProvider";

const DEFAULT_PROVIDER = "mock";

function resolveProvider(): ProjectsProvider {
  const providerId =
    import.meta.env.VITE_PROJECTS_PROVIDER ||
    import.meta.env.VITE_ANALYSIS_PROVIDER ||
    DEFAULT_PROVIDER;

  if (providerId === "gemini") {
    return new GeminiProjectsProvider();
  }
  return new MockProjectsProvider();
}

export const projectsProvider = resolveProvider();
