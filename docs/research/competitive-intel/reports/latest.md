# Competitive Intelligence Report - 2026-12-06

## Executive Summary

SnapGrid currently has **22 layouts**, **43 filters**, **70 stickers**, and **54 blog posts**.

**High-priority gaps:** 1
**Medium-priority gaps:** 1
**Active threats:** 6

## Feature Gap Analysis by Competitor

### RollBooth

**Missing vs RollBooth (5):**
- multiplayer: Real-time synchronized photo booths for remote friends/couples
- videoExport: Export photo strips as MP4/WebM video for social media
- subscription: Premium tier with advanced features
- layouts (+6 more): layouts (+6 more)
- filters (+2 more): filters (+2 more)

**Winning vs RollBooth (9):**
- aiBackgroundRemoval: AI-powered background removal/replacement (SnapGrid has this)
- doodleMode: Drawing/annotation on photo strips
- photoShapes: Shape masks (circle, heart, polaroid, rounded)
- pwa: Progressive Web App with offline support
- offlineSupport: Full offline functionality via Service Worker
- accessibility: WCAG 2.1 AA compliance
- faceFilters: AR-style face filters (ears, glasses, makeup)
- customStickers: User upload custom sticker images
- stickersDragDrop: Drag, rotate, resize stickers on canvas

### BopBooth

**Winning vs BopBooth (8):**
- doodleMode: Drawing/annotation on photo strips
- poseChallenges: Guided pose suggestions with visual previews
- photoShapes: Shape masks (circle, heart, polaroid, rounded)
- pwa: Progressive Web App with offline support
- offlineSupport: Full offline functionality via Service Worker
- accessibility: WCAG 2.1 AA compliance
- faceFilters: AR-style face filters (ears, glasses, makeup)
- customStickers: User upload custom sticker images

### LensBooth

**Missing vs LensBooth (2):**
- multiplayer: Real-time synchronized photo booths for remote friends/couples
- videoExport: Export photo strips as MP4/WebM video for social media

**Winning vs LensBooth (13):**
- aiBackgroundRemoval: AI-powered background removal/replacement (SnapGrid has this)
- gifBoomerang: Animated GIF boomerang export
- doodleMode: Drawing/annotation on photo strips
- poseChallenges: Guided pose suggestions with visual previews
- dualCamera: Simultaneous front+back camera capture (BeReal style)
- photoShapes: Shape masks (circle, heart, polaroid, rounded)
- pwa: Progressive Web App with offline support
- offlineSupport: Full offline functionality via Service Worker
- accessibility: WCAG 2.1 AA compliance
- faceFilters: AR-style face filters (ears, glasses, makeup)
- customStickers: User upload custom sticker images
- stickersDragDrop: Drag, rotate, resize stickers on canvas
- apiAccess: Developer API for integrations

### Photobooth-Online

**Missing vs Photobooth-Online (2):**
- multiplayer: Real-time synchronized photo booths for remote friends/couples
- multiLanguage: UI translated to 10+ languages with hreflang SEO

**Winning vs Photobooth-Online (14):**
- aiBackgroundRemoval: AI-powered background removal/replacement (SnapGrid has this)
- gifBoomerang: Animated GIF boomerang export
- communityGallery: User-generated content wall with social features
- doodleMode: Drawing/annotation on photo strips
- poseChallenges: Guided pose suggestions with visual previews
- dualCamera: Simultaneous front+back camera capture (BeReal style)
- photoShapes: Shape masks (circle, heart, polaroid, rounded)
- pwa: Progressive Web App with offline support
- offlineSupport: Full offline functionality via Service Worker
- accessibility: WCAG 2.1 AA compliance
- faceFilters: AR-style face filters (ears, glasses, makeup)
- customStickers: User upload custom sticker images
- stickersDragDrop: Drag, rotate, resize stickers on canvas
- apiAccess: Developer API for integrations

### IdealPhoto

**Winning vs IdealPhoto (15):**
- aiBackgroundRemoval: AI-powered background removal/replacement (SnapGrid has this)
- gifBoomerang: Animated GIF boomerang export
- doodleMode: Drawing/annotation on photo strips
- poseChallenges: Guided pose suggestions with visual previews
- dualCamera: Simultaneous front+back camera capture (BeReal style)
- photoShapes: Shape masks (circle, heart, polaroid, rounded)
- watermark: Custom watermark/branding on exports
- instagramExports: Direct 9:16 and 1:1 export presets
- printFeature: Print-ready PDF/PNG with bleed/crop marks
- pwa: Progressive Web App with offline support
- offlineSupport: Full offline functionality via Service Worker
- accessibility: WCAG 2.1 AA compliance
- customStickers: User upload custom sticker images
- stickersDragDrop: Drag, rotate, resize stickers on canvas
- apiAccess: Developer API for integrations

