const steps = [
  {
    step: "01",
    title: "Paste Your Resume",
    desc: "Copy and paste your resume content into the editor. No sign-up needed.",
  },
  {
    step: "02",
    title: "AI Analysis",
    desc: "Our Gemini-powered engine analyzes your resume across 10+ dimensions instantly.",
  },
  {
    step: "03",
    title: "Get Insights",
    desc: "Receive structured JSON reports with scores, gaps, improvements, and recommendations.",
  },
  {
    step: "04",
    title: "Take Action",
    desc: "Follow your personalized roadmap, practice interview questions, and bridge skill gaps.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How It{" "}
            <span className="bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-secondary max-w-2xl mx-auto">
            From resume to career plan in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((s, i) => (
            <div key={s.step} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-primary/40 to-transparent" />
              )}
              <div className="relative flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-card border border-border mb-6">
                  <span className="text-xl font-bold text-primary">{s.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-secondary leading-relaxed max-w-xs">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
