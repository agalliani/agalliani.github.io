# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio + blog for Andrea Galliani. Vue 3 + Vite 6 + TypeScript SPA that is **prerendered to static HTML with `vite-ssg`** and deployed on **Vercel** (despite the `agalliani.github.io` repo name, it is not served from GitHub Pages). The canonical production domain is `https://andreagalliani.com`.

Node `>=22` is required (`.node-version` pins `22.12.0`).

## Commands

```bash
npm run dev          # Vite dev server (SPA mode, no SSG)
npm run build        # type-check (vue-tsc) + vite-ssg prerender + postbuild sitemap/robots
npm run preview      # serve the built dist/ locally on :4173
npm run type-check   # vue-tsc --build only

npm run sync-blog    # pull blog posts from the sibling ../hab repo (see below)

npm run test:e2e     # build preview + run Cypress e2e headless
npm run test:e2e:dev # dev server + open Cypress e2e interactively
npm run test:unit    # Cypress component tests headless
npm run test:unit:dev# open Cypress component runner
```

Testing is **Cypress only** (e2e + component) — there is no Vitest/Jest. E2e specs live in `cypress/e2e/*.cy.ts`; component specs are expected at `src/**/__tests__/*.cy.ts`. To run a single e2e spec against an already-running preview server: `npx cypress run --e2e --spec cypress/e2e/example.cy.ts`.

## Architecture

### Prerendering (vite-ssg)
- `src/main.ts` exports `createApp` from `ViteSSG(...)` — **do not** call `createApp`/`mount` manually; vite-ssg owns router creation (memory history on server, web history in browser), unhead, and mounting.
- `src/router/index.ts` exports only the **route table** (`routes`), not a created router.
- `vite.config.ts` → `ssgOptions.includedRoutes` is an **explicit** list: `['/', '/blog', ...blogRoutes()]`. `blogRoutes()` reads `src/content/blog/*.json` at build time so every post gets prerendered. The catch-all 404 and the `/blog/:slug` template route are intentionally excluded.
- `dirStyle: 'nested'` emits `dist/<route>/index.html`, which Vercel serves via filesystem match before the SPA rewrite in `vercel.json`.

### Blog content pipeline
Blog posts originate in a **separate `hab` repo** (single source of truth for content; no submodule/monorepo). `scripts/sync-blog-content.js`:
- Reads `../hab/content/blog/<slug>/index.md` (path overridable via `HAB_REPO_PATH`).
- Renders markdown → HTML **at sync time** with `markdown-it` (`html: false`), rewrites relative image refs to `/images/blog/<slug>/...`, copies images into `public/images/blog/`.
- Post-processes the rendered `<img>` tags via `scripts/lib/post-images.js`: intrinsic `width`/`height` read off the copied file (CLS), `decoding="async"`, and `loading="lazy"` on every image but the first.
- Writes committable `src/content/blog/<slug>.json` (shape defined in `src/types/blog.ts`). An optional `updated:` frontmatter key records a revision date, used for `dateModified` and the sitemap's `<lastmod>`.

The generated JSON + images are **committed artifacts** and are what Vercel builds from — `sync-blog` **never runs on Vercel**, it is a manual local step. In the views (`BlogListView.vue`, `BlogPostView.vue`), posts are loaded via eager `import.meta.glob('../content/blog/*.json', { eager: true })` so they resolve synchronously (no client fetch), and `post.html` is injected with `v-html` (trusted first-party content). `src/content/blog/` may be empty in a fresh checkout — the pipeline handles that gracefully.

### i18n (two indexable language trees)
Italian is the default and lives at the bare paths; English is the same tree under `/en`. **The URL is the language state** — there is no stored preference, because a crawler has neither storage nor a toggle to click.

- `src/i18n/routing.ts` owns the URL layout (`localizePath`, `langFromPath`) and is shared by the router, the views and `vite.config.ts`, so prerendered paths can't drift from the route table.
- `src/router/index.ts` declares each page once (Italian) and **derives** the `/en` variant; `includedRoutes` prerenders both trees, so `dist/en/**` is real English HTML.
- `main.ts` creates **one `lang` ref per app instance** and syncs it in a `router.beforeEach`. It must not be a module-level ref: vite-ssg prerenders routes concurrently in one process, and a shared ref leaks a language across passes (this shipped Italian pages with English markup once already).
- `useI18n()` reads that ref via `inject` — so it, and everything built on it (`usePosts`, `useLatestPosts`, `usePost`), is a **composable that must be called from setup**. `lp('/blog')` localises internal links.
- Per-post translation: an optional `en` block in `src/content/blog/<slug>.json`, synced from `index.en.md` in the `hab` post directory. A post without one still resolves under `/en` but renders Italian, so it canonicalises to the Italian URL and claims no hreflang alternates (see `composables/useSeo.ts`).
- **Localized post slugs:** `en.slug` (optional, set via `slug:` frontmatter in `index.en.md`) gives a translated post its own English URL — e.g. IT `/blog/mandare-un-pezzo-di-me-in-stratosfera` → EN `/en/blog/send-a-piece-of-myself-to-the-stratosphere` — instead of the Italian slug reused under `/en`. This is deliberate: two pages sharing one slug and differing only by an `/en` prefix reads to Google as probable duplicate content, and it can fold the English page's title/snippet into the Italian one's. A real per-language slug makes the two documents unambiguous. Translations that predate this field fall back to the Italian slug (old behaviour) — see `LocalizedBlogPost.langPaths` in `composables/useBlogPosts.ts`, which is the single place that resolves "what's this post's URL in language X" for canonical/hreflang/sitemap/prerendering. Renaming an already-indexed post's slug needs a matching 301 in `vercel.json` `redirects`.

