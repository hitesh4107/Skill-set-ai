const STORAGE_KEY = "skillsetai_resume_metadata";

const memoryStore = new Map();

function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

function readMetadata() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeMetadata(metadata) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(metadata));
  } catch {
    // localStorage may be full; metadata persistence is best-effort.
  }
}

function simulateProgress(onProgress) {
  return new Promise((resolve) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18 + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        resolve();
      }
      onProgress?.(Math.min(Math.round(progress), 100));
    }, 150);
  });
}

export async function saveResume(file, onProgress) {
  const url = URL.createObjectURL(file);
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const record = {
    id,
    name: file.name,
    size: file.size,
    sizeLabel: formatBytes(file.size),
    type: file.type,
    uploadedAt: new Date().toISOString(),
  };

  await simulateProgress(onProgress);

  memoryStore.set(id, { ...record, file, url });
  const metadata = readMetadata();
  metadata.unshift(record);
  writeMetadata(metadata);

  return { ...record, url };
}

export function getResume(id) {
  return memoryStore.get(id) || null;
}

export function listResumeMetadata() {
  return readMetadata();
}

export function removeResume(id) {
  const record = memoryStore.get(id);
  if (record?.url) {
    URL.revokeObjectURL(record.url);
  }
  memoryStore.delete(id);
  writeMetadata(readMetadata().filter((item) => item.id !== id));
}

export { formatBytes };
