import type { Improvement } from "../../types/analysis";
import SectionCard from "./SectionCard";

interface ImprovementsCardProps {
  improvements: Improvement[];
}

function PriorityBadge({ priority }: { priority: Improvement["priority"] }) {
  const styles = {
    high: "bg-red-500/15 text-red-400 border-red-500/30",
    medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    low: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  } as const;

  return (
    <span
      className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}

export default function ImprovementsCard({ improvements }: ImprovementsCardProps) {
  return (
    <SectionCard
      title="Resume Improvements"
      subtitle="Prioritized fixes for every section"
      icon={
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"
          />
        </svg>
      }
    >
      <ol className="space-y-3">
        {improvements.map((improvement, index) => (
          <li
            key={index}
            className="rounded-xl border border-border bg-bg-main p-4 transition-colors hover:border-primary/30"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-xs font-bold text-primary">
                  {index + 1}
                </span>
                <span className="rounded-md bg-card px-2 py-0.5 text-[11px] font-semibold text-white border border-border">
                  {improvement.section}
                </span>
              </div>
              <PriorityBadge priority={improvement.priority} />
            </div>
            <p className="mt-3 text-sm font-medium text-white">{improvement.issue}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-secondary">
              {improvement.suggestion}
            </p>
          </li>
        ))}
      </ol>
    </SectionCard>
  );
}
