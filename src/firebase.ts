import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";

let dbInstance: Firestore | null = null;

export function getFirebaseDb(): Firestore | null {
  const metaEnv = (import.meta as any).env;
  const apiKey = metaEnv?.VITE_FIREBASE_API_KEY;
  const projectId = metaEnv?.VITE_FIREBASE_PROJECT_ID;

  if (!apiKey || !projectId) {
    // Return null or throw structured error to avoid crashing on start
    return null;
  }

  if (!dbInstance) {
    const firebaseConfig = {
      apiKey: apiKey,
      authDomain: metaEnv?.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: projectId,
      storageBucket: metaEnv?.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: metaEnv?.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: metaEnv?.VITE_FIREBASE_APP_ID,
    };

    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    dbInstance = getFirestore(app);
  }

  return dbInstance;
}
