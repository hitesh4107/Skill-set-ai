import { useResumeAnalysis } from "../../hooks/useResumeAnalysis";
import AnalysisLoading from "./AnalysisLoading";
import ScoreGrid from "./ScoreGrid";
import SummaryBanner from "./SummaryBanner";
import StrengthWeaknessCard from "./StrengthWeaknessCard";
import ImprovementsCard from "./ImprovementsCard";
import SkillsCard from "./SkillsCard";
import KeywordMatchCard from "./KeywordMatchCard";
import IndustryReadinessCard from "./IndustryReadinessCard";

interface AnalysisDashboardProps {
  resumeText: string;
}

export default function AnalysisDashboard({ resumeText }: AnalysisDashboardProps) {
  const { analysis, loading, progress, stage, stageLabel, error, provider, analyze } =
    useResumeAnalysis();

  const handleAnalyze = () => {
    analyze(resumeText);
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight">AI Resume Analysis</h2>
            <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
              Powered by {provider}
            </span>
          </div>
          <p className="mt-1 text-sm text-secondary">
            Deep analysis across score, ATS, skills, and industry readiness.
          </p>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !resumeText.trim()}
          className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Analyzing...
            </>
          ) : analysis ? (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Re-analyze
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
                />
              </svg>
              Analyze Resume
            </>
          )}
        </button>
      </div>

      {loading && <AnalysisLoading progress={progress} stage={stage} stageLabel={stageLabel} />}

      {error && !loading && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                />
              </svg>
            </span>
            <div>
              <p className="text-sm font-medium text-red-400">Analysis failed</p>
              <p className="mt-1 text-sm text-red-400/80">{error}</p>
            </div>
          </div>
        </div>
      )}

      {!loading && analysis && (
        <div className="space-y-6">
          <ScoreGrid scores={analysis.scores} />

          <SummaryBanner summary={analysis.summary} generatedAt={analysis.generatedAt} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StrengthWeaknessCard
              strengths={analysis.strengths}
              weaknesses={analysis.weaknesses}
            />
            <ImprovementsCard improvements={analysis.improvements} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <SkillsCard
              title="Missing Skills"
              subtitle="Skills to add for your target roles"
              skills={analysis.missingSkills}
              accent="red"
            />
            <SkillsCard
              title="Soft Skills"
              subtitle="Interpersonal strengths detected"
              skills={analysis.softSkills}
              accent="green"
            />
            <SkillsCard
              title="Technical Skills"
              subtitle="Core technical stack detected"
              skills={analysis.technicalSkills}
              accent="blue"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <KeywordMatchCard keywordMatch={analysis.keywordMatch} />
            <IndustryReadinessCard industries={analysis.industryReadiness} />
          </div>
        </div>
      )}

      {!loading && !analysis && !error && (
        <div className="rounded-2xl border-2 border-dashed border-border bg-card/40 p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 11.25v-2.25a1.5 1.5 0 00-1.5-1.5H18l-1.5-3h-9L6 7.5H4.5A1.5 1.5 0 003 9v9.75A1.5 1.5 0 004.5 20.25h16.5A1.5 1.5 0 0022.5 18.75V12.75"
              />
            </svg>
          </div>
          <h3 className="mt-5 text-lg font-semibold text-white">Ready to analyze your resume</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-secondary">
            Click <span className="font-medium text-primary">Analyze Resume</span> to run the AI
            analysis and unlock your scores, skills, improvements, and industry readiness.
          </p>
        </div>
      )}
    </section>
  );
}
