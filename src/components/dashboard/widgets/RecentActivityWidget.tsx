import DashboardWidget from "../DashboardWidget";
import { ClockIcon } from "../icons";
import type { ActivityItem } from "../../../hooks/useDashboardData";

const TONE_DOT: Record<ActivityItem["tone"], string> = {
  accent: "bg-primary",
  success: "bg-green-500",
  info: "bg-sky-500",
  warn: "bg-amber-500",
};

interface RecentActivityWidgetProps {
  activities: ActivityItem[];
}

export default function RecentActivityWidget({ activities }: RecentActivityWidgetProps) {
  return (
    <DashboardWidget
      title="Recent Activity"
      subtitle="What you've been up to"
      icon={<ClockIcon className="h-5 w-5" />}
    >
      <ul className="space-y-1">
        {activities.map((activity) => (
          <li
            key={activity.id}
            className="group flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface-strong"
          >
            <span
              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TONE_DOT[activity.tone]}`}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{activity.title}</p>
              <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-secondary">
                {activity.detail}
              </p>
            </div>
            <span className="shrink-0 text-[10px] text-secondary/70">{activity.time}</span>
          </li>
        ))}
      </ul>
    </DashboardWidget>
  );
}
