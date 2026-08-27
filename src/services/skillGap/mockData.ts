import { seededRandom } from "../../utils/seededRandom";
import type {
  Difficulty,
  Priority,
  RadarSkill,
  SkillCategory,
  SkillEntry,
  SkillGapResult,
} from "../../types/skillGap";

export const CATEGORIES: SkillCategory[] = [
  { id: "frontend", label: "Frontend", color: "#f97316" },
  { id: "backend", label: "Backend", color: "#38bdf8" },
  { id: "devops", label: "DevOps", color: "#a78bfa" },
  { id: "data", label: "Data & AI", color: "#34d399" },
  { id: "mobile", label: "Mobile", color: "#f472b6" },
  { id: "testing", label: "Testing", color: "#facc15" },
];

interface SeedSkill {
  name: string;
  category: string;
  current: number;
  industry: number;
  priority: Priority;
  difficulty: Difficulty;
  learningTime: string;
}

const BASE_SKILLS: SeedSkill[] = [
  { name: "React", category: "frontend", current: 75, industry: 85, priority: "high", difficulty: "intermediate", learningTime: "~1 mo" },
  { name: "TypeScript", category: "frontend", current: 52, industry: 80, priority: "high", difficulty: "intermediate", learningTime: "~2-3 mo" },
  { name: "Tailwind CSS", category: "frontend", current: 72, industry: 68, priority: "low", difficulty: "beginner", learningTime: "~2 wks" },
  { name: "Next.js", category: "frontend", current: 38, industry: 74, priority: "high", difficulty: "intermediate", learningTime: "~6 wks" },
  { name: "Node.js", category: "backend", current: 64, industry: 80, priority: "high", difficulty: "intermediate", learningTime: "~1 mo" },
  { name: "Python", category: "backend", current: 48, industry: 76, priority: "high", difficulty: "intermediate", learningTime: "~2 mo" },
  { name: "SQL", category: "backend", current: 68, industry: 80, priority: "medium", difficulty: "beginner", learningTime: "~2 wks" },
  { name: "GraphQL", category: "backend", current: 24, industry: 60, priority: "medium", difficulty: "intermediate", learningTime: "~3 wks" },
  { name: "Docker", category: "devops", current: 44, industry: 70, priority: "high", difficulty: "intermediate", learningTime: "~3 wks" },
  { name: "AWS", category: "devops", current: 28, industry: 76, priority: "high", difficulty: "advanced", learningTime: "~3 mo" },
  { name: "CI/CD", category: "devops", current: 40, industry: 66, priority: "medium", difficulty: "intermediate", learningTime: "~2 wks" },
  { name: "Kubernetes", category: "devops", current: 14, industry: 62, priority: "medium", difficulty: "advanced", learningTime: "~3 mo" },
  { name: "Pandas", category: "data", current: 34, industry: 58, priority: "medium", difficulty: "intermediate", learningTime: "~1 mo" },
  { name: "Machine Learning", category: "data", current: 18, industry: 66, priority: "high", difficulty: "advanced", learningTime: "~4 mo" },
  { name: "Data Visualization", category: "data", current: 46, industry: 58, priority: "low", difficulty: "beginner", learningTime: "~2 wks" },
  { name: "React Native", category: "mobile", current: 30, industry: 55, priority: "low", difficulty: "intermediate", learningTime: "~2 mo" },
  { name: "Jest", category: "testing", current: 36, industry: 56, priority: "medium", difficulty: "intermediate", learningTime: "~3 wks" },
  { name: "Playwright", category: "testing", current: 26, industry: 52, priority: "low", difficulty: "intermediate", learningTime: "~3 wks" },
];

function jitter(random: () => number, value: number) {
  return Math.min(Math.max(value + Math.round((random() - 0.5) * 10), 5), 98);
}

export function buildSkillGap(resumeText: string, targetRole?: string): SkillGapResult {
  const random = seededRandom(resumeText || "skillsetai");

  const skills: SkillEntry[] = BASE_SKILLS.map((skill) => {
    const currentLevel = jitter(random, skill.current);
    const industryLevel = jitter(random, skill.industry);
    return {
      name: skill.name,
      category: skill.category,
      currentLevel,
      industryLevel,
      priority: skill.priority,
      difficulty: skill.difficulty,
      learningTime: skill.learningTime,
    };
  });

  const radar: RadarSkill[] = CATEGORIES.map((category) => {
    const categorySkills = skills.filter((skill) => skill.category === category.id);
    const average = (get: (skill: SkillEntry) => number) =>
      Math.round(
        categorySkills.reduce((sum, skill) => sum + get(skill), 0) /
          Math.max(categorySkills.length, 1)
      );
    return {
      label: category.label,
      current: average((skill) => skill.currentLevel),
      industry: average((skill) => skill.industryLevel),
    };
  });

  const missingSkills = skills
    .filter((skill) => skill.currentLevel < 45)
    .map((skill) => ({
      name: skill.name,
      category: skill.category,
      importance: skill.priority,
      difficulty: skill.difficulty,
      learningTime: skill.learningTime,
      resources: [
        "Official docs & tutorials",
        "Hands-on mini project",
        `LeetCode / ${skill.name} practice track`,
      ],
    }))
    .sort((a, b) => {
      const rank: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
      return rank[a.importance] - rank[b.importance];
    });

  const matched = skills.filter((skill) => skill.currentLevel >= 65).length;
  const ready = Math.round((matched / skills.length) * 100);

  const roleLabel = targetRole || "your target role";

  return {
    categories: CATEGORIES,
    skills,
    radar,
    missingSkills,
    summary: `For ${roleLabel}, your profile covers ${matched} of ${skills.length} in-demand skills at a strong level (${ready}% coverage). The biggest opportunities are ${missingSkills
      .filter((skill) => skill.importance === "high")
      .slice(0, 3)
      .map((skill) => skill.name)
      .join(", ")}.`,
    generatedAt: new Date().toISOString(),
  };
}
