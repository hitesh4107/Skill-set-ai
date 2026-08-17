import { useCallback, useEffect, useMemo, useState } from "react";

const PROFILE_PIC_KEY = "skillsetai:profile:pic";
const ACHIEVEMENTS_KEY = "skillsetai:profile:achievements";
const PROJECTS_KEY = "skillsetai:profile:projects";
const CERTS_KEY = "skillsetai:profile:certifications";
const BADGES_KEY = "skillsetai:profile:badges";
const RESUME_HISTORY_KEY = "skillsetai_resume_metadata";

export interface ResumeHistoryItem {
  id: string;
  name: string;
  size: number;
  sizeLabel: string;
  type: string;
  uploadedAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface CompletedProject {
  id: string;
  name: string;
  description: string;
  skills: string[];
  completedAt: string;
}

export interface CompletedCertification {
  id: string;
  name: string;
  provider: string;
  completedAt: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: string;
}

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: "first-upload", title: "First Upload", description: "Uploaded your first resume", icon: "📄", earnedAt: "" },
  { id: "first-analysis", title: "First Analysis", description: "Completed your first AI analysis", icon: "🔍", earnedAt: "" },
  { id: "skill-explorer", title: "Skill Explorer", description: "Reviewed skill gap analysis", icon: "🧭", earnedAt: "" },
  { id: "roadmap-planner", title: "Roadmap Planner", description: "Generated a learning roadmap", icon: "🗺️", earnedAt: "" },
  { id: "project-hunter", title: "Project Hunter", description: "Explored recommended projects", icon: "🎯", earnedAt: "" },
  { id: "interview-ready", title: "Interview Ready", description: "Practiced interview questions", icon: "🎙️", earnedAt: "" },
  { id: "cert-seeker", title: "Certification Seeker", description: "Browsed certification catalog", icon: "🎓", earnedAt: "" },
  { id: "week-warrior", title: "Week Warrior", description: "Maintained a 7-day streak", icon: "🔥", earnedAt: "" },
];

const DEFAULT_BADGES: Badge[] = [
  { id: "rookie", title: "Rookie", description: "Started using SkillSetAi", icon: "🌱", earnedAt: "" },
  { id: "analyzed", title: "Analyzed", description: "Completed first analysis", icon: "✅", earnedAt: "" },
  { id: "improver", title: "Improver", description: "Scored above 70 on resume", icon: "📈", earnedAt: "" },
  { id: "expert", title: "Expert", description: "Scored above 90 on resume", icon: "⭐", earnedAt: "" },
  { id: "dedicated", title: "Dedicated", description: "10+ day learning streak", icon: "💪", earnedAt: "" },
  { id: "explorer", title: "Explorer", description: "Used 3+ features", icon: "🧭", earnedAt: "" },
];

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage may be full
  }
}

function loadProfilePic(): string | null {
  try {
    return localStorage.getItem(PROFILE_PIC_KEY);
  } catch {
    return null;
  }
}

function saveProfilePic(dataUrl: string | null) {
  try {
    if (dataUrl) {
      localStorage.setItem(PROFILE_PIC_KEY, dataUrl);
    } else {
      localStorage.removeItem(PROFILE_PIC_KEY);
    }
  } catch {
    // storage may be full
  }
}

export function useProfileData(uid?: string) {
  const [profilePic, setProfilePicState] = useState<string | null>(loadProfilePic);
  const [achievements, setAchievements] = useState<Achievement[]>(() =>
    loadJson<Achievement[]>(ACHIEVEMENTS_KEY, DEFAULT_ACHIEVEMENTS)
  );
  const [projects, setProjects] = useState<CompletedProject[]>(() =>
    loadJson<CompletedProject[]>(PROJECTS_KEY, [])
  );
  const [certifications, setCertifications] = useState<CompletedCertification[]>(() =>
    loadJson<CompletedCertification[]>(CERTS_KEY, [])
  );
  const [badges] = useState<Badge[]>(() =>
    loadJson<Badge[]>(BADGES_KEY, DEFAULT_BADGES)
  );
  const [editingName, setEditingName] = useState(false);
  const [editingBio, setEditingBio] = useState(false);
  const [nameValue, setNameValue] = useState("");
  const [bioValue, setBioValue] = useState("");

  const [bio, setBioState] = useState<string>(() => {
    try {
      return localStorage.getItem("skillsetai:profile:bio") || "";
    } catch {
      return "";
    }
  });

  const resumeHistory = useMemo<ResumeHistoryItem[]>(() => {
    try {
      const all = JSON.parse(localStorage.getItem(RESUME_HISTORY_KEY) || "[]") as ResumeHistoryItem[];
      if (!uid) return all;
      return all.filter((item) => item.id.startsWith(uid));
    } catch {
      return [];
    }
  }, [uid]);

  useEffect(() => saveJson(ACHIEVEMENTS_KEY, achievements), [achievements]);
  useEffect(() => saveJson(PROJECTS_KEY, projects), [projects]);
  useEffect(() => saveJson(CERTS_KEY, certifications), [certifications]);
  useEffect(() => saveJson(BADGES_KEY, badges), [badges]);

  const setProfilePic = useCallback((dataUrl: string | null) => {
    setProfilePicState(dataUrl);
    saveProfilePic(dataUrl);
  }, []);

  const setBio = useCallback((value: string) => {
    setBioState(value);
    try {
      localStorage.setItem("skillsetai:profile:bio", value);
    } catch {
      // best-effort
    }
  }, []);

  const earnAchievement = useCallback((id: string) => {
    setAchievements((prev) =>
      prev.map((a) =>
        a.id === id && !a.earnedAt ? { ...a, earnedAt: new Date().toISOString() } : a
      )
    );
  }, []);

  const addProject = useCallback((project: Omit<CompletedProject, "id" | "completedAt">) => {
    const item: CompletedProject = {
      ...project,
      id: `proj-${Date.now()}`,
      completedAt: new Date().toISOString(),
    };
    setProjects((prev) => [item, ...prev]);
  }, []);

  const removeProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addCertification = useCallback((cert: Omit<CompletedCertification, "id" | "completedAt">) => {
    const item: CompletedCertification = {
      ...cert,
      id: `cert-${Date.now()}`,
      completedAt: new Date().toISOString(),
    };
    setCertifications((prev) => [item, ...prev]);
  }, []);

  const removeCertification = useCallback((id: string) => {
    setCertifications((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return {
    profilePic,
    setProfilePic,
    achievements,
    projects,
    certifications,
    badges,
    resumeHistory,
    bio,
    setBio,
    editingName,
    setEditingName,
    editingBio,
    setEditingBio,
    nameValue,
    setNameValue,
    bioValue,
    setBioValue,
    earnAchievement,
    addProject,
    removeProject,
    addCertification,
    removeCertification,
  };
}
