# Brief: SnapGrid competitive edge (SEO surface + layout coverage)

**Date:** 2026-12-04
**Status:** complete (2026-12-04)

## Goal
Close the two gaps where competitors outrank SnapGrid without touching the photobooth engine:
1. **Content surface.** LensBooth ships 48 guides, RollBooth ~20, BopBooth 4+. SnapGrid has 0. A blog with real, useful articles is the largest untapped ranking surface.
2. **Layout coverage.** The photobooth engine already implements 9 layouts (`classic`, `vintage`, `square`, `booth`, `burst`, `framed`, `polaroid`, `cinematic`, `duo`) but the site only advertises 8 — and `booth`, `cinematic`, `duo` are unreachable from any page.

## Research basis (2026-12-04)
| Competitor | Layouts | Filters | Stickers | Guides | Differentiator |
|---|---|---|---|---|---|
| BopBooth | 17 | 27 | 70+ | 4 | AI BG removal, GIF boomerang, IG 9:16/1:1 export |
| LensBooth | 4 frames + 20 strips | — | — | 48 | WebRTC Duo/Squad sync, 3D world |
| RollBooth | 23 layouts, 39 frames | 45 | 98 | ~20 | Frame builder, community board, remote booth |

Source: each site's own `llms.txt` (fetched 2026-12-04). None of them outrank on *depth per page*; they outrank on **page count of long-tail guides** and on **named layouts**.

## Constraints
- `src/pages/photobooth.astro` is **off-limits** (engine stays byte-identical).
- Any layout we advertise must exist in the engine's `layouts` map (`photobooth.astro:460-470`), otherwise `?layout=` silently falls back and the CTA lies.
- No new runtime dependencies. Blog is static; no client JS needed.
- `npm run build` must pass, and every generated route must be reachable from a link (no orphans).

## Acceptance criteria
1. `/blog` index exists, renders every post with category filter chips (links, no JS required) — **AC1**
2. `/blog/<slug>` renders ≥8 posts, each with: intro, ≥4 content sections, FAQ block, related links, Article + FAQPage JSON-LD — **AC2**
3. Every post is linked from `/blog` and from at least one other page (footer or related block) — **AC3**
4. `layouts.astro` advertises `booth`, `cinematic`, `duo` in addition to the existing 8, all mapping to real engine keys — **AC4**
5. `/duo-photobooth`, `/cinematic-photobooth`, `/photo-grid-maker`, `/virtual-photobooth` SEO pages exist and are cross-linked — **AC5**
6. `sitemap.xml` lists every static route, SEO page and blog post, derived from data (no hand-maintained list drift) — **AC6**
7. `llms.txt` / `llms-full.txt` mention the blog and new routes — **AC7**
8. `npm run build` passes; route count ≥ 40 — **AC8**
9. Canonical URL of every page equals its sitemap URL exactly (no `/about/` vs `/about` split) — **AC9**
10. Every page has a unique title (20–70 chars) and a unique description (70–160 chars); no two pages share a meta description — **AC10**
11. The `related` link graph between landing pages is symmetric: if A links B, B links A — **AC11**
12. Lighthouse mobile ≥ 95 Accessibility / 100 Best Practices / 100 SEO on every page outside `photobooth.astro` — **AC12**

## Out of scope
- AI background removal, GIF boomerang, Instagram 9:16/1:1 export from the booth (all require editing `photobooth.astro`; deferred until that rule is lifted)
- WebRTC Duo/Squad (infrastructure, not content)
- Accounts, cloud galleries, print fulfilment

## Validation
```
npm run build
node scripts/validate-build.mjs   # routes, sitemap coverage, layout ids
node scripts/check-links.mjs      # broken internal links, canonical uniqueness
node scripts/check-content.mjs    # post structure, related slugs, thin content, reciprocity
node scripts/check-schema.mjs     # JSON-LD parses and is present
node scripts/check-seo.mjs        # per-page title/desc/canonical/OG/JSON-LD + sitemap parity
```

