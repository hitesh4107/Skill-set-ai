import { isConfigured, auth } from "../config/firebase";
import { formatBytes } from "./storageUtils";

function hasUser() {
  return Boolean(auth?.currentUser);
}

async function resolveBackend() {
  if (isConfigured && hasUser()) {
    return import("./cloudResumeStorage");
  }
  return import("./localResumeStorage");
}

export async function saveResume(file, uid, onProgress) {
  const backend = await resolveBackend();
  return backend.saveResume(file, uid, onProgress);
}

export async function saveResumeText(uid, text) {
  const backend = await resolveBackend();
  return backend.saveResumeText(uid, text);
}

export async function getResume(uid) {
  const backend = await resolveBackend();
  return backend.getResume(uid);
}

export async function removeResume(uid) {
  const backend = await resolveBackend();
  return backend.removeResume(uid);
}

export { formatBytes };
