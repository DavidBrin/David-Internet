# David's Internet

David's intranet of personal projects, built to look like the internet through the eyes of the most popular search engine. The landing page **is** a Google homepage (the logo just says "David"), the results page is a faithful SERP, and every search result is one of David's replica projects — a tiny parallel internet where every "website" is something I built.

## Quick start

```bash
pnpm install
pnpm sync-content   # vendor READMEs/SPECs/DECISIONS + screenshots from the source repos
pnpm dev            # http://localhost:3000
pnpm test           # vitest unit tests
pnpm e2e            # playwright end-to-end tests
pnpm build          # static export → out/ (deployable anywhere, e.g. Vercel Hobby)
```

## How it works

- **Fully static.** No backend, no DB. The search index is built at build time from the vendored content and shipped to the client; search, autocomplete, and "did you mean" all run in the browser (MiniSearch).
- **Content is vendored, not fetched.** `scripts/sync-content.ts` copies each source project's `README.md`, `SPEC.md`, `DECISIONS.md`, and `docs/screenshots/*.png` into `content/<project>/` and `public/content/<project>/screenshots/`. Builds are deterministic and offline.
- **One manifest per project** (`content/<project>/site.ts`) declares the fake domain (`youtube.davids.net`), the live deployment URL, deep links worth indexing, images/videos for the media tabs, and knowledge-panel facts.
- **Fake URLs, real links.** Results display a Google-style breadcrumb (`youtube.davids.net › watch`) but the actual `href` is the live deployment — exactly how Google shows a display URL that isn't the literal link.

## Deployment status & how to route to a newly deployed project

**Eight replicas are live** (Linear, Notion, David-Smash, fake-phone, Bet, FL Studio, Dollar Pixels, YouTube), plus **Art Wall**, **Leaders**, **softserve** and **World Models Lab** as their own sites. The YouTube replica is live too, on Neon and Vercel Blob. Demo pages live at `/demos/<slug>` on this site.

To wire up a deployment:

1. Deploy the replica (Vercel: one project per replica, same Replicates repo, distinct **Root Directory**; add a free Neon Postgres for the ones with `needsDatabase: true` — linear, youtube, dollar-pixels). Art Wall is a separate repo (`ArtWall`) with its own Vercel project.
2. Edit `content/<project>/site.ts` and set:
   ```ts
   liveUrl: "https://youtube-david.vercel.app",   // was null
   ```
3. `pnpm build`. Done — search results, deep links, the knowledge panel's "Visit site", and both media tabs now point at the live app (and open in a new tab).
4. Click through from a search result to the live app to verify.

## Adding a brand-new project to the index

1. Add the project to the `SOURCES` map in `scripts/sync-content.ts` (slug → absolute path of the source repo) and run `pnpm sync-content`.
2. Create `content/<slug>/site.ts` exporting a `SiteManifest` (copy an existing one; the shape is documented in `src/lib/types.ts`). Start with `liveUrl: null` until it's deployed.
3. Register it in `src/lib/manifests.ts` (one import + one array entry).
4. Give it a wiki article slug in `src/lib/wiki.ts` (and write the article in Replicates/Wikipedia — that's where docs results route). `tests/wiki-redirects.test.ts` fails until the slug and its `vercel.json` redirect exist.
5. `pnpm dev` and search for it. That's the whole pipeline — the index, tabs, autocomplete, and decision pages all derive from the manifest.

Media tabs: **Images** come from the vendored screenshots listed in the manifest's `images` (each entry pairs a PNG with the route on the live app it depicts). **Videos** are all hosted on the YouTube replica: the site's own 23-second demo, a 24-second demo of the /demos page, and the fifteen World Models Lab lectures (`src/lib/lectures.ts`, thumbnails in `public/media/lectures/`). The two demos (`src/lib/demo-video.ts`; the posters are `public/media/davids-internet-demo.jpg` and `davids-internet-demos.jpg`, the MP4s live on the replica, rendered with `/brag` into the git-ignored `brag-output*/` directories). To add more, record short clips (10–30s, 720p H.264, 2–10MB), drop them in `public/media/`, and add `videos` entries with a `poster`; host anything large on R2/Supabase and reference by URL. Don't commit files >50MB.

## The thirteen sites of David's Internet

| Site | Fake domain | Needs DB | Status |
|---|---|---|---|
| Linear replica | linear.davids.net | yes (Neon) | [linear-david.vercel.app](https://linear-david.vercel.app) |
| YouTube replica | youtube.davids.net | yes (Neon + Vercel Blob) | [youtube-david.vercel.app](https://youtube-david.vercel.app) |
| David-Smash | smash.davids.net | no | [david-smash.leaders-game.workers.dev](https://david-smash.leaders-game.workers.dev) |
| fake-phone | fake-phone.davids.net | no | [fake-phone-david.vercel.app](https://fake-phone-david.vercel.app) |
| Bet | bet.davids.net | no | [bet-david.vercel.app](https://bet-david.vercel.app) |
| Dollar Pixels | pixels.davids.net | yes (Neon) | [dollar-pixels-david.vercel.app](https://dollar-pixels-david.vercel.app) |
| Notion replica | notion.davids.net | no | [notion-david.vercel.app](https://notion-david.vercel.app) |
| FL Studio replica | flstudio.davids.net | no | [fl-studio-david.vercel.app](https://fl-studio-david.vercel.app) |
| Island Empire replica | island-empire.davids.net | yes (Neon) | [island-empire-david.vercel.app](https://island-empire-david.vercel.app) |
| Art Wall | artwall.davids.net | yes (Neon) | [art-wall-pi.vercel.app](https://art-wall-pi.vercel.app) |
| Leaders | leaders.davids.net | yes (Cloudflare D1) | [leaders.leaders-game.workers.dev](https://leaders.leaders-game.workers.dev) |
| softserve | softserve.davids.net | no | [softserve-david.vercel.app](https://softserve-david.vercel.app) |
| World Models Lab | worldmodels.davids.net | no | [world-models-lab-drab.vercel.app](https://world-models-lab-drab.vercel.app) |

## About page

`/about` is a bio distilled from `db_resume_2026.pdf` (chronology mirrored in the Path spec's Appendix A) plus the story copy in `content/path/journey.ts`. It carries a short "the short version" voice section, per-project commentary that links into the demos, and an "Elsewhere" block (email, GitHub, katalyxt.ai, The Path).

The same prose is indexed as the `about` SearchDoc — edit `ABOUT_BODY` in `src/lib/content.server.ts` alongside the page so search snippets stay in step.

> **Still David's to supply:** a LinkedIn URL (deliberately omitted — no URL exists anywhere in the repo) and any bio facts newer than the 2026 résumé.

## Idea list (fun layer, not yet built)

- Easter-egg queries ("do a barrel roll", "askew")
- A "Sponsored" result that links to /about
- Doodle logo variants for holidays/milestones
- True cached-page view (rendered snapshot instead of docs)
- Proxying live apps under one domain via rewrites (`/web/youtube/*` → deployment) — the manifest already isolates the base URL, so this is a link-style flag away
