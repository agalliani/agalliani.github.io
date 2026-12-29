# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal site of Andrea Galliani: the public logbook of a stratospheric balloon, plus a page with past work. Vue 3 + Vite 6 + TypeScript SPA that is **prerendered to static HTML with `vite-ssg`** and deployed on **Vercel** (despite the `agalliani.github.io` repo name, it is not served from GitHub Pages). The canonical production domain is `https://andreagalliani.com`.

Node `>=22` is required (`.node-version` pins `22.12.0`).

## Commands

```bash
npm run dev          # Vite dev server (SPA mode, no SSG)
npm run build        # type-check (vue-tsc) + vite-ssg prerender + postbuild sitemap/robots
npm run preview      # serve the built dist/ locally on :4173
npm run type-check   # vue-tsc --build only
npm run check        # after a build: pages, metadata, internal links, redirects (no browser)

npm run sync-blog    # pull blog posts from the sibling ../hab repo (see below)

npm run test:e2e     # build preview + run Cypress e2e headless
npm run test:e2e:dev # dev server + open Cypress e2e interactively
npm run test:unit    # Cypress component tests headless
npm run test:unit:dev# open Cypress component runner
```

Testing is **Cypress only** (e2e + component) — there is no Vitest/Jest. E2e specs live in `cypress/e2e/*.cy.ts`; component specs are expected at `src/**/__tests__/*.cy.ts`. To run a single e2e spec against an already-running preview server: `npx cypress run --e2e --spec cypress/e2e/i18n-seo.cy.ts`.

## Where things go

Content, addresses and components are separate. Most changes touch **one content file and no component**.

| To change… | Edit | Notes |
|---|---|---|
| the balloon mission: opening, what is being built now, what comes after, flight captions | `src/content/mission.ts` | The only file with mission facts. They are owned by `stato-missione.md` in the `hab` project and copied by hand; no automatic sync. |
| a piece of past work | a new file in `src/content/work/items/` | Picked up automatically. See the example below. |
| a section of the work page | `src/content/work/groups.ts` | Order of the array = order on the page. |
| the "still open" line of a logbook entry | `src/content/logbook-notes.ts` | Keyed by Italian slug, optional. |
| the pieces of work shown on the home page | `src/content/work/home.ts` | Ids of items that have `media`; the first is shown large; a wrong one fails the build. |
| a logbook entry | the `hab` repo, then `npm run sync-blog` | Never edit `src/content/blog/*.json` by hand. |
| menu labels, headings, meta descriptions | `src/i18n/messages.ts` | |
| a page address, or an old address to redirect | `src/site/pages.json` | Then mirror `moved` in `vercel.json`; `npm run check` fails if they differ. |
| LinkedIn, GitHub, CV… | `src/site/links.ts` | |
| the Google Analytics and Clarity ids | `src/site/tracking.ts` | |
| colours, font | `@theme` in `src/assets/main.css` | |
| the order of the sections on the home page | `src/views/HomeView.vue` | One component per line. |

**Add a piece of work**: create `src/content/work/items/<id>.ts` (the file name becomes the `id` and the page anchor):

```ts
import type { WorkItem } from '../../types'

export default {
  group: 'software', // an id from ../groups.ts; an unknown one fails the build
  order: 40, // position in the group; existing items go 10, 20, 30…
  title: { it: 'Nome', en: 'Name' },
  text: { it: 'Una o due frasi.', en: 'One or two sentences.' },
  links: [{ url: 'https://…', label: { it: 'Il sito', en: 'The website' } }], // optional
} satisfies WorkItem
```

Optional `media: [{ src, width, height, alt }]`: WebP files at most 900 px wide in `src/assets/images/work/`, imported at the top of the file (see `items/falaphel.ts`; `items/xray-irradiation.ts` for a silent MP4 with a still). The originals stay in `src/assets/images/<area>/`. No faces of people who haven't agreed to be on the site.

