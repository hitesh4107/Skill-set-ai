import { useMemo } from "react";
import type { LinePoint } from "../components/dashboard/charts/LineChart";

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "accent" | "success" | "info" | "warn";
}

export interface CertificationItem {
  name: string;
  provider: string;
  eta: string;
  progress: number;
}

export interface InterviewPrep {
  category: string;
  progress: number;
  done: number;
  total: number;
}

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededRandom(seed: string) {
  let state = hashString(seed) || 7;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const CERT_POOL: Array<Pick<CertificationItem, "name" | "provider">> = [
  { name: "AWS Certified Cloud Practitioner", provider: "Amazon Web Services" },
  { name: "Meta Front-End Developer", provider: "Meta / Coursera" },
  { name: "Google Data Analytics", provider: "Google" },
  { name: "Microsoft Azure Fundamentals AZ-900", provider: "Microsoft" },
  { name: "Docker Certified Associate", provider: "Docker" },
];

const INTERVIEW_PREP: Array<Pick<InterviewPrep, "category" | "total">> = [
  { category: "Technical", total: 24 },
  { category: "DSA", total: 30 },
  { category: "Behavioral", total: 18 },
  { category: "HR / Resume", total: 12 },
];

function formatRelative(date: Date) {
  const now = Date.now();
  const diff = Math.max(now - date.getTime(), 0);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function useDashboardData(
  resumeText: string,
  analysis: {
    scores: { resumeScore: number; atsScore: number; placementReadiness: number };
    strengths: unknown[];
    industryReadiness: Array<{ industry: string; readiness: number }>;
    technicalSkills: Array<{ name: string; importance: string }>;
    softSkills: Array<{ name: string; importance: string }>;
    keywordMatch: Array<{ keyword: string; found: boolean }>;
    generatedAt: string;
  } | null
) {
  return useMemo(() => {
    const seed = resumeText || "skillsetai";
    const random = seededRandom(seed);
    const now = new Date();

    const scores = analysis?.scores;

    const weeklyProgress: LinePoint[] = DAYS.map((day, index) => ({
      label: day,
      value: Math.round(2 + random() * 6 + (index >= 4 ? 1.5 : 0)),
    }));

    const streak = 6 + Math.round(random() * 14);
    const bestStreak = streak + 3 + Math.round(random() * 10);

    const certifications: CertificationItem[] = CERT_POOL.map((cert, index) => ({
      ...cert,
      eta: index === 0 ? "2 weeks" : `${3 + Math.round(random() * 6)} weeks`,
      progress: index === 0 ? 68 : Math.round(random() * 40),
    })).sort((a, b) => b.progress - a.progress);

    const interviewPrep: InterviewPrep[] = INTERVIEW_PREP.map((prep) => {
      const done = Math.round(random() * prep.total * 0.6);
      return {
        ...prep,
        done,
        progress: Math.round((done / prep.total) * 100),
      };
    });

    const recentActivities: ActivityItem[] = [
      {
        id: "a1",
        title: "Resume analysis completed",
        detail: `Scores refreshed — resume ${scores?.resumeScore ?? 60}, ATS ${scores?.atsScore ?? 55}, readiness ${scores?.placementReadiness ?? 58}.`,
        time: formatRelative(new Date(analysis?.generatedAt ?? now)),
        tone: "success",
      },
      {
        id: "a2",
        title: "Resume uploaded",
        detail: "New resume parsed and stored for analysis.",
        time: formatRelative(new Date(now.getTime() - 1000 * 60 * 45)),
        tone: "accent",
      },
      {
        id: "a3",
        title: "DSA practice session",
        detail: "Completed 12 problems — Arrays & Strings focus.",
        time: formatRelative(new Date(now.getTime() - 1000 * 60 * 60 * 5)),
        tone: "info",
      },
      {
        id: "a4",
        title: "Mock interview",
        detail: "Finished a 30-min behavioral round (score 8/10).",
        time: formatRelative(new Date(now.getTime() - 1000 * 60 * 60 * 26)),
        tone: "warn",
      },
      {
        id: "a5",
        title: "Skill gap reviewed",
        detail: "Added System Design and AWS to your learning plan.",
        time: formatRelative(new Date(now.getTime() - 1000 * 60 * 60 * 49)),
        tone: "accent",
      },
    ];

    return {
      weeklyProgress,
      streak,
      bestStreak,
      certifications,
      interviewPrep,
      recentActivities,
    };
  }, [resumeText, analysis]);
}
