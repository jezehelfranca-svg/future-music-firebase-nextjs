import { isFirebaseConfigured } from "@/lib/firebase/config";

/**
 * Build-time Firebase status. Imports from `config` rather than `client` so the
 * Firestore SDK is not pulled into the bundle of every page that shows a footer.
 */
export function FirebaseBadge() {
  return (
    <div className="firebase-badge" title="Firebase connection status">
      <span className={isFirebaseConfigured ? "status-dot connected" : "status-dot"} />
      {isFirebaseConfigured ? "Firebase connected" : "Local content mode"}
    </div>
  );
}
