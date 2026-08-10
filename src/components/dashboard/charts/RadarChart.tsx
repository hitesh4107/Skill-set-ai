export interface RadarAxis {
  label: string;
  value?: number;
}

export interface RadarSeries {
  label: string;
  color: string;
  values: number[];
}

interface RadarChartProps {
  axes: RadarAxis[];
  series?: RadarSeries[];
  size?: number;
  color?: string;
}

const LEVELS = 4;

function polarToCartesian(cx: number, cy: number, radius: number, angle: number) {
  const radians = ((angle - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians),
  };
}

export default function RadarChart({
  axes,
  series,
  size = 320,
  color = "#f97316",
}: RadarChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 48;
  const angleStep = 360 / axes.length;
  const labelRadius = radius + 22;

  const resolvedSeries: RadarSeries[] =
    series && series.length > 0
      ? series
      : [{ label: "", color, values: axes.map((axis) => axis.value ?? 0) }];

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto w-full max-w-[340px]"
      role="img"
      aria-label="Skill gap radar chart"
    >
      {Array.from({ length: LEVELS }).map((_, level) => {
        const levelRadius = radius * ((level + 1) / LEVELS);
        const ringPoints = axes
          .map((_, index) => polarToCartesian(cx, cy, levelRadius, index * angleStep))
          .map((p) => `${p.x},${p.y}`)
          .join(" ");
        return (
          <polygon
            key={level}
            points={ringPoints}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={1}
          />
        );
      })}

      {axes.map((_, index) => {
        const end = polarToCartesian(cx, cy, radius, index * angleStep);
        return (
          <line
            key={index}
            x1={cx}
            y1={cy}
            x2={end.x}
            y2={end.y}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={1}
          />
        );
      })}

      {resolvedSeries.map((single, seriesIndex) => {
        const points = single.values.map((value, index) =>
          polarToCartesian(cx, cy, radius * (Math.min(Math.max(value, 0), 100) / 100), index * angleStep)
        );
        const polygonPoints = points.map((p) => `${p.x},${p.y}`).join(" ");

        return (
          <g key={`${single.label}-${seriesIndex}`}>
            <polygon
              points={polygonPoints}
              fill={single.color}
              fillOpacity={seriesIndex === 0 ? 0.22 : 0.12}
              stroke={single.color}
              strokeWidth={2}
              strokeDasharray={seriesIndex === 0 ? undefined : "4 3"}
              strokeLinejoin="round"
            />
            {points.map((point, index) => (
              <circle key={index} cx={point.x} cy={point.y} r={3} fill={single.color} />
            ))}
          </g>
        );
      })}

      {axes.map((axis, index) => {
        const label = polarToCartesian(cx, cy, labelRadius, index * angleStep);
        const anchor = Math.abs(label.x - cx) < 4 ? "middle" : label.x < cx ? "end" : "start";
        return (
          <text
            key={axis.label}
            x={label.x}
            y={label.y}
            textAnchor={anchor}
            dominantBaseline="middle"
            className="fill-zinc-400"
            style={{ fontSize: "11px", fontWeight: 500 }}
          >
            {axis.label}
          </text>
        );
      })}
    </svg>
  );
}
