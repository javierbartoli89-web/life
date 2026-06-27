import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';
import { firebaseConfig, isFirebaseConfigured } from '../firebase-config.js';

let app = null;
let auth = null;

export function getAuthInstance() {
  if (!isFirebaseConfigured()) return null;
  if (!auth) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
  }
  return auth;
}

export function watchAuth(callback) {
  const instance = getAuthInstance();
  if (!instance) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(instance, callback);
}

export async function registerUser(email, password, displayName) {
  const instance = getAuthInstance();
  if (!instance) throw new Error('Firebase no está configurado');
  const cred = await createUserWithEmailAndPassword(instance, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  return cred.user;
}

export async function loginUser(email, password) {
  const instance = getAuthInstance();
  if (!instance) throw new Error('Firebase no está configurado');
  const cred = await signInWithEmailAndPassword(instance, email, password);
  return cred.user;
}

export async function logoutUser() {
  const instance = getAuthInstance();
  if (!instance) return;
  await signOut(instance);
}

export function getDisplayName(user) {
  if (!user) return '';
  return user.displayName || user.email?.split('@')[0] || 'jugador';
}
