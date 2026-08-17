import { useCallback, useEffect, useState } from "react";

const SETTINGS_KEY = "skillsetai:settings";

export type Theme = "dark" | "light" | "system";
export type AccentColor = "orange" | "blue" | "green" | "purple" | "red";
export type Language = "en" | "es" | "fr" | "de" | "ja" | "zh";

export interface Settings {
  theme: Theme;
  accentColor: AccentColor;
  language: Language;
  reducedMotion: boolean;
  compactMode: boolean;
  notifications: {
    resumeAnalysis: boolean;
    weeklyReport: boolean;
    streakReminder: boolean;
    newFeatures: boolean;
    emailDigest: boolean;
  };
  privacy: {
    showProfile: boolean;
    shareAnalytics: boolean;
    publicResume: boolean;
  };
  security: {
    twoFactor: boolean;
    loginAlerts: boolean;
    sessionTimeout: number;
  };
}

const DEFAULTS: Settings = {
  theme: "dark",
  accentColor: "orange",
  language: "en",
  reducedMotion: false,
  compactMode: false,
  notifications: {
    resumeAnalysis: true,
    weeklyReport: true,
    streakReminder: true,
    newFeatures: true,
    emailDigest: false,
  },
  privacy: {
    showProfile: true,
    shareAnalytics: false,
    publicResume: false,
  },
  security: {
    twoFactor: false,
    loginAlerts: true,
    sessionTimeout: 30,
  },
};

function load(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULTS, ...parsed };
  } catch {
    return DEFAULTS;
  }
}

function save(settings: Settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // storage may be full
  }
}

function applyTheme(theme: Theme) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && prefersDark);
  document.documentElement.classList.toggle("light-mode", !isDark);
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(load);

  useEffect(() => {
    save(settings);
    applyTheme(settings.theme);
  }, [settings]);

  const update = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const updateNested = useCallback(
    <T extends Record<string, unknown>>(section: keyof Settings, key: keyof T, value: T[keyof T]) => {
      setSettings((prev) => ({
        ...prev,
        [section]: { ...(prev[section] as T), [key]: value },
      }));
    },
    []
  );

  const resetAll = useCallback(() => {
    setSettings(DEFAULTS);
  }, []);

  return { settings, update, updateNested, resetAll };
}
