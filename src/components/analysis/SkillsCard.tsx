import type { ReactNode } from "react";
import type { Skill } from "../../types/analysis";
import SectionCard from "./SectionCard";

interface SkillsCardProps {
  title: string;
  subtitle: string;
  skills: Skill[];
  accent: "red" | "green" | "blue";
}

const ACCENTS = {
  red: { icon: "bg-red-500/10 text-red-400", chip: "bg-red-500/10 text-red-400" },
  green: { icon: "bg-emerald-500/10 text-emerald-400", chip: "bg-emerald-500/10 text-emerald-400" },
  blue: { icon: "bg-sky-500/10 text-sky-400", chip: "bg-sky-500/10 text-sky-400" },
} as const;

function accentIcon(accent: keyof typeof ACCENTS): ReactNode {
  if (accent === "red") {
    return (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 3v1.5m6.364.136l-1.06 1.06M21 12h-1.5m.136 6.364l-1.06-1.06M18 12a6 6 0 11-12 0 6 6 0 0112 0zM9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5"
        />
      </svg>
    );
  }
  if (accent === "green") {
    return (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
        />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
      />
    </svg>
  );
}

export default function SkillsCard({ title, subtitle, skills, accent }: SkillsCardProps) {
  const styles = ACCENTS[accent];

  return (
    <SectionCard
      title={title}
      subtitle={subtitle}
      icon={<span className={styles.icon}>{accentIcon(accent)}</span>}
    >
      {skills.length === 0 ? (
        <p className="text-sm text-secondary">Nothing identified yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className={`group inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${styles.chip}`}
            >
              {skill.name}
              <span className="text-[10px] uppercase opacity-70">
                {skill.importance === "high"
                  ? "★"
                  : skill.importance === "medium"
                    ? "•"
                    : "◦"}
              </span>
            </span>
          ))}
        </div>
      )}
    </SectionCard>
  );
}
