import { getApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  getDocs,
  collection,
  deleteDoc,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';
import { getAuthInstance } from './auth.js';
import { isFirebaseConfigured } from '../firebase-config.js';
import { defaultMeta, normalizeMeta } from '../utils.js';

let db = null;

function getDb() {
  if (!isFirebaseConfigured()) return null;
  if (!db) {
    const auth = getAuthInstance();
    if (!auth) return null;
    db = getFirestore(getApp());
  }
  return db;
}

function userRef(uid) {
  return doc(getDb(), 'users', uid);
}

function proofsCol(uid) {
  return collection(getDb(), 'users', uid, 'proofs');
}

function artworkCol(uid) {
  return collection(getDb(), 'users', uid, 'artwork');
}

function visitPhotosCol(uid) {
  return collection(getDb(), 'users', uid, 'visitPhotos');
}

/** Carga el progreso y metadatos del usuario desde Firestore */
export async function loadUserMeta(uid) {
  const database = getDb();
  if (!database) return normalizeMeta(null);

  const snap = await getDoc(userRef(uid));
  if (!snap.exists()) {
    const meta = defaultMeta();
    await setDoc(userRef(uid), { ...meta, createdAt: Date.now() });
    return normalizeMeta(meta);
  }
  return normalizeMeta(snap.data());
}

/** Guarda metadatos de progreso (counts, visits, spotify, localPack, etc.) */
export async function saveUserMeta(uid, meta) {
  const database = getDb();
  if (!database) return;
  const { counts, hasArt, vcredits, vclaim, places, place, reto, visits, localPack, country, spotify } = meta;
  await setDoc(
    userRef(uid),
    {
      counts,
      hasArt,
      vcredits,
      vclaim,
      places,
      place,
      reto,
      visits,
      localPack,
      country,
      spotify,
      updatedAt: Date.now(),
    },
    { merge: true }
  );
}

/** URLs y rutas de fotos de prueba para un logro base */
export async function getProofs(uid, baseId) {
  const database = getDb();
  if (!database) return { urls: [], paths: [] };
  const snap = await getDoc(doc(proofsCol(uid), baseId));
  if (!snap.exists()) return { urls: [], paths: [] };
  const data = snap.data();
  return { urls: data.urls || [], paths: data.paths || [] };
}

export async function saveProofs(uid, baseId, urls, paths) {
  const database = getDb();
  if (!database) return;
  await setDoc(doc(proofsCol(uid), baseId), { urls, paths: paths || [], updatedAt: Date.now() });
}

/** Imagen de figurita por nivel */
export async function getArtwork(uid, tierId) {
  const database = getDb();
  if (!database) return '';
  const snap = await getDoc(doc(artworkCol(uid), tierId));
  if (!snap.exists()) return '';
  return snap.data().url || '';
}

export async function saveArtwork(uid, tierId, url, path) {
  const database = getDb();
  if (!database) return;
  await setDoc(doc(artworkCol(uid), tierId), { url, path, updatedAt: Date.now() });
}

/** Foto de lugar visitado */
export async function getVisitPhoto(uid, kind, name) {
  const database = getDb();
  if (!database) return '';
  const docId = `${kind}_${name}`;
  const snap = await getDoc(doc(visitPhotosCol(uid), docId));
  if (!snap.exists()) return '';
  return snap.data().url || '';
}

export async function saveVisitPhoto(uid, kind, name, url, path) {
  const database = getDb();
  if (!database) return;
  const docId = `${kind}_${name}`;
  await setDoc(doc(visitPhotosCol(uid), docId), { kind, name, url, path, updatedAt: Date.now() });
}

export async function deleteVisitPhotoDoc(uid, kind, name) {
  const database = getDb();
  if (!database) return;
  const docId = `${kind}_${name}`;
  await deleteDoc(doc(visitPhotosCol(uid), docId));
}

/** Categorías personalizadas guardadas en Firestore (extensible) */
export async function loadCustomCategories(uid) {
  const database = getDb();
  if (!database) return [];
  const snap = await getDocs(collection(getDb(), 'users', uid, 'categories'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function saveCustomCategory(uid, category) {
  const database = getDb();
  if (!database) return;
  await setDoc(doc(getDb(), 'users', uid, 'categories', category.id), category, { merge: true });
}
