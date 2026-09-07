import { gapLabel, gapTone, TONE_BADGE, TONE_COLORS } from "./tones";

interface LevelBarProps {
  label: string;
  value: number;
  color: string;
  marker?: number;
  markerColor?: string;
}

function LevelBar({ label, value, color, marker, markerColor = "#a1a1aa" }: LevelBarProps) {
  const markerPosition = marker !== undefined ? Math.min(Math.max(marker, 0), 100) : null;

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="font-medium text-secondary">{label}</span>
        <span className="font-semibold text-ink tabular-nums">{Math.round(value)}%</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-surface-strong">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.min(Math.max(value, 0), 100)}%`,
            backgroundColor: color,
            transition: "width 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        {markerPosition !== null && (
          <span
            className="absolute top-0 h-full w-0.5"
            style={{ left: `${markerPosition}%`, backgroundColor: markerColor }}
            title={`${label} target: ${markerPosition}%`}
          />
        )}
      </div>
    </div>
  );
}

interface SkillRowProps {
  name: string;
  categoryLabel: string;
  categoryColor: string;
  currentLevel: number;
  industryLevel: number;
}

export default function SkillRow({
  name,
  categoryLabel,
  categoryColor,
  currentLevel,
  industryLevel,
}: SkillRowProps) {
  const gap = industryLevel - currentLevel;
  const tone = gapTone(gap);

  return (
    <div className="rounded-xl border border-white/5 bg-surface p-3.5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: categoryColor }}
          />
          <p className="truncate text-sm font-semibold text-ink">{name}</p>
          <span className="shrink-0 text-[10px] text-secondary">{categoryLabel}</span>
        </div>
        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${TONE_BADGE[tone]}`}>
          {gapLabel(gap)} · {gap > 0 ? `+${gap}` : gap}
        </span>
      </div>
      <div className="space-y-2.5">
        <LevelBar
          label="Current"
          value={currentLevel}
          color="#f97316"
          marker={industryLevel}
          markerColor={TONE_COLORS[tone]}
        />
        <LevelBar label="Industry" value={industryLevel} color="#38bdf8" />
      </div>
    </div>
  );
}
