import { useMemo, useState } from "react";
import { useSkillGap } from "../../hooks/useSkillGap";
import type { SkillEntry } from "../../types/skillGap";
import GlassCard from "../dashboard/GlassCard";
import RadarChart from "../dashboard/charts/RadarChart";
import { RadarIcon, RefreshIcon } from "../dashboard/icons";
import SkillRow from "./ProgressCompare";
import TechTags from "./TechTags";
import MissingSkillsList from "./MissingSkillsList";

interface SkillGapAnalysisProps {
  resumeText: string;
  targetRole?: string;
}

export default function SkillGapAnalysis({ resumeText, targetRole }: SkillGapAnalysisProps) {
  const { result, loading, error, provider, analyze } = useSkillGap();
  const [activeCategory, setActiveCategory] = useState("all");

  const handleAnalyze = () => {
    analyze(resumeText, targetRole);
  };

  const filteredSkills = useMemo<SkillEntry[]>(() => {
    if (!result) return [];
    if (activeCategory === "all") return result.skills;
    return result.skills.filter((skill) => skill.category === activeCategory);
  }, [result, activeCategory]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <RadarIcon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Skill Gap Analysis</h2>
            <p className="text-sm text-secondary">
              Your skills vs. current industry demand.
            </p>
          </div>
        </div>

        <span className="hidden sm:block sm:ml-auto">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
            Powered by {provider}
          </span>
        </span>

        <button
          onClick={handleAnalyze}
          disabled={loading || !resumeText.trim()}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto"
        >
          {loading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            <RefreshIcon className="h-4 w-4" />
          )}
          {loading ? "Analyzing..." : result ? "Re-analyze" : "Analyze Skills"}
        </button>
      </div>

      {loading && (
        <GlassCard className="flex items-center gap-4 p-6">
          <div className="h-10 w-10 shrink-0 animate-spin rounded-full border-2 border-white/20 border-t-primary" />
          <div>
            <p className="text-sm font-semibold text-white">Comparing your skills with the industry...</p>
            <p className="mt-0.5 text-xs text-secondary">
              Benchmarking against in-demand tech stacks.
            </p>
          </div>
        </GlassCard>
      )}

      {error && !loading && (
        <GlassCard className="border-red-500/30 bg-red-500/10">
          <p className="text-sm font-medium text-red-400">Skill gap analysis failed</p>
          <p className="mt-1 text-sm text-red-400/80">{error}</p>
        </GlassCard>
      )}

      {!loading && result && (
        <div className="space-y-6">
          <GlassCard>
            <p className="text-sm leading-relaxed text-zinc-200">{result.summary}</p>
          </GlassCard>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                activeCategory === "all"
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-white/10 bg-white/5 text-secondary hover:text-white"
              }`}
            >
              All
            </button>
            {result.categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  activeCategory === category.id
                    ? "border-white/40 bg-white/10 text-white"
                    : "border-white/10 bg-white/5 text-secondary hover:text-white"
                }`}
              >
                <span
                  className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <GlassCard>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">Current vs. Industry</h3>
                  <div className="flex items-center gap-3 text-[11px] text-secondary">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-4 rounded-sm bg-primary" /> Current
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-4 rounded-sm bg-sky-400" /> Industry target
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                  {filteredSkills.map((skill) => {
                    const category = result.categories.find(
                      (item) => item.id === skill.category
                    );
                    return (
                      <SkillRow
                        key={skill.name}
                        name={skill.name}
                        categoryLabel={category?.label || ""}
                        categoryColor={category?.color || "#f97316"}
                        currentLevel={skill.currentLevel}
                        industryLevel={skill.industryLevel}
                      />
                    );
                  })}
                </div>
              </GlassCard>
            </div>

            <GlassCard className="flex flex-col">
              <h3 className="mb-4 text-base font-semibold text-white">Category Radar</h3>
              <div className="mb-3 flex items-center justify-center gap-5 text-[11px] text-secondary">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-4 rounded-sm bg-primary" /> Current
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-5 border-t-2 border-dashed border-sky-400" /> Industry
                </span>
              </div>
              <RadarChart
                axes={result.radar.map((item) => ({ label: item.label }))}
                series={[
                  {
                    label: "Current",
                    color: "#f97316",
                    values: result.radar.map((item) => item.current),
                  },
                  {
                    label: "Industry",
                    color: "#38bdf8",
                    values: result.radar.map((item) => item.industry),
                  },
                ]}
              />
              <div className="mt-auto grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                {result.radar.map((item) => (
                  <div key={item.label}>
                    <p className="text-sm font-bold text-white tabular-nums">
                      {item.current}
                      <span className="text-[10px] font-medium text-secondary"> / {item.industry}</span>
                    </p>
                    <p className="text-[10px] text-secondary">{item.label}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <GlassCard>
            <h3 className="mb-4 text-base font-semibold text-white">Technology Tags</h3>
            <TechTags skills={result.skills} />
            <p className="mt-4 text-[11px] text-secondary">
              Dot color reflects your gap:{" "}
              <span className="text-green-400">matched</span> ·{" "}
              <span className="text-amber-400">needs work</span> ·{" "}
              <span className="text-red-400">critical gap</span>
            </p>
          </GlassCard>

          <GlassCard>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-white">Missing Skills</h3>
                <p className="mt-0.5 text-xs text-secondary">
                  Priority, difficulty, and estimated learning time for each gap.
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-secondary">
                <span className="rounded-full border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-red-300">High</span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-amber-300">Medium</span>
                <span className="rounded-full border border-green-500/30 bg-green-500/10 px-2 py-0.5 text-green-300">Low</span>
              </div>
            </div>
            <MissingSkillsList skills={result.missingSkills} categories={result.categories} />
          </GlassCard>
        </div>
      )}

      {!loading && !result && !error && (
        <GlassCard className="border-2 border-dashed border-white/10 p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <RadarIcon className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-white">Compare skills with the industry</h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-secondary">
            Run the analysis to see progress bars, radar comparison, technology tags, and missing
            skills with priority levels, difficulty, and learning time.
          </p>
        </GlassCard>
      )}
    </section>
  );
}
