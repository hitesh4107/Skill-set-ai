import type { MissingSkill, SkillCategory } from "../../types/skillGap";
import { DIFFICULTY_BADGE, difficultyLabel, PRIORITY_BADGE } from "./tones";

interface MissingSkillsListProps {
  skills: MissingSkill[];
  categories: SkillCategory[];
}

function categoryMeta(categories: SkillCategory[], id: string) {
  return categories.find((category) => category.id === id);
}

export default function MissingSkillsList({ skills, categories }: MissingSkillsListProps) {
  return (
    <ul className="space-y-3">
      {skills.map((skill) => {
        const category = categoryMeta(categories, skill.category);
        return (
          <li
            key={skill.name}
            className="rounded-xl border border-white/5 bg-white/5 p-4 transition-colors hover:border-white/20"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: category?.color || "#f97316" }}
              />
              <p className="text-sm font-semibold text-white">{skill.name}</p>
              <span className="text-[10px] text-secondary">{category?.label}</span>

              <div className="ml-auto flex flex-wrap items-center gap-1.5">
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${PRIORITY_BADGE[skill.importance]}`}>
                  {skill.importance}
                </span>
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${DIFFICULTY_BADGE[skill.difficulty]}`}>
                  {difficultyLabel(skill.difficulty)}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-secondary">
                  {skill.learningTime} to learn
                </span>
              </div>
            </div>

            {skill.resources.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {skill.resources.map((resource) => (
                  <li
                    key={resource}
                    className="rounded-md bg-primary/10 px-2 py-1 text-[10px] font-medium text-primary"
                  >
                    {resource}
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
