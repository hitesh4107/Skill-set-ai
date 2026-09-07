import type { ProjectDifficulty } from "../../types/projects";
import { DIFFICULTY_OPTIONS } from "./difficulty";

export type FilterValue = "all" | ProjectDifficulty;

interface ProjectFiltersProps {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
  counts: Record<string, number>;
}

export default function ProjectFilters({ value, onChange, counts }: ProjectFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by difficulty">
      {DIFFICULTY_OPTIONS.map((option) => {
        const active = value === option.value;
        const count = counts[option.value] ?? 0;
        return (
          <button
            key={option.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value as FilterValue)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              active
                ? "border-primary bg-primary/15 text-primary"
                : "border-edge bg-surface text-secondary hover:text-ink"
            }`}
          >
            {option.label}
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                active ? "bg-primary/20 text-primary" : "bg-surface-strong text-secondary"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
