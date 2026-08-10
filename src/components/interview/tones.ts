import type { InterviewCategory, InterviewDifficulty } from "../../types/interview";
import { CATEGORY_LABELS } from "../../data/interviewQuestions";

export const DIFFICULTY_STYLES: Record<InterviewDifficulty, string> = {
  Easy: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Medium: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Hard: "border-red-500/30 bg-red-500/10 text-red-300",
};

export const CATEGORY_STYLES: Record<InterviewCategory, string> = {
  Behavioral: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  Technical: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  Coding: "border-primary/30 bg-primary/10 text-primary",
  Company: "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300",
};

export function categoryLabel(category: InterviewCategory): string {
  return CATEGORY_LABELS[category];
}
