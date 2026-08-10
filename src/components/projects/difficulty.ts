import type { ProjectDifficulty } from "../../types/projects";

export interface DifficultyOption {
  value: "all" | ProjectDifficulty;
  label: string;
}

export const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "all", label: "All" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

export const DIFFICULTY_STYLES: Record<ProjectDifficulty, string> = {
  beginner: "border-green-500/30 bg-green-500/10 text-green-300",
  intermediate: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  advanced: "border-red-500/30 bg-red-500/10 text-red-300",
};

export function difficultyLabel(value: ProjectDifficulty): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
