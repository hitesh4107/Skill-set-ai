import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../components/DashboardHeader";
import FileDropzone from "../components/upload/FileDropzone";
import UploadProgress from "../components/upload/UploadProgress";
import FileInfoCard from "../components/upload/FileInfoCard";
import SuccessAnimation from "../components/upload/SuccessAnimation";
import { SkeletonCard } from "../components/Skeleton";
import { saveResume } from "../services/resumeStorage";
import { extractTextFromPdf } from "../services/fileParser";

const STAGES = {
  idle: "idle",
  uploading: "uploading",
  ready: "ready",
  analyzing: "analyzing",
  error: "error",
};

export default function UploadPage() {
  const navigate = useNavigate();
  const [stage, setStage] = useState(STAGES.idle);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);

  const handleFileSelected = async (selectedFile) => {
    setError(null);
    setFile(null);
    setStage(STAGES.uploading);
    setProgress(0);
    try {
      const record = await saveResume(selectedFile, setProgress);
      setFile(record);
      setStage(STAGES.ready);
    } catch (err) {
      setError(err.message || "Upload failed. Please try again.");
      setStage(STAGES.error);
    }
  };

  const handleAnalyze = async () => {
    setStage(STAGES.analyzing);
    setError(null);
    try {
      const resumeText = await extractTextFromPdf(file.file);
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
            <UploadProgress progress={progress} />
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
              <p className="mt-4 text-sm text-secondary">Reading your PDF and preparing analysis...</p>
            </div>
            <SkeletonCard lines={5} />
          </div>
        )}

        {stage === STAGES.error && (
          <div className="space-y-6">
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-400">
              {error}
            </div>
            <button
              onClick={handleReset}
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
