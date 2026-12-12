# opensemi-next

Official Next.js 15 website for the OpenSemiconductor newsletter (Pages Router, static export).

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Content

- Newsletter posts: `content/posts/*.md` (written by `newsletter.py --publish`)
- Video catalog: `content/videos.json` (YouTube IDs; played inline)
- Podcast catalog: `content/podcasts.json` (YouTube IDs; played inline)
- Images: `public/img/`

Generated audio/video is **not** stored here. `newsletter.py --media` stages files in
`workspace/podcasts/` and `workspace/videos/`; upload them to YouTube and add the ID to the
matching catalog. `public/podcasts/` and `public/videos/` are git-ignored and stripped from the
deployment export.

## Theming

Posts carry a `style` frontmatter value (`minimal`, `crimson`, `academic`, `cyber`).
The post page sets `data-theme` on `<html>`, activating the palette in
`src/styles/variables.css` so the website matches the email layout.

## Reading analytics

Set `NEXT_PUBLIC_TRACK_URL` (see `.env.local.example`) to the tracking service base URL.
The `ReadingBeacon` component then reports dwell time and scroll depth to `/beacon`.

## Firestore subscription setup

The site writes subscribers directly to Firestore with the REST API, so no Firebase SDK is bundled.

> **You do not need to create a Firebase project.** This repository's project
> (`newsletter-458711`) already has Firestore Native mode enabled in Google Cloud
> (`projects/newsletter-458711/databases/(default)`, `us-central1`). The steps below work
> entirely from Google Cloud Console. The `NEXT_PUBLIC_FIREBASE_*` names are just the client
> variable names; they take the GCP project ID and a Google API key.

1. **Create a Firestore-enabled API key**
   - Google Cloud Console → APIs & Services → Credentials → **Create credentials → API key**.
   - Edit the key → **API restrictions** → Restrict key → `Cloud Firestore API`.
   - **Application restrictions** → HTTP referrers → add:
     `https://blackfireagent.github.io/*` and `http://localhost:3000/*`.
   - Do not reuse the existing Gemini key (it is restricted to `generativelanguage.googleapis.com`).
   - CLI alternative:
     ```bash
     gcloud services api-keys create \
       --project newsletter-458711 \
       --display-name "opensemi website firestore" \
       --api-target service=firestore.googleapis.com
     ```
2. **Publish security rules**
   - Google Cloud Console → Firestore → **Rules** → paste `firestore.rules` → **Publish**.
   - This is what makes the public API key safe: it can only create `subscribers` documents,
     never read or modify the collection.
3. **Local development** — create `.env.local`:
   ```
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=newsletter-458711
   NEXT_PUBLIC_FIREBASE_API_KEY=your-firestore-api-key
   NEXT_PUBLIC_TRACK_URL=https://us-central1-newsletter-458711.cloudfunctions.net/trackfunc
   ```
   Restart `npm run dev` after changing env values.
4. **GitHub Pages** — the key must exist at **build time** because `NEXT_PUBLIC_*` values are
   inlined into the static bundle. In GitHub: Settings → Secrets and variables → Actions →
   **Variables** → add `NEXT_PUBLIC_FIREBASE_API_KEY` (and optionally `NEXT_PUBLIC_TRACK_URL`).
   The workflow passes them into `npm run static`.

Why is this safe? The API key is a public project identifier, not a secret. It only allows calls
that your Firestore security rules permit. `firestore.rules` allows public `create` on
`subscribers` and denies reads/updates. The HTTP-referrer restriction limits where the key can be
used from.

## Build and deploy

```bash
npm run build     # static export to out/
npm run deploy    # build + gh-pages
```

Pushes are also published by `.github/workflows/deploy.yml`.
