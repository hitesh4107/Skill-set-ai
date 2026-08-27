import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getResume } from "../services/resumeStorage";
import { getPDFUrl, getAllMeta } from "../services/pdfStorage";
import DashboardHeader from "../components/DashboardHeader";
import ResumeParser from "../components/ResumeParser";
import Dashboard from "../components/dashboard/Dashboard";

const TARGET_ROLE_KEY = "skillsetai:targetRole";

export default function AppPage() {
  const { user } = useAuth();
  const location = useLocation();
  const [resumeText, setResumeText] = useState(location.state?.resumeText || "");
  const [targetRole, setTargetRole] = useState(() => {
    const fromState = location.state?.targetRole;
    if (fromState) return fromState;
    try { return localStorage.getItem(TARGET_ROLE_KEY) || ""; } catch { return ""; }
  });
  const [currentMeta, setCurrentMeta] = useState(null);

  useEffect(() => {
    let cancelled = false;
    if (!resumeText && user?.uid) {
      getResume(user.uid)
        .then((saved) => {
          if (!cancelled && saved?.text) setResumeText(saved.text);
        })
        .catch(() => {});
    }
    return () => { cancelled = true; };
  }, [resumeText, user?.uid]);

  useEffect(() => {
    let cancelled = false;
    if (user?.uid) {
      getAllMeta(user.uid).then((metas) => {
        if (!cancelled && metas.length > 0) setCurrentMeta(metas[0]);
      }).catch(() => {});
    }
    return () => { cancelled = true; };
  }, [user?.uid, resumeText]);

  useEffect(() => {
    try { localStorage.setItem(TARGET_ROLE_KEY, targetRole); } catch {}
  }, [targetRole]);

  const firstName = user?.displayName?.split(" ")[0];

  const handlePreview = async () => {
    if (!currentMeta?.id) return;
    const url = await getPDFUrl(currentMeta.id);
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleDownload = async () => {
    if (!currentMeta?.id) return;
    const url = await getPDFUrl(currentMeta.id);
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = currentMeta.name || "resume.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="dashboard-bg min-h-screen text-white">
      <DashboardHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-10">
        <ResumeParser resumeText={resumeText} onResumeTextChange={setResumeText} />

        {currentMeta && (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-xs text-secondary">Stored locally:</span>
            <span className="text-xs font-medium text-zinc-200 truncate max-w-[200px]">{currentMeta.name}</span>
            {currentMeta.sizeLabel && <span className="text-xs text-secondary">({currentMeta.sizeLabel})</span>}
            <button
              onClick={handlePreview}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-secondary hover:text-white hover:border-white/20 transition-colors"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Preview
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-secondary hover:text-white hover:border-white/20 transition-colors"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </button>
          </div>
        )}

        <Dashboard resumeText={resumeText} userName={firstName} targetRole={targetRole} onTargetRoleChange={setTargetRole} />
      </main>
    </div>
  );
}