## Top Opportunities (Features Competitors Have)

### multiplayer (Priority: high, 3 competitors)
> Real-time synchronized photo booths for remote friends/couples

### videoExport (Priority: medium, 2 competitors)
> Export photo strips as MP4/WebM video for social media

### subscription (Priority: low, 1 competitors)
> Premium tier with advanced features

### layouts (+6 more) (Priority: low, 1 competitors)
> layouts (+6 more)

### filters (+2 more) (Priority: low, 1 competitors)
> filters (+2 more)

### multiLanguage (Priority: low, 1 competitors)
> UI translated to 10+ languages with hreflang SEO

## Strategic Threats (Hard-to-Match Competitor Strengths)

### multiplayer/remote booth
- **Competitors:** rollbooth, lensbooth, photoboothOnline
- **Impact:** high
- **Effort to match:** high
- **Description:** Real-time synchronized multi-user photo booths are a major differentiator for long-distance use cases

### video export
- **Competitors:** rollbooth, lensbooth
- **Impact:** medium
- **Effort to match:** medium
- **Description:** Video export for social media (Reels/TikTok) is increasingly expected

### multi-language support
- **Competitors:** photoboothOnline
- **Impact:** medium
- **Effort to match:** medium
- **Description:** 12+ languages significantly expands addressable market

### 3D virtual world / avatars
- **Competitors:** lensbooth
- **Impact:** low
- **Effort to match:** very high
- **Description:** LensBooth World is a unique moat - 3D cities with photobooth kiosks

### build together / collaborative 3D
- **Competitors:** lensbooth
- **Impact:** low
- **Effort to match:** very high
- **Description:** Real-time collaborative 3D scene building with voice chat

### voice messages (cassette/letters)
- **Competitors:** lensbooth
- **Impact:** low
- **Effort to match:** medium
- **Description:** Audio-based keepsakes (cassette tapes, voice letters)

## Recommendations (Prioritized Roadmap)

### rec-1: Add Multiplayer/Remote Booth Support
- **Priority:** high | **Effort:** high | **Impact:** high
- Implement WebRTC-based synchronized photo capture for 2-4 users. This is the #1 feature gap vs RollBooth and LensBooth.
- **Tasks:**
  - [ ] Set up WebRTC signaling server
  - [ ] Implement room creation/join flow
  - [ ] Synchronize countdown across clients
  - [ ] Compose multi-user strip on each client
  - [ ] Add QR code invite sharing

### rec-2: Add Video Export (MP4/WebM)
- **Priority:** high | **Effort:** medium | **Impact:** high
- Export photo strips as animated videos for Reels/TikTok. Use MediaRecorder API or WASM ffmpeg.
- **Tasks:**
  - [ ] Design video timeline (strip -> animation)
  - [ ] Add music/background audio options
  - [ ] Implement WebM/MP4 export
  - [ ] Add Instagram Reels 9:16 preset
  - [ ] Add TikTok 9:16 preset

### rec-3: Implement Multi-Language Support (i18n)
- **Priority:** medium | **Effort:** medium | **Impact:** medium
- Add 10+ languages starting with Korean, Japanese, Spanish, French, Portuguese. Photobooth-Online has 12 languages.
- **Tasks:**
  - [ ] Set up i18n framework (astro-i18next or custom)
  - [ ] Extract all UI strings
  - [ ] Translate to priority languages
  - [ ] Add language switcher with flag icons
  - [ ] Implement hreflang SEO tags
  - [ ] Add RTL support for Arabic/Hebrew

### rec-4: Add Seasonal/Event Templates
- **Priority:** medium | **Effort:** low | **Impact:** medium
- RollBooth and BopBooth have strong seasonal templates (Christmas, Halloween, Birthday, Wedding, Graduation).
- **Tasks:**
  - [ ] Design 12+ seasonal frame packs
  - [ ] Add template selector in UI
  - [ ] Create seasonal landing pages for SEO
  - [ ] Add auto-suggest based on date