The previous site had more projects, with longer descriptions and galleries: `git show 9805bf4:src/data/projects.ts`. Their pictures are still in `src/assets/images/`. Check the facts with Andrea before reusing a description.

**Add a page**: an entry in `src/site/pages.json`, a view in `src/views/` built from `<PageLayout>` and `<PageSection tone="…">`, its line in `views` in `src/router/index.ts` (the type-check asks for it). Prerendering, sitemap, hreflang and language switch follow.

### Content rules
- Every text is `{ it, en }`; a missing language fails the type-check.
- Mission: publish a figure only if it is in `stato-missione.md` or in a published entry. No launch dates, intentions worded as intentions.
- Write the way Andrea does in the logbook entries: first person, everyday words, connected sentences that give the reason ("quindi", "perché", "però", "ma forse"), doubts said openly. Few texts, but each one a natural sentence: strings of clipped three-word sentences read as machine-made just as much as wordy ones. One fact is told once per page. No aphorisms, no poetic headings, no closing punchlines, no label-plus-sentence grids. Never invent an experience or an opinion for Andrea. Prefer a real photo or a date to an adjective.
- The Bosch Sensortec competition was won **by a team**.
- The site shows work; it does not offer services.

### Components
`src/components/layout/` is the reusable kit (`PageLayout`, `PageSection`, `SectionTitle`, `ActionLink`, `TextLink`, nav, footer) and knows nothing about balloons. `mission/`, `logbook/` and `work/` each draw one kind of content, read it from `src/content`, and don't import each other. Keep texts and facts out of `.vue` files.

## Architecture

### Prerendering (vite-ssg)
- `src/main.ts` exports `createApp` from `ViteSSG(...)` — **do not** call `createApp`/`mount` manually; vite-ssg owns router creation (memory history on server, web history in browser), unhead, and mounting.
- `src/router/index.ts` exports only the **route table** (`routes`), not a created router.
- `vite.config.ts` → `ssgOptions.includedRoutes` is an **explicit** list: every page in `src/site/pages.json` and every post in `src/content/blog/*.json`, in both languages. The catch-all 404, the `/hab/:slug` template and the moved addresses are excluded.
- `dirStyle: 'nested'` emits `dist/<route>/index.html`, which Vercel serves via filesystem match before the SPA rewrite in `vercel.json`.

### Blog content pipeline
Blog posts originate in a **separate `hab` repo** (single source of truth for content; no submodule/monorepo). `scripts/sync-blog-content.js`:
- Reads `../hab/content/blog/<slug>/index.md` (path overridable via `HAB_REPO_PATH`).
- Renders markdown → HTML **at sync time** with `markdown-it` (`html: false`), rewrites relative image refs to `/images/blog/<slug>/...`, copies images into `public/images/blog/`.
- Post-processes the rendered `<img>` tags via `scripts/lib/post-images.js`: intrinsic `width`/`height` read off the copied file (CLS), `decoding="async"`, and `loading="lazy"` on every image but the first.
- Writes committable `src/content/blog/<slug>.json` (shape defined in `src/types/blog.ts`). An optional `updated:` frontmatter key records a revision date, used for `dateModified` and the sitemap's `<lastmod>`.

The generated JSON + images are **committed artifacts** and are what Vercel builds from — `sync-blog` **never runs on Vercel**, it is a manual local step. In `composables/useBlogPosts.ts`, posts are loaded via eager `import.meta.glob('../content/blog/*.json', { eager: true })` so they resolve synchronously (no client fetch), and `post.html` is injected with `v-html` (trusted first-party content). `src/content/blog/` may be empty in a fresh checkout — the pipeline handles that gracefully.

### i18n (two indexable language trees)
Italian is the default and lives at the bare paths; English lives under `/en`. **The URL is the language state** — there is no stored preference, because a crawler has neither storage nor a toggle to click.

