import LineChart, { type LinePoint } from "../charts/LineChart";
import DashboardWidget from "../DashboardWidget";
import { ChartLineIcon } from "../icons";

interface WeeklyProgressWidgetProps {
  data: LinePoint[];
}

export default function WeeklyProgressWidget({ data }: WeeklyProgressWidgetProps) {
  const total = data.reduce((sum, point) => sum + point.value, 0);

  return (
    <DashboardWidget
      title="Weekly Progress"
      subtitle={`${total} hours of focused learning this week`}
      icon={<ChartLineIcon className="h-5 w-5" />}
      footer={
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-secondary">vs. last week</span>
          <span className="rounded-full bg-green-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-green-400">
            +18% ↑
          </span>
        </div>
      }
    >
      <LineChart data={data} />
    </DashboardWidget>
  );
}
