# Camera Border Designs Plan

## Goal
Implement multiple camera border styles so users can choose their preferred aesthetic.

## Styles to Implement
1. **Neon Cyberpunk** - Glowing cyan/magenta borders, scanlines, dark aesthetic
2. **Vintage Film** - Film strip borders with sprocket holes, sepia tones, scratches
3. **Korean Booth** - Pastel decorative borders (Clean White, Blush Hearts, Butter Doodles, Sky Sparkle, Midnight Stars)
4. **Polaroid** - Classic instant photo: thick white bottom border, rounded corners, drop shadow
5. **Glassmorphism** - Frosted glass effect, backdrop blur, subtle borders

## UI
- Camera Style selector in controls panel (section below Frame Color)
- Each style applied to `#camera-container`
- Persist selection in `state.cameraStyle`

## Files
- `src/styles/global.css` - CSS classes for each style
- `src/pages/photobooth.astro` - UI selector + JS logic
