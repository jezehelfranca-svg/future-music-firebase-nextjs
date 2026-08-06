# Future_Music — Firebase + Next.js Starter

A deployable editorial landing-page skeleton for the Future_Music ecosystem:

- Gwyn Dorado career timeline
- OST and streaming tracker entry points
- serialized deep-dive archive
- clearly separated Future_Music original/AI-assisted music catalog
- Firebase initialization with local-content fallback
- Firestore public-read rules for editorial collections
- SEO metadata, sitemap, robots, manifest, and responsive design
- Firebase App Hosting configuration

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Firebase Web SDK
- Firebase App Hosting
- Plain CSS with no UI-framework dependency

## 1. Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

The page works immediately in **Local content mode**. Firebase is initialized only after the required public configuration variables are present.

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

The Firebase Web configuration is not a server secret, but Firestore rules still control data access. Never place private service-account credentials in `NEXT_PUBLIC_*` variables.

## 3. Edit the site content

Most editorial text is centralized in:

```text
src/content/site.ts
```

Replace the starter timeline categories with verified dates, descriptions, official source links, thumbnails, and episode relationships.

## 4. Deploy with Firebase App Hosting

1. Push this folder to a GitHub repository.
2. Open Firebase Console → **App Hosting** → **Get started**.
3. Connect the repository and select the production branch.
4. Add the `.env.local` values to the backend environment settings, or define managed values through `apphosting.yaml`.
5. Trigger the first rollout.
6. Add a custom domain after the rollout succeeds.

`apphosting.yaml` currently limits the early-stage service to zero minimum instances and ten maximum instances. Adjust only after real traffic data exists.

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

Keep public client access read-only. Use the Firebase Console, a protected admin application, or trusted server code for writes.

## Recommended next build steps

1. Add `/timeline`, `/music/[slug]`, `/episodes/[slug]`, and `/originals` routes.
2. Fetch published Firestore documents with local fallback data.
3. Add source citations and structured data to every milestone.
4. Add an authenticated admin route with Firebase Authentication.
5. Add analytics only after the privacy notice and consent behavior are defined.
6. Add monetization after the archive contains substantial original editorial material.

## Project structure

```text
src/
  app/
    globals.css
    layout.tsx
    manifest.ts
    page.tsx
    robots.ts
    sitemap.ts
  components/
  content/
    site.ts
  lib/firebase/
    client.ts
public/
apphosting.yaml
firebase.json
firestore.rules
```
