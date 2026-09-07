import DashboardWidget from "../DashboardWidget";
import { MicIcon } from "../icons";
import type { InterviewPrep } from "../../../hooks/useDashboardData";

interface InterviewPrepWidgetProps {
  prep: InterviewPrep[];
}

export default function InterviewPrepWidget({ prep }: InterviewPrepWidgetProps) {
  return (
    <DashboardWidget
      title="Interview Preparation"
      subtitle="Practice coverage by category"
      icon={<MicIcon className="h-5 w-5" />}
      footer={
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-secondary">Total questions answered</span>
          <span className="text-sm font-semibold text-ink tabular-nums">
            {prep.reduce((sum, item) => sum + item.done, 0)} /{" "}
            {prep.reduce((sum, item) => sum + item.total, 0)}
          </span>
        </div>
      }
    >
      <ul className="space-y-4">
        {prep.map((item) => (
          <li key={item.category}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-ink">{item.category}</span>
              <span className="text-xs text-secondary tabular-nums">
                {item.done}/{item.total}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-strong">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-primary-hover"
                style={{ width: `${item.progress}%`, transition: "width 0.8s ease-out" }}
              />
            </div>
          </li>
        ))}
      </ul>
    </DashboardWidget>
  );
}
