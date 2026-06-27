/**
 * Configuración de Firebase
 * ─────────────────────────
 * 1. Creá un proyecto en https://console.firebase.google.com
 * 2. Agregá una app Web y copiá el objeto firebaseConfig
 * 3. Reemplazá los valores TU_* abajo
 * 4. En Authentication → Sign-in method, activá "Email/Password"
 * 5. En Firestore → Crear base de datos (modo producción o prueba)
 * 6. En Storage → Activar y configurar reglas (ver comentario al final)
 */

export const firebaseConfig = {
  apiKey: 'AIzaSyBj_93jILLQjUWr6aZfgSQCu61WfBEGtyk',
  authDomain: 'pepe-guapo.firebaseapp.com',
  projectId: 'pepe-guapo',
  storageBucket: 'pepe-guapo.firebasestorage.app',
  messagingSenderId: '809437871021',
  appId: '1:809437871021:web:9a3889c81a1c218d2bff24',
  measurementId: 'G-7MYGESPM5J',
};

/** URL del proxy/backend para llamadas a IA (opcional). Dejá vacío si no tenés backend. */
export const AI_API_URL = '';

/**
 * Reglas sugeridas para Firestore (pegar en Firebase Console → Firestore → Reglas):
 *
 * rules_version = '2';
 * service cloud.firestore {
 *   match /databases/{database}/documents {
 *     match /users/{userId}/{document=**} {
 *       allow read, write: if request.auth != null && request.auth.uid == userId;
 *     }
 *   }
 * }
 *
 * Reglas sugeridas para Storage:
 *
 * rules_version = '2';
 * service firebase.storage {
 *   match /b/{bucket}/o {
 *     match /users/{userId}/{allPaths=**} {
 *       allow read, write: if request.auth != null && request.auth.uid == userId;
 *     }
 *   }
 * }
 */

export function isFirebaseConfigured() {
  return !Object.values(firebaseConfig).some(
    (v) => typeof v !== 'string' || v.startsWith('TU_')
  );
}
