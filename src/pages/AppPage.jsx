import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getResume } from "../services/resumeStorage";
import DashboardHeader from "../components/DashboardHeader";
import ResumeParser from "../components/ResumeParser";
import ResumeAnalyzer from "../components/ResumeAnalyzer";
import ReadinessScore from "../components/ReadinessScore";
import SkillsGap from "../components/SkillsGap";
import ResumeImprovements from "../components/ResumeImprovements";
import RecommendedContent from "../components/RecommendedContent";
import Roadmap from "../components/Roadmap";
import DSARecommend from "../components/DSARecommend";
import InterviewPrep from "../components/InterviewPrep";

export default function AppPage() {
  const { user } = useAuth();
  const location = useLocation();
  const [resumeText, setResumeText] = useState(location.state?.resumeText || "");

  useEffect(() => {
    let cancelled = false;
    if (!resumeText && user?.uid) {
      getResume(user.uid)
        .then((saved) => {
          if (!cancelled && saved?.text) setResumeText(saved.text);
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [resumeText, user?.uid]);

  return (
    <div className="min-h-screen bg-bg-main text-white">
      <DashboardHeader />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        <section>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome{user?.displayName ? `, ${user.displayName.split(" ")[0]}` : ""}
          </h1>
          <p className="text-secondary mt-2">
            {resumeText
              ? "Your resume is loaded. Run any analysis below."
              : "Paste your resume to parse it with AI and unlock personalized career insights."}
          </p>
        </section>

        <ResumeParser resumeText={resumeText} onResumeTextChange={setResumeText} />

        <hr className="border-border" />

        <div className="space-y-12">
          <ResumeAnalyzer resumeText={resumeText} />
          <ReadinessScore resumeText={resumeText} />
          <SkillsGap resumeText={resumeText} />
          <ResumeImprovements resumeText={resumeText} />
          <RecommendedContent resumeText={resumeText} />
          <Roadmap resumeText={resumeText} />
          <DSARecommend resumeText={resumeText} />
          <InterviewPrep resumeText={resumeText} />
        </div>
      </main>
    </div>
  );
}
