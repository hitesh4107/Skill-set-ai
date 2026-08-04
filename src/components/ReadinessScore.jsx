import { useGemini } from "../hooks/useGemini";

export default function ReadinessScore({ resumeText }) {
  const { loading, error, data, execute } = useGemini();

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Placement Readiness Score</h2>
        <button
          onClick={() => execute("generateReadiness", resumeText)}
          disabled={loading || !resumeText}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Calculating..." : "Calculate Score"}
        </button>
      </div>
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400 mb-4">
          {error}
        </div>
      )}
      {data && (
        <div className="rounded-xl border border-border bg-card p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-xl font-bold text-primary">
              {data.score}/100
            </div>
            <div className="text-sm text-secondary">Overall placement readiness score</div>
          </div>
          {data.breakdown && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {Object.entries(data.breakdown).map(([key, val]) => (
                <div key={key} className="rounded-lg border border-border p-3">
                  <div className="text-xs font-medium text-secondary uppercase mb-1">{key}</div>
                  <div className="text-lg font-bold text-white">{val}/25</div>
                  <div className="text-xs text-secondary mt-1">{val.note}</div>
                </div>
              ))}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Strengths</h4>
              <ul className="space-y-1">
                {data.strengths?.map((s, i) => (
                  <li key={i} className="text-sm text-secondary flex items-start gap-2">
                    <span className="text-green-400 mt-0.5">&#10003;</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Weaknesses</h4>
              <ul className="space-y-1">
                {data.weaknesses?.map((w, i) => (
                  <li key={i} className="text-sm text-secondary flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">&#9679;</span> {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