### SEO
- Every view sets meta via `useHead` from `@unhead/vue`; the app-level title template `%s | Andrea Galliani` lives in `App.vue`. Meta is baked into the static HTML so non-JS crawlers see it.
- `composables/useSeo.ts` produces the per-page canonical + reciprocal hreflang set (`it`, `en`, `x-default`), the language-aware `og:url`/`og:locale` (`seoOpenGraph`), the Open Graph/Twitter block (`seoSocial`) and the `article:*` block for posts (`seoArticle`). Every view must call `seoSocial` — without it `og:title`/`og:description` fall through to the static English block in `index.html`. `App.vue` owns `htmlAttrs.lang` and the `rel="alternate"` feed link.
- `composables/useStructuredData.ts` emits one schema.org `@graph` per page (`Person` + `WebSite` always, plus `BlogPosting` / `Blog` / `WebPage` / `ProfilePage` and a `BreadcrumbList`), serialized by `jsonLdScript()` into a `<script type="application/ld+json">`. The `BreadcrumbList` and the visible `BreadcrumbTrail.vue` are fed from the **same `trail` array** in each view — Google requires structured data to describe what the page actually shows, so keep them single-sourced.
- `scripts/generate-feed.js` writes `dist/rss.xml` + `dist/en/rss.xml` in `postbuild` (English feed lists only posts with an `en` block). It duplicates the URL layout like the sitemap script does.
- `scripts/generate-sitemap.js` runs in the `postbuild` step and writes `dist/sitemap.xml` + `dist/robots.txt`. `PAGES` in that script must be kept in sync with `src/router/index.ts`, and it **duplicates the `/en` prefix logic** from `src/i18n/routing.ts` (plain Node, can't import TS) — change both together. Each page is emitted once per language with `xhtml:link` alternates; blog URLs are added dynamically from the synced JSON, with `<lastmod>` from the post's `updated` (falling back to `date`) and `<image:image>` entries for the pictures the post embeds. Site URL is overridable via `SITE_URL` env (defaults to the production domain) so preview builds don't leak the wrong canonical host.
- `vercel.json` gives `sitemap.xml`/`robots.txt`/`rss.xml` correct content-type + caching and rewrites everything else to the SPA entry.

### Styling
Tailwind **v4**, configured in CSS: `src/assets/main.css` is the only source of theme tokens (there is no `tailwind.config.js` — it was a dead v3-style file and was removed). PostCSS uses `@tailwindcss/postcss`; there is deliberately **no `@tailwindcss/vite` plugin**, because swapping the bundler plugin in a project that also runs `vite-ssg` + `VitePWA` buys nothing. Design is a light, minimal Apple-ish palette (white bg, `--color-ink` text, `--color-brand` blue accent); the `night-*` tokens are for the one dark section (BlogSection) and the consent bar, not a dark mode — the site has no `.dark` toggle.

### shadcn-vue
`ui.shadcn.com` is React-only. The library in use is **shadcn-vue** (`shadcn-vue.com`), the Vue port: same token names and CLI, components built on **reka-ui** instead of Radix. Config in `components.json`; generated components land in `src/components/ui/<name>/` and are **ours to edit** — that is the point of the tool.

- `npx shadcn-vue@latest add <name>` to pull a new primitive. The CLI resolves `@/*` from the **root `tsconfig.json`**, which is a solution file (`files: []`); the alias there exists only for the CLI, the build reads `tsconfig.app.json`.
- **Theme:** `main.css` holds the site palette in `@theme` (literal hex, the source of truth) and maps the shadcn tokens onto it in `:root` (`--foreground: var(--color-ink)`, `--border: var(--color-line)`, `--ring: var(--color-brand)`, …), which `@theme inline` then exposes as `--color-*`. Adding a shadcn component must never change the site's colors, and changing a colour in `@theme` must propagate to the components. The `.dark` block is mapped to the `night-*` palette and is currently never active.
- `init` injects a Google-Fonts `@import` for Geist and forces `font-sans` on `<body>`. Both were removed on purpose: the site uses the system stack (`--font-ui`) and does not want a render-blocking font request. **Re-check `main.css` after any future `init`/`apply`.**
- Site-specific variants (`brand`/`soft`/`night` + sizes `cta`/`pill` on Button; `meta`/`tech` on Badge) live in the components' `index.ts` `cva` blocks, not as class strings scattered through templates.
- **SSG rules.** Pure primitives (Button, Badge, Breadcrumb, Card) prerender fine. Anything with an overlay or floating layer (`Dialog`, `Popover`, `Tooltip`, `NavigationMenu`, `Carousel`, `Sheet`) must go behind the client-only pattern used in `ConsentBanner.vue` (a `mounted` ref flipped in `onMounted`) or `<ClientOnly>`. And **never** introduce module-level mutable state in a wrapper (toast queues, global dialog stores, `useColorMode`): vite-ssg prerenders routes concurrently in one process — that is the bug that forced `lang` to become a per-app-instance ref in `main.ts`.
- Use `as-child` when a Button/BreadcrumbLink wraps a `RouterLink`, so it stays a real `<a href>` for crawlers.

### Home page
`src/views/HomeView.vue` is a single-page composition of section components (`Hero`, `Projects`, `Publications`, `Skills`, `Footer`, `Navbar`) with in-page anchor navigation (`#hero`, `#projects`, etc.).

## Notes
- Pinia is installed and registered but currently unused (no stores).
- PWA is enabled via `vite-plugin-pwa` (autoUpdate, offline caching of fonts/assets) — config in `vite.config.ts`.
- The `@` alias resolves to `src/`.
