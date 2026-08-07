import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { firebaseConfig, isFirebaseConfigured } from "./config";

export { isFirebaseConfigured };

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

/**
 * Initializes the browser Firebase app on first use and returns the Firestore
 * handle, or `null` when the public configuration is absent (local content mode).
 *
 * Initialization is lazy so that importing this module is what pulls in the
 * Firestore SDK — pages that never query Firestore do not pay for it.
 */
export function getFirebaseDb(): Firestore | null {
  if (!isFirebaseConfigured) return null;

  if (!app) {
    app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  }
  if (!db) {
    db = getFirestore(app);
  }

  return db;
}

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured) return null;

  if (!app) {
    app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  }

  return app;
}
