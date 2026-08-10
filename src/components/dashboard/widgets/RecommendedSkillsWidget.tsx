import DashboardWidget from "../DashboardWidget";
import { BookIcon } from "../icons";
import type { Skill } from "../../../types/analysis";

const IMPORTANCE_STYLES: Record<Skill["importance"], string> = {
  high: "border-red-500/30 bg-red-500/10 text-red-300",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  low: "border-sky-500/30 bg-sky-500/10 text-sky-300",
};

interface RecommendedSkillsWidgetProps {
  skills: Skill[];
}

export default function RecommendedSkillsWidget({ skills }: RecommendedSkillsWidgetProps) {
  return (
    <DashboardWidget
      title="Recommended Skills"
      subtitle="Close the gap to your target roles"
      icon={<BookIcon className="h-5 w-5" />}
      footer={
        <p className="text-[11px] text-secondary">
          Priorities: <span className="text-red-300">high</span> ·{" "}
          <span className="text-amber-300">medium</span> ·{" "}
          <span className="text-sky-300">low</span>
        </p>
      }
    >
      <ul className="space-y-2">
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-3 py-2.5"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{skill.name}</p>
            </div>
            <span
              className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${IMPORTANCE_STYLES[skill.importance]}`}
            >
              {skill.importance}
            </span>
          </li>
        ))}
      </ul>
    </DashboardWidget>
  );
}
