import { Link } from "react-router-dom";

const stats = [
  { value: "10+", label: "AI Features" },
  { value: "Real-time", label: "Analysis" },
  { value: "JSON", label: "Structured Output" },
  { value: "Free", label: "To Start" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs sm:text-sm text-secondary mb-8">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          AI-Powered Career Acceleration
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-ink leading-[1.1]">
          Transform Your{" "}
          <span className="bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
            Resume
          </span>{" "}
          Into Opportunities
        </h1>

        <p className="mt-6 text-base sm:text-lg md:text-xl text-secondary max-w-2xl mx-auto leading-relaxed">
          Upload your resume and get AI-powered insights — skill gap analysis,
          placement readiness, personalized career roadmap, and interview prep.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/upload"
            className="rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-white hover:bg-primary-hover transition-all hover:shadow-lg hover:shadow-primary/25 w-full sm:w-auto"
          >
            Upload Your Resume
          </Link>
          <a
            href="#how-it-works"
            className="rounded-xl border border-border px-8 py-3.5 text-base font-medium text-secondary hover:text-ink hover:border-edge-strong transition-all w-full sm:w-auto"
          >
            How It Works
          </a>
        </div>

        <div className="mt-16 mx-auto max-w-4xl">
          <div className="relative rounded-xl border border-border bg-card/50 backdrop-blur-sm p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-secondary">skillset-ai analyze resume</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="space-y-3">
                <div className="h-3 w-20 rounded bg-primary/20" />
                <div className="h-2 w-32 rounded bg-surface-strong" />
                <div className="h-2 w-24 rounded bg-surface-strong" />
              </div>
              <div className="space-y-3">
                <div className="h-3 w-16 rounded bg-primary/20" />
                <div className="h-2 w-28 rounded bg-surface-strong" />
                <div className="h-2 w-20 rounded bg-surface-strong" />
              </div>
              <div className="space-y-3">
                <div className="h-3 w-24 rounded bg-primary/20" />
                <div className="h-2 w-36 rounded bg-surface-strong" />
                <div className="h-2 w-28 rounded bg-surface-strong" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-ink">{stat.value}</div>
              <div className="text-sm text-secondary mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
