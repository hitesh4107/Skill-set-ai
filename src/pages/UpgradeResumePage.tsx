import { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { saveResumeText } from "../services/resumeStorage";
import DashboardHeader from "../components/DashboardHeader";
import GlassCard from "../components/dashboard/GlassCard";
import { UploadIcon, RefreshIcon, FileTextIcon, CheckIcon } from "../components/dashboard/icons";
import { analyzeResume } from "../services/analysis";

interface UpgradeResumeProps {
  currentResume?: string;
  targetRole?: string;
  onUpgrade?: (upgraded: string) => void;
}

export default function UpgradeResume({ currentResume, targetRole, onUpgrade }: UpgradeResumeProps) {
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resumeText, setResumeText] = useState(currentResume || "");
  const [upgradedText, setUpgradedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setResumeText(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleUpload = () => {
    if (resumeText.trim() && user?.uid) {
      saveResumeText(user.uid, resumeText);
    }
  };

  const handleUpgrade = async () => {
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeResume(resumeText, targetRole);
      const upgrade = generateUpgradedResume(resumeText, analysis, targetRole);
      setUpgradedText(upgrade);
      setShowResult(true);
      onUpgrade?.(upgrade);
    } catch {
      setError("Failed to upgrade resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const generateUpgradedResume = (
    original: string,
    analysis: Awaited<ReturnType<typeof analyzeResume>>,
    target: string | undefined
  ): string => {
    const sections: string[] = [];

    sections.push("=" .repeat(60));
    sections.push(`ENHANCED RESUME`);
    sections.push(`Target Role: ${target || "General AI/Technology"}`);
    sections.push(`ATS Score: ${analysis.scores.atsScore}/100`);
    sections.push(`Placement Readiness: ${analysis.scores.placementReadiness}/100`);
    sections.push("=" .repeat(60));
    sections.push("");

    sections.push("## EXECUTIVE SUMMARY");
    sections.push(analysis.summary || "Enhanced professional profile.");
    sections.push("");

    if (analysis.strengths.length > 0) {
      sections.push("## KEY STRENGTHS");
      analysis.strengths.forEach((s, i) => {
        sections.push(`${i + 1}. ${s.text} (Impact: ${s.impact})`);
      });
      sections.push("");
    }

    if (analysis.missingSkills.length > 0) {
      sections.push("## RECOMMENDED SKILLS TO DEVELOP");
      analysis.missingSkills.forEach((s, i) => {
        sections.push(`${i + 1}. ${s.name} (Importance: ${s.importance})`);
      });
      sections.push("");
    }

    if (analysis.improvements.length > 0) {
      sections.push("## RESUME IMPROVEMENTS");
      analysis.improvements.forEach((imp, i) => {
        sections.push(`${i +1}. [${imp.priority.toUpperCase()}] ${imp.issue}`);
        sections.push(`   → ${imp.suggestion}`);
        sections.push("");
      });
      sections.push("");
    }

    sections.push("## ORIGINAL RESUME");
    sections.push(original);

    return sections.join("\n");
  };

  return (
    <div className="dashboard-bg min-h-screen text-ink">
      <DashboardHeader />

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-8">
        <section className="flex items-center gap-3 mb-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-400">
            <FileTextIcon className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Upgrade Your Resume</h1>
            <p className="text-sm text-secondary">
              Enhance your resume to match specific job requirements
            </p>
          </div>
        </section>

        {!showResult ? (
          <div className="space-y-6">
            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <h3 className="text-base font-semibold text-ink">Your Resume</h3>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-secondary hover:text-ink"
                >
                  Load File
                </button>
              </div>

              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume text here..."
                className="w-full min-h-[200px] rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-cyan-500 resize-y"
              />

              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.doc,.docx,.pdf"
                onChange={(e) => handleFileSelect(e.target.files)}
                className="hidden"
              />
            </GlassCard>

            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <h3 className="text-base font-semibold text-ink">Target Role (optional)</h3>
              </div>
<input
              type="text"
              placeholder="e.g., AI Engineer, Foundational Data Engineer, Agent Engineer"
              value={targetRole || ""}
              onChange={() => {}}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-cyan-500"
          />
              <p className="mt-2 text-xs text-secondary">
                Leave empty for a general AI-focused upgrade
              </p>
            </GlassCard>

            <div className="flex gap-3">
              <button
                onClick={handleUpgrade}
                disabled={loading || !resumeText.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Processing...
                  </>
                ) : (
                  <>
                    <RefreshIcon className="h-4 w-4" />
                    Upgrade Resume
                  </>
                )}
              </button>

              <button
                onClick={handleUpload}
                disabled={loading || !resumeText.trim()}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 px-5 py-2.5 text-sm font-medium text-cyan-400 hover:bg-cyan-500/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <UploadIcon className="h-4 w-4" />
                Save Resume
              </button>
            </div>
          </div>
        ) : (
          <GlassCard>
            <div className="mb-4 flex items-center gap-3">
              <CheckIcon className="h-5 w-5 text-green-400" />
              <h3 className="text-base font-semibold text-ink">Resume Upgraded Successfully</h3>
            </div>

            <textarea
              value={upgradedText}
              readOnly
              className="w-full min-h-[400px] rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink font-mono resize-y"
            />

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setShowResult(false)}
                className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white"
              >
                Upgrade Another
              </button>
              <button
                onClick={handleUpload}
                className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-secondary hover:bg-surface"
              >
                Save Upgraded Resume
              </button>
            </div>
          </GlassCard>
        )}

        {error && (
          <GlassCard className="border-red-500/30 bg-red-500/10">
            <p className="text-sm font-medium text-red-400">{error}</p>
          </GlassCard>
        )}
      </main>
    </div>
  );
}