# Brief — Layout parity: 2-cut, 3-cut, 6-cut, single (2026-12-03)

## Goal
Match competitor layout coverage so long-tail queries ("2 cut photobooth", "3 photo strip", "6 photo booth strip", "single polaroid") have a real destination, and give the booth more output formats.

## Constraints
- Project root `C:\Users\gabri\Documents\photobooth-astro`.
- All booth logic stays in the single `<script is:inline>` in `src/pages/photobooth.astro` — plain JS only. No TypeScript, no imports in that script.
- Keep existing 4-shot layouts, Polaroid card mode, upload flow, accounts, PNG/PDF export, caption, retake, mirror, countdown working.
- Keep brace balance; run `node --check` on the extracted inline script.
- `npm run build` must pass.
- Do not touch `docs/`, `src/pages/index.astro`, `src/pages/layouts.astro` (another brief owns them) unless adding layout cards is required — if required, add only the new layout objects/links, no redesign.

## Acceptance criteria
1. Add five layouts to the `layouts` config, each with sensible `name`, `shots`, `aspect`, `grid`:
   - `strip2` — 2 shots, vertical 1×2, aspect `3/4`
   - `strip3` — 3 shots, vertical 1×3, aspect `3/4`
   - `strip6` — 6 shots, vertical 1×6, aspect `3/4`
   - `single` — 1 shot, 1×1, aspect `3/4`
   - `grid6` — 6 shots, 2×3, aspect `3/4`
2. `composeStripCanvas()` renders all new layouts correctly: canvas height scales so a 6-shot vertical strip is not absurdly tall per cell and a 2-shot strip is not a single giant cell. Implement height as a function of grid rows (e.g. `rows * cellBaseHeight` within min/max), preserving existing 4-shot heights exactly.
3. The camera flow respects `layouts[state.layout].shots` for the new layouts (capture/upload stops at the right count, progress shows e.g. "2/3", retake buttons render for the correct count).
4. The in-booth layout selector shows the new layouts and selecting one updates `state.totalShots` + progress immediately.
5. `src/pages/layouts.astro` shows cards for the new layouts that link to `/photobooth?layout=<id>` (additive only).
6. Result preview (`renderResultsStrip`) and downloads (PNG, PDF, share, story) work for all five new layouts; no white/blank cells when exactly the right number of photos is present.

## Out of scope
- New filters/frames/patterns.
- Landing page copy changes (SEO brief owns those).
- GIF/video export.
- Redesigning the layout card visuals.

## Validation
```
cd C:\Users\gabri\Documents\photobooth-astro
npm run build                      # must pass, page count unchanged or greater
# extract inline script -> node --check
# brace balance check
```
Manual evidence: screenshot or DOM check that `renderLayoutOptions()` produces 14 buttons (9 existing + 5 new) and that selecting `strip6` sets the shot counter to 6.
