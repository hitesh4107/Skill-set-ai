import { useState, useEffect, useCallback, useMemo } from "react";
import DashboardHeader from "../components/DashboardHeader";
import GlassCard from "../components/dashboard/GlassCard";
import { CodeIcon, SearchIcon, CheckIcon, BookmarkIcon } from "../components/dashboard/icons";
import { PROBLEMS, TOPICS, DIFFICULTIES } from "../data/leetcodeProblems";

interface ProfileStats {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: string;
  streak: number;
  recentSubmissions: string[];
}

const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  Medium: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  Hard: "text-red-400 border-red-400/30 bg-red-400/10",
};

const STORAGE_KEY = "skillsetai:leetcode";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { username: "", solved: [], bookmarked: [], stats: null };
}

export default function LeetCodePage() {
  const [username, setUsername] = useState("");
  const [stats, setStats] = useState<ProfileStats | null>(null);
  const [solved, setSolved] = useState<Set<number>>(new Set());
  const [bookmarked, setBookmarked] = useState<Set<number>>(new Set());
  const [topicFilter, setTopicFilter] = useState("All");
  const [diffFilter, setDiffFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [faqOnly, setFaqOnly] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadState();
    if (saved.username) setUsername(saved.username);
    if (saved.solved) setSolved(new Set(saved.solved));
    if (saved.bookmarked) setBookmarked(new Set(saved.bookmarked));
    if (saved.stats) setStats(saved.stats);
    if (saved.lastSync) setLastSync(saved.lastSync);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        username,
        solved: [...solved],
        bookmarked: [...bookmarked],
        stats,
        lastSync,
      })
    );
  }, [username, solved, bookmarked, stats, lastSync]);

  const syncWithLeetCode = useCallback(async (lcUsername: string) => {
    setSyncing(true);
    try {
      const res = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${lcUsername}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();

      const submissionRes = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${lcUsername}/acSubmission?limit=50`);
      let matchedIds: number[] = [];
      if (submissionRes.ok) {
        const submissions = await submissionRes.json();
        const recentTitles: string[] = Array.isArray(submissions)
          ? submissions.map((s: { title?: string }) => s.title?.toLowerCase() || "")
          : [];
        matchedIds = PROBLEMS.filter((p) => recentTitles.includes(p.slug)).map((p) => p.id);
      }

      const newStats: ProfileStats = {
        username: lcUsername,
        totalSolved: data.totalSolved ?? 0,
        easySolved: data.easySolved ?? 0,
        mediumSolved: data.mediumSolved ?? 0,
        hardSolved: data.hardSolved ?? 0,
        ranking: data.ranking ?? "N/A",
        streak: data.submissionCalendar ? Object.keys(JSON.parse(data.submissionCalendar)).length : 0,
        recentSubmissions: matchedIds.map(String),
      };

      setStats(newStats);
      if (matchedIds.length > 0) {
        setSolved((prev) => {
          const next = new Set(prev);
          matchedIds.forEach((id) => next.add(id));
          return next;
        });
      }
      setLastSync(new Date().toLocaleString());
    } catch {
      setStats({
        username: lcUsername,
        totalSolved: 0,
        easySolved: 0,
        mediumSolved: 0,
        hardSolved: 0,
        ranking: "N/A",
        streak: 0,
        recentSubmissions: [],
      });
    } finally {
      setSyncing(false);
    }
  }, []);

  const handleFetchAndSync = useCallback(() => {
    if (username.trim()) syncWithLeetCode(username.trim());
  }, [username, syncWithLeetCode]);

  const toggleSolved = (id: number) => {
    setSolved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleBookmark = (id: number) => {
    setBookmarked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filtered = useMemo(() => {
    return PROBLEMS.filter((p) => {
      if (topicFilter !== "All" && p.topic !== topicFilter) return false;
      if (diffFilter !== "All" && p.difficulty !== diffFilter) return false;
      if (faqOnly && !p.frequentlyAsked) return false;
      if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [topicFilter, diffFilter, faqOnly, search]);

  const totalEasy = useMemo(() => PROBLEMS.filter((p) => p.difficulty === "Easy").length, []);
  const totalMed = useMemo(() => PROBLEMS.filter((p) => p.difficulty === "Medium").length, []);
  const totalHard = useMemo(() => PROBLEMS.filter((p) => p.difficulty === "Hard").length, []);
  const solvedEasy = useMemo(() => [...solved].filter((id) => PROBLEMS.find((p) => p.id === id)?.difficulty === "Easy").length, [solved]);
  const solvedMed = useMemo(() => [...solved].filter((id) => PROBLEMS.find((p) => p.id === id)?.difficulty === "Medium").length, [solved]);
  const solvedHard = useMemo(() => [...solved].filter((id) => PROBLEMS.find((p) => p.id === id)?.difficulty === "Hard").length, [solved]);
  const faqCount = useMemo(() => PROBLEMS.filter((p) => p.frequentlyAsked).length, []);

  return (
    <div className="dashboard-bg min-h-screen text-white">
      <DashboardHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-10">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
          <div className="pointer-events-none absolute inset-0 opacity-60" style={{ background: "radial-gradient(30rem 16rem at 90% -20%, rgba(234,179,8,0.18), transparent 60%), radial-gradient(26rem 14rem at 0% 110%, rgba(99,102,241,0.12), transparent 60%)" }} />
          <div className="relative">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400">
                <CodeIcon className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight sm:text-4xl">LeetCode</h1>
                <p className="mt-1 text-xs text-secondary sm:text-base">
                  {PROBLEMS.length} curated problems across {TOPICS.length - 1} topics with profile sync.
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                {PROBLEMS.length} problems
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                {faqCount} frequently asked
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {solved.size} solved
              </span>
            </div>
          </div>
        </section>

        {/* Profile + Progress */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <GlassCard className="lg:col-span-1 p-4 sm:p-6 space-y-4">
            <h2 className="text-lg font-semibold">LeetCode Profile</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleFetchAndSync()}
                placeholder="Enter username"
                className="flex-1 min-w-0 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-primary focus:outline-none"
              />
              <button
                onClick={handleFetchAndSync}
                disabled={syncing}
                className="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/80 transition-colors disabled:opacity-50"
              >
                {syncing ? "Syncing..." : "Sync"}
              </button>
            </div>
            {lastSync && (
              <p className="text-[10px] text-secondary">Last synced: {lastSync}</p>
            )}
            {stats && (
              <div className="space-y-3 pt-2">
                <div className="text-center">
                  <p className="text-xl sm:text-2xl font-bold">{stats.username}</p>
                  <p className="text-xs text-secondary">Ranking: {stats.ranking}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                    <p className="text-base sm:text-lg font-bold text-amber-400">{stats.totalSolved}</p>
                    <p className="text-secondary">Total Solved</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                    <p className="text-base sm:text-lg font-bold text-sky-400">{stats.streak}</p>
                    <p className="text-secondary">Active Days</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                    <p className="text-base sm:text-lg font-bold text-emerald-400">{stats.easySolved}</p>
                    <p className="text-secondary">Easy</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                    <p className="text-base sm:text-lg font-bold text-amber-400">{stats.mediumSolved}</p>
                    <p className="text-secondary">Medium</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                    <p className="text-base sm:text-lg font-bold text-red-400">{stats.hardSolved}</p>
                    <p className="text-secondary">Hard</p>
                  </div>
                </div>
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-3 text-center">
                  <p className="text-xs text-primary font-medium">
                    {stats.recentSubmissions.length} problems auto-synced from LeetCode
                  </p>
                </div>
              </div>
            )}
          </GlassCard>

          <GlassCard className="lg:col-span-2 p-4 sm:p-6 space-y-4">
            <h2 className="text-lg font-semibold">Grind Progress</h2>
            <div className="space-y-3 sm:space-y-4">
              {[
                { label: "Easy", solvedCount: solvedEasy, total: totalEasy, color: "bg-emerald-400" },
                { label: "Medium", solvedCount: solvedMed, total: totalMed, color: "bg-amber-400" },
                { label: "Hard", solvedCount: solvedHard, total: totalHard, color: "bg-red-400" },
                { label: "Total", solvedCount: solved.size, total: PROBLEMS.length, color: "bg-indigo-400" },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-300">{bar.label}</span>
                    <span className="text-secondary">{bar.solvedCount}/{bar.total}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full ${bar.color} transition-all duration-500`} style={{ width: bar.total > 0 ? `${(bar.solvedCount / bar.total) * 100}%` : "0%" }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-medium text-secondary mb-3">By Topic</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-xs">
                {TOPICS.slice(1).map((topic) => {
                  const topicProblems = PROBLEMS.filter((p) => p.topic === topic);
                  const topicSolved = topicProblems.filter((p) => solved.has(p.id)).length;
                  return (
                    <button key={topic} onClick={() => setTopicFilter(topic)} className={`rounded-lg border p-2 text-left transition-colors ${topicFilter === topic ? "border-primary/50 bg-primary/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>
                      <p className="font-medium text-zinc-200 truncate">{topic}</p>
                      <p className="text-secondary">{topicSolved}/{topicProblems.length}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </section>

        {/* Filters */}
        <section className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search problems..." className="w-full rounded-lg border border-white/10 bg-white/5 pl-9 pr-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-primary focus:outline-none" />
          </div>
          <select value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-primary focus:outline-none">
            {TOPICS.map((t) => <option key={t} value={t} className="bg-zinc-900">{t}</option>)}
          </select>
          <select value={diffFilter} onChange={(e) => setDiffFilter(e.target.value)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-primary focus:outline-none">
            {DIFFICULTIES.map((d) => <option key={d} value={d} className="bg-zinc-900">{d}</option>)}
          </select>
          <button onClick={() => setFaqOnly((v) => !v)} className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${faqOnly ? "border-rose-400/50 bg-rose-400/10 text-rose-400" : "border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-zinc-200"}`}>
            Frequently Asked
          </button>
        </section>

        {/* Problem count */}
        <p className="text-xs text-secondary">{filtered.length} problems {topicFilter !== "All" ? `in ${topicFilter}` : ""} {diffFilter !== "All" ? `(${diffFilter})` : ""} {faqOnly ? "(Frequently Asked)" : ""}</p>

        {/* Problem list */}
        <section className="space-y-2">
          {filtered.length === 0 && <p className="text-center text-sm text-secondary py-10">No problems match your filters.</p>}
          {filtered.map((problem) => (
            <div key={problem.id} className={`flex items-center gap-2 sm:gap-3 rounded-xl border px-3 sm:px-4 py-2.5 sm:py-3 transition-colors ${solved.has(problem.id) ? "border-emerald-500/30 bg-emerald-500/5" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>
              <button onClick={() => toggleSolved(problem.id)} className={`flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${solved.has(problem.id) ? "border-emerald-400 bg-emerald-400 text-zinc-900" : "border-white/20 text-transparent hover:border-white/40"}`}>
                <CheckIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </button>

              <a href={problem.url} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-0 text-xs sm:text-sm font-medium text-zinc-100 hover:text-primary transition-colors truncate">
                {problem.title}
              </a>

              {problem.frequentlyAsked && <span className="hidden sm:inline-flex shrink-0 rounded-full border border-rose-400/30 bg-rose-400/10 px-1.5 py-0.5 text-[9px] font-semibold text-rose-400">FAV</span>}

              <span className="hidden md:block text-xs text-secondary truncate max-w-[100px]">{problem.topic}</span>

              <span className={`shrink-0 rounded-full border px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold uppercase ${DIFFICULTY_COLORS[problem.difficulty]}`}>
                {problem.difficulty.slice(0, 1)}
              </span>

              <button onClick={() => toggleBookmark(problem.id)} className={`shrink-0 transition-colors ${bookmarked.has(problem.id) ? "text-amber-400" : "text-zinc-600 hover:text-zinc-400"}`}>
                <BookmarkIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
