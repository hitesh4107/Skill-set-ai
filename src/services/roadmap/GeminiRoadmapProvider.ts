import { GeminiService } from "../gemini";
import type {
  DailyGoal,
  LeetCodeDifficulty,
  LeetCodePlan,
  RoadmapDuration,
  RoadmapProvider,
  RoadmapResource,
  RoadmapResult,
  WeekPlan,
  WeekStatus,
} from "../../types/roadmap";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function asBoolean(value: unknown): boolean {
  return Boolean(value);
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function asDuration(value: unknown): RoadmapDuration {
  return value === 30 || value === 60 || value === 90 ? value : 30;
}

function asStatus(value: unknown): WeekStatus {
  return value === "completed" ||
    value === "in-progress" ||
    value === "upcoming" ||
    value === "locked"
    ? value
    : "upcoming";
}

function asDifficulty(value: unknown): LeetCodeDifficulty {
  return value === "easy" || value === "medium" || value === "hard" ? value : "easy";
}

function normalizeResources(value: unknown): RoadmapResource[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      title: asString(item.title),
      source: asString(item.source),
      duration: asString(item.duration),
    }))
    .filter((item) => item.title);
}

function normalizeLeetCode(value: unknown): LeetCodePlan[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      title: asString(item.title),
      difficulty: asDifficulty(item.difficulty),
      count: Math.max(asNumber(item.count, 1), 1),
    }))
    .filter((item) => item.title);
}

function normalizeDailyGoals(value: unknown): DailyGoal[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      day: asNumber(item.day),
      goal: asString(item.goal),
      durationMinutes: asNumber(item.durationMinutes),
      done: asBoolean(item.done),
    }))
    .filter((item) => item.goal);
}

function normalizeWeeks(value: unknown): WeekPlan[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      week: asNumber(item.week),
      label: asString(item.label),
      focus: asString(item.focus),
      status: asStatus(item.status),
      topics: asStringArray(item.topics),
      projects: asStringArray(item.projects),
      videos: normalizeResources(item.videos),
      articles: normalizeResources(item.articles),
      leetcode: normalizeLeetCode(item.leetcode),
      interviewQuestions: asStringArray(item.interviewQuestions),
      dailyGoals: normalizeDailyGoals(item.dailyGoals),
    }))
    .filter((item) => item.focus);
}

function normalizeRoadmap(raw: unknown, fallbackDuration: RoadmapDuration): RoadmapResult {
  const data = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};

  return {
    duration: asDuration(data.duration) || fallbackDuration,
    totalWeeks: asNumber(data.totalWeeks),
    totalDays: asNumber(data.totalDays),
    summary: asString(data.summary, "Your career roadmap is ready."),
    weeks: normalizeWeeks(data.weeks),
    generatedAt: asString(data.generatedAt, new Date().toISOString()),
  };
}

export class GeminiRoadmapProvider implements RoadmapProvider {
  readonly id = "gemini";
  readonly label = "Gemini AI";

  async analyze(resumeText: string, duration: RoadmapDuration, targetRole?: string): Promise<RoadmapResult> {
    const raw = await GeminiService.generateRoadmap(resumeText, duration, targetRole);
    return normalizeRoadmap(raw, duration);
  }
}
