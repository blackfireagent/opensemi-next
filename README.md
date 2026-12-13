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

Set `NEXT_PUBLIC_TRACK_URL` to the tracking service base URL. The `ReadingBeacon`
component then reports dwell time and scroll depth to `/beacon`.

## Firestore subscription setup

The site writes subscribers directly to Firestore with the REST API, so no Firebase SDK is bundled.

1. **Use a Firestore-enabled Google Cloud project**
   - Firestore Native mode must be enabled.
   - The `NEXT_PUBLIC_FIREBASE_*` names are client variable names; they take the Google Cloud
     project ID and a Google API key.

2. **Create a Firestore-enabled API key**
   - Google Cloud Console → APIs & Services → Credentials → **Create credentials → API key**.
   - Edit the key → **API restrictions** → Restrict key → `Cloud Firestore API`.
   - **Application restrictions** → HTTP referrers → add your local and production origins, e.g.
     `http://localhost:3000/*` and `https://<your-github-user>.github.io/*`.
   - Do not reuse a key that is restricted to another API.

3. **Publish security rules**
   - Google Cloud Console → Firestore → **Rules** → paste `firestore.rules` → **Publish**.
   - The public API key is safe only because these rules allow public `create` on `subscribers`
     and deny reads/updates.

4. **Local development** — create `.env.local`:
   ```
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=<your-project-id>
   NEXT_PUBLIC_FIREBASE_API_KEY=<your-firestore-api-key>
   NEXT_PUBLIC_TRACK_URL=<your-tracker-url>
   ```
   Restart `npm run dev` after changing env values.

5. **GitHub Pages** — `NEXT_PUBLIC_*` values are inlined at build time. In GitHub:
   Settings → Secrets and variables → Actions → **Variables**, add:
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_TRACK_URL` (optional, only if analytics is enabled)

   The workflow passes these variables into `npm run static`.

Why is the API key public? It is a project identifier, not a secret. It only allows calls that
your Firestore security rules permit. The HTTP-referrer restriction limits where the key can be
used from.

## Build and deploy

```bash
npm run build     # static export to out/
npm run deploy    # build + gh-pages (use GitHub Actions on Windows if paths are long)
```

Pushes to `main` are published by `.github/workflows/deploy.yml` to the `gh-pages` branch.
