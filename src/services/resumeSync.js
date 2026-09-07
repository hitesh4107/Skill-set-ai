import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { getFirestore, doc, setDoc, getDoc, deleteDoc } from "firebase/firestore";
import { app } from "../config/firebase";
import { getPDFFile, getUnsyncedMeta, updateMeta } from "./pdfStorage";
import { formatBytes } from "./storageUtils";

const storage = getStorage(app);
const db = getFirestore(app);

const RESUME_DOC = (uid) => doc(db, "resumes", uid);

let running = false;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function uploadOne(meta) {
  const data = await getPDFFile(meta.id);
  if (!data) {
    await updateMeta(meta.id, { synced: true });
    return;
  }

  const blob = new Blob([data], { type: meta.type || "application/pdf" });
  const fileRef = ref(storage, `resumes/${meta.uid}/${meta.name}-${meta.id}`);
  await uploadBytes(fileRef, blob);
  const downloadURL = await getDownloadURL(fileRef);

  const record = {
    id: fileRef.fullPath,
    name: meta.originalName || meta.name,
    size: meta.size,
    sizeLabel: formatBytes(meta.size),
    type: meta.type || "application/pdf",
    uploadedAt: meta.uploadedAt || new Date().toISOString(),
    downloadURL,
    text: meta.text || null,
  };

  await setDoc(RESUME_DOC(meta.uid), record, { merge: true });
  await updateMeta(meta.id, { synced: true, remotePath: fileRef.fullPath });
}

export async function syncAll(uid) {
  if (!uid || !navigator.onLine) return { synced: 0, pending: 0 };

  const pending = await getUnsyncedMeta(uid);
  if (pending.length === 0) return { synced: 0, pending: 0 };

  let synced = 0;
  for (const meta of pending) {
    if (!navigator.onLine) break;
    try {
      await uploadOne(meta);
      synced += 1;
    } catch {
      // Leave pending for a later retry attempt.
      break;
    }
  }

  return { synced, pending: pending.length - synced };
}

export async function startBackgroundSync(uid) {
  if (running) return syncAll(uid);

  running = true;
  try {
    for (let attempt = 0; attempt < 5 && navigator.onLine; attempt += 1) {
      const result = await syncAll(uid);
      if (result.pending === 0) break;
      await sleep(Math.min(2000 * 2 ** attempt, 30000));
    }
  } finally {
    running = false;
  }
}

export async function removeRemote(uid) {
  if (!uid) return;
  const snapshot = await getDoc(RESUME_DOC(uid));
  if (!snapshot.exists()) return;
  const data = snapshot.data();
  if (data.downloadURL) {
    const fileRef = ref(storage, data.id);
    await deleteObject(fileRef).catch(() => {});
  }
  await deleteDoc(RESUME_DOC(uid));
}
