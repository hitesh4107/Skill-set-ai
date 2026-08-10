import type { Strength, Weakness } from "../../types/analysis";
import SectionCard from "./SectionCard";

interface StrengthWeaknessCardProps {
  strengths: Strength[];
  weaknesses: Weakness[];
}

function ImpactBadge({ impact }: { impact: "high" | "medium" | "low" }) {
  const styles = {
    high: "bg-red-500/15 text-red-400 border-red-500/30",
    medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    low: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
  } as const;

  return (
    <span
      className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-medium uppercase ${styles[impact]}`}
    >
      {impact}
    </span>
  );
}

export default function StrengthWeaknessCard({
  strengths,
  weaknesses,
}: StrengthWeaknessCardProps) {
  return (
    <SectionCard
      title="Strengths & Weaknesses"
      subtitle="What works well and what to fix"
      icon={
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/15 text-green-400">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </span>
            Strengths
          </h4>
          <ul className="space-y-2.5">
            {strengths.map((strength, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 rounded-lg border border-border bg-bg-main p-3"
              >
                <p className="flex-1 text-sm text-secondary">{strength.text}</p>
                <ImpactBadge impact={strength.impact} />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </span>
            Weaknesses
          </h4>
          <ul className="space-y-2.5">
            {weaknesses.map((weakness, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 rounded-lg border border-border bg-bg-main p-3"
              >
                <p className="flex-1 text-sm text-secondary">{weakness.text}</p>
                <ImpactBadge impact={weakness.impact} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
}
