export interface LinePoint {
  label: string;
  value: number;
}

interface LineChartProps {
  data: LinePoint[];
  height?: number;
  color?: string;
}

export default function LineChart({
  data,
  height = 200,
  color = "#f97316",
}: LineChartProps) {
  const width = 600;
  const padX = 8;
  const padTop = 20;
  const padBottom = 28;
  const max = Math.max(...data.map((d) => d.value), 10);
  const stepX = (width - padX * 2) / Math.max(data.length - 1, 1);
  const innerHeight = height - padTop - padBottom;

  const coords = data.map((point, index) => ({
    x: padX + index * stepX,
    y: padTop + innerHeight - (point.value / max) * innerHeight,
    ...point,
  }));

  const linePath = coords.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padBottom} L ${coords[0].x} ${height - padBottom} Z`;

  const uniqueId = `line-${color.replace("#", "")}`;

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        role="img"
        aria-label="Line chart"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={uniqueId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1={padX}
            x2={width - padX}
            y1={padTop + innerHeight * t}
            y2={padTop + innerHeight * t}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1}
          />
        ))}

        <path d={areaPath} fill={`url(#${uniqueId})`} />
        <path d={linePath} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />

        {coords.map((p, index) => (
          <circle
            key={index}
            cx={p.x}
            cy={p.y}
            r={3.5}
            fill="#0f1117"
            stroke={color}
            strokeWidth={2}
          />
        ))}
      </svg>

      <div className="mt-1 flex justify-between text-[10px] text-secondary">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  );
}
