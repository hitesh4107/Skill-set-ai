import { GeminiService } from "../gemini";
import type {
  AnalysisProgress,
  AnalysisProvider,
  AnalysisStage,
  Improvement,
  IndustryReadiness,
  KeywordMatch,
  Priority,
  ResumeAnalysis,
  ResumeScores,
  Skill,
  Strength,
  Weakness,
} from "../../types/analysis";

const STAGES: Array<[number, AnalysisStage]> = [
  [15, "reading"],
  [40, "scoring"],
  [70, "extracting"],
  [90, "reviewing"],
];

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

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function normalizeStrengths(value: unknown): Strength[] {
  if (Array.isArray(value)) {
    return value
      .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
      .map((item) => ({
        text: asString(item.text),
        impact: asPriority(item.impact),
      }))
      .filter((item) => item.text);
  }
  return asStringArray(value).map((text) => ({ text, impact: "medium" as Priority }));
}

function normalizeWeaknesses(value: unknown): Weakness[] {
  return normalizeStrengths(value) as Weakness[];
}

function normalizeSkills(value: unknown): Skill[] {
  if (Array.isArray(value)) {
    return value
      .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
      .map((item) => ({
        name: asString(item.name),
        importance: asPriority(item.importance),
      }))
      .filter((item) => item.name);
  }
  return asStringArray(value).map((name) => ({ name, importance: "medium" as Priority }));
}

function normalizeImprovements(value: unknown): Improvement[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      section: asString(item.section),
      issue: asString(item.issue),
      suggestion: asString(item.suggestion),
      priority: asPriority(item.priority),
    }))
    .filter((item) => item.issue || item.suggestion);
}

function normalizeKeywordMatch(value: unknown): KeywordMatch[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      keyword: asString(item.keyword),
      match: asNumber(item.match, 0),
      found: Boolean(item.found),
    }))
    .filter((item) => item.keyword);
}

function normalizeIndustryReadiness(value: unknown): IndustryReadiness[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      industry: asString(item.industry),
      readiness: asNumber(item.readiness, 0),
      roles: asStringArray(item.roles),
      note: asString(item.note),
    }))
    .filter((item) => item.industry);
}

function normalizeScores(value: unknown): ResumeScores {
  const scores = typeof value === "object" && value !== null ? value : {};
  return {
    resumeScore: asNumber((scores as Record<string, unknown>).resumeScore, 0),
    atsScore: asNumber((scores as Record<string, unknown>).atsScore, 0),
    placementReadiness: asNumber(
      (scores as Record<string, unknown>).placementReadiness,
      0
    ),
  };
}

function normalizeAnalysis(raw: unknown): ResumeAnalysis {
  const data = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
  const scores = normalizeScores(data.scores);

  return {
    summary: asString(data.summary, "No summary was generated for this resume."),
    scores,
    strengths: normalizeStrengths(data.strengths),
    weaknesses: normalizeWeaknesses(data.weaknesses),
    missingSkills: normalizeSkills(data.missingSkills),
    softSkills: normalizeSkills(data.softSkills),
    technicalSkills: normalizeSkills(data.technicalSkills),
    improvements: normalizeImprovements(data.improvements),
    keywordMatch: normalizeKeywordMatch(data.keywordMatch),
    industryReadiness: normalizeIndustryReadiness(data.industryReadiness),
    generatedAt: asString(data.generatedAt, new Date().toISOString()),
  };
}

export class GeminiAnalysisProvider implements AnalysisProvider {
  readonly id = "gemini";
  readonly label = "Gemini AI";

  async analyze(
    resumeText: string,
    onProgress?: (progress: AnalysisProgress) => void,
    targetRole?: string
  ): Promise<ResumeAnalysis> {
    for (const [progress, stage] of STAGES) {
      onProgress?.({ progress, stage });
    }

    const raw = await GeminiService.analyzeFull(resumeText, targetRole);

    onProgress?.({ progress: 100, stage: "complete" });
    return normalizeAnalysis(raw);
  }
}
