import { useResumeAnalysis } from "../../hooks/useResumeAnalysis";
import { useDashboardData } from "../../hooks/useDashboardData";
import AnalysisLoading from "../analysis/AnalysisLoading";
import SkillGapAnalysis from "../skillgap/SkillGapAnalysis";
import Roadmap from "../roadmap/Roadmap";
import RecommendedProjects from "../projects/RecommendedProjects";
import JobRecommendations from "../jobs/JobRecommendations";
import GlassCard from "./GlassCard";
import WelcomeCard from "./widgets/WelcomeCard";
import ScoreTrio from "./widgets/ScoreTrio";
import WeeklyProgressWidget from "./widgets/WeeklyProgressWidget";
import LearningStreakWidget from "./widgets/LearningStreakWidget";
import RecentActivityWidget from "./widgets/RecentActivityWidget";
import QuickActionsWidget from "./widgets/QuickActionsWidget";
import RecommendedSkillsWidget from "./widgets/RecommendedSkillsWidget";
import CertificationsWidget from "./widgets/CertificationsWidget";
import InterviewPrepWidget from "./widgets/InterviewPrepWidget";
import { SparkleIcon, RefreshIcon } from "./icons";
import JobRoleSelector from "../JobRoleSelector";

interface DashboardProps {
  resumeText: string;
  userName?: string;
  targetRole?: string;
  onTargetRoleChange?: (role: string) => void;
}

export default function Dashboard({ resumeText, userName, targetRole, onTargetRoleChange }: DashboardProps) {
  const { analysis, loading, progress, stage, stageLabel, error, provider, analyze } =
    useResumeAnalysis();
  const dashboardData = useDashboardData(resumeText, analysis);

  const handleAnalyze = () => {
    analyze(resumeText, targetRole);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <SparkleIcon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Your Dashboard</h2>
            <p className="text-sm text-secondary">
              Scores, skill gaps, and your personalized career plan.
            </p>
          </div>
        </div>

        <div className="hidden sm:block sm:ml-auto">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
            Powered by {provider}
          </span>
        </div>

        {onTargetRoleChange && (
          <div className="w-full max-w-md">
            <JobRoleSelector value={targetRole || ""} onChange={onTargetRoleChange} />
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={loading || !resumeText.trim()}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto"
        >
          {loading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            <RefreshIcon className="h-4 w-4" />
          )}
          {loading ? "Analyzing..." : analysis ? "Re-analyze" : "Analyze Resume"}
        </button>
      </div>

      {loading && <AnalysisLoading progress={progress} stage={stage} stageLabel={stageLabel} />}

      {error && !loading && (
        <GlassCard className="border-red-500/30 bg-red-500/10">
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
        </GlassCard>
      )}

      {!loading && analysis && (
        <div className="space-y-6">
          <WelcomeCard
            name={userName}
            summary={analysis.summary}
            score={analysis.scores.placementReadiness}
          />

          <ScoreTrio scores={analysis.scores} />

          <SkillGapAnalysis resumeText={resumeText} targetRole={targetRole} />

          <div id="roadmap" className="scroll-mt-24">
            <Roadmap resumeText={resumeText} targetRole={targetRole} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <WeeklyProgressWidget data={dashboardData.weeklyProgress} />
            </div>
            <LearningStreakWidget
              streak={dashboardData.streak}
              bestStreak={dashboardData.bestStreak}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <QuickActionsWidget onReanalyze={handleAnalyze} disabledReanalyze={loading} />
            <div className="lg:col-span-2">
              <RecentActivityWidget activities={dashboardData.recentActivities} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div id="interview" className="scroll-mt-24">
              <InterviewPrepWidget prep={dashboardData.interviewPrep} />
            </div>
            <RecommendedSkillsWidget skills={analysis.missingSkills} />
          </div>

          <RecommendedProjects resumeText={resumeText} targetRole={targetRole} />

          <JobRecommendations resumeText={resumeText} />

          <CertificationsWidget certifications={dashboardData.certifications} />
        </div>
      )}

      {!loading && !analysis && !error && (
        <GlassCard className="border-2 border-dashed border-edge p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <SparkleIcon className="h-7 w-7" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-ink">
            Your personalized dashboard is waiting
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-secondary">
            Click <span className="font-medium text-primary">Analyze Resume</span> to generate
            your placement readiness, ATS score, skill gaps, learning roadmap, and more.
          </p>
        </GlassCard>
      )}
    </section>
  );
}
