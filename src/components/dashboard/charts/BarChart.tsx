export interface BarDatum {
  label: string;
  value: number;
  color?: string;
  sublabel?: string;
}

interface BarChartProps {
  data: BarDatum[];
  height?: number;
  color?: string;
}

export default function BarChart({ data, height = 180, color = "#f97316" }: BarChartProps) {
  const width = 600;
  const padTop = 24;
  const padBottom = 30;
  const max = Math.max(...data.map((d) => d.value), 10);
  const innerHeight = height - padTop - padBottom;
  const slot = width / data.length;
  const barWidth = Math.min(slot * 0.55, 64);

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label="Bar chart">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1={0}
            x2={width}
            y1={padTop + innerHeight * t}
            y2={padTop + innerHeight * t}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1}
          />
        ))}

        {data.map((datum, index) => {
          const barHeight = (datum.value / max) * innerHeight;
          const x = index * slot + (slot - barWidth) / 2;
          const y = padTop + innerHeight - barHeight;
          const fill = datum.color || color;

          return (
            <g key={datum.label}>
              <rect x={x} y={y} width={barWidth} height={barHeight} rx={6} fill={fill} fillOpacity={0.85} />
              <text
                x={x + barWidth / 2}
                y={y - 8}
                textAnchor="middle"
                className="fill-white"
                style={{ fontSize: "11px", fontWeight: 600 }}
              >
                {Math.round(datum.value)}
              </text>
              <text
                x={x + barWidth / 2}
                y={height - 10}
                textAnchor="middle"
                className="fill-zinc-400"
                style={{ fontSize: "11px", fontWeight: 500 }}
              >
                {datum.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
