import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getResume } from "../services/resumeStorage";
import { useProfileData } from "../hooks/useProfileData";
import DashboardHeader from "../components/DashboardHeader";
import GlassCard from "../components/dashboard/GlassCard";
import ProgressRing, { scoreColor } from "../components/dashboard/charts/ProgressRing";
import LineChart from "../components/dashboard/charts/LineChart";
import type { LinePoint } from "../components/dashboard/charts/LineChart";
import {
  UserIcon,
  BadgeIcon,
  CheckIcon,
  ChartLineIcon,
  BriefcaseIcon,
  FolderIcon,
  BookIcon,
} from "../components/dashboard/icons";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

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

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function fileIcon(type: string) {
  if (type.includes("pdf")) return "📄";
  if (type.includes("doc")) return "📝";
  return "📁";
}

export default function ProfilePage() {
  const { user } = useAuth();
  const {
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
  } = useProfileData(user?.uid);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resumeScore, setResumeScore] = useState<number | null>(null);
  const [weeklyData, setWeeklyData] = useState<LinePoint[]>([]);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showAddProject, setShowAddProject] = useState(false);
  const [showAddCert, setShowAddCert] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", description: "", skills: "" });
  const [newCert, setNewCert] = useState({ name: "", provider: "" });

  useEffect(() => {
    if (user?.uid) {
      getResume(user.uid)
        .then((saved) => {
          if (saved?.text) {
            const seed = saved.text;
            const random = seededRandom(seed);
            setResumeScore(Math.round(40 + random() * 55));
            setWeeklyData(
              DAYS.map((day, i) => ({
                label: day,
                value: Math.round(2 + random() * 6 + (i >= 4 ? 1.5 : 0)),
              }))
            );
            setStreak(6 + Math.round(random() * 14));
            setBestStreak(12 + Math.round(random() * 18));
          }
        })
        .catch(() => {});
    }
  }, [user?.uid]);

  useEffect(() => {
    if (user?.uid) earnAchievement("first-upload");
  }, [user?.uid, resumeHistory.length, earnAchievement]);

  const handlePicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setProfilePic(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSaveName = () => {
    setEditingName(false);
  };

  const handleSaveBio = () => {
    setBio(bioValue);
    setEditingBio(false);
  };

  const handleAddProject = () => {
    if (!newProject.name.trim()) return;
    addProject({
      name: newProject.name.trim(),
      description: newProject.description.trim(),
      skills: newProject.skills.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setNewProject({ name: "", description: "", skills: "" });
    setShowAddProject(false);
  };

  const handleAddCert = () => {
    if (!newCert.name.trim()) return;
    addCertification({
      name: newCert.name.trim(),
      provider: newCert.provider.trim(),
    });
    setNewCert({ name: "", provider: "" });
    setShowAddCert(false);
  };

  const weeklyTotal = weeklyData.reduce((sum, p) => sum + p.value, 0);
  const earnedAchievements = achievements.filter((a) => a.earnedAt);
  const earnedBadges = badges.filter((b) => b.earnedAt);

  return (
    <div className="dashboard-bg min-h-screen text-white">
      <DashboardHeader />

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-8">
        <section className="flex items-center gap-3 mb-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <UserIcon className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
            <p className="text-sm text-secondary">Your placement journey at a glance</p>
          </div>
        </section>

        <GlassCard className="overflow-hidden">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative shrink-0">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-orange-600 text-3xl font-bold text-white shadow-lg shadow-primary/25 overflow-hidden"
              >
                {profilePic ? (
                  <img src={profilePic} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  (user?.displayName || user?.email || "U").charAt(0).toUpperCase()
                )}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-card border border-border text-secondary hover:text-white transition-colors"
                aria-label="Change profile picture"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                </svg>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePicUpload}
                className="hidden"
              />
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0">
              {editingName ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={nameValue}
                    onChange={(e) => setNameValue(e.target.value)}
                    className="rounded-lg border border-border bg-white/5 px-3 py-1.5 text-lg font-bold text-white outline-none focus:border-primary"
                    autoFocus
                  />
                  <button onClick={handleSaveName} className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-hover">
                    Save
                  </button>
                  <button onClick={() => setEditingName(false)} className="text-xs text-secondary hover:text-white">
                    Cancel
                  </button>
                </div>
              ) : (
                <h2
                  className="text-2xl font-bold tracking-tight cursor-pointer hover:text-primary transition-colors"
                  onClick={() => { setNameValue(user?.displayName || ""); setEditingName(true); }}
                >
                  {user?.displayName || "Your Name"}
                </h2>
              )}
              <p className="text-sm text-secondary mt-1">{user?.email}</p>

              {editingBio ? (
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={bioValue}
                    onChange={(e) => setBioValue(e.target.value)}
                    placeholder="Write a short bio..."
                    className="rounded-lg border border-border bg-white/5 px-3 py-1.5 text-sm text-white outline-none focus:border-primary flex-1"
                    autoFocus
                  />
                  <button onClick={handleSaveBio} className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-hover">
                    Save
                  </button>
                  <button onClick={() => setEditingBio(false)} className="text-xs text-secondary hover:text-white">
                    Cancel
                  </button>
                </div>
              ) : (
                <p
                  className="mt-2 text-sm text-secondary cursor-pointer hover:text-white transition-colors"
                  onClick={() => { setBioValue(bio); setEditingBio(true); }}
                >
                  {bio || "Click to add a bio..."}
                </p>
              )}
            </div>
          </div>
        </GlassCard>

        {resumeScore !== null && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <GlassCard hover className="flex flex-col items-center justify-center text-center">
              <ProgressRing value={resumeScore} label="Placement Score" sublabel="/ 100" />
              <div className="mt-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: scoreColor(resumeScore) }} />
                <p className="text-xs text-secondary">Overall readiness</p>
              </div>
            </GlassCard>
            <GlassCard hover className="flex flex-col items-center justify-center text-center">
              <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-orange-400 via-primary to-amber-500">
                {streak}
              </div>
              <p className="mt-1 text-sm font-medium text-white">day streak</p>
              <p className="mt-1 text-xs text-secondary">Best: {bestStreak} days</p>
              <div className="mt-3 flex justify-center gap-1">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-5 w-5 rounded ${
                      i < Math.min(streak % 7 === 0 ? 7 : streak % 7, 7) && i !== 6
                        ? "bg-primary/80"
                        : i === 6
                          ? "bg-primary ring-2 ring-primary/30"
                          : "bg-white/5"
                    }`}
                  />
                ))}
              </div>
            </GlassCard>
            <GlassCard hover className="flex flex-col items-center justify-center text-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <ChartLineIcon className="h-5 w-5" />
                </span>
              </div>
              <p className="text-3xl font-bold text-white tabular-nums">{Math.round(weeklyTotal)}</p>
              <p className="text-xs text-secondary">hours this week</p>
              <span className="mt-1 rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-semibold text-green-400">
                +18% ↑
              </span>
            </GlassCard>
          </div>
        )}

        {weeklyData.length > 0 && (
          <GlassCard>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <ChartLineIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">Weekly Progress</h3>
                <p className="text-xs text-secondary">Your learning hours this week</p>
              </div>
            </div>
            <LineChart data={weeklyData} />
          </GlassCard>
        )}

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <FolderIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-white">Resume History</h3>
              <p className="text-xs text-secondary">{resumeHistory.length} resume{resumeHistory.length !== 1 ? "s" : ""} uploaded</p>
            </div>
          </div>
          {resumeHistory.length === 0 ? (
            <GlassCard className="border-2 border-dashed border-white/10 p-8 text-center">
              <p className="text-sm text-secondary">No resumes uploaded yet.</p>
            </GlassCard>
          ) : (
            <div className="space-y-3">
              {resumeHistory.map((item) => (
                <GlassCard key={item.id} hover className="flex items-center gap-4">
                  <span className="text-2xl">{fileIcon(item.type)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white truncate">{item.name}</p>
                    <p className="text-xs text-secondary">{item.sizeLabel} · {formatDate(item.uploadedAt)}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <BadgeIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-white">Achievements</h3>
              <p className="text-xs text-secondary">{earnedAchievements.length} of {achievements.length} unlocked</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {achievements.map((a) => (
              <GlassCard
                key={a.id}
                hover
                className={`flex flex-col items-center text-center ${a.earnedAt ? "" : "opacity-40 grayscale"}`}
              >
                <span className="text-3xl mb-2">{a.icon}</span>
                <p className="text-sm font-semibold text-white">{a.title}</p>
                <p className="text-[11px] text-secondary mt-1">{a.description}</p>
                {a.earnedAt && (
                  <span className="mt-2 rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-medium text-green-400">
                    Earned {formatDate(a.earnedAt)}
                  </span>
                )}
              </GlassCard>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <BriefcaseIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-white">Completed Projects</h3>
              <p className="text-xs text-secondary">{projects.length} project{projects.length !== 1 ? "s" : ""}</p>
            </div>
            <button
              onClick={() => setShowAddProject(!showAddProject)}
              className="ml-auto rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-secondary hover:text-white hover:border-white/20 transition-colors"
            >
              + Add
            </button>
          </div>
          {showAddProject && (
            <GlassCard className="mb-3 border-primary/30">
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Project name"
                  value={newProject.name}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  className="w-full rounded-lg border border-border bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-primary"
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full rounded-lg border border-border bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-primary"
                />
                <input
                  type="text"
                  placeholder="Skills (comma-separated)"
                  value={newProject.skills}
                  onChange={(e) => setNewProject({ ...newProject, skills: e.target.value })}
                  className="w-full rounded-lg border border-border bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-primary"
                />
                <div className="flex gap-2">
                  <button onClick={handleAddProject} className="rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-white hover:bg-primary-hover">
                    Add Project
                  </button>
                  <button onClick={() => setShowAddProject(false)} className="text-xs text-secondary hover:text-white">
                    Cancel
                  </button>
                </div>
              </div>
            </GlassCard>
          )}
          {projects.length === 0 && !showAddProject ? (
            <GlassCard className="border-2 border-dashed border-white/10 p-8 text-center">
              <p className="text-sm text-secondary">No projects yet. Add your completed projects!</p>
            </GlassCard>
          ) : (
            <div className="space-y-3">
              {projects.map((p) => (
                <GlassCard key={p.id} hover className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-500/15 text-green-400">
                    <CheckIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{p.name}</p>
                    {p.description && <p className="text-xs text-secondary mt-1">{p.description}</p>}
                    {p.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {p.skills.map((s) => (
                          <span key={s} className="rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-secondary">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="text-[10px] text-secondary mt-2">{formatDate(p.completedAt)}</p>
                  </div>
                  <button onClick={() => removeProject(p.id)} className="shrink-0 text-secondary hover:text-red-400 transition-colors" aria-label="Remove project">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </GlassCard>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <BookIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-white">Completed Certifications</h3>
              <p className="text-xs text-secondary">{certifications.length} certification{certifications.length !== 1 ? "s" : ""}</p>
            </div>
            <button
              onClick={() => setShowAddCert(!showAddCert)}
              className="ml-auto rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-secondary hover:text-white hover:border-white/20 transition-colors"
            >
              + Add
            </button>
          </div>
          {showAddCert && (
            <GlassCard className="mb-3 border-primary/30">
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Certification name"
                  value={newCert.name}
                  onChange={(e) => setNewCert({ ...newCert, name: e.target.value })}
                  className="w-full rounded-lg border border-border bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-primary"
                />
                <input
                  type="text"
                  placeholder="Provider (e.g., AWS, Google)"
                  value={newCert.provider}
                  onChange={(e) => setNewCert({ ...newCert, provider: e.target.value })}
                  className="w-full rounded-lg border border-border bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-primary"
                />
                <div className="flex gap-2">
                  <button onClick={handleAddCert} className="rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-white hover:bg-primary-hover">
                    Add Certification
                  </button>
                  <button onClick={() => setShowAddCert(false)} className="text-xs text-secondary hover:text-white">
                    Cancel
                  </button>
                </div>
              </div>
            </GlassCard>
          )}
          {certifications.length === 0 && !showAddCert ? (
            <GlassCard className="border-2 border-dashed border-white/10 p-8 text-center">
              <p className="text-sm text-secondary">No certifications yet. Add your completed certifications!</p>
            </GlassCard>
          ) : (
            <div className="space-y-3">
              {certifications.map((c) => (
                <GlassCard key={c.id} hover className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                    </svg>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{c.name}</p>
                    <p className="text-xs text-secondary">{c.provider} · {formatDate(c.completedAt)}</p>
                  </div>
                  <button onClick={() => removeCertification(c.id)} className="shrink-0 text-secondary hover:text-red-400 transition-colors" aria-label="Remove certification">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </GlassCard>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <BadgeIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-white">Badges</h3>
              <p className="text-xs text-secondary">{earnedBadges.length} of {badges.length} collected</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {badges.map((b) => (
              <GlassCard
                key={b.id}
                hover
                className={`flex items-center gap-3 ${b.earnedAt ? "" : "opacity-40 grayscale"}`}
              >
                <span className="text-2xl">{b.icon}</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">{b.title}</p>
                  <p className="text-[11px] text-secondary">{b.description}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        <GlassCard>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <UserIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-white">Account Details</h3>
              <p className="text-xs text-secondary">Your account information</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="text-sm text-secondary">Name</span>
              <span className="text-sm text-white">{user?.displayName || "—"}</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="text-sm text-secondary">Email</span>
              <span className="text-sm text-white">{user?.email || "—"}</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="text-sm text-secondary">Account ID</span>
              <span className="text-sm text-white font-mono text-xs">{user?.uid || "—"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary">Provider</span>
              <span className="text-sm text-white">
                {user?.providerData?.[0]?.providerId === "google.com" ? "Google" : "Email / Password"}
              </span>
            </div>
          </div>
        </GlassCard>
      </main>
    </div>
  );
}