- `src/site/pages.json` holds every address, per language (`/lavori` ↔ `/en/work`). The app reads it through `src/i18n/routing.ts` (`pagePath`, `entryPath`), the Node scripts through `scripts/lib/site.js`. Never build an English path by prefixing `/en` to an Italian one.
- `src/router/index.ts` maps page ids to views and derives both trees, the entries and the client-side fallbacks for moved addresses.
- `main.ts` creates **one `lang` ref per app instance** and syncs it in a `router.beforeEach`. It must not be a module-level ref: vite-ssg prerenders routes concurrently in one process, and a shared ref leaks a language across passes (this shipped Italian pages with English markup once already).
- `useI18n()` reads that ref via `inject` — so it, and everything built on it (`usePosts`, `useLatestPosts`, `usePost`), is a **composable that must be called from setup**. `to('work')` gives a page's path and `tr(value)` reads a `{ it, en }` value.
- Per-post translation: an optional `en` block in `src/content/blog/<slug>.json`, synced from `index.en.md` in the `hab` post directory. A post without one still resolves under `/en` but renders Italian, so it canonicalises to the Italian URL and claims no hreflang alternates (see `composables/useSeo.ts`).
- **Localized post slugs:** `en.slug` (optional, set via `slug:` frontmatter in `index.en.md`) gives a translated post its own English URL — e.g. IT `/hab/mandare-un-pezzo-di-me-in-stratosfera` → EN `/en/hab/send-a-piece-of-myself-to-the-stratosphere` — instead of the Italian slug reused under `/en`. This is deliberate: two pages sharing one slug and differing only by an `/en` prefix reads to Google as probable duplicate content, and it can fold the English page's title/snippet into the Italian one's. A real per-language slug makes the two documents unambiguous. Translations that predate this field fall back to the Italian slug (old behaviour) — see `LocalizedBlogPost.langPaths` in `composables/useBlogPosts.ts`, which is the single place that resolves "what's this post's URL in language X" for canonical/hreflang/sitemap/prerendering. Renaming an already-indexed post's slug needs an entry in `moved` (`src/site/pages.json`) and the same 301 in `vercel.json`.

### SEO
- Every view sets meta via `useHead` from `@unhead/vue`; the app-level title template (` | Andrea Galliani`, unless the name is already there) lives in `App.vue`. Meta is baked into the static HTML so non-JS crawlers see it.
- `composables/useSeo.ts` produces the per-page canonical + reciprocal hreflang set (`it`, `en`, `x-default`), the language-aware `og:url`/`og:locale` (`seoOpenGraph`), the Open Graph/Twitter block (`seoSocial`) and the `article:*` block for posts (`seoArticle`). Every view must call `seoSocial`; `index.html` has no fallback. `App.vue` owns `htmlAttrs.lang` and the `rel="alternate"` feed link.
- `composables/useStructuredData.ts` emits one schema.org `@graph` per page (`Person` + `WebSite` always, plus `BlogPosting` / `Blog` / `WebPage` / `ProfilePage` and a `BreadcrumbList`), serialized by `jsonLdScript()` into a `<script type="application/ld+json">`. The `BreadcrumbList` (logbook entries only) and the visible `BreadcrumbTrail.vue` are fed from the **same `trail` array** in each view — Google requires structured data to describe what the page actually shows, so keep them single-sourced.
- `scripts/generate-feed.js` writes `dist/rss.xml` + `dist/en/rss.xml` in `postbuild` (English feed lists only posts with an `en` block). Each item's `guid` keeps the original `/blog/…` address on purpose: changing it would show old posts to subscribers as new.
- `scripts/generate-sitemap.js` runs in the `postbuild` step and writes `dist/sitemap.xml` + `dist/robots.txt`. Each page is emitted once per language with `xhtml:link` alternates; blog URLs are added dynamically from the synced JSON, with `<lastmod>` from the post's `updated` (falling back to `date`) and `<image:image>` entries for the pictures the post embeds. Site URL is overridable via `SITE_URL` env (defaults to the production domain) so preview builds don't leak the wrong canonical host.
- `vercel.json` gives `sitemap.xml`/`robots.txt`/`rss.xml` correct content-type + caching and rewrites everything else to the SPA entry.