### rec-5: Enhance Community Gallery with Social Features
- **Priority:** medium | **Effort:** low | **Impact:** medium
- Add comments, likes, remix button, user profiles, and weekly featured strips like RollBooth.
- **Tasks:**
  - [ ] Add like/comment system (localStorage + optional backend)
  - [ ] Implement "Remix this strip" feature
  - [ ] Add user profile pages
  - [ ] Create weekly featured algorithm
  - [ ] Add Instagram/TikTok tag tracking

### rec-6: Add Pose Challenge / Guide System
- **Priority:** high | **Effort:** low | **Impact:** high
- SnapGrid already has pose challenges - enhance with visual guides, pose categories, and difficulty ratings.
- **Tasks:**
  - [ ] Add pose preview images
  - [ ] Categorize poses (solo, couple, group, funny, aesthetic)
  - [ ] Add "pose of the day" rotation
  - [ ] Create pose guide blog posts for SEO

### rec-7: Add Print Optimization Features
- **Priority:** medium | **Effort:** low | **Impact:** medium
- Enhance print feature with bleed margins, crop marks, print preview, and paper size templates.
- **Tasks:**
  - [ ] Add 2x6, 3.5x4.5, 4x6, 5x7 print presets
  - [ ] Show bleed/safe area overlay
  - [ ] Add crop marks option
  - [ ] Generate print-ready PDF at 300 DPI

### rec-8: Implement AI Theme Generation
- **Priority:** medium | **Effort:** medium | **Impact:** high
- Use generative AI to create custom frames/filters from text prompts. Unique differentiator.
- **Tasks:**
  - [ ] Integrate Stable Diffusion or similar via API
  - [ ] Build prompt interface in Frame tab
  - [ ] Add style presets (vintage, anime, cyberpunk, etc.)
  - [ ] Cache generated assets locally

### rec-9: Add Analytics Dashboard for Users
- **Priority:** low | **Effort:** medium | **Impact:** low
- Personal analytics: strips created, filters used, most popular layouts, export formats.
- **Tasks:**
  - [ ] Design privacy-first local analytics
  - [ ] Add dashboard page
  - [ ] Show fun stats and achievements
  - [ ] Add export data option

### rec-10: Accessibility Audit & WCAG 2.1 AA Compliance
- **Priority:** high | **Effort:** medium | **Impact:** high
- SnapGrid claims accessibility but needs full audit. RollBooth and others lack this - competitive advantage.
- **Tasks:**
  - [ ] Run axe-core audit on all pages
  - [ ] Fix color contrast issues
  - [ ] Add keyboard navigation for all features
  - [ ] Implement screen reader announcements
  - [ ] Add reduced motion preferences
  - [ ] Test with NVDA/VoiceOver

## SnapGrid Current Feature Inventory

| Feature | Status | Notes |
|---------|--------|-------|
| multiplayer | ❌ | Real-time synchronized photo booths for remote friends/couples |
| aiBackgroundRemoval | ✅ | AI-powered background removal/replacement (SnapGrid has this) |
| gifBoomerang | ✅ | Animated GIF boomerang export |
| videoExport | ❌ | Export photo strips as MP4/WebM video for social media |
| communityGallery | ✅ | User-generated content wall with social features |
| doodleMode | ✅ | Drawing/annotation on photo strips |
| poseChallenges | ✅ | Guided pose suggestions with visual previews |
| dualCamera | ✅ | Simultaneous front+back camera capture (BeReal style) |
| photoShapes | ✅ | Shape masks (circle, heart, polaroid, rounded) |
| watermark | ✅ | Custom watermark/branding on exports |
| instagramExports | ✅ | Direct 9:16 and 1:1 export presets |
| printFeature | ✅ | Print-ready PDF/PNG with bleed/crop marks |
| pwa | ✅ | Progressive Web App with offline support |
| offlineSupport | ✅ | Full offline functionality via Service Worker |
| multiLanguage | ❌ | UI translated to 10+ languages with hreflang SEO |
| accessibility | ✅ | WCAG 2.1 AA compliance |
| faceFilters | ✅ | AR-style face filters (ears, glasses, makeup) |
| customStickers | ✅ | User upload custom sticker images |
| stickersDragDrop | ✅ | Drag, rotate, resize stickers on canvas |
| subscription | ❌ | Premium tier with advanced features |
| apiAccess | ✅ | Developer API for integrations |
| whiteLabel | ❌ | White-label solution for businesses |
| analyticsDashboard | ❌ | User analytics and insights dashboard |
| layoutCount | 22 | Count |
| filterCount | 43 | Count |
| stickerCount | 70 | Count |
| blogPostCount | 54 | Count |