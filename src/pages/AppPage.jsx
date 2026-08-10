import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getResume } from "../services/resumeStorage";
import DashboardHeader from "../components/DashboardHeader";
import ResumeParser from "../components/ResumeParser";
import Dashboard from "../components/dashboard/Dashboard";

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

  const firstName = user?.displayName?.split(" ")[0];

  return (
    <div className="dashboard-bg min-h-screen text-white">
      <DashboardHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-10">
        <ResumeParser resumeText={resumeText} onResumeTextChange={setResumeText} />

        <Dashboard resumeText={resumeText} userName={firstName} />
      </main>
    </div>
  );
}
