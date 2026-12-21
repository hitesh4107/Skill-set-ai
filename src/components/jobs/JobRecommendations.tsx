import { useMemo, useState } from 'react';
import { getJobRecommendations } from '../../services/jobs';
import GlassCard from '../dashboard/GlassCard';
import { BriefcaseIcon, CheckIcon } from '../dashboard/icons';

interface JobRecommendationsProps {
  resumeText: string;
}

export default function JobRecommendations({ resumeText }: JobRecommendationsProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Awaited<ReturnType<typeof getJobRecommendations>> | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getJobRecommendations(resumeText);
      setResult(data);
    } catch {
      setError('Failed to get job recommendations');
    } finally {
      setLoading(false);
    }
  };

  const visibleRecommendations = useMemo(() => {
    if (!result) return [];
    return result.recommendations.slice(0, 5);
  }, [result]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-400">
            <BriefcaseIcon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              Future Job Recommendations
            </h2>
            <p className="text-sm text-secondary">
              AI roles of tomorrow matched to your profile
            </p>
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !resumeText.trim()}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          {loading ? 'Analyzing...' : result ? 'Refresh' : 'Get Recommendations'}
        </button>
      </div>

      {loading && (
        <GlassCard className="flex items-center gap-4 p-6">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-edge-strong border-t-cyan-400" />
          <div>
            <p className="text-sm font-semibold text-ink">Scanning for future opportunities...</p>
            <p className="mt-0.5 text-xs text-secondary">
              Evaluating AI roles and required skill gaps.
            </p>
          </div>
        </GlassCard>
      )}

      {error && !loading && (
        <GlassCard className="border-red-500/30 bg-red-500/10">
          <p className="text-sm font-medium text-red-400">Job recommendations failed</p>
          <p className="mt-1 text-sm text-red-400/80">{error}</p>
        </GlassCard>
      )}

      {!loading && result && (
        <>
          <GlassCard>
            <p className="mb-4 text-sm text-secondary">{result.summary}</p>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-xs font-medium text-cyan-400">
                {result.role.title}
              </span>
            </div>
          </GlassCard>

          {visibleRecommendations.length > 0 && (
            <div className="space-y-4">
              {visibleRecommendations.map((rec, idx) => (
                <GlassCard key={rec.id} hover>
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-400">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-sm font-semibold text-ink">{rec.title}</h3>
                        <span className="text-xs rounded-full bg-cyan-500/10 px-2 py-0.5 text-cyan-400">
                          {rec.matchScore}% match
                        </span>
                      </div>
                      <p className="text-xs text-secondary mb-2">{rec.recommendation}</p>
                      
                      {rec.missingSkills.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs text-secondary">Missing: </span>
                          {rec.missingSkills.map(skill => (
                            <span 
                              key={skill} 
                              className="text-xs rounded-full bg-red-500/10 px-2 py-0.5 text-red-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      {rec.missingSkills.length === 0 && (
                        <div className="flex items-center gap-1 mt-2">
                          <CheckIcon className="h-3 w-3 text-green-400" />
                          <span className="text-xs text-green-400">Good match!</span>
                        </div>
                      )}
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          {!loading && !result && !error && (
            <GlassCard className="border-2 border-dashed border-edge p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
                <BriefcaseIcon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">
                Discover future AI roles
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-secondary">
                Get personalized recommendations for emerging AI careers like Foundational Data Engineers, 
                Agent Engineers, and AI Product Managers.
              </p>
            </GlassCard>
          )}
        </>
      )}

      {!loading && !result && !error && !resumeText.trim() && (
        <GlassCard className="border-2 border-dashed border-edge p-8 text-center">
          <p className="text-sm text-secondary">Upload your resume to get AI job recommendations.</p>
        </GlassCard>
      )}
    </section>
  );
}