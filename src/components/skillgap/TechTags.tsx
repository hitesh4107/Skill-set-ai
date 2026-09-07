import type { SkillEntry } from "../../types/skillGap";
import { gapTone, TONE_COLORS } from "./tones";

interface TechTagsProps {
  skills: SkillEntry[];
}

export default function TechTags({ skills }: TechTagsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => {
        const tone = gapTone(skill.industryLevel - skill.currentLevel);
        return (
          <span
            key={skill.name}
            title={`Current ${skill.currentLevel}% · Industry ${skill.industryLevel}%`}
            className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-edge-strong"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: TONE_COLORS[tone] }}
            />
            {skill.name}
            <span className="text-[10px] tabular-nums text-secondary">{skill.currentLevel}%</span>
          </span>
        );
      })}
    </div>
  );
}
