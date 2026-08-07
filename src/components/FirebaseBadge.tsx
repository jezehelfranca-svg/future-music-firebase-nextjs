"use client";

import { isFirebaseConfigured } from "@/lib/firebase/client";

export function FirebaseBadge() {
  return (
    <div className="firebase-badge" title="Firebase connection status">
      <span className={isFirebaseConfigured ? "status-dot connected" : "status-dot"} />
      {isFirebaseConfigured ? "Firebase connected" : "Local content mode"}
    </div>
  );
}
