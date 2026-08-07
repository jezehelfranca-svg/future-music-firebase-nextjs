# Future_Music — Firebase + Next.js

An editorial site for the Future_Music ecosystem:

- Gwyn Dorado career timeline, discography, and OST dossiers
- serialized deep-dive archive
- clearly separated Future_Music original/AI-assisted music catalog
- Firebase initialization with local-content fallback
- Firestore rules that expose only published editorial documents
- SEO metadata, sitemap, robots, manifest, and responsive design
- GitHub Actions deploys to Firebase Hosting

## Stack

- Next.js 16 App Router (`output: "export"` — the site builds to static HTML)
- React 19
- TypeScript
- Firebase Web SDK
- Firebase Hosting
- Plain CSS with no UI-framework dependency

## 1. Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Every variable in `.env.example` may be left blank — blank values fall back to the
defaults in `src/content/site.ts`, and the site runs in **Local content mode**
until the Firebase Web config is filled in.

To preview the production output instead of the dev server:

```bash
npm run build     # validates content, then exports to out/
npm run preview   # serves out/ on http://localhost:3000
```

## 2. Connect Firebase

1. Create or open a Firebase project.
2. Register a Web app in Firebase Project Settings.
3. Copy the Web app configuration into `.env.local`:

```dotenv
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...
```

4. Enable Cloud Firestore.
5. Deploy the included rules:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore
```

The Firebase Web configuration is not a server secret, but Firestore rules still
control data access. Never place private service-account credentials in
`NEXT_PUBLIC_*` variables.

Because the site is statically exported, `NEXT_PUBLIC_*` values are inlined **at
build time**. Setting them in the Firebase console after a build has no effect —
they must be present in the environment that runs `npm run build`. For CI, add
them as GitHub Actions **repository variables** (Settings → Secrets and variables
→ Actions → Variables); both workflows pass them into the build step.

## 3. Edit the site content

| File | Contents |
| --- | --- |
| `src/content/site.ts` | Site name, headline, mission, disclaimer, homepage sections and pillars |
| `src/content/gwyn-dorado.ts` | Artist profile, career timeline, discography |
| `src/content/ost-dossiers.ts` | Per-OST dossiers (`/gwyn-dorado/<slug>`) |
| `src/content/deep-dives.ts` | Episode catalog and categories |
| `src/content/originals.ts` | Future_Music AI-assisted releases |

`npm run build` runs `scripts/validate-content.mjs` first. It imports the real
content modules and fails the build on duplicate ids or slugs, malformed dates,
non-https or unparseable URLs, cross-references that do not resolve (for example
a `dossierSlug` with no matching dossier), future-dated entries that are not
marked `scheduled`, and placeholder strings such as `PLACEHOLDER` or
`example.com`.

### Sourcing rules

Timeline entries carry a `sourceStatus`:

- `verified` — requires a real `source` object with a working primary-source URL.
- `pending` — the entry renders with a visible "primary source pending
  verification" label instead of a citation link.

Do not attach a fabricated URL to make an entry look verified; the validator
rejects known placeholder hosts, and the timeline page labels unsourced entries
honestly.

Similarly, a deep-dive episode only links directly to YouTube when `youtubeId` is
a real 11-character video ID. Without it, the card links to the channel instead
of a video that does not exist.

## 4. Deploy to Firebase Hosting

The repository is configured for **Firebase Hosting** serving the static export
in `out/`. Both workflows in `.github/workflows/` build and deploy:

- `firebase-hosting-merge.yml` — pushes to `main` deploy to the live channel.
- `firebase-hosting-pull-request.yml` — pull requests get a 7-day preview channel.

Each workflow needs the repository secret
`FIREBASE_SERVICE_ACCOUNT_GEN_LANG_CLIENT_0740635133`, which
`firebase init hosting:github` creates for you.

To deploy by hand:

```bash
npm run build
firebase deploy --only hosting
```

Add a custom domain from the Firebase console after the first successful deploy.

> Firebase **App Hosting** is a different product that runs a Node server via
> `next start`. That is incompatible with `output: "export"` in `next.config.ts`.
> If you want App Hosting instead, remove `output: "export"`, add a `start`
> script, and add an `apphosting.yaml`.

## Firestore content model

Suggested public collections:

```text
timeline/{entryId}
releases/{releaseId}
episodes/{episodeId}
```

Suggested timeline document:

```json
{
  "date": "2026-07-01",
  "period": "2026 focus",
  "title": "Verified milestone title",
  "description": "Editorial summary",
  "tag": "OST",
  "sourceUrl": "https://official-source.example",
  "published": true,
  "order": 40
}
```

`firestore.rules` only allows reads of documents where `published == true`, so
every client query must filter on that field or it will be denied:

```ts
query(collection(db, "timeline"), where("published", "==", true), orderBy("order"));
```

Public client access is read-only. Use the Firebase Console, a protected admin
application, or trusted server code for writes.

## Recommended next build steps

1. Fetch published Firestore documents with local fallback data.
2. Replace `sourceStatus: "pending"` entries with real primary-source citations.
3. Fill in confirmed `youtubeId` values and streaming platform URLs.
4. Add an authenticated admin route with Firebase Authentication.
5. Add analytics only after the privacy notice and consent behavior are updated —
   `/privacy` currently states that the site sets no cookies and runs no
   analytics.

## Project structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
    manifest.ts
    robots.ts
    sitemap.ts
    gwyn-dorado/[slug]/page.tsx   OST dossiers, one route for all slugs
  components/
  content/
  lib/
    env.ts                        blank-safe environment lookups
    structured-data.ts            JSON-LD builders (single base URL)
    firebase/client.ts
scripts/
  validate-content.mjs            build-time content gate
public/
firebase.json
firestore.rules
```
