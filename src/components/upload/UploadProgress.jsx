export default function UploadProgress({ progress, fileName }) {
  const isDone = progress >= 100;

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-white">
          {isDone ? "Finalizing" : "Uploading"}
        </span>
        <span className="text-sm font-semibold text-primary">{progress}%</span>
      </div>

      {fileName && (
        <p className="mb-3 truncate text-xs text-secondary">{fileName}</p>
      )}

      <div className="h-2 w-full overflow-hidden rounded-full bg-bg-main">
        <div
          className={`relative h-full rounded-full bg-gradient-to-r from-primary to-primary-hover transition-all duration-300 ease-out ${
            !isDone ? "progress-shimmer" : ""
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-secondary">
        {isDone
          ? "Almost there — verifying your file..."
          : progress < 30
            ? "Starting upload..."
            : "Transferring your file securely..."}
      </p>
    </div>
  );
}
