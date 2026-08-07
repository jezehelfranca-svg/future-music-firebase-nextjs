/**
 * Firebase Web configuration, with no dependency on the Firebase SDK.
 *
 * Kept separate from `client.ts` so UI that only needs to know *whether*
 * Firebase is configured does not pull the entire Firestore SDK into the client
 * bundle.
 *
 * These are public client values, not secrets. Under `output: "export"` they are
 * inlined at build time, so they must be present in the environment that runs
 * `npm run build` — setting them afterwards has no effect.
 */

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey?.trim() &&
    firebaseConfig.projectId?.trim() &&
    firebaseConfig.appId?.trim(),
);
