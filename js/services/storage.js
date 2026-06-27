import { getApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-storage.js';
import { getAuthInstance } from './auth.js';
import { isFirebaseConfigured } from '../firebase-config.js';
import { dataUrlToBlob, sanitizePathSegment } from '../utils.js';

let storage = null;

function getStorageInstance() {
  if (!isFirebaseConfigured()) return null;
  if (!storage) {
    const auth = getAuthInstance();
    if (!auth) return null;
    storage = getStorage(getApp());
  }
  return storage;
}

async function uploadDataUrl(storagePath, dataUrl) {
  const instance = getStorageInstance();
  if (!instance) throw new Error('Firebase Storage no está configurado');
  const blob = await dataUrlToBlob(dataUrl);
  const storageRef = ref(instance, storagePath);
  await uploadBytes(storageRef, blob, { contentType: 'image/jpeg' });
  const url = await getDownloadURL(storageRef);
  return { url, path: storagePath };
}

export async function uploadProofPhoto(uid, baseId, index, dataUrl) {
  const path = `users/${uid}/proofs/${sanitizePathSegment(baseId)}/${index}_${Date.now()}.jpg`;
  return uploadDataUrl(path, dataUrl);
}

export async function uploadArtworkPhoto(uid, tierId, dataUrl) {
  const path = `users/${uid}/artwork/${sanitizePathSegment(tierId)}.jpg`;
  return uploadDataUrl(path, dataUrl);
}

export async function uploadVisitPhoto(uid, kind, name, dataUrl) {
  const path = `users/${uid}/visits/${kind}/${sanitizePathSegment(name)}.jpg`;
  return uploadDataUrl(path, dataUrl);
}

export async function deleteStorageFile(path) {
  const instance = getStorageInstance();
  if (!instance || !path) return;
  try {
    await deleteObject(ref(instance, path));
  } catch {
    /* archivo ya eliminado */
  }
}

export async function deleteStorageFiles(paths) {
  await Promise.all((paths || []).map((p) => deleteStorageFile(p)));
}
