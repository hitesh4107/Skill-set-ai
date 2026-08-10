import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import DashboardHeader from "../components/DashboardHeader";
import FileDropzone from "../components/upload/FileDropzone";
import UploadProgress from "../components/upload/UploadProgress";
import FileInfoCard from "../components/upload/FileInfoCard";
import SuccessAnimation from "../components/upload/SuccessAnimation";
import { SkeletonCard } from "../components/Skeleton";
import { saveResume, saveResumeText } from "../services/resumeStorage";
import { extractTextFromPdf, preloadPdfParser } from "../services/fileParser";

const STAGES = {
  idle: "idle",
  uploading: "uploading",
  ready: "ready",
  analyzing: "analyzing",
  error: "error",
};

const MIN_STAGE_MS = 350;

function withMinDuration(promise, ms = MIN_STAGE_MS) {
  const delay = new Promise((resolve) => setTimeout(resolve, ms));
  return Promise.all([promise, delay]).then(([result]) => result);
}

export default function UploadPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stage, setStage] = useState(STAGES.idle);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState(null);

  const uploadFile = async (selected) => {
    setError(null);
    setFile(null);
    setSelectedFile(selected);
    setStage(STAGES.uploading);
    setProgress(0);
    preloadPdfParser().catch(() => {});
    try {
      const record = await withMinDuration(saveResume(selected, user?.uid, setProgress));
      setFile(record);
      setStage(STAGES.ready);
    } catch (err) {
      setError(err.message || "Upload failed. Please try again.");
      setStage(STAGES.error);
    }
  };

  const handleFileSelected = (selected) => {
    uploadFile(selected);
  };

  const handleRetry = () => {
    if (selectedFile) {
      uploadFile(selectedFile);
    } else {
      handleReset();
    }
  };

  const handleAnalyze = async () => {
    setStage(STAGES.analyzing);
    setError(null);
    try {
      const resumeText = await withMinDuration(
        extractTextFromPdf(selectedFile),
        200
      );
      if (user?.uid) {
        try {
          await saveResumeText(user.uid, resumeText);
        } catch {
          // Persistence is best-effort; analysis still proceeds.
        }
      }
      navigate("/app", { state: { resumeText } });
    } catch {
      setError("Could not read the PDF. Please try a different file.");
      setStage(STAGES.ready);
    }
  };

  const handleReset = () => {
    setStage(STAGES.idle);
    setProgress(0);
    setFile(null);
    setSelectedFile(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-bg-main text-white">
      <DashboardHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <section className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Upload Your Resume</h1>
          <p className="text-secondary mt-2">
            Drop your resume to get started. We&apos;ll analyze it and build your career plan.
          </p>
        </section>

        {stage === STAGES.idle && (
          <FileDropzone onFileSelected={handleFileSelected} disabled={false} />
        )}

        {stage === STAGES.uploading && (
          <div className="space-y-6">
            <UploadProgress progress={progress} fileName={selectedFile?.name} />
            <SkeletonCard lines={4} />
          </div>
        )}

        {stage === STAGES.ready && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <SuccessAnimation />
              <div className="mt-6 space-y-6">
                <FileInfoCard file={file} />
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleAnalyze}
                    className="flex-1 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
                  >
                    Analyze Resume
                  </button>
                  <button
                    onClick={handleReset}
                    className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-secondary hover:text-white hover:border-white/20 transition-colors"
                  >
                    Upload Another
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {stage === STAGES.analyzing && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-8 text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-border border-t-primary" />
              <p className="mt-4 text-sm font-medium text-white">Preparing your analysis</p>
              <p className="mt-1 text-xs text-secondary">
                Reading {selectedFile?.name || "your resume"} and extracting content...
              </p>
            </div>
            <SkeletonCard lines={5} />
          </div>
        )}

        {stage === STAGES.error && (
          <div className="space-y-6">
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-medium text-red-400">Upload failed</p>
                  <p className="mt-1 text-sm text-red-400/80">{error}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {selectedFile && (
                <button
                  onClick={handleRetry}
                  className="flex-1 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
                >
                  Retry Upload
                </button>
              )}
              <button
                onClick={handleReset}
                className="flex-1 rounded-lg border border-border px-6 py-3 text-sm font-medium text-secondary hover:text-white hover:border-white/20 transition-colors"
              >
                Choose Different File
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
