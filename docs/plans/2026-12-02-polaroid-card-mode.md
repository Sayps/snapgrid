# Plan: Polaroid Card Mode for SnapGrid

## Goal
Add a Polaroid-style instant photo card mode to the photobooth app, matching rollbooth.com/polaroid-booth features:
1. Polaroid card mode — individual photo cards with white border + frame, instead of horizontal strips
2. Card sizes — Classic / Wide / Mini options
3. Film looks — Color / B&W / Cool / Expired / Blue duo / Red duo / Original with grain/softness/glow effects
4. Patterned frames — Christmas bells, gingham, florals, etc.
5. Drag photo + zoom inside frame

## Constraints
- Inline JS only in photobooth.astro (no TypeScript)
- Brace balance must be maintained
- Hard refresh (Ctrl+Shift+R / Cmd+Shift+R) required after changes due to PWA caching
- Changes pushed to private GitHub repo Sayps/snapgrid
- Must work alongside existing strip mode (users can switch between strip and card modes)

## Acceptance Criteria
1. New "Card Mode" toggle or tab added alongside existing strip mode
2. Card sizes selector: Classic (square-ish), Wide, Mini
3. Film selector: Color, B&W, Cool, Expired, Blue duo, Red duo, Original — each applies canvas filter + grain
4. Frame selector: at least 3 patterned frames (e.g., Christmas bells, gingham, florals) + solid colors
5. Each card renders as individual Polaroid card with white card stock background, rounded corners, photo inset with frame border
6. Photo drag + zoom inside frame (canvas pan/zoom controls)
7. Download button downloads the card(s)
8. Build succeeds consistently (`npm run build`)
9. Braces balanced in photobooth.astro

## Out of Scope
- Gift video (envelope animation)
- User accounts / login
- Print service integration
- Upload existing photos (keep camera-only for now)

## Relevant Files
- `C:\Users\gabri\Documents\photobooth-astro\src\pages\photobooth.astro`: main page, add card mode rendering
- `C:\Users\gabri\Documents\photobooth-astro\src\styles\global.css`: card style CSS