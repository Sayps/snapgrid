# Brief — SEO landing page engine + structured data (2026-12-03)

## Goal
Make SnapGrid outrank competitor photobooth sites on long-tail queries by shipping a programmatic keyword landing-page engine, full technical SEO (canonical, OG/Twitter, sitemap, robots, JSON-LD), and internal linking into the booth.

## Constraints
- Project root: `C:\Users\gabri\Documents\photobooth-astro`.
- Astro 7 + Tailwind v4. No React. Plain `.astro` pages.
- **Inline `<script is:inline>` in photobooth.astro must stay plain JS** (no TypeScript) — do not touch that script.
- Do not break existing pages or the booth flow (`/photobooth` inline script must keep parsing).
- Keep `package.json` UTF-8 **without BOM**.
- `npm run build` must pass (currently 9 pages).
- Site has no custom production domain yet. Add a configurable `site` in `astro.config.mjs` with a placeholder default and a comment saying to replace with the real domain. Canonicals must derive from it.

## Acceptance criteria
1. `src/data/seo-pages.js` (or `.ts`) exports an array of **12 landing page objects** with unique: `slug`, `title` (≤60 chars, keyword-first), `description` (≤160 chars), `h1`, `intro` (2–3 sentences), `features` (4 items {title, body}), `steps` (3 items), `faqs` (5 items {q, a}), `cta` text, `related` (2 slugs), `layout` (a valid layout id to prefill the booth).
   Slugs: `free-photobooth`, `online-photobooth`, `photo-strip-maker`, `polaroid-photobooth`, `4-cut-photobooth`, `korean-photobooth`, `wedding-photobooth`, `birthday-photobooth`, `graduation-photobooth`, `halloween-photobooth`, `christmas-photobooth`, `y2k-photobooth`.
   Copy must be genuinely different per page (no lorem, no duplicated paragraphs).
2. `src/pages/[seoSlug].astro` uses `getStaticPaths()` from that data and renders each landing page: hero (h1 + intro + primary CTA to `/photobooth?layout=<id>`), features grid, 3-step how-to, FAQ accordion (native `<details>`), internal link block to 2 related landing pages + `/photobooth`.
3. `Layout.astro` accepts optional props: `description`, `canonical`, `image`, `noindex`, `type` (default website). It emits: per-page `<meta name="description">`, `<link rel="canonical">` built from `Astro.site + pathname`, OG (`og:title/description/image/url/type/site_name`), Twitter (`summary_large_image`), and keeps existing defaults when props are missing.
4. Every landing page emits **two JSON-LD blocks**: `FAQPage` (from its faqs) and `WebApplication` (name SnapGrid, applicationCategory PhotoApplication, offers price 0, operatingSystem "Any"). Home page emits `WebSite` + `Organization` JSON-LD in `index.astro`.
5. `src/pages/sitemap.xml.ts` generates a valid sitemap listing every static route (home, photobooth, layouts, account, about, privacy, spotlight, ad-free, contact) plus all 12 landing pages, using `Astro.site`. If `@astrojs/sitemap` is installed instead, that is acceptable — but sitemap must include landing pages.
6. `public/robots.txt` allows all crawlers and points to `/sitemap.xml`.
7. `astro.config.mjs` sets `site` (placeholder `https://snapgrid.example` with TODO comment) and keeps existing `server`/`preview`/PWA config untouched.
8. Home page (`src/pages/index.astro`) gets an "Explore photobooth styles" section linking to all 12 landing pages (compact chip/grid, above or below existing sections) and its own title/description updated to keyword-led copy.
9. `npm run build` passes and produces 9 + 12 = 21 (or more) static pages. Landing pages are present in `dist/` with their exact slugs.
10. No TypeScript inside `photobooth.astro` inline script; `node --check` on extracted inline script still passes (do not modify it).

## Uncommitted work guard
`src/pages/photobooth.astro` has 761 uncommitted insertions from a prior in-progress upgrade. **Do not edit `photobooth.astro` at all.** Only change `Layout.astro`, `index.astro`, `astro.config.mjs`, `public/robots.txt`, new files under `src/data/`, `src/pages/`, and `src/pages/sitemap.xml.ts`. Do not revert or reformat existing uncommitted work.

## Out of scope
- New booth layouts (2/3/6-cut) — separate build.
- Occasion frame artwork inside the booth.
- i18n, blog, GIF export, gift video.
- Installing heavy SEO dependencies if a 40-line endpoint can do the job.
- Changing the visual design of existing pages.

## Validation command
```
cd C:\Users\gabri\Documents\photobooth-astro
npm run build
# expect: 21+ pages built, dist/free-photobooth/index.html exists, dist/sitemap.xml exists
```
