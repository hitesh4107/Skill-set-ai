import { useGemini } from "../hooks/useGemini";

export default function RecommendedContent({ resumeText }) {
  const projects = useGemini();
  const certs = useGemini();

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Recommended Projects</h2>
        <button
          onClick={() => projects.execute("generateProjects", resumeText)}
          disabled={projects.loading || !resumeText}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {projects.loading ? "Loading..." : "Get Project Ideas"}
        </button>
      </div>
      {projects.error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400 mb-4">
          {projects.error}
        </div>
      )}
      {projects.data?.recommendedProjects && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
          {projects.data.recommendedProjects.map((p, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-sm text-white">{p.title}</h4>
                <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                  p.difficulty === "beginner" ? "bg-green-500/20 text-green-400" :
                  p.difficulty === "intermediate" ? "bg-amber-500/20 text-amber-400" :
                  "bg-red-500/20 text-red-400"
                }`}>
                  {p.difficulty}
                </span>
              </div>
              <p className="text-xs text-secondary mb-2">{p.description}</p>
              <p className="text-xs text-secondary mb-1">
                <span className="text-white">Tech:</span> {p.technologies?.join(", ")}
              </p>
              <p className="text-xs text-secondary">{p.reason}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Recommended Certifications</h2>
        <button
          onClick={() => certs.execute("generateCertifications", resumeText)}
          disabled={certs.loading || !resumeText}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {certs.loading ? "Loading..." : "Get Certifications"}
        </button>
      </div>
      {certs.error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400 mb-4">
          {certs.error}
        </div>
      )}
      {certs.data?.recommendedCertifications && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {certs.data.recommendedCertifications.map((c, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-4">
              <h4 className="font-semibold text-sm text-white mb-1">{c.name}</h4>
              <p className="text-xs text-primary mb-2">{c.provider}</p>
              <p className="text-xs text-secondary mb-2">{c.description}</p>
              <p className="text-xs text-secondary mb-2">{c.relevance}</p>
              {c.url && (
                <a href={c.url} target="_blank" rel="noreferrer"
                   className="text-xs text-primary hover:text-primary-hover underline">
                  View certification &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
