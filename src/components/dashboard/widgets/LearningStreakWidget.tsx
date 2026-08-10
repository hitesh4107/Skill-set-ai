import DashboardWidget from "../DashboardWidget";
import { FlameIcon } from "../icons";

interface LearningStreakWidgetProps {
  streak: number;
  bestStreak: number;
}

export default function LearningStreakWidget({ streak, bestStreak }: LearningStreakWidgetProps) {
  return (
    <DashboardWidget
      title="Learning Streak"
      subtitle="Keep the momentum going"
      icon={<FlameIcon className="h-5 w-5" />}
    >
      <div className="flex flex-col items-center py-4 text-center">
        <div className="relative">
          <span className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-orange-400 via-primary to-amber-500">
            {streak}
          </span>
          <span className="absolute -right-7 top-2 text-2xl">🔥</span>
        </div>
        <p className="mt-1 text-sm font-medium text-white">days in a row</p>
        <p className="mt-1 text-xs text-secondary">Best streak: {bestStreak} days</p>
      </div>

      <div className="mt-2 flex justify-center gap-1.5">
        {Array.from({ length: 7 }).map((_, index) => (
          <span
            key={index}
            className={`h-7 w-7 rounded-lg ${
              index < Math.min(streak % 7 === 0 ? 7 : streak % 7, 7) && index !== 6
                ? "bg-primary/80"
                : index === 6
                  ? "bg-primary ring-2 ring-primary/30"
                  : "bg-white/5"
            }`}
            style={index < Math.min(streak, 7) ? { opacity: 0.6 + (index / 7) * 0.4 } : undefined}
          />
        ))}
      </div>
      <p className="mt-2 text-center text-[10px] text-secondary">Last 7 days</p>
    </DashboardWidget>
  );
}
