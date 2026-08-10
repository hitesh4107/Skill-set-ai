interface ProgressRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sublabel?: string;
}

export function scoreColor(value: number) {
  if (value < 50) return "#ef4444";
  if (value < 75) return "#f59e0b";
  return "#22c55e";
}

export default function ProgressRing({
  value,
  size = 160,
  strokeWidth = 12,
  color,
  trackColor = "rgba(255,255,255,0.08)",
  label,
  sublabel,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(Math.max(value, 0), 100);
  const offset = circumference * (1 - clamped / 100);
  const stroke = color || scoreColor(clamped);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-bold text-white tabular-nums">
          {Math.round(clamped)}
        </span>
        {sublabel && <span className="mt-0.5 text-[10px] font-medium text-secondary">{sublabel}</span>}
        {label && (
          <span className="mt-1 max-w-[110px] text-[11px] font-medium leading-tight text-secondary">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
