import { isConfigured, auth } from "../config/firebase";
import { savePDF, getAllMeta, getParsedText, getPDFUrl, saveParsedText, updateMeta, deletePDF } from "./pdfStorage";
import { startBackgroundSync, removeRemote } from "./resumeSync";
import { formatBytes } from "./storageUtils";

function hasUser() {
  return Boolean(auth?.currentUser);
}

export async function saveResume(file, uid, onProgress) {
  const meta = await savePDF(file, uid, onProgress);

  if (isConfigured && hasUser()) {
    startBackgroundSync(meta.uid).catch(() => {});
  }

  const url = URL.createObjectURL(file);
  return { ...meta, url };
}

export async function saveResumeText(uid, text) {
  if (!uid) return;
  const metas = await getAllMeta(uid);
  const latest = metas[0];
  if (latest) {
    await saveParsedText(latest.id, text);
    await updateMeta(latest.id, { text });
  }
}

export async function getResume(uid) {
  if (!uid) return null;
  const metas = await getAllMeta(uid);
  if (metas.length === 0) return null;
  const latest = metas[0];
  const text = await getParsedText(latest.id);
  const url = await getPDFUrl(latest.id);
  return { ...latest, text, url };
}

export async function removeResume(uid) {
  if (!uid) return;
  const metas = await getAllMeta(uid);
  for (const m of metas) {
    await deletePDF(m.id);
  }
  if (isConfigured && hasUser()) {
    removeRemote(uid).catch(() => {});
  }
}

export { formatBytes };
