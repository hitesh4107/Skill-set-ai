import { GeminiService } from "../gemini";
import type {
  Difficulty,
  Priority,
  RadarSkill,
  SkillCategory,
  SkillEntry,
  SkillGapProvider,
  SkillGapResult,
} from "../../types/skillGap";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 100) : fallback;
}

function asPriority(value: unknown): Priority {
  return value === "high" || value === "medium" || value === "low" ? value : "medium";
}

function asDifficulty(value: unknown): Difficulty {
  return value === "beginner" || value === "intermediate" || value === "advanced"
    ? value
    : "intermediate";
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function normalizeCategories(value: unknown): SkillCategory[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      id: asString(item.id),
      label: asString(item.label),
      color: asString(item.color, "#f97316"),
    }))
    .filter((item) => item.id && item.label);
}

function normalizeSkills(value: unknown): SkillEntry[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      name: asString(item.name),
      category: asString(item.category),
      currentLevel: asNumber(item.currentLevel),
      industryLevel: asNumber(item.industryLevel),
      priority: asPriority(item.priority),
      difficulty: asDifficulty(item.difficulty),
      learningTime: asString(item.learningTime, "~1 mo"),
    }))
    .filter((item) => item.name);
}

function normalizeRadar(value: unknown): RadarSkill[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      label: asString(item.label),
      current: asNumber(item.current),
      industry: asNumber(item.industry),
    }))
    .filter((item) => item.label);
}

function normalizeMissingSkills(value: unknown): SkillGapResult["missingSkills"] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      name: asString(item.name),
      category: asString(item.category),
      importance: asPriority(item.importance),
      difficulty: asDifficulty(item.difficulty),
      learningTime: asString(item.learningTime, "~1 mo"),
      resources: asStringArray(item.resources),
    }))
    .filter((item) => item.name);
}

function normalizeSkillGap(raw: unknown): SkillGapResult {
  const data = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};

  return {
    categories: normalizeCategories(data.categories),
    skills: normalizeSkills(data.skills),
    radar: normalizeRadar(data.radar),
    missingSkills: normalizeMissingSkills(data.missingSkills),
    summary: asString(data.summary, "Skill gap analysis completed."),
    generatedAt: asString(data.generatedAt, new Date().toISOString()),
  };
}

export class GeminiSkillGapProvider implements SkillGapProvider {
  readonly id = "gemini";
  readonly label = "Gemini AI";

  async analyze(resumeText: string, targetRole?: string): Promise<SkillGapResult> {
    const raw = await GeminiService.generateSkillGap(resumeText, targetRole);
    return normalizeSkillGap(raw);
  }
}
