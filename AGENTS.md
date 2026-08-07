# Future_Music project guide

- Use the Next.js App Router and TypeScript.
- Keep public editorial pages server-rendered where possible.
- Isolate browser Firebase initialization in `src/lib/firebase/client.ts`.
- Treat Firestore as structured data storage, not as the default home for long-form prose.
- Keep public reads narrow and all writes protected.
- Centralize verified artist facts and source URLs; do not publish unsourced milestones.
- Maintain a visible distinction between artist reporting and Future_Music AI-assisted original releases.
- Preserve the editorial visual system in `src/app/globals.css`: archival paper, near-black ink, warm gold, coral accent, and restrained motion.
