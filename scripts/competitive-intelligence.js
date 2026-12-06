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
    },
    layoutCount: 17,
    filterCount: 27,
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
    },
    layoutCount: 12,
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
      gifBoomerang: false,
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
  multiplayer: false,
  aiBackgroundRemoval: true,
  gifBoomerang: true,
  videoExport: false,
  communityGallery: true,
  doodleMode: true,
  poseChallenges: true,
  dualCamera: true,
  photoShapes: true,
  watermark: true,
  instagramExports: true,
  printFeature: true,
  pwa: true,
  offlineSupport: true,
  multiLanguage: false,
  accessibility: true,
  faceFilters: true,
  customStickers: true,
  stickersDragDrop: true,
  subscription: false,
  apiAccess: true,
  whiteLabel: false,
  analyticsDashboard: false,
  layoutCount: 22,
  filterCount: 43,
  stickerCount: 70,
  blogPostCount: 54,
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
      feature: 'multiplayer/remote booth',
      competitors: ['rollbooth', 'lensbooth', 'photoboothOnline'],
      impact: 'high',
      description: 'Real-time synchronized multi-user photo booths are a major differentiator for long-distance use cases',
      effort: 'high',
    },
    {
      feature: 'video export',
      competitors: ['rollbooth', 'lensbooth'],
      impact: 'medium',
      description: 'Video export for social media (Reels/TikTok) is increasingly expected',
      effort: 'medium',
    },
    {
      feature: 'multi-language support',
      competitors: ['photoboothOnline'],
      impact: 'medium',
      description: '12+ languages significantly expands addressable market',
      effort: 'medium',
    },
    {
      feature: '3D virtual world / avatars',
      competitors: ['lensbooth'],
      impact: 'low',
      description: 'LensBooth World is a unique moat - 3D cities with photobooth kiosks',
      effort: 'very high',
    },
    {
      feature: 'build together / collaborative 3D',
      competitors: ['lensbooth'],
      impact: 'low',
      description: 'Real-time collaborative 3D scene building with voice chat',
      effort: 'very high',
    },
    {
      feature: 'voice messages (cassette/letters)',
      competitors: ['lensbooth'],
      impact: 'low',
      description: 'Audio-based keepsakes (cassette tapes, voice letters)',
      effort: 'medium',
    },
  ];

  // Generate recommendations
  report.recommendations = [
    {
      id: 'rec-1',
      title: 'Add Multiplayer/Remote Booth Support',
      priority: 'high',
      effort: 'high',
      impact: 'high',
      description: 'Implement WebRTC-based synchronized photo capture for 2-4 users. This is the #1 feature gap vs RollBooth and LensBooth.',
      tasks: [
        'Set up WebRTC signaling server',
        'Implement room creation/join flow',
        'Synchronize countdown across clients',
        'Compose multi-user strip on each client',
        'Add QR code invite sharing',
      ],
    },
    {
      id: 'rec-2',
      title: 'Add Video Export (MP4/WebM)',
      priority: 'high',
      effort: 'medium',
      impact: 'high',
      description: 'Export photo strips as animated videos for Reels/TikTok. Use MediaRecorder API or WASM ffmpeg.',
      tasks: [
        'Design video timeline (strip -> animation)',
        'Add music/background audio options',
        'Implement WebM/MP4 export',
        'Add Instagram Reels 9:16 preset',
        'Add TikTok 9:16 preset',
      ],
    },
    {
      id: 'rec-3',
      title: 'Implement Multi-Language Support (i18n)',
      priority: 'medium',
      effort: 'medium',
      impact: 'medium',
      description: 'Add 10+ languages starting with Korean, Japanese, Spanish, French, Portuguese. Photobooth-Online has 12 languages.',
      tasks: [
        'Set up i18n framework (astro-i18next or custom)',
        'Extract all UI strings',
        'Translate to priority languages',
        'Add language switcher with flag icons',
        'Implement hreflang SEO tags',
        'Add RTL support for Arabic/Hebrew',
      ],
    },
    {
      id: 'rec-4',
      title: 'Add Seasonal/Event Templates',
      priority: 'medium',
      effort: 'low',
      impact: 'medium',
      description: 'RollBooth and BopBooth have strong seasonal templates (Christmas, Halloween, Birthday, Wedding, Graduation).',
      tasks: [
        'Design 12+ seasonal frame packs',
        'Add template selector in UI',
        'Create seasonal landing pages for SEO',
        'Add auto-suggest based on date',
      ],
    },
    {
      id: 'rec-5',
      title: 'Enhance Community Gallery with Social Features',
      priority: 'medium',
      effort: 'low',
      impact: 'medium',
      description: 'Add comments, likes, remix button, user profiles, and weekly featured strips like RollBooth.',
      tasks: [
        'Add like/comment system (localStorage + optional backend)',
        'Implement "Remix this strip" feature',
        'Add user profile pages',
        'Create weekly featured algorithm',
        'Add Instagram/TikTok tag tracking',
      ],
    },
    {
      id: 'rec-6',
      title: 'Add Pose Challenge / Guide System',
      priority: 'high',
      effort: 'low',
      impact: 'high',
      description: 'SnapGrid already has pose challenges - enhance with visual guides, pose categories, and difficulty ratings.',
      tasks: [
        'Add pose preview images',
        'Categorize poses (solo, couple, group, funny, aesthetic)',
        'Add "pose of the day" rotation',
        'Create pose guide blog posts for SEO',
      ],
    },
    {
      id: 'rec-7',
      title: 'Add Print Optimization Features',
      priority: 'medium',
      effort: 'low',
      impact: 'medium',
      description: 'Enhance print feature with bleed margins, crop marks, print preview, and paper size templates.',
      tasks: [
        'Add 2x6, 3.5x4.5, 4x6, 5x7 print presets',
        'Show bleed/safe area overlay',
        'Add crop marks option',
        'Generate print-ready PDF at 300 DPI',
      ],
    },
    {
      id: 'rec-8',
      title: 'Implement AI Theme Generation',
      priority: 'medium',
      effort: 'medium',
      impact: 'high',
      description: 'Use generative AI to create custom frames/filters from text prompts. Unique differentiator.',
      tasks: [
        'Integrate Stable Diffusion or similar via API',
        'Build prompt interface in Frame tab',
        'Add style presets (vintage, anime, cyberpunk, etc.)',
        'Cache generated assets locally',
      ],
    },
    {
      id: 'rec-9',
      title: 'Add Analytics Dashboard for Users',
      priority: 'low',
      effort: 'medium',
      impact: 'low',
      description: 'Personal analytics: strips created, filters used, most popular layouts, export formats.',
      tasks: [
        'Design privacy-first local analytics',
        'Add dashboard page',
        'Show fun stats and achievements',
        'Add export data option',
      ],
    },
    {
      id: 'rec-10',
      title: 'Accessibility Audit & WCAG 2.1 AA Compliance',
      priority: 'high',
      effort: 'medium',
      impact: 'high',
      description: 'SnapGrid claims accessibility but needs full audit. RollBooth and others lack this - competitive advantage.',
      tasks: [
        'Run axe-core audit on all pages',
        'Fix color contrast issues',
        'Add keyboard navigation for all features',
        'Implement screen reader announcements',
        'Add reduced motion preferences',
        'Test with NVDA/VoiceOver',
      ],
    },
  ];

  return report;
}

function getFeatureDescription(feature) {
  const descriptions = {
    multiplayer: 'Real-time synchronized photo booths for remote friends/couples',
    videoExport: 'Export photo strips as MP4/WebM video for social media',
    multiLanguage: 'UI translated to 10+ languages with hreflang SEO',
    aiBackgroundRemoval: 'AI-powered background removal/replacement (SnapGrid has this)',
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
    seasonalTemplates: 'Holiday/event-specific frame packs',
    '3dWorld': '3D virtual world with photobooth kiosks',
    buildTogether: 'Real-time collaborative 3D scene building',
    voiceMessages: 'Audio keepsakes (cassette, voice letters)',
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