export default function UploadProgress({ progress }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-white">Uploading...</span>
        <span className="text-sm font-semibold text-primary">{progress}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-bg-main">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary-hover transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 text-xs text-secondary">
        {progress < 100 ? "Processing your file..." : "Finalizing..."}
      </p>
    </div>
  );
}