### Styling
Tailwind **v4**, configured in CSS: `src/assets/main.css` is the only source of theme tokens (there is no `tailwind.config.js` — it was a dead v3-style file and was removed). PostCSS uses `@tailwindcss/postcss`; there is deliberately **no `@tailwindcss/vite` plugin**, because swapping the bundler plugin in a project that also runs `vite-ssg` + `VitePWA` buys nothing. The palette goes from space to ground (`space`, `sky-high`, `sky-mid`, `sky-low`, `air`, `ground`, `soil`) and `PageSection` turns each into a background/text pair (`tone`). Orange: `flare` on dark, `ember` for text on light. The font, Bricolage Grotesque, is served by the site itself (`@fontsource-variable`), with no request to Google. The `night-*` tokens are for dark surfaces; there is no dark mode.

### shadcn-vue
`ui.shadcn.com` is React-only. The library in use is **shadcn-vue** (`shadcn-vue.com`), the Vue port: same token names and CLI, components built on **reka-ui** instead of Radix. Config in `components.json`; generated components land in `src/components/ui/<name>/` and are **ours to edit** — that is the point of the tool.

- `npx shadcn-vue@latest add <name>` to pull a new primitive. The CLI resolves `@/*` from the **root `tsconfig.json`**, which is a solution file (`files: []`); the alias there exists only for the CLI, the build reads `tsconfig.app.json`.
- **Theme:** `main.css` holds the site palette in `@theme` (literal hex, the source of truth) and maps the shadcn tokens onto it in `:root` (`--foreground: var(--color-ink)`, `--border: var(--color-line)`, `--ring: var(--color-brand)`, …), which `@theme inline` then exposes as `--color-*`. Adding a shadcn component must never change the site's colors, and changing a colour in `@theme` must propagate to the components. The `.dark` block is mapped to the `night-*` palette and is currently never active.
- `init` injects a Google-Fonts `@import` for Geist and forces `font-sans` on `<body>`. Both were removed on purpose: the site serves its own font (`--font-ui`). **Re-check `main.css` after any future `init`/`apply`.**
- Site-specific variants (`brand`/`soft`/`night` + sizes `cta`/`pill` on Button; `meta`/`tech` on Badge) live in the components' `index.ts` `cva` blocks, not as class strings scattered through templates.
- **SSG rules.** Pure primitives (Button, Badge, Breadcrumb, Card) prerender fine. Anything with an overlay or floating layer (`Dialog`, `Popover`, `Tooltip`, `NavigationMenu`, `Carousel`, `Sheet`) must go behind a client-only pattern (a `mounted` ref flipped in `onMounted`) or `<ClientOnly>`. And **never** introduce module-level mutable state in a wrapper (toast queues, global dialog stores, `useColorMode`): vite-ssg prerenders routes concurrently in one process — that is the bug that forced `lang` to become a per-app-instance ref in `main.ts`.
- Use `as-child` when a Button/BreadcrumbLink wraps a `RouterLink`, so it stays a real `<a href>` for crawlers.

## Notes
- **Tracking and consent:** `composables/useTracking.ts` is the only module that measures anything: Google Analytics and Microsoft Clarity, loaded only after the visitor accepts (`components/ConsentBar.vue`) and only on the production host. Before an answer and after a refusal neither is contacted, so never put their tags in `index.html` or call them from elsewhere. The answer is kept in `localStorage` and can be changed from the footer. A new link needs no code; links of a piece of work sit inside an element with `data-work="<id>"`. The events are listed at the top of the module. In GA4, "Page changes based on browser history events" (Enhanced Measurement) must be off, or every page after the first is counted twice.
- Pinia is installed and registered but currently unused (no stores).
- PWA is enabled via `vite-plugin-pwa` (autoUpdate, offline caching of fonts/assets) — config in `vite.config.ts`.
- The `@` alias resolves to `src/`.
