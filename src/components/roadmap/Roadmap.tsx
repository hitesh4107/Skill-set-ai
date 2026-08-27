import { useCallback, useEffect, useMemo, useState } from "react";
import { useRoadmap } from "../../hooks/useRoadmap";
import type { RoadmapDuration } from "../../types/roadmap";
import GlassCard from "../dashboard/GlassCard";
import { ChevronDownIcon, RefreshIcon, RoadIcon } from "../dashboard/icons";
import DurationSelector from "./DurationSelector";
import RoadmapTimeline from "./RoadmapTimeline";

interface RoadmapProps {
  resumeText: string;
  targetRole?: string;
}

export default function Roadmap({ resumeText, targetRole }: RoadmapProps) {
  const { results, loading, error, provider, analyze } = useRoadmap();
  const [duration, setDuration] = useState<RoadmapDuration>(30);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const result = results[duration];

  useEffect(() => {
    if (!resumeText.trim() || results[duration]) return;
    analyze(resumeText, duration, targetRole);
  }, [resumeText, duration, results, analyze, targetRole]);

  const handleChangeDuration = (next: RoadmapDuration) => {
    setDuration(next);
    setExpanded({});
  };

  const handleToggle = useCallback((week: number) => {
    setExpanded((previous) => ({ ...previous, [week]: !previous[week] }));
  }, []);

  const allExpanded = useMemo(
    () => Boolean(result && result.weeks.length > 0 && result.weeks.every((week) => expanded[week.week])),
    [result, expanded]
  );

  const toggleAll = () => {
    if (!result) return;
    const next: Record<number, boolean> = {};
    result.weeks.forEach((week) => {
      next[week.week] = !allExpanded;
    });
    setExpanded(next);
  };

  const totalGoalsDone = result
    ? result.weeks.reduce(
        (sum, week) => sum + week.dailyGoals.filter((goal) => goal.done).length,
        0
      )
    : 0;

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <RoadIcon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Career Roadmap</h2>
            <p className="text-sm text-secondary">
              A week-by-week plan to placement-ready. Pick your pace.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
            Powered by {provider}
          </span>
          <DurationSelector value={duration} onChange={handleChangeDuration} />
          {result && (
            <>
              <button
                onClick={toggleAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-secondary transition-colors hover:text-white"
              >
                <ChevronDownIcon className={`h-4 w-4 ${allExpanded ? "rotate-180" : ""}`} />
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
              <button
                onClick={() => analyze(resumeText, duration, targetRole)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshIcon className="h-4 w-4" />
                Regenerate
              </button>
            </>
          )}
        </div>
      </div>

      {loading && (
        <GlassCard className="flex items-center gap-4 p-6">
          <div className="h-10 w-10 shrink-0 animate-spin rounded-full border-2 border-white/20 border-t-primary" />
          <div>
            <p className="text-sm font-semibold text-white">
              Building your {duration}-day roadmap...
            </p>
            <p className="mt-0.5 text-xs text-secondary">
              Organizing topics, projects, and daily goals into weekly sprints.
            </p>
          </div>
        </GlassCard>
      )}

      {error && !loading && (
        <GlassCard className="border-red-500/30 bg-red-500/10">
          <p className="text-sm font-medium text-red-400">Roadmap generation failed</p>
          <p className="mt-1 text-sm text-red-400/80">{error}</p>
        </GlassCard>
      )}

      {!loading && !result && !error && (
        <GlassCard className="border-2 border-dashed border-white/10 p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <RoadIcon className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-white">Plan your next 30–90 days</h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-secondary">
            Paste a resume above and this roadmap will auto-generate weekly sprints with topics,
            projects, videos, articles, LeetCode problems, interview questions, and daily goals.
          </p>
        </GlassCard>
      )}

      {!loading && result && (
        <div className="space-y-6">
          <GlassCard>
            <p className="text-sm leading-relaxed text-zinc-200">{result.summary}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-secondary">
              <span>
                <span className="font-semibold text-white">{result.totalWeeks}</span> weekly sprints
              </span>
              <span>
                <span className="font-semibold text-white">{result.totalDays}</span> days planned
              </span>
              <span>
                <span className="font-semibold text-white">{totalGoalsDone}</span> daily goals done
              </span>
            </div>
          </GlassCard>

          <RoadmapTimeline weeks={result.weeks} expanded={expanded} onToggle={handleToggle} />
        </div>
      )}
    </section>
  );
}
