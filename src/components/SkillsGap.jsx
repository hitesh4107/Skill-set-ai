import { useGemini } from "../hooks/useGemini";

export default function SkillsGap({ resumeText }) {
  const gap = useGemini();
  const missing = useGemini();

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Skill Gap Analysis</h2>
        <button
          onClick={() => gap.execute("generateSkillGap", resumeText)}
          disabled={gap.loading || !resumeText}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {gap.loading ? "Analyzing..." : "Analyze Skill Gap"}
        </button>
      </div>
      {gap.error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400 mb-4">
          {gap.error}
        </div>
      )}
      {gap.data && (
        <div className="rounded-xl border border-border bg-card p-6 space-y-6">
          {gap.data.analysis && (
            <p className="text-sm text-secondary leading-relaxed">{gap.data.analysis}</p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Current Skills", items: gap.data.currentSkills, color: "text-green-400" },
              { label: "In-Demand Skills", items: gap.data.inDemandSkills, color: "text-blue-400" },
              { label: "Gaps to Fill", items: gap.data.gaps, color: "text-amber-400" },
            ].map((group) => (
              <div key={group.label} className="rounded-lg border border-border p-3">
                <h4 className="text-sm font-semibold text-white mb-2">{group.label}</h4>
                {group.items?.length ? (
                  <ul className="space-y-1">
                    {group.items.map((item, i) => (
                      <li key={i} className={`text-xs ${group.color}`}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-secondary">No data</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Missing Skills</h3>
          <button
            onClick={() => missing.execute("generateMissingSkills", resumeText)}
            disabled={missing.loading || !resumeText}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {missing.loading ? "Loading..." : "Get Missing Skills"}
          </button>
        </div>
        {missing.error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400 mb-4">
            {missing.error}
          </div>
        )}
        {missing.data?.missingSkills && (
          <div className="space-y-3">
            {missing.data.missingSkills.map((item, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-sm text-white">{item.skill}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                    item.importance === "high" ? "bg-red-500/20 text-red-400" :
                    item.importance === "medium" ? "bg-amber-500/20 text-amber-400" :
                    "bg-green-500/20 text-green-400"
                  }`}>
                    {item.importance}
                  </span>
                </div>
                <p className="text-xs text-secondary mb-2">{item.reason}</p>
                {item.resource && (
                  <a href={item.resource} target="_blank" rel="noreferrer"
                     className="text-xs text-primary hover:text-primary-hover underline">
                    Learn more &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
