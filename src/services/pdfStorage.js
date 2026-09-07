const DB_NAME = "skillsetai-pdfs";
const DB_VERSION = 1;
const STORE_FILES = "files";
const STORE_TEXT = "parsedText";
const STORE_META = "metadata";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["application/pdf"];
const ALLOWED_EXT = ".pdf";

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_FILES)) {
        db.createObjectStore(STORE_FILES, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORE_TEXT)) {
        db.createObjectStore(STORE_TEXT, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}

function tx(storeName, mode = "readonly") {
  return openDB().then((db) => db.transaction(storeName, mode).objectStore(storeName));
}

function promisify(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function sanitizeFilename(name) {
  return name
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_{2,}/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 200) || "resume.pdf";
}

export function validateFile(file) {
  if (!file) return { valid: false, error: "No file provided." };
  const name = file.name || "";
  const ext = name.slice(name.lastIndexOf(".")).toLowerCase();
  if (!ALLOWED_TYPES.includes(file.type) && ext !== ALLOWED_EXT) {
    return { valid: false, error: "Only PDF files are supported." };
  }
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: `File exceeds the ${Math.round(MAX_FILE_SIZE / 1024 / 1024)} MB limit.` };
  }
  if (file.size === 0) {
    return { valid: false, error: "File is empty." };
  }
  return { valid: true, error: null };
}

function fileToUint8Array(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file);
  });
}

export async function savePDF(file, uid, onProgress) {
  const validation = validateFile(file);
  if (!validation.valid) throw new Error(validation.error);

  const id = `${uid || "anon"}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const safeName = sanitizeFilename(file.name);

  onProgress?.(10);
  const data = await fileToUint8Array(file);
  onProgress?.(60);

  const meta = {
    id,
    name: safeName,
    originalName: file.name,
    size: file.size,
    type: file.type || "application/pdf",
    uploadedAt: new Date().toISOString(),
    uid: uid || "anon",
  };

  const fileStore = await tx(STORE_FILES, "readwrite");
  await promisify(fileStore.put({ id, data }));
  onProgress?.(80);

  const metaStore = await tx(STORE_META, "readwrite");
  await promisify(metaStore.put({ ...meta, synced: false }));
  onProgress?.(100);

  return meta;
}

export async function saveParsedText(id, text) {
  if (!id || !text) return;
  const store = await tx(STORE_TEXT, "readwrite");
  return promisify(store.put({ id, text, parsedAt: new Date().toISOString() }));
}

export async function getParsedText(id) {
  if (!id) return null;
  const store = await tx(STORE_TEXT);
  const result = await promisify(store.get(id));
  return result?.text || null;
}

export async function getPDFFile(id) {
  if (!id) return null;
  const store = await tx(STORE_FILES);
  const result = await promisify(store.get(id));
  return result?.data || null;
}

export async function getPDFBlob(id) {
  const data = await getPDFFile(id);
  if (!data) return null;
  return new Blob([data], { type: "application/pdf" });
}

export async function getPDFUrl(id) {
  const blob = await getPDFBlob(id);
  if (!blob) return null;
  return URL.createObjectURL(blob);
}

export async function getMeta(id) {
  if (!id) return null;
  const store = await tx(STORE_META);
  return promisify(store.get(id));
}

export async function updateMeta(id, patch) {
  if (!id) return;
  const store = await tx(STORE_META, "readwrite");
  const existing = await promisify(store.get(id));
  await promisify(store.put({ ...existing, ...patch, id }));
}

export async function getUnsyncedMeta(uid) {
  const all = await getAllMeta(uid);
  return all.filter((m) => !m.synced);
}

export async function getAllMeta(uid) {
  const store = await tx(STORE_META);
  const all = await promisify(store.getAll());
  if (uid) return all.filter((m) => m.uid === uid).sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
  return all.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
}

export async function deletePDF(id) {
  if (!id) return;
  const fs = await tx(STORE_FILES, "readwrite");
  await promisify(fs.delete(id));
  const ts = await tx(STORE_TEXT, "readwrite");
  await promisify(ts.delete(id));
  const ms = await tx(STORE_META, "readwrite");
  await promisify(ms.delete(id));
}

export async function deleteAllForUser(uid) {
  if (!uid) return;
  const metas = await getAllMeta(uid);
  for (const m of metas) {
    await deletePDF(m.id);
  }
}

export async function getStorageUsage() {
  if (navigator.storage?.estimate) {
    const est = await navigator.storage.estimate();
    return { used: est.usage || 0, quota: est.quota || 0 };
  }
  return { used: 0, quota: 0 };
}

export { MAX_FILE_SIZE, ALLOWED_TYPES, ALLOWED_EXT };
