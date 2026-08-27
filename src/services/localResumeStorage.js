import {
  savePDF,
  saveParsedText,
  getParsedText,
  getAllMeta,
  deletePDF,
} from "./pdfStorage";
import { formatBytes } from "./storageUtils";

export async function saveResume(file, uid, onProgress) {
  const meta = await savePDF(file, uid, onProgress);
  const url = URL.createObjectURL(file);
  return { ...meta, url };
}

export async function saveResumeText(uid, text) {
  if (!uid) return;
  const metas = await getAllMeta(uid);
  const latest = metas[0];
  if (latest) {
    await saveParsedText(latest.id, text);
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
}

export { formatBytes };