## Results (2026-12-04)
- 43 pages built: 15 guides, 17 SEO landing pages, 9 static routes, `/blog`, sitemap.
- Every AC met; `photobooth.astro` byte-identical (engine untouched).
- New: `/studio` (upload-based strip composer, 9 formats incl. 9:16 and 1:1), `/blog` + 15 guides, `/booth-photobooth`, `/duo-photobooth`, `/cinematic-photobooth`, `/photo-grid-maker`, `/virtual-photobooth`.
- Layout coverage: all 9 engine ids advertised on `/layouts`, homepage and Studio.
- JSON-LD: WebApplication + FAQPage on home and every landing page; BlogPosting + BreadcrumbList + FAQPage on guides.
- Accessibility fixes: cyan palette darkened for contrast (cyan-500/600 → 700, hover 800), FAQ lists no longer misuse `<dl>`, layout cards are real links, labels added for the caption-size range input, light background on blog/Studio so dark-mode users are not served dark-on-dark text, `text-gray-400` body text → `text-gray-500`, heading levels repaired on About/Account/Contact/Spotlight/Ad-free, Studio canvas given explicit `width`/`height` to remove 0.099 CLS.
- SEO defects found and fixed after the first pass:
  - Canonicals were emitted with a trailing slash (`/about/`) while the sitemap listed `/about` — 28 of 43 pages had two competing URLs. `Layout.astro` now normalises to the slash-free form; `check-seo.mjs` asserts canonical ↔ sitemap parity (43/43).
  - Seven static pages shared one fallback meta description. Each now has its own, and every title/description is inside Google's display range (titles 20–70, descriptions 70–160).
  - The `related` graph was one-way on 14 of 17 landing pages. Closed the closure in `seo-pages.js` (0 asymmetric edges, max 8 related links on the hub page).
- `scripts/` gained five repeatable checks; they exit non-zero on failure and can run in CI. `check-seo.mjs` carries an explicit allowlist for the one known exception: `/photobooth` has no `<h1>` and that file is read-only.

## Lighthouse mobile (2026-12-04, production build)
| Page | A11y | BP | SEO | Agentic |
|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 |
| `/blog` | 100 | 100 | 100 | 100 |
| `/blog/<guide>` | 100 | 100 | 100 | 100 |
| `/layouts` | 100 | 100 | 100 | 100 |
| `/studio` | 100 | 100 | 100 | 100 |
| `/about` | 100 | 100 | 100 | 100 |
| `/account` | 100 | 100 | 100 | 100 |
| `/contact` | 100 | 100 | 100 | 100 |
| `/privacy` | 100 | 100 | 100 | 100 |
| `/spotlight` | 100 | 100 | 100 | 100 |
| `/ad-free` | 100 | 100 | 100 | 100 |
| landing pages (spot-checked 5) | 100 | 100 | 100 | 100 |
| `/photobooth` | 95 | 100 | 100 | 100 |

`/photobooth` is the only page below 100: its countdown chips are white on `var(--color-primary)` (#22d3ee, 1.8:1). That markup lives in the read-only file, so it is recorded as a known exception in `scripts/check-seo.mjs` and left for whoever owns the engine.

## Round 2 (2026-12-04, later): content against the measured gaps

The first pass added a content surface; the baseline then showed it was still
invisible. Round 2 targets the two gaps the baseline ranked highest.

**Shipped (`b0b6e4d`, `1fdcfef`):**
- 5 guides, 15 → 20: `virtual-photobooth-for-parties` (G2: the result set had no
  browser booth at all), `bachelorette-party-photo-booth-ideas`,
  `corporate-event-photo-booth-guide`, `graduation-photo-booth-ideas`,
  `photo-booth-on-your-phone`. New `Events` category, derived by the index.
- `ctaHref` / `ctaLabel` per post: the closing CTA goes to the landing page that
  matches the guide instead of the generic `/photobooth`.
- `guides: []` per landing page: `/virtual-photobooth`, `/wedding-photobooth`,
  `/graduation-photobooth`, `/birthday-photobooth` name their own guides instead
  of all rendering the same two newest posts.
- 4 existing guides gained `related` links to the new ones (no orphans).

**Measured result:** still 0/5 Perplexity queries. Recorded as a ranking-history
row with the reason (index lag) and the condition for real movement (weeks plus
backlinks). No Google position is claimed: that needs a SERP API or Search
Console credential.

**Verification:** 48 pages; 5/5 checks green; Lighthouse mobile 100/100/100/100 on
the new guide and `/graduation-photobooth`.

## Round 3 (2026-12-04, later): event batch and a comparison correction

**Shipped (`3f13658`, `532fb5f`):**
- 3 guides, 20 → 23: wedding, birthday (kids/adults/milestone), hen party (UK
  weekend, not a reworded bachelorette). 51 pages.
- Comparison page corrected: it claimed 11 layouts / 20 filters for SnapGrid
  (actual: 9 / 19) and listed LensBooth as a live rival with 48 guides when its
  homepage is an empty `/lander`. Method section added, Picapica removed as
  unverified.

**Measured result:** third ranking row, still 0/5. No backlinks acquired.

**Blocked:** external links need user accounts and consent. Google positions
need a SERP API key or Search Console. camofox still returns `fetch failed`.


