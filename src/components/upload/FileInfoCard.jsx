export default function FileInfoCard({ file }) {
  if (!file) return null;

  const uploadedAt = new Date(file.uploadedAt).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const info = [
    { label: "File Name", value: file.name },
    { label: "File Size", value: file.sizeLabel || file.size },
    { label: "Upload Time", value: uploadedAt },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-sm font-semibold text-white mb-4">Uploaded File</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {info.map((item) => (
          <div key={item.label} className="rounded-lg border border-border bg-bg-main p-3">
            <div className="text-xs font-medium text-secondary uppercase mb-1">{item.label}</div>
            <div className="text-sm text-white break-all">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
