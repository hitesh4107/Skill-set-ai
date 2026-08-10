import { useRef, useState } from "react";

const MAX_SIZE = 10 * 1024 * 1024;

function validateFile(file) {
  if (!file) return { valid: false, error: "No file selected." };
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    return { valid: false, error: "Only PDF files are supported." };
  }
  if (file.size > MAX_SIZE) {
    return { valid: false, error: "File exceeds the 10 MB size limit." };
  }
  return { valid: true, error: null };
}

export default function FileDropzone({ onFileSelected, disabled }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState(null);

  const handleFiles = (files) => {
    const file = files?.[0];
    const result = validateFile(file);
    if (!result.valid) {
      setError(result.error);
      return;
    }
    setError(null);
    onFileSelected(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (!disabled) handleFiles(e.dataTransfer.files);
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        role="button"
        aria-label="Upload resume PDF"
        className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-16 sm:px-10 sm:py-24 text-center transition-all cursor-pointer ${
          disabled
            ? "border-border opacity-50 cursor-not-allowed"
            : dragOver
              ? "border-primary bg-primary/5 scale-[1.01]"
              : "border-border bg-card hover:border-primary/40 hover:bg-card/80"
        }`}
      >
        <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl transition-colors ${
          dragOver ? "bg-primary text-white" : "bg-primary/10 text-primary"
        }`}>
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>

        <p className="text-base font-semibold text-white">
          {dragOver ? "Drop your resume here" : "Drag & drop your resume"}
        </p>
        <p className="mt-2 text-sm text-secondary">
          or <span className="text-primary font-medium">browse files</span>
        </p>
        <p className="mt-4 text-xs text-secondary">PDF only &middot; up to 10 MB</p>

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {error && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => {
              setError(null);
              inputRef.current?.click();
            }}
            className="shrink-0 rounded-md border border-red-500/40 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors"
          >
            Choose file
          </button>
        </div>
      )}
    </div>
  );
}
