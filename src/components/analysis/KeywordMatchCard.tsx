import type { KeywordMatch } from "../../types/analysis";
import SectionCard from "./SectionCard";

interface KeywordMatchCardProps {
  keywordMatch: KeywordMatch[];
}

function matchColor(value: number) {
  if (value < 50) return "bg-red-500";
  if (value < 75) return "bg-amber-500";
  return "bg-emerald-500";
}

export default function KeywordMatchCard({ keywordMatch }: KeywordMatchCardProps) {
  return (
    <SectionCard
      title="Keyword Match"
      subtitle="How well your resume covers in-demand keywords"
      icon={
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM13.5 10.5h-6m6 0l-1.5 1.5m1.5-1.5l-1.5-1.5"
          />
        </svg>
      }
    >
      <ul className="space-y-3">
        {keywordMatch.map((item) => (
          <li key={item.keyword}>
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-sm text-white">
                {item.found ? (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                ) : (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-500/15 text-red-400">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </span>
                )}
                {item.keyword}
              </span>
              <span className="text-xs font-semibold text-secondary tabular-nums">
                {item.match}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-bg-main">
              <div
                className={`h-full rounded-full ${matchColor(item.match)} transition-all duration-700`}
                style={{ width: `${item.match}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
