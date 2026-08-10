import type { Priority } from "../../types/skillGap";

export type GapTone = "good" | "warn" | "critical";

export const TONE_COLORS: Record<GapTone, string> = {
  good: "#22c55e",
  warn: "#f59e0b",
  critical: "#ef4444",
};

export const TONE_TEXT: Record<GapTone, string> = {
  good: "text-green-400",
  warn: "text-amber-400",
  critical: "text-red-400",
};

export const TONE_BADGE: Record<GapTone, string> = {
  good: "border-green-500/30 bg-green-500/10 text-green-300",
  warn: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  critical: "border-red-500/30 bg-red-500/10 text-red-300",
};

export function gapTone(gap: number): GapTone {
  if (gap <= 15) return "good";
  if (gap <= 35) return "warn";
  return "critical";
}

export function gapLabel(gap: number): string {
  if (gap <= 15) return "Matched";
  if (gap <= 35) return "Needs work";
  return "Critical gap";
}

export const PRIORITY_BADGE: Record<Priority, string> = {
  high: "border-red-500/30 bg-red-500/10 text-red-300",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  low: "border-green-500/30 bg-green-500/10 text-green-300",
};

export const DIFFICULTY_BADGE: Record<string, string> = {
  beginner: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  intermediate: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  advanced: "border-red-500/30 bg-red-500/10 text-red-300",
};

export function difficultyLabel(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
