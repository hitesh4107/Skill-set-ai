import DashboardHeader from "../components/DashboardHeader";
import InterviewPrep from "../components/interview/InterviewPrep";
import { INTERVIEW_QUESTIONS } from "../data/interviewQuestions";
import { MicIcon } from "../components/dashboard/icons";

export default function InterviewPrepPage() {
  const categories = new Set(INTERVIEW_QUESTIONS.map((q) => q.category)).size;

  return (
    <div className="dashboard-bg min-h-screen text-white">
      <DashboardHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-10">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(30rem 16rem at 90% -20%, rgba(249,115,22,0.18), transparent 60%), radial-gradient(26rem 14rem at 0% 110%, rgba(167,139,250,0.12), transparent 60%)",
            }}
          />
          <div className="relative">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <MicIcon className="h-7 w-7" />
              </span>
              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Interview Preparation
                </h1>
                <p className="mt-1 text-sm text-secondary sm:text-base">
                  Behavioral, technical, and coding questions with sample answers — plus
                  company-specific and timed mock interviews.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {INTERVIEW_QUESTIONS.length} questions
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                {categories} sections
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Timed mock interviews
              </span>
            </div>
          </div>
        </section>

        <InterviewPrep />
      </main>
    </div>
  );
}
