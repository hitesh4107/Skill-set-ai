import { useMemo, useState } from "react";
import { useProjects } from "../../hooks/useProjects";
import type { Project } from "../../types/projects";
import GlassCard from "../dashboard/GlassCard";
import { FolderIcon, RefreshIcon } from "../dashboard/icons";
import ProjectCard from "./ProjectCard";
import ProjectFilters, { type FilterValue } from "./ProjectFilters";

interface RecommendedProjectsProps {
  resumeText: string;
  targetRole?: string;
}

export default function RecommendedProjects({ resumeText, targetRole }: RecommendedProjectsProps) {
  const { result, loading, error, provider, analyze } = useProjects();
  const [filter, setFilter] = useState<FilterValue>("all");

  const handleAnalyze = () => {
    analyze(resumeText, targetRole);
  };

  const counts = useMemo(() => {
    if (!result) return { all: 0, beginner: 0, intermediate: 0, advanced: 0 };
    return result.projects.reduce<Record<string, number>>(
      (acc, project) => {
        acc.all += 1;
        acc[project.difficulty] += 1;
        return acc;
      },
      { all: 0, beginner: 0, intermediate: 0, advanced: 0 }
    );
  }, [result]);

  const visibleProjects = useMemo<Project[]>(() => {
    if (!result) return [];
    if (filter === "all") return result.projects;
    return result.projects.filter((project) => project.difficulty === filter);
  }, [result, filter]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <FolderIcon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Recommended Projects</h2>
            <p className="text-sm text-secondary">
              Portfolio projects tailored to your resume.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
            Powered by {provider}
          </span>
          <button
            onClick={handleAnalyze}
            disabled={loading || !resumeText.trim()}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            ) : (
              <RefreshIcon className="h-4 w-4" />
            )}
            {loading ? "Loading..." : result ? "Refresh" : "Get Projects"}
          </button>
        </div>
      </div>

      {loading && (
        <GlassCard className="flex items-center gap-4 p-6">
          <div className="h-10 w-10 shrink-0 animate-spin rounded-full border-2 border-white/20 border-t-primary" />
          <div>
            <p className="text-sm font-semibold text-white">Finding projects for you...</p>
            <p className="mt-0.5 text-xs text-secondary">
              Matching portfolio ideas to the skills in your resume.
            </p>
          </div>
        </GlassCard>
      )}

      {error && !loading && (
        <GlassCard className="border-red-500/30 bg-red-500/10">
          <p className="text-sm font-medium text-red-400">Project recommendations failed</p>
          <p className="mt-1 text-sm text-red-400/80">{error}</p>
        </GlassCard>
      )}

      {!loading && result && (
        <div className="space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-zinc-200">{result.summary}</p>
            <ProjectFilters
              value={filter}
              onChange={setFilter}
              counts={counts}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {visibleProjects.length === 0 && (
            <GlassCard className="p-8 text-center text-sm text-secondary">
              No projects match this difficulty filter yet.
            </GlassCard>
          )}
        </div>
      )}

      {!loading && !result && !error && (
        <GlassCard className="border-2 border-dashed border-white/10 p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <FolderIcon className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-white">Build your portfolio with purpose</h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-secondary">
            Get project ideas ranked by difficulty with time estimates, skills learned, tech
            stacks, and GitHub-ready templates.
          </p>
        </GlassCard>
      )}
    </section>
  );
}
