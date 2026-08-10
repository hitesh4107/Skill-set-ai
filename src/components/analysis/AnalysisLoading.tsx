import type { AnalysisStage } from "../../types/analysis";

interface AnalysisLoadingProps {
  progress: number;
  stage: AnalysisStage;
  stageLabel: string;
}

const STAGE_HINTS: Record<AnalysisStage, string> = {
  reading: "Extracting the content of your resume...",
  scoring: "Evaluating structure, impact, and ATS friendliness...",
  extracting: "Identifying technical and soft skills...",
  reviewing: "Benchmarking against in-demand industry roles...",
  complete: "Compiling your personalized report...",
};

export default function AnalysisLoading({
  progress,
  stage,
  stageLabel,
}: AnalysisLoadingProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card p-8">
        <div className="flex items-center gap-4">
          <div className="relative h-12 w-12 shrink-0">
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-border border-t-primary" />
            <div className="absolute inset-3 animate-pulse rounded-full bg-primary/10" />
          </div>
          <div className="min-w-0">
            <p className="text-base font-semibold text-white">{stageLabel}</p>
            <p className="mt-0.5 truncate text-xs text-secondary">
              {STAGE_HINTS[stage]}
            </p>
          </div>
          <span className="ml-auto shrink-0 text-lg font-bold text-primary tabular-nums">
            {progress}%
          </span>
        </div>

        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-bg-main">
          <div
            className="progress-shimmer relative h-full rounded-full bg-gradient-to-r from-primary to-primary-hover transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-6 flex items-center justify-between text-[11px] text-secondary">
          {["Reading", "Scoring", "Extracting", "Reviewing"].map((step, index) => {
            const thresholds = [25, 55, 80, 95];
            const active = progress >= thresholds[index];
            return (
              <span
                key={step}
                className={`flex items-center gap-1.5 ${
                  active ? "text-primary" : ""
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    active ? "bg-primary" : "bg-border"
                  }`}
                />
                {step}
              </span>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl border border-border bg-card p-6 space-y-4"
          >
            <div className="h-4 w-1/2 rounded bg-bg-main" />
            <div className="h-3 w-full rounded bg-bg-main" />
            <div className="h-3 w-4/5 rounded bg-bg-main" />
            <div className="h-3 w-3/5 rounded bg-bg-main" />
          </div>
        ))}
      </div>
    </div>
  );
}
