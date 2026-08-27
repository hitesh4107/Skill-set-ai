import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { resetPassword } from "../services/auth";
import { useSettings } from "../hooks/useSettings";
import type { Settings, Theme, AccentColor, Language } from "../hooks/useSettings";
import DashboardHeader from "../components/DashboardHeader";
import GlassCard from "../components/dashboard/GlassCard";

const THEMES: { value: Theme; label: string; icon: string }[] = [
  { value: "dark", label: "Dark", icon: "🌙" },
  { value: "light", label: "Light", icon: "☀️" },
  { value: "system", label: "System", icon: "💻" },
];

const ACCENTS: { value: AccentColor; color: string; label: string }[] = [
  { value: "orange", color: "#f97316", label: "Orange" },
  { value: "blue", color: "#3b82f6", label: "Blue" },
  { value: "green", color: "#22c55e", label: "Green" },
  { value: "purple", color: "#a855f7", label: "Purple" },
  { value: "red", color: "#ef4444", label: "Red" },
];

const LANGUAGES: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "ja", label: "日本語" },
  { value: "zh", label: "中文" },
];

const SECTION_IDS = [
  "appearance",
  "notifications",
  "account",
  "privacy",
  "security",
  "help",
  "feedback",
  "delete",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

const SECTION_META: Record<SectionId, { label: string; icon: string }> = {
  appearance: { label: "Appearance", icon: "🎨" },
  notifications: { label: "Notifications", icon: "🔔" },
  account: { label: "Account", icon: "👤" },
  privacy: { label: "Privacy", icon: "🔒" },
  security: { label: "Security", icon: "🛡️" },
  help: { label: "Help", icon: "❓" },
  feedback: { label: "Feedback", icon: "💬" },
  delete: { label: "Delete Account", icon: "⚠️" },
};

function Toggle({
  enabled,
  onChange,
  label,
  description,
}: {
  enabled: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-white">{label}</p>
        {description && <p className="mt-0.5 text-xs text-secondary">{description}</p>}
      </div>
      <button
        role="switch"
        aria-checked={enabled}
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-bg-main ${
          enabled ? "bg-primary" : "bg-white/15"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-lg transition-transform duration-200 ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

function SectionHeading({ id }: { id: SectionId }) {
  const meta = SECTION_META[id];
  return (
    <div id={id} className="scroll-mt-24 flex items-center gap-3 mb-4">
      <span className="text-xl">{meta.icon}</span>
      <h2 className="text-lg font-bold text-white">{meta.label}</h2>
    </div>
  );
}

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { settings, update, updateNested, resetAll } = useSettings();
  const [activeSection, setActiveSection] = useState<SectionId>("appearance");
  const [passwordEmail, setPasswordEmail] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackType, setFeedbackType] = useState<"bug" | "feature" | "general">("general");
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handlePasswordReset = async () => {
    setPasswordMsg(null);
    const email = passwordEmail || user?.email;
    if (!email) {
      setPasswordMsg({ type: "error", text: "No email address available." });
      return;
    }
    try {
      await resetPassword(email);
      setPasswordMsg({ type: "success", text: `Password reset email sent to ${email}` });
    } catch (err) {
      setPasswordMsg({ type: "error", text: err instanceof Error ? err.message : "Failed to send reset email." });
    }
  };

  const handleFeedback = () => {
    if (!feedbackText.trim()) return;
    setFeedbackSent(true);
    setFeedbackText("");
  };

  const handleDeleteAccount = async () => {
    setDeleteLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    try {
      await logout();
      localStorage.clear();
      navigate("/");
    } catch {
      setDeleteLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const selectSection = (id: SectionId) => {
    setActiveSection(id);
    setMobileNavOpen(false);
  };

  return (
    <div className="dashboard-bg min-h-screen text-white">
      <DashboardHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10">
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary text-lg sm:text-xl">
            ⚙️
          </span>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Settings</h1>
            <p className="text-xs sm:text-sm text-secondary">Manage your preferences and account</p>
          </div>
        </div>

        {/* Mobile section picker */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium"
          >
            <span className="flex items-center gap-2">
              <span>{SECTION_META[activeSection].icon}</span>
              {SECTION_META[activeSection].label}
            </span>
            <svg
              className={`h-4 w-4 text-secondary transition-transform ${mobileNavOpen ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {mobileNavOpen && (
            <div className="mt-2 rounded-xl border border-white/10 bg-white/5 p-2 space-y-1">
              {SECTION_IDS.map((id) => {
                const meta = SECTION_META[id];
                return (
                  <button
                    key={id}
                    onClick={() => selectSection(id)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeSection === id
                        ? "bg-primary/15 text-primary"
                        : "text-secondary hover:text-white hover:bg-white/5"
                    } ${id === "delete" ? "text-red-400 hover:text-red-400" : ""}`}
                  >
                    <span className="text-base">{meta.icon}</span>
                    {meta.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Desktop sidebar */}
          <nav className="hidden lg:block lg:w-56 shrink-0">
            <div className="flex lg:flex-col gap-1">
              {SECTION_IDS.map((id) => {
                const meta = SECTION_META[id];
                return (
                  <button
                    key={id}
                    onClick={() => selectSection(id)}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeSection === id
                        ? "bg-primary/15 text-primary"
                        : "text-secondary hover:text-white hover:bg-white/5"
                    } ${id === "delete" ? "text-red-400 hover:text-red-400" : ""}`}
                  >
                    <span className="text-base">{meta.icon}</span>
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="flex-1 min-w-0 space-y-6 sm:space-y-8">
            {activeSection === "appearance" && (
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <SectionHeading id="appearance" />
                  <GlassCard>
                    <p className="text-sm font-semibold text-white mb-3">Theme</p>
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {THEMES.map((t) => (
                        <button
                          key={t.value}
                          onClick={() => update("theme", t.value)}
                          className={`flex flex-col items-center gap-2 rounded-xl border-2 p-3 sm:p-4 transition-all ${
                            settings.theme === t.value
                              ? "border-primary bg-primary/10"
                              : "border-white/10 hover:border-white/20 bg-white/5"
                          }`}
                        >
                          <span className="text-xl sm:text-2xl">{t.icon}</span>
                          <span className="text-xs sm:text-sm font-medium">{t.label}</span>
                        </button>
                      ))}
                    </div>
                  </GlassCard>

                  <GlassCard className="mt-4">
                    <p className="text-sm font-semibold text-white mb-3">Accent Color</p>
                    <div className="flex flex-wrap gap-3">
                      {ACCENTS.map((a) => (
                        <button
                          key={a.value}
                          onClick={() => update("accentColor", a.value)}
                          title={a.label}
                          className={`h-10 w-10 rounded-full border-2 transition-all ${
                            settings.accentColor === a.value
                              ? "border-white scale-110 ring-2 ring-white/20"
                              : "border-transparent hover:scale-105"
                          }`}
                          style={{ backgroundColor: a.color }}
                        />
                      ))}
                    </div>
                  </GlassCard>

                  <GlassCard className="mt-4">
                    <p className="text-sm font-semibold text-white mb-1">Language</p>
                    <p className="text-xs text-secondary mb-3">Select your preferred language</p>
                    <select
                      value={settings.language}
                      onChange={(e) => update("language", e.target.value as Language)}
                      className="w-full rounded-lg border border-border bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-primary appearance-none cursor-pointer"
                    >
                      {LANGUAGES.map((l) => (
                        <option key={l.value} value={l.value} className="bg-card">
                          {l.label}
                        </option>
                      ))}
                    </select>
                  </GlassCard>
                </div>

                <div>
                  <SectionHeading id="notifications" />
                  <GlassCard>
                    <Toggle
                      enabled={settings.notifications.resumeAnalysis}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "resumeAnalysis", v)}
                      label="Resume Analysis"
                      description="Get notified when your analysis completes"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.notifications.weeklyReport}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "weeklyReport", v)}
                      label="Weekly Progress Report"
                      description="Receive a summary of your weekly activity"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.notifications.streakReminder}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "streakReminder", v)}
                      label="Streak Reminders"
                      description="Don't break your learning streak"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.notifications.newFeatures}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "newFeatures", v)}
                      label="New Features"
                      description="Be the first to know about updates"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.notifications.emailDigest}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "emailDigest", v)}
                      label="Email Digest"
                      description="Receive a weekly email digest"
                    />
                  </GlassCard>
                </div>

                <div>
                  <GlassCard>
                    <p className="text-sm font-semibold text-white mb-1">Compact Mode</p>
                    <p className="text-xs text-secondary mb-3">Reduce spacing and padding throughout the UI</p>
                    <Toggle
                      enabled={settings.compactMode}
                      onChange={(v) => update("compactMode", v)}
                      label="Enable compact mode"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.reducedMotion}
                      onChange={(v) => update("reducedMotion", v)}
                      label="Reduce motion"
                      description="Minimize animations and transitions"
                    />
                  </GlassCard>
                </div>
              </div>
            )}

            {activeSection === "notifications" && (
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <SectionHeading id="notifications" />
                  <GlassCard>
                    <Toggle
                      enabled={settings.notifications.resumeAnalysis}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "resumeAnalysis", v)}
                      label="Resume Analysis"
                      description="Get notified when your analysis completes"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.notifications.weeklyReport}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "weeklyReport", v)}
                      label="Weekly Progress Report"
                      description="Receive a summary of your weekly activity"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.notifications.streakReminder}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "streakReminder", v)}
                      label="Streak Reminders"
                      description="Don't break your learning streak"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.notifications.newFeatures}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "newFeatures", v)}
                      label="New Features"
                      description="Be the first to know about updates"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.notifications.emailDigest}
                      onChange={(v) => updateNested<Settings["notifications"]>("notifications", "emailDigest", v)}
                      label="Email Digest"
                      description="Receive a weekly email digest"
                    />
                  </GlassCard>
                </div>
              </div>
            )}

            {activeSection === "account" && (
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <SectionHeading id="account" />
                  <GlassCard>
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0 border-b border-white/5 pb-4">
                        <div>
                          <p className="text-sm font-medium text-white">Name</p>
                          <p className="text-xs text-secondary">{user?.displayName || "Not set"}</p>
                        </div>
                        <span className="text-xs text-secondary">Managed by auth provider</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0 border-b border-white/5 pb-4">
                        <div>
                          <p className="text-sm font-medium text-white">Email</p>
                          <p className="text-xs text-secondary break-all">{user?.email || "Not set"}</p>
                        </div>
                        <span className="text-xs text-secondary">Verified: {user?.emailVerified ? "Yes" : "No"}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0">
                        <div>
                          <p className="text-sm font-medium text-white">Provider</p>
                          <p className="text-xs text-secondary">
                            {user?.providerData?.[0]?.providerId === "google.com" ? "Google" : "Email / Password"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </GlassCard>

                  <GlassCard className="mt-4">
                    <p className="text-sm font-semibold text-white mb-1">Change Password</p>
                    <p className="text-xs text-secondary mb-4">We'll send a password reset link to your email</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        placeholder={user?.email || "your@email.com"}
                        value={passwordEmail}
                        onChange={(e) => setPasswordEmail(e.target.value)}
                        className="flex-1 min-w-0 rounded-lg border border-border bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-primary placeholder:text-white/30"
                      />
                      <button
                        onClick={handlePasswordReset}
                        className="shrink-0 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
                      >
                        Send Reset Link
                      </button>
                    </div>
                    {passwordMsg && (
                      <p className={`mt-3 text-xs ${passwordMsg.type === "success" ? "text-green-400" : "text-red-400"}`}>
                        {passwordMsg.text}
                      </p>
                    )}
                  </GlassCard>

                  <GlassCard className="mt-4">
                    <p className="text-sm font-semibold text-white mb-1">Sign Out</p>
                    <p className="text-xs text-secondary mb-3">Sign out of your account on this device</p>
                    <button
                      onClick={handleLogout}
                      className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-secondary hover:text-white hover:border-white/20 transition-colors"
                    >
                      Sign Out
                    </button>
                  </GlassCard>
                </div>
              </div>
            )}

            {activeSection === "privacy" && (
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <SectionHeading id="privacy" />
                  <GlassCard>
                    <Toggle
                      enabled={settings.privacy.showProfile}
                      onChange={(v) => updateNested<Settings["privacy"]>("privacy", "showProfile", v)}
                      label="Show Profile"
                      description="Allow others to see your profile"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.privacy.shareAnalytics}
                      onChange={(v) => updateNested<Settings["privacy"]>("privacy", "shareAnalytics", v)}
                      label="Share Analytics"
                      description="Help us improve by sharing anonymous usage data"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.privacy.publicResume}
                      onChange={(v) => updateNested<Settings["privacy"]>("privacy", "publicResume", v)}
                      label="Public Resume"
                      description="Make your resume visible to recruiters"
                    />
                  </GlassCard>
                </div>
              </div>
            )}

            {activeSection === "security" && (
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <SectionHeading id="security" />
                  <GlassCard>
                    <Toggle
                      enabled={settings.security.twoFactor}
                      onChange={(v) => updateNested<Settings["security"]>("security", "twoFactor", v)}
                      label="Two-Factor Authentication"
                      description="Add an extra layer of security to your account"
                    />
                    <div className="border-t border-white/5" />
                    <Toggle
                      enabled={settings.security.loginAlerts}
                      onChange={(v) => updateNested<Settings["security"]>("security", "loginAlerts", v)}
                      label="Login Alerts"
                      description="Get notified of new sign-ins to your account"
                    />
                    <div className="border-t border-white/5" />
                    <div className="py-3">
                      <p className="text-sm font-medium text-white">Session Timeout</p>
                      <p className="text-xs text-secondary mb-3">Automatically sign out after inactivity</p>
                      <select
                        value={settings.security.sessionTimeout}
                        onChange={(e) => updateNested<Settings["security"]>("security", "sessionTimeout", Number(e.target.value))}
                        className="w-full rounded-lg border border-border bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-primary appearance-none cursor-pointer"
                      >
                        <option value={15} className="bg-card">15 minutes</option>
                        <option value={30} className="bg-card">30 minutes</option>
                        <option value={60} className="bg-card">1 hour</option>
                        <option value={120} className="bg-card">2 hours</option>
                        <option value={0} className="bg-card">Never</option>
                      </select>
                    </div>
                  </GlassCard>
                </div>
              </div>
            )}

            {activeSection === "help" && (
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <SectionHeading id="help" />
                  <GlassCard>
                    <div className="space-y-3">
                      <a
                        href="https://github.com/anomalyco/opencode/issues"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 sm:p-4 hover:border-primary/30 hover:bg-white/[0.07] transition-all"
                      >
                        <div>
                          <p className="text-sm font-medium text-white">Documentation</p>
                          <p className="text-xs text-secondary">Browse guides and tutorials</p>
                        </div>
                        <span className="text-secondary">→</span>
                      </a>
                      <a
                        href="https://github.com/anomalyco/opencode/issues"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 sm:p-4 hover:border-primary/30 hover:bg-white/[0.07] transition-all"
                      >
                        <div>
                          <p className="text-sm font-medium text-white">Report a Bug</p>
                          <p className="text-xs text-secondary">Found something broken? Let us know</p>
                        </div>
                        <span className="text-secondary">→</span>
                      </a>
                      <a
                        href="https://github.com/anomalyco/opencode"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 sm:p-4 hover:border-primary/30 hover:bg-white/[0.07] transition-all"
                      >
                        <div>
                          <p className="text-sm font-medium text-white">GitHub Repository</p>
                          <p className="text-xs text-secondary">View source code and contribute</p>
                        </div>
                        <span className="text-secondary">→</span>
                      </a>
                    </div>
                  </GlassCard>

                  <GlassCard className="mt-4">
                    <p className="text-sm font-semibold text-white mb-1">Keyboard Shortcuts</p>
                    <p className="text-xs text-secondary mb-3">Navigate faster with these shortcuts</p>
                    <div className="space-y-2">
                      {[
                        { keys: ["Ctrl", "K"], action: "Open command palette" },
                        { keys: ["Ctrl", "/"], action: "Toggle help" },
                        { keys: ["Esc"], action: "Close modal / panel" },
                      ].map((s) => (
                        <div key={s.action} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                          <span className="text-sm text-secondary">{s.action}</span>
                          <div className="flex gap-1">
                            {s.keys.map((k) => (
                              <kbd key={k} className="rounded-md border border-border bg-white/5 px-2 py-0.5 text-xs text-white font-mono">
                                {k}
                              </kbd>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </div>
            )}

            {activeSection === "feedback" && (
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <SectionHeading id="feedback" />
                  <GlassCard>
                    {feedbackSent ? (
                      <div className="py-8 text-center">
                        <span className="text-4xl">🎉</span>
                        <p className="mt-3 text-sm font-medium text-white">Thanks for your feedback!</p>
                        <p className="mt-1 text-xs text-secondary">Your input helps us improve SkillSetAi.</p>
                        <button
                          onClick={() => setFeedbackSent(false)}
                          className="mt-4 rounded-lg border border-border px-4 py-2 text-xs text-secondary hover:text-white hover:border-white/20 transition-colors"
                        >
                          Send Another
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium text-white mb-2">Type</p>
                          <div className="flex flex-wrap gap-2">
                            {([
                              { value: "bug", label: "Bug Report", icon: "🐛" },
                              { value: "feature", label: "Feature Request", icon: "💡" },
                              { value: "general", label: "General", icon: "💬" },
                            ] as const).map((t) => (
                              <button
                                key={t.value}
                                onClick={() => setFeedbackType(t.value)}
                                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                                  feedbackType === t.value
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-white/10 text-secondary hover:text-white hover:border-white/20"
                                }`}
                              >
                                {t.icon} {t.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <textarea
                          placeholder="Tell us what's on your mind..."
                          value={feedbackText}
                          onChange={(e) => setFeedbackText(e.target.value)}
                          rows={5}
                          className="w-full rounded-lg border border-border bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-primary resize-none placeholder:text-white/30"
                        />
                        <button
                          onClick={handleFeedback}
                          disabled={!feedbackText.trim()}
                          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Send Feedback
                        </button>
                      </div>
                    )}
                  </GlassCard>
                </div>
              </div>
            )}

            {activeSection === "delete" && (
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <SectionHeading id="delete" />
                  <GlassCard className="border-red-500/30 bg-red-500/5">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-500/15 text-red-400 text-xl">
                        ⚠️
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-red-400">Delete Account</h3>
                        <p className="mt-1 text-sm text-secondary">
                          This action is permanent and cannot be undone. All your data including resume history,
                          analysis results, achievements, and settings will be permanently deleted.
                        </p>
                        <div className="mt-4 space-y-3">
                          <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
                            <p className="text-xs text-red-400 font-medium">What will be deleted:</p>
                            <ul className="mt-2 space-y-1 text-xs text-secondary">
                              <li>Your profile and account data</li>
                              <li>All uploaded resumes and analysis results</li>
                              <li>Achievements, badges, and project history</li>
                              <li>All settings and preferences</li>
                            </ul>
                          </div>
                          <button
                            onClick={() => setShowDeleteModal(true)}
                            className="rounded-lg bg-red-500/20 border border-red-500/30 px-5 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-500/30 transition-colors"
                          >
                            Delete My Account
                          </button>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-white/5">
              <button
                onClick={resetAll}
                className="rounded-lg border border-border px-4 py-2 text-xs text-secondary hover:text-white hover:border-white/20 transition-colors"
              >
                Reset All Settings
              </button>
            </div>
          </div>
        </div>
      </main>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <GlassCard className="w-full max-w-md border-red-500/30">
            <h3 className="text-lg font-bold text-red-400">Confirm Account Deletion</h3>
            <p className="mt-2 text-sm text-secondary">
              Type <span className="font-mono font-bold text-white">DELETE</span> to confirm this action.
            </p>
            <input
              type="text"
              placeholder='Type "DELETE"'
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              className="mt-4 w-full rounded-lg border border-border bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-red-500 placeholder:text-white/30"
              autoFocus
            />
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirm("");
                }}
                className="flex-1 rounded-lg border border-border px-4 py-2.5 text-sm text-secondary hover:text-white hover:border-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirm !== "DELETE" || deleteLoading}
                className="flex-1 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleteLoading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Deleting...
                  </span>
                ) : (
                  "Delete Account"
                )}
              </button>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
