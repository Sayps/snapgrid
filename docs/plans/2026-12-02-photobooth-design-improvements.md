# Photobooth Design Improvements Plan

## Goal
Apply universal web design principles to the photobooth page: typography, color, spacing, visual hierarchy, consistency.

## Constraints
- Inline JS only in photobooth.astro (no TypeScript)
- Keep Tailwind CSS utility classes
- Must work on mobile (base 1152x648, stretch canvas_items/expand)
- GL Compatibility renderer
- Godot AGENTS.md conventions apply

## Acceptance Criteria
1. **Typography**: Clear type hierarchy, readable line lengths, consistent font weights
2. **Color**: Purposeful color use (cyan = primary action, gray = secondary), no decorative color
3. **Spacing**: Consistent spacing system, whitespace to separate sections
4. **Visual Hierarchy**: Capture button is the clear primary action, camera is the focal point
5. **Consistency**: Buttons, inputs, and cards share the same design language

## Out of Scope
- New features (no new layout modes, filters, etc.)
- Backend changes
- Multiplayer changes

## Relevant Files
- `src/styles/global.css` - Design tokens and base styles
- `src/layouts/Layout.astro` - Header consistency
- `src/pages/photobooth.astro` - Main photobooth UI
