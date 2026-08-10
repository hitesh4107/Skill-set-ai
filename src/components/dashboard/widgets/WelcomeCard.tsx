import GlassCard from "../GlassCard";

interface WelcomeCardProps {
  name?: string;
  summary?: string;
  score?: number;
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function formatDate() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export default function WelcomeCard({ name, summary, score }: WelcomeCardProps) {
  return (
    <GlassCard className="overflow-hidden">
      <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-orange-600 text-xl font-bold text-white shadow-lg shadow-primary/25">
          {(name || "U").charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            {greeting()} · {formatDate()}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
            {name ? `Welcome back, ${name}` : "Welcome back"}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-secondary">
            {summary ||
              "Upload your resume and run the AI analysis to unlock your placement readiness, skill gaps, and career roadmap."}
          </p>
        </div>

        {typeof score === "number" && (
          <div className="shrink-0 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center backdrop-blur-xl">
            <p className="text-3xl font-bold text-white tabular-nums">{score}</p>
            <p className="mt-0.5 text-[11px] font-medium text-secondary">
              Placement Readiness
            </p>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
