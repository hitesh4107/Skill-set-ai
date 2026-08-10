import type { IndustryReadiness } from "../../types/analysis";
import SectionCard from "./SectionCard";

interface IndustryReadinessCardProps {
  industries: IndustryReadiness[];
}

function readinessColor(value: number) {
  if (value < 50) return "bg-red-500";
  if (value < 75) return "bg-amber-500";
  return "bg-emerald-500";
}

export default function IndustryReadinessCard({
  industries,
}: IndustryReadinessCardProps) {
  return (
    <SectionCard
      title="Industry Readiness"
      subtitle="Fit across target industries"
      icon={
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
          />
        </svg>
      }
    >
      <div className="space-y-5">
        {industries.map((industry) => (
          <div key={industry.industry}>
            <div className="flex items-center justify-between gap-3">
              <h4 className="text-sm font-semibold text-white">{industry.industry}</h4>
              <span className="text-sm font-bold text-primary tabular-nums">
                {industry.readiness}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-bg-main">
              <div
                className={`h-full rounded-full ${readinessColor(industry.readiness)} transition-all duration-700`}
                style={{ width: `${industry.readiness}%` }}
              />
            </div>
            {industry.roles.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {industry.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary"
                  >
                    {role}
                  </span>
                ))}
              </div>
            )}
            {industry.note && (
              <p className="mt-2 text-xs leading-relaxed text-secondary">{industry.note}</p>
            )}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
