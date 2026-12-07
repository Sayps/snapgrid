/**
 * Competitive Intelligence System for SnapGrid
 * 
 * Automates continuous monitoring of competitor websites to extract:
 * - Feature gaps and opportunities
 * - Design patterns and UI/UX innovations
 * - Content strategies and SEO keywords
 * - Layout/template innovations
 * - Technical implementations
 * 
 * Runs via cron jobs and feeds findings into the development pipeline
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'docs/research/competitive-intel');
const SNAPSHOT_DIR = path.join(DATA_DIR, 'snapshots');
const REPORTS_DIR = path.join(DATA_DIR, 'reports');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(SNAPSHOT_DIR, { recursive: true });
fs.mkdirSync(REPORTS_DIR, { recursive: true });

const COMPETITORS = {
  rollbooth: {
    name: 'RollBooth',
    baseUrl: 'https://rollbooth.com',
    paths: [
      '/',
      '/layout',
      '/filter-cam',
      '/polaroid-booth',
      '/layout?tab=strips',
      '/layout?tab=memes',
      '/layout?tab=frames',
      '/community-board',
      '/blog',
      '/photobooth-online',
      '/gen-z-photobooth',
      '/vintage-photobooth',
      '/photostrip-maker',
      '/grid-maker',
      '/build-frame',
      '/flames-ticket',
      '/about',
    ],
    features: {
      multiplayer: true,
      aiBackgroundRemoval: false,
      gifBoomerang: true,
      videoExport: true,
      communityGallery: true,
      doodleMode: false,
      poseChallenges: true,
      dualCamera: true,
      photoShapes: false,
      watermark: true,
      instagramExports: true,
      printFeature: true,
      pwa: false,
      offlineSupport: false,
      multiLanguage: false,
      accessibility: false,
      faceFilters: false,
      customStickers: false,
      stickersDragDrop: false,
      subscription: true,
      apiAccess: true,
      whiteLabel: false,
      analyticsDashboard: false,
      seasonalTemplates: true,
      memeBooth: true,
      framesBooth: true,
      filterBooth: true,
      instantBooth: true,
      customFrameBuilder: true,
      giftVideo: true,
    },
    layoutCount: 28,
    filterCount: 45,
    stickerCount: 70,
    blogPostCount: 50,
  },
  bopbooth: {
    name: 'BopBooth',
    baseUrl: 'https://bopbooth.com',
    paths: [
      '/',
      '/app.html',
      '/customize.html',
      '/korean-4-cut.html',
      '/polaroid-maker.html',
      '/photo-dump-grid.html',
      '/aesthetic-photo-filters.html',
      '/features.html',
      '/about.html',
      '/contact.html',
      '/privacy.html',
      '/terms.html',
      '/blog',
    ],
    features: {
      multiplayer: false,
      aiBackgroundRemoval: true,
      gifBoomerang: true,
      videoExport: false,
      communityGallery: true,
      doodleMode: false,
      poseChallenges: false,
      dualCamera: true,
      photoShapes: false,
      watermark: true,
      instagramExports: true,
      printFeature: true,
      pwa: false,
      offlineSupport: false,
      multiLanguage: false,
      accessibility: false,
      faceFilters: false,
      customStickers: false,
      stickersDragDrop: true,
      subscription: false,
      apiAccess: true,
      whiteLabel: false,
      analyticsDashboard: false,
      seasonalTemplates: true,
      aspectRatioSelect: true,
      flashControl: true,
      dateStamp: true,
      shareModal: true,
      retakePhotos: true,
    },
    layoutCount: 21,
    filterCount: 26,
    stickerCount: 70,
    blogPostCount: 25,
  },
  lensbooth: {
    name: 'LensBooth',
    baseUrl: 'https://lensbooth.app',
    paths: [
      '/',
      '/booth',
      '/studio',
      '/studio/world',
      '/studio/build-together',
      '/studio/cassette',
      '/studio/letters',
      '/studio/radio',
      '/strips',
      '/blog',
      '/blog/photo-strip-sizes-and-dimensions',
      '/blog/why-we-built-shared-booth',
      '/blog/photo-booth-pose-ideas',
      '/blog/virtual-date-ideas',
      '/blog/how-to-host-a-virtual-photo-booth-party',
      '/blog/how-to-create-photo-strips-online',
      '/blog/what-is-a-virtual-photo-booth',
      '/blog/photo-booth-filters-explained',
      '/blog/10-creative-photo-strip-ideas',
      '/blog/how-to-print-photo-strips-at-home',
      '/about',
      '/contact',
      '/privacy',
      '/terms',
    ],
    features: {
      multiplayer: true,
      aiBackgroundRemoval: false,
      gifBoomerang: false,
      videoExport: true,
      communityGallery: true,
      doodleMode: false,
      poseChallenges: false,
      dualCamera: false,
      photoShapes: false,
      watermark: true,
      instagramExports: true,
      printFeature: true,
      pwa: false,
      offlineSupport: false,
      multiLanguage: false,
      accessibility: false,
      faceFilters: false,
      customStickers: false,
      stickersDragDrop: false,
      subscription: false,
      apiAccess: false,
      whiteLabel: false,
      analyticsDashboard: false,
      seasonalTemplates: true,
      threeDWorld: true,
      buildTogether: true,
      cassetteVoice: true,
      lettersVoice: true,
      radioVoice: true,
      avatarCreation: true,
      poseIdeasLDR: true,
      soloDuoSquadBooths: true,
      sixLetterCodes: true,
      webRTC: true,
    },
    layoutCount: 30,
    filterCount: 10,
    stickerCount: 20,
    blogPostCount: 30,
  },
  photoboothOnline: {
    name: 'Photobooth-Online',
    baseUrl: 'https://www.photobooth-online.com',
    paths: [
      '/',
      '/capture',
      '/templates',
      '/christmas-photo-booth',
      '/cute-photo-booth',
      '/life4cutsusa-online',
      '/graduation-photo-booth',
      '/barbie-photo-booth',
      '/instagram-story-photo-strips',
      '/birthday-photo-booth',
      '/film-strip-maker',
      '/black-and-white-photo-booth',
      '/wedding-photo-booth',
      '/y2k-photo-booth',
      '/polaroid-maker',
      '/photo-booth-iphone',
      '/halloween-photo-booth',
      '/long-distance-photo-booth',
      '/blog',
      '/about',
      '/contact',
      '/privacy',
      '/terms',
      '/picapica-alternative',
    ],
    features: {
      multiplayer: true,
      aiBackgroundRemoval: false,
      gifBoomerang: true,
      videoExport: false,
      communityGallery: false,
      doodleMode: false,
      poseChallenges: false,
      dualCamera: false,
      photoShapes: false,
      watermark: true,
      instagramExports: true,
      printFeature: true,
      pwa: false,
      offlineSupport: false,
      multiLanguage: true,
      accessibility: false,
      faceFilters: false,
      customStickers: false,
      stickersDragDrop: false,
      subscription: false,
      apiAccess: false,
      whiteLabel: false,
      analyticsDashboard: false,
      seasonalTemplates: true,
      gifMode: true,
      instantTimer: true,
      threeSecondTimer: true,
      uploadPhotos: true,
      shootTogether: true,
      sixLetterCodes: true,
      webRTC: true,
      templateCategories: 14,
      templateCount: 136,
      languages: ['en', 'zh', 'zh-TW', 'jp', 'ko', 'th', 'vi', 'id', 'ms', 'fil', 'hi-IN', 'fr', 'de'],
    },
    layoutCount: 15,
    filterCount: 20,
    stickerCount: 50,
    blogPostCount: 40,
    languages: ['en', 'zh', 'zh-TW', 'jp', 'ko', 'th', 'vi', 'id', 'ms', 'fil', 'hi-IN', 'fr', 'de'],
  },
  idealphoto: {
    name: 'IdealPhoto',
    baseUrl: 'https://idealphoto.net',
    paths: [
      '/',
      '/online-photobooth',
      '/blog',
      '/blog/best-online-photobooth-2026',
    ],
    features: {
      multiplayer: false,
      aiBackgroundRemoval: false,
      gifBoomerang: false,
      videoExport: false,
      communityGallery: true,
      doodleMode: false,
      poseChallenges: false,
      dualCamera: false,
      photoShapes: false,
      watermark: false,
      instagramExports: false,
      printFeature: false,
      pwa: false,
      offlineSupport: false,
      multiLanguage: false,
      accessibility: false,
      faceFilters: true,
      customStickers: false,
      stickersDragDrop: false,
      subscription: false,
      apiAccess: false,
      whiteLabel: false,
      analyticsDashboard: false,
    },
    layoutCount: 8,
    filterCount: 15,
    stickerCount: 30,
    blogPostCount: 20,
  },
};

const SNAPGRID_FEATURES = {
  multiplayer: true,
  aiBackgroundRemoval: true,
  gifBoomerang: true,
  videoExport: true,
  communityGallery: true,
  communitySocialFeatures: true,
  doodleMode: true,
  poseChallenges: true,
  memeBooth: true,
  filterBooth: true,
  aiLabs: true,
  dualCamera: true,
  photoShapes: true,
  watermark: true,
  instagramExports: true,
  printFeature: true,
  pwa: true,
  offlineSupport: true,
  multiLanguage: true,
  accessibility: true,
  accessibilityAudit: true,
  faceFilters: true,
  customStickers: true,
  stickersDragDrop: true,
  subscription: false,
  apiAccess: true,
  whiteLabel: false,
  analyticsDashboard: false,
  seasonalTemplates: true,
  customFrameBuilder: true,
  templateCount: 105,
  layoutCount: 27,
  filterCount: 43,
  stickerCount: 255,
  blogPostCount: 58,
};

function generateFeatureGapReport() {
  const report = {
    generatedAt: new Date().toISOString(),
    snapgrid: SNAPGRID_FEATURES,
    competitors: COMPETITORS,
    gaps: {},
    opportunities: [],
    threats: [],
    recommendations: [],
  };

  // Analyze gaps
  for (const [compId, competitor] of Object.entries(COMPETITORS)) {
    report.gaps[compId] = {
      name: competitor.name,
      missing: [],
      winning: [],
      parity: [],
    };

    for (const [feature, snapgridHas] of Object.entries(SNAPGRID_FEATURES)) {
      if (typeof snapgridHas === 'boolean') {
        const compHas = competitor.features[feature] ?? false;
        if (snapgridHas && !compHas) {
          report.gaps[compId].winning.push(feature);
        } else if (!snapgridHas && compHas) {
          report.gaps[compId].missing.push(feature);
        } else {
          report.gaps[compId].parity.push(feature);
        }
      }
    }

    // Numeric comparisons
    if (competitor.layoutCount > SNAPGRID_FEATURES.layoutCount) {
      report.gaps[compId].missing.push(`layouts (+${competitor.layoutCount - SNAPGRID_FEATURES.layoutCount} more)`);
    }
    if (competitor.filterCount > SNAPGRID_FEATURES.filterCount) {
      report.gaps[compId].missing.push(`filters (+${competitor.filterCount - SNAPGRID_FEATURES.filterCount} more)`);
    }
    if (competitor.stickerCount > SNAPGRID_FEATURES.stickerCount) {
      report.gaps[compId].missing.push(`stickers (+${competitor.stickerCount - SNAPGRID_FEATURES.stickerCount} more)`);
    }
    if (competitor.blogPostCount > SNAPGRID_FEATURES.blogPostCount) {
      report.gaps[compId].missing.push(`blog posts (+${competitor.blogPostCount - SNAPGRID_FEATURES.blogPostCount} more)`);
    }
  }

  // Identify top opportunities (features competitors have that we don't)
  const allMissing = new Map();
  for (const [compId, gap] of Object.entries(report.gaps)) {
    for (const feature of gap.missing) {
      const count = (allMissing.get(feature) || 0) + 1;
      allMissing.set(feature, count);
    }
  }

  report.opportunities = Array.from(allMissing.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([feature, count]) => ({
      feature,
      competitorCount: count,
      priority: count >= 3 ? 'high' : count >= 2 ? 'medium' : 'low',
      description: getFeatureDescription(feature),
    }));

  // Identify threats (competitor strengths we can't easily match)
  report.threats = [
    {
      feature: '3D virtual world / avatars (LensBooth World)',
      competitors: ['lensbooth'],
      impact: 'high',
      description: 'LensBooth World - 3D cities (Tokyo, NYC, Bengaluru) with customizable avatars and photobooth kiosks. Unique moat combining gaming + photobooth.',
      effort: 'very high',
    },
    {
      feature: 'Build Together / Collaborative 3D',
      competitors: ['lensbooth'],
      impact: 'medium',
      description: 'Real-time collaborative 3D scene building with voice chat - friends build rooms together then take photos in them',
      effort: 'very high',
    },
    {
      feature: 'Voice messages (cassette/letters/radio)',
      competitors: ['lensbooth'],
      impact: 'medium',
      description: 'Audio-based keepsakes: cassette tapes, voice letters with envelope animation, radio recordings. Emotional differentiator for LDR couples.',
      effort: 'medium',
    },
    {
      feature: 'Meme Booth (pose recreation)',
      competitors: ['rollbooth'],
      impact: 'medium',
      description: 'Meme Booth - users copy viral meme poses side-by-side with the reference. Viral social feature for Gen Z.',
      effort: 'medium',
    },
    {
      feature: 'Custom Frame Builder (community frames)',
      competitors: ['rollbooth'],
      impact: 'medium',
      description: 'Users can design and share custom frames. Community-driven content flywheel.',
      effort: 'medium',
    },
    {
      feature: 'Filter Booth (45 live filters)',
      competitors: ['rollbooth'],
      impact: 'medium',
      description: 'Dedicated live filter camera with 45 real-time filters (film stocks, Y2K, VHS, CCD, etc.) shown on camera feed before capture.',
      effort: 'high',
    },
    {
      feature: 'Seasonal/Event Templates (136 templates, 14 categories)',
      competitors: ['photoboothOnline', 'rollbooth', 'bopbooth'],
      impact: 'high',
      description: 'Photobooth-Online has 136 templates across 14 categories (Christmas 10, Halloween 17, Wedding 8, Birthday 8, Korean 4-Cut 9, etc.). Massive template library.',
      effort: 'medium',
    },
    {
      feature: 'Gift Video from Polaroids',
      competitors: ['rollbooth'],
      impact: 'low',
      description: 'Animated gift video: envelope opens, Polaroids slide out and develop, note unfolds. Unique sharing format.',
      effort: 'medium',
    },
    {
      feature: 'Camera Controls (aspect ratio, flash, date stamp)',
      competitors: ['bopbooth'],
      impact: 'low',
      description: 'Pro camera controls: aspect ratio (1:1, 4:3, 9:16, Full), flash on/off, digicam date stamp burn-in.',
      effort: 'low',
    },
    {
      feature: 'Advanced Share Modal',
      competitors: ['bopbooth'],
      impact: 'low',
      description: 'Comprehensive share: native share, copy image, copy link, download PNG, Instagram Story/Post, TikTok, Facebook, retake photos.',
      effort: 'low',
    },
  ];

  // Generate dynamic recommendations based on actual feature gaps
  const recommendationTemplates = [
    {
      id: 'rec-1',
      featureKey: 'seasonalTemplates',
      title: 'Add Seasonal/Event Templates (14 categories, 100+ templates)',
      priority: 'high',
      effort: 'medium',
      impact: 'high',
      description: 'Competitors have massive template libraries: Photobooth-Online 136 templates (14 categories), RollBooth 28 layouts + seasonal, BopBooth 21 layouts. We need Christmas, Halloween, Wedding, Birthday, Graduation, Korean 4-Cut, Y2K, Instagram Story, Polaroid, Vintage, Film, Cute, Pink, Black & White categories.',
      tasks: [
        'Design 100+ seasonal frame packs across 14 categories',
        'Add template selector with category tabs in UI',
        'Create seasonal landing pages for SEO (/christmas-photo-booth, /halloween-photo-booth, etc.)',
        'Add auto-suggest templates based on current date',
        'Add template preview images like competitors',
        'Implement template URL params (?templateId=x&layout=y)',
      ],
    },
    {
      id: 'rec-2',
      featureKey: 'communitySocialFeatures',
      title: 'Enhance Community Gallery with Social Features',
      priority: 'high',
      effort: 'medium',
      impact: 'high',
      description: 'RollBooth has Community Board with featured strips. Add likes, comments, remix, user profiles, weekly features to drive retention and UGC.',
      tasks: [
        'Add like/comment system (localStorage + optional backend)',
        'Implement "Remix this strip" - opens booth with same template',
        'Add user profile pages with their strips',
        'Create weekly featured algorithm (engagement-based)',
        'Add Instagram/TikTok hashtag tracking for submissions',
        'Add "Share to Community" button in export flow',
      ],
    },
    {
      id: 'rec-3',
      featureKey: 'accessibilityAudit',
      title: 'Accessibility Audit & WCAG 2.1 AA Compliance',
      priority: 'high',
      effort: 'medium',
      impact: 'high',
      description: 'SnapGrid claims accessibility but needs full audit. Zero competitors have this - major competitive advantage for enterprise/education markets.',
      tasks: [
        'Run axe-core audit on all pages',
        'Fix color contrast issues',
        'Add keyboard navigation for all features',
        'Implement screen reader announcements for dynamic content',
        'Add reduced motion preferences',
        'Test with NVDA/VoiceOver',
        'Publish accessibility statement',
      ],
    },
    {
      id: 'rec-4',
      featureKey: 'memeBooth',
      title: 'Add Meme Booth (Pose Recreation)',
      priority: 'medium',
      effort: 'medium',
      impact: 'high',
      description: 'RollBooth\'s Meme Booth is viral: users recreate meme poses side-by-side. Perfect for Gen Z social sharing and TikTok content.',
      tasks: [
        'Curate 50+ popular meme templates with pose guides',
        'Build side-by-side comparison view (meme | user)',
        'Add pose overlay transparency slider',
        'Create "Meme Booth" tab in layout selector',
        'Add meme category pages for SEO',
      ],
    },
    {
      id: 'rec-5',
      featureKey: 'customFrameBuilder',
      title: 'Implement Custom Frame Builder (Community Frames)',
      priority: 'medium',
      effort: 'medium',
      impact: 'medium',
      description: 'RollBooth\'s "Build Your Own Frame" creates community content flywheel. Users design, share, and use each other\'s frames.',
      tasks: [
        'Build frame editor (borders, patterns, corners, text areas)',
        'Add frame gallery with community submissions',
        'Implement frame rating/reporting system',
        'Add "Use this frame" one-click apply',
        'Create frame builder landing page for SEO',
      ],
    },
    {
      id: 'rec-6',
      featureKey: 'filterBooth',
      title: 'Add Filter Booth (45+ Live Filters)',
      priority: 'medium',
      effort: 'high',
      impact: 'high',
      description: 'RollBooth\'s Filter Booth shows 45 live filters on camera feed before capture (film stocks, Y2K, VHS, CCD, halftone, etc.). Major engagement driver.',
      tasks: [
        'Implement real-time filter preview on camera feed',
        'Port 45+ filters (CSS + WebGL shaders)',
        'Add filter strength slider',
        'Create "Filter Booth" mode in layout selector',
        'Add filter categories (Film, Retro, Y2K, Artistic, etc.)',
      ],
    },
    {
      id: 'rec-7',
      title: 'Add Gift Video Export (Polaroid Animation)',
      priority: 'low',
      effort: 'medium',
      impact: 'medium',
      description: 'RollBooth\'s gift video: envelope opens, Polaroids develop with shake animation, note unfolds. Unique emotional sharing format for gifts.',
      tasks: [
        'Design gift video timeline (envelope -> develop -> note)',
        'Add wrapping paper/theme selection',
        'Implement canvas animation with GSAP',
        'Export as MP4/WebM for sharing',
        'Add "Make it a Gift" button in Polaroid mode',
      ],
    },
    {
      id: 'rec-8',
      title: 'Add Pro Camera Controls (Aspect Ratio, Flash, Date Stamp)',
      priority: 'low',
      effort: 'low',
      impact: 'low',
      description: 'BopBooth has camera aspect ratio (1:1, 4:3, 9:16, Full), flash control, digicam date stamp burn-in. Nice-to-have for power users.',
      tasks: [
        'Add aspect ratio selector in camera toolbar',
        'Add flash on/off/auto toggle',
        'Add date stamp overlay option (burn-in)',
        'Persist settings in localStorage',
      ],
    },
    {
      id: 'rec-9',
      title: 'Enhance Share Modal to Match BopBooth',
      priority: 'low',
      effort: 'low',
      impact: 'low',
      description: 'BopBooth has comprehensive share: native, copy image/link, download PNG, IG Story/Post, TikTok, Facebook, retake. Ensure parity.',
      tasks: [
        'Audit current share modal vs BopBooth',
        'Add missing social targets (TikTok, Facebook)',
        'Add "Retake Photos" button in share modal',
        'Add copy image to clipboard',
      ],
    },
    {
      id: 'rec-10',
      featureKey: 'aiLabs',
      title: 'Add AI Labs - Custom Theme Generation',
      priority: 'high',
      effort: 'medium',
      impact: 'high',
      description: 'Generative AI for custom frames/filters from text prompts. Unique differentiator - no competitor has this yet.',
      tasks: [
        'Integrate Stable Diffusion or similar via API (Replicate/Fal)',
        'Build prompt interface in Frame/AI tab',
        'Add style presets (vintage, anime, cyberpunk, etc.)',
        'Cache generated assets locally',
        'Add "AI Labs" branding and landing page',
      ],
    },
    {
      id: 'rec-11',
      title: 'Add Pose Challenges Enhancement with LDR Poses',
      priority: 'medium',
      effort: 'low',
      impact: 'medium',
      description: 'LensBooth has excellent LDR pose guides (heart, high-five, lean in, mirror, pass, match props). Add to our pose challenges.',
      tasks: [
        'Add LDR-specific pose category',
        'Create pose preview images for each',
        'Add "Long Distance" filter in pose selector',
        'Write blog post: "Long Distance Photo Booth Pose Ideas"',
      ],
    },
    {
      id: 'rec-12',
      title: 'Add Analytics Dashboard for Users',
      priority: 'low',
      effort: 'medium',
      impact: 'low',
      description: 'Personal analytics: strips created, filters used, most popular layouts, export formats. Privacy-first local analytics.',
      tasks: [
        'Design privacy-first local analytics schema',
        'Add dashboard page in user menu',
        'Show fun stats and achievements',
        'Add export data option (GDPR)',
      ],
    },
  ];

  // Assign recommendations to report
  report.recommendations = recommendationTemplates;

  // Filter out recommendations for features already implemented
  const implementedFeatures = new Set(Object.keys(SNAPGRID_FEATURES).filter(key => SNAPGRID_FEATURES[key] === true));
  report.recommendations = report.recommendations.filter(rec => {
    if (rec.featureKey && implementedFeatures.has(rec.featureKey)) {
      return false;
    }
    return true;
  });

  return report;
}

function getFeatureDescription(feature) {
  const descriptions = {
    multiplayer: 'Real-time synchronized photo booths for remote friends/couples',
    videoExport: 'Export photo strips as MP4/WebM video for social media',
    multiLanguage: 'UI translated to 12 languages with hreflang SEO (EN, ES, FR, DE, PT, IT, JA, KO, ZH, HI, AR, RU)',
    aiBackgroundRemoval: 'AI-powered background removal/replacement (MediaPipe Selfie Segmentation)',
    gifBoomerang: 'Animated GIF boomerang export',
    communityGallery: 'User-generated content wall with social features',
    doodleMode: 'Drawing/annotation on photo strips',
    poseChallenges: 'Guided pose suggestions with visual previews',
    dualCamera: 'Simultaneous front+back camera capture (BeReal style)',
    photoShapes: 'Shape masks (circle, heart, polaroid, rounded)',
    watermark: 'Custom watermark/branding on exports',
    instagramExports: 'Direct 9:16 and 1:1 export presets',
    printFeature: 'Print-ready PDF/PNG with bleed/crop marks',
    pwa: 'Progressive Web App with offline support',
    offlineSupport: 'Full offline functionality via Service Worker',
    accessibility: 'WCAG 2.1 AA compliance',
    faceFilters: 'AR-style face filters (ears, glasses, makeup)',
    customStickers: 'User upload custom sticker images',
    stickersDragDrop: 'Drag, rotate, resize stickers on canvas',
    subscription: 'Premium tier with advanced features',
    apiAccess: 'Developer API for integrations',
    whiteLabel: 'White-label solution for businesses',
    analyticsDashboard: 'User analytics and insights dashboard',
    layouts: 'Photo strip layout templates',
    filters: 'Live camera filters/effects',
    stickers: 'Themed sticker packs',
    blogPosts: 'SEO-optimized blog content',
    seasonalTemplates: 'Holiday/event-specific frame packs (Christmas, Halloween, Wedding, etc.)',
    '3dWorld': '3D virtual world with photobooth kiosks (LensBooth World)',
    buildTogether: 'Real-time collaborative 3D scene building with voice chat',
    voiceMessages: 'Audio keepsakes (cassette tapes, voice letters, radio)',
    memeBooth: 'Meme recreation booth - copy poses side-by-side',
    framesBooth: 'Custom frame builder with community frames',
    filterBooth: 'Live filter camera with 45+ real-time filters',
    instantBooth: 'Polaroid-style instant prints with gift video',
    customFrameBuilder: 'Build your own photo frames',
    giftVideo: 'Animated gift video from Polaroid cards',
    aspectRatioSelect: 'Camera aspect ratio selection (1:1, 4:3, 9:16, Full)',
    flashControl: 'Camera flash control (On/Off/Auto)',
    dateStamp: 'Burn-in digicam date stamp on photos',
    shareModal: 'Native share + copy image/link + download + social buttons',
    retakePhotos: 'Retake individual shots without restarting',
    threeDWorld: '3D virtual cities (Tokyo, NYC, Bengaluru) with avatar photobooths',
    buildTogether: 'Real-time collaborative 3D scene building',
    cassetteVoice: 'Cassette tape voice messages',
    lettersVoice: 'Voice letters with envelope animation',
    radioVoice: 'Radio-style voice recordings',
    avatarCreation: '3D avatar customization (Dreamer/Adventurer)',
    poseIdeasLDR: 'Long-distance pose guides (heart, high-five, lean in, mirror, pass, match props)',
    soloDuoSquadBooths: 'Solo, Duo (2), Squad (3-4) booth modes',
    sixLetterCodes: '6-character room codes for easy sharing',
    webRTC: 'WebRTC peer-to-peer for live video sync',
    gifMode: 'GIF/Boomerang capture mode',
    instantTimer: 'Instant capture (no countdown)',
    threeSecondTimer: '3-second countdown timer',
    uploadPhotos: 'Upload photos from device instead of camera',
    shootTogether: 'Invite link for remote synchronized capture',
    templateCategories: 'Organized template categories (14 categories)',
    templateCount: 'Total template count (136 templates)',
  };
  return descriptions[feature] || feature;
}

function generateMarkdownReport(report) {
  const lines = [];
  lines.push(`# Competitive Intelligence Report - ${new Date().toISOString().split('T')[0]}`);
  lines.push('');
  lines.push('## Executive Summary');
  lines.push('');
  lines.push(`SnapGrid currently has **${report.snapgrid.layoutCount} layouts**, **${report.snapgrid.filterCount} filters**, **${report.snapgrid.stickerCount} stickers**, and **${report.snapgrid.blogPostCount} blog posts**.`);
  lines.push('');
  
  const highPriorityOpps = report.opportunities.filter(o => o.priority === 'high');
  const mediumPriorityOpps = report.opportunities.filter(o => o.priority === 'medium');
  
  lines.push(`**High-priority gaps:** ${highPriorityOpps.length}`);
  lines.push(`**Medium-priority gaps:** ${mediumPriorityOpps.length}`);
  lines.push(`**Active threats:** ${report.threats.length}`);
  lines.push('');

  lines.push('## Feature Gap Analysis by Competitor');
  lines.push('');
  
  for (const [compId, gap] of Object.entries(report.gaps)) {
    lines.push(`### ${gap.name}`);
    lines.push('');
    
    if (gap.missing.length > 0) {
      lines.push(`**Missing vs ${gap.name} (${gap.missing.length}):**`);
      for (const feature of gap.missing) {
        lines.push(`- ${feature}: ${getFeatureDescription(feature)}`);
      }
      lines.push('');
    }
    
    if (gap.winning.length > 0) {
      lines.push(`**Winning vs ${gap.name} (${gap.winning.length}):**`);
      for (const feature of gap.winning) {
        lines.push(`- ${feature}: ${getFeatureDescription(feature)}`);
      }
      lines.push('');
    }
  }

  lines.push('## Top Opportunities (Features Competitors Have)');
  lines.push('');
  for (const opp of report.opportunities.slice(0, 15)) {
    lines.push(`### ${opp.feature} (Priority: ${opp.priority}, ${opp.competitorCount} competitors)`);
    lines.push(`> ${opp.description}`);
    lines.push('');
  }

  lines.push('## Strategic Threats (Hard-to-Match Competitor Strengths)');
  lines.push('');
  for (const threat of report.threats) {
    lines.push(`### ${threat.feature}`);
    lines.push(`- **Competitors:** ${threat.competitors.join(', ')}`);
    lines.push(`- **Impact:** ${threat.impact}`);
    lines.push(`- **Effort to match:** ${threat.effort}`);
    lines.push(`- **Description:** ${threat.description}`);
    lines.push('');
  }

  lines.push('## Recommendations (Prioritized Roadmap)');
  lines.push('');
  for (const rec of report.recommendations) {
    lines.push(`### ${rec.id}: ${rec.title}`);
    lines.push(`- **Priority:** ${rec.priority} | **Effort:** ${rec.effort} | **Impact:** ${rec.impact}`);
    lines.push(`- ${rec.description}`);
    lines.push('- **Tasks:**');
    for (const task of rec.tasks) {
      lines.push(`  - [ ] ${task}`);
    }
    lines.push('');
  }

  lines.push('## SnapGrid Current Feature Inventory');
  lines.push('');
  lines.push('| Feature | Status | Notes |');
  lines.push('|---------|--------|-------|');
  for (const [feature, value] of Object.entries(report.snapgrid)) {
    if (typeof value === 'boolean') {
      lines.push(`| ${feature} | ${value ? '✅' : '❌'} | ${getFeatureDescription(feature)} |`);
    } else {
      lines.push(`| ${feature} | ${value} | Count |`);
    }
  }

  return lines.join('\n');
}

async function main() {
  console.log('🔍 Generating competitive intelligence report...');
  
  const report = generateFeatureGapReport();
  const markdown = generateMarkdownReport(report);
  
  const timestamp = new Date().toISOString().split('T')[0];
  const reportPath = path.join(REPORTS_DIR, `competitive-intel-${timestamp}.md`);
  const jsonPath = path.join(SNAPSHOT_DIR, `competitive-intel-${timestamp}.json`);
  
  fs.writeFileSync(reportPath, markdown, 'utf8');
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf8');
  
  // Also update latest symlink
  fs.writeFileSync(path.join(REPORTS_DIR, 'latest.md'), markdown, 'utf8');
  fs.writeFileSync(path.join(SNAPSHOT_DIR, 'latest.json'), JSON.stringify(report, null, 2), 'utf8');
  
  console.log(`✅ Report written to ${reportPath}`);
  console.log(`✅ JSON snapshot written to ${jsonPath}`);
  
  // Summary
  const highGaps = report.opportunities.filter(o => o.priority === 'high').length;
  console.log(`\n📊 Summary:`);
  console.log(`   High-priority gaps: ${highGaps}`);
  console.log(`   Medium-priority gaps: ${report.opportunities.filter(o => o.priority === 'medium').length}`);
  console.log(`   Strategic threats: ${report.threats.length}`);
  console.log(`   Recommendations: ${report.recommendations.length}`);
  
  // Output top 3 recommendations
  console.log('\n🎯 Top 3 Recommendations:');
  report.recommendations.slice(0, 3).forEach((rec, i) => {
    console.log(`   ${i + 1}. ${rec.title} (${rec.priority} priority, ${rec.effort} effort)`);
  });
}

main().catch(err => {
  console.error('❌ Failed:', err);
  process.exit(1);
});