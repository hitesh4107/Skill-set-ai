import type { WeekPlan } from "../../types/roadmap";
import WeekCard from "./WeekCard";

interface RoadmapTimelineProps {
  weeks: WeekPlan[];
  expanded: Record<number, boolean>;
  onToggle: (week: number) => void;
}

export default function RoadmapTimeline({ weeks, expanded, onToggle }: RoadmapTimelineProps) {
  return (
    <ol className="relative ml-3 border-l-2 border-edge pl-6 lg:ml-0 lg:border-l-0 lg:pl-0">
      <span className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-surface-strong lg:block" />

      {weeks.map((plan, index) => {
        const isLeft = index % 2 === 0;
        const card = (
          <WeekCard
            plan={plan}
            expanded={expanded[plan.week] ?? false}
            onToggle={() => onToggle(plan.week)}
          />
        );
        const badge = (
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
            Sprint {index + 1}
          </span>
        );

        return (
          <li
            key={plan.week}
            className={`relative ${index > 0 ? "mt-6" : ""} lg:flex lg:items-center lg:gap-12`}
          >
            <span className="absolute -left-[33px] top-6 h-3 w-3 rounded-full border-2 border-primary bg-bg-main lg:hidden" />
            <span className="absolute left-1/2 top-6 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-bg-main lg:block" />

            {isLeft ? (
              <>
                <div className="lg:w-1/2 lg:pr-2">
                  {card}
                </div>
                <div className="hidden lg:flex lg:w-1/2 lg:justify-start lg:pl-2">{badge}</div>
              </>
            ) : (
              <>
                <div className="hidden lg:flex lg:w-1/2 lg:justify-end lg:pr-2">{badge}</div>
                <div className="lg:w-1/2 lg:pl-2">{card}</div>
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
}
