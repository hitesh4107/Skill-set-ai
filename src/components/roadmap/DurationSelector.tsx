import type { RoadmapDuration } from "../../types/roadmap";

interface DurationSelectorProps {
  value: RoadmapDuration;
  onChange: (duration: RoadmapDuration) => void;
  disabled?: boolean;
}

const OPTIONS: Array<{ value: RoadmapDuration; label: string; hint: string }> = [
  { value: 30, label: "30 Days", hint: "Quick start" },
  { value: 60, label: "60 Days", hint: "Balanced" },
  { value: 90, label: "90 Days", hint: "Full plan" },
];

export default function DurationSelector({ value, onChange, disabled }: DurationSelectorProps) {
  return (
    <div
      className={`inline-flex rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl ${
        disabled ? "pointer-events-none opacity-50" : ""
      }`}
      role="tablist"
      aria-label="Roadmap duration"
    >
      {OPTIONS.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={`rounded-xl px-4 py-2 text-left transition-all ${
              active
                ? "bg-primary text-white shadow-lg shadow-primary/25"
                : "text-secondary hover:text-white"
            }`}
          >
            <span className="block text-sm font-semibold">{option.label}</span>
            <span className={`block text-[10px] ${active ? "text-white/70" : "text-secondary"}`}>
              {option.hint}
            </span>
          </button>
        );
      })}
    </div>
  );
}
