import type { ResumeScores } from "../../types/analysis";

interface GaugeProps {
  label: string;
  value: number;
  hint: string;
}

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function scoreColor(value: number) {
  if (value < 50) return "#ef4444";
  if (value < 75) return "#f59e0b";
  return "#22c55e";
}

function ScoreGauge({ label, value, hint }: GaugeProps) {
  const color = scoreColor(value);
  const offset = CIRCUMFERENCE * (1 - value / 100);

  return (
    <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center hover:border-primary/25 transition-colors">
      <div className="relative">
        <svg className="h-36 w-36" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            fill="none"
            stroke="#27272a"
            strokeWidth="10"
          />
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            transform="rotate(-90 60 60)"
            style={{ transition: "stroke-dashoffset 1s ease-out" }}
          />
          <text
            x="60"
            y="63"
            textAnchor="middle"
            fill="#fff"
            style={{ fontSize: "24px", fontWeight: 700 }}
          >
            {value}
          </text>
          <text
            x="60"
            y="82"
            textAnchor="middle"
            fill="#a1a1aa"
            style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.05em" }}
          >
            / 100
          </text>
        </svg>
      </div>
      <h4 className="mt-4 text-sm font-semibold text-white">{label}</h4>
      <p className="mt-1 text-xs text-secondary">{hint}</p>
    </div>
  );
}

interface ScoreGridProps {
  scores: ResumeScores;
}

export default function ScoreGrid({ scores }: ScoreGridProps) {
  const items = [
    { label: "Resume Score", value: scores.resumeScore, hint: "Overall resume quality" },
    { label: "ATS Score", value: scores.atsScore, hint: "Applicant tracking system fit" },
    {
      label: "Placement Readiness",
      value: scores.placementReadiness,
      hint: "Readiness for placements",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {items.map((item) => (
        <ScoreGauge key={item.label} {...item} />
      ))}
    </div>
  );
}
