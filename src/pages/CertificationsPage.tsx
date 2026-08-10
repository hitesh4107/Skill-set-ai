import DashboardHeader from "../components/DashboardHeader";
import Certifications from "../components/certifications/Certifications";
import { CERTIFICATIONS } from "../data/certifications";

export default function CertificationsPage() {
  const freeCount = CERTIFICATIONS.filter((cert) => cert.cost === "Free").length;
  const providerCount = new Set(CERTIFICATIONS.map((cert) => cert.provider)).size;

  return (
    <div className="dashboard-bg min-h-screen text-white">
      <DashboardHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-10">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(30rem 16rem at 90% -20%, rgba(249,115,22,0.18), transparent 60%), radial-gradient(26rem 14rem at 0% 110%, rgba(56,189,248,0.12), transparent 60%)",
            }}
          />
          <div className="relative">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Certification Hub
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary sm:text-base">
              Curated, high-value certifications from top providers to level up your skills,
              strengthen your resume, and stand out to recruiters. Filter by provider to find the
              right path for you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {CERTIFICATIONS.length} certifications
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {freeCount} free options
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                {providerCount} providers
              </span>
            </div>
          </div>
        </section>

        <Certifications />
      </main>
    </div>
  );
}
