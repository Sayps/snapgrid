# Brief — Premium photobooth upgrade (2026-12-03)

## Goal
Make SnapGrid feel like the best free online photobooth: close the feature gaps found by crawling rollbooth.com, photobooth-io.com and the rollbooth competitor roundup, and give the landing page the same quality as the booth itself.

Project: `C:\Users\gabri\Documents\photobooth-astro` (Astro + Tailwind, inline JS only in `photobooth.astro`).

## Constraints
- All booth logic stays in the single `<script is:inline>` in `src/pages/photobooth.astro` — plain JS only, no TypeScript, no imports in that script.
- Keep existing strip mode, Polaroid card mode, accounts, PNG/PDF export and PWA working.
- Local-only privacy (no uploads to a server). File uploads are read locally via FileReader.
- Brace balance and `node --check` must pass for the extracted inline script.
- `npm run build` must pass (9 pages).
- Dark-mode tokens (`--color-*`) must keep working.

## Round 1 — booth feature parity (photobooth.astro)

1. **Upload photos**: add an "Upload" button + hidden `<input type="file" accept="image/*" multiple>` in the camera screen. Uploaded images are scaled/cropped into the same 3:4 capture frame, then fed through the existing preview → keep → next-shot flow. Multiple files fill multiple shots. Respect `layouts[state.layout].shots`.
2. **Filter depth**: extend `filters` with at least 8 distinctive looks: Golden Hour, Film, VHS, Y2K Chrome, Thermal, Night Vision, Glitch, CCTV. They must render in the live preview chips AND in exported strips/cards (the export path uses `ctx.filter`, so keep CSS-filter-compatible strings).
3. **Patterned frames**: extend `framePatterns` with at least 4 new canvas patterns — hearts, daisies, leopard, cherries — plus plain card colors cream/blush/sky in the card color options. Draw functions must be self-contained (`ctx` only) and tile safely.
4. **Caption tool**: add a caption input + font selector (at least 3 fonts already loaded: Inter, Patrick Hand, monospace) + color swatches in the results edit controls. Caption renders at the bottom of the strip and on the bottom strip of Polaroid cards; included in PNG/PDF/card exports.
5. **Share + story export**: add a Share button that uses `navigator.share({ files: [pngFile] })` when supported and falls back to download; add a "Story 1080×1920" export that composes the finished strip (or the card row) onto a 9:16 canvas with a tasteful gradient background and the SnapGrid wordmark.
6. **Mirror toggle**: a button in the camera screen that toggles `state.mirror`; preview uses `scaleX(-1)`, capture mirrors the same way (existing front-camera behaviour becomes a user toggle, default on for `facingMode: 'user'`).
7. **Countdown choice**: a small 3s / 5s selector persisted in state; `showCountdown()` uses it.
8. **Per-photo retake**: under the results panel add "Retake 1 / 2 / 3 / 4" buttons; clicking one hides results, removes that photo, sets `currentShot` to that index, and returns to the camera.
9. `node --check` on the extracted inline script, brace balance, and `npm run build` all pass.

## Round 2 — landing + layouts pages

10. **Landing page redesign** (`src/pages/index.astro`): premium hero (headline, subcopy, primary CTA to `/photobooth`, secondary to `/layouts`) with three CSS-rendered sample strips (no external images), trust row (Free · No signup · Photos never leave your device · Works on phone), feature grid (6 items), 3-step how-it-works, layout preview gallery using the real layout ids, FAQ (6+ questions including upload/privacy/printing), footer.
11. **Layouts page** (`src/pages/layouts.astro`): replace emoji cards with CSS mini-strip previews that visually differ per layout (strip / grid / polaroid / horizontal / cinematic etc.), keep links to `/photobooth?layout=<id>`, responsive.
12. **SEO/social**: per-page meta description support in `Layout.astro` (optional prop), OG/Twitter tags, canonical, JSON-LD `WebApplication` on the landing page. Do not break dark mode.
13. `npm run build` passes; landing/layouts render without console errors.

## Acceptance criteria (both rounds)
- A1 Upload flow works end to end (multiple files → preview → keep → results).
- A2 New filters and patterns appear and are present in exported PNG.
- A3 Caption and story export produce visible output in downloads.
- A4 Mirror + countdown selector + retake buttons work.
- A5 Landing and layouts pages render the redesigned UI at 360px, 768px and 1280px.
- A6 Build + syntax checks pass; existing strip and card modes unaffected.
- A7 Deployed preview returns HTTP 200 at `/photobooth` and `/`.

## Out of scope
- Backend, QR sharing, real remote/couple booths, gift video renderer, meme booth, accounts changes.
- New npm dependencies (canvas-only drawing; no QR/GIF libraries).

## Validation
- `npm run build` (must show 9 pages)
- Extract inline script → `node --check` (or equivalent)
- Brace count balance
- Manual DOM smoke: node script that loads built HTML? (builder best-effort; reviewer runs build)
