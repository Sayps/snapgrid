// Comprehensive Competitor Scraping & Feature Gap Analysis
// Runs weekly to detect new features, content, and design patterns
// Outputs actionable implementation suggestions to docs/research/competitor-gaps.md

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SNAPSHOT = path.join(ROOT, 'docs/research/competitor-snapshot.json');
const GAP_REPORT = path.join(ROOT, 'docs/research/competitor-gaps.md');
const BLOG_INDEX = path.join(ROOT, 'src/data/blog-posts.js');

const RIVALS = [
  { name: 'BopBooth', origin: 'https://bopbooth.com', paths: ['/', '/blog', '/features', '/pricing', '/community', '/api'] },
  { name: 'RollBooth', origin: 'https://rollbooth.com', paths: ['/', '/photobooth', '/community-board', '/api', '/blog', '/features'] },
  { name: 'LensBooth', origin: 'https://lensbooth.app', paths: ['/', '/app', '/blog', '/features'] },
  { name: 'Photobooth-io', origin: 'https://photobooth-io.cc', paths: ['/', '/blog', '/features', '/stickers', '/layouts'] },
  { name: 'IdealPhoto', origin: 'https://idealphoto.net', paths: ['/', '/gallery', '/pricing', '/features'] },
  { name: 'Picapica', origin: 'https://picapica.app', paths: ['/', '/photobooth', '/challenges', '/wall', '/my-photos'] },
  { name: 'TryPhotoBooth', origin: 'https://tryphotobooth.com', paths: ['/', '/blog', '/features'] },
  { name: 'Monobooth', origin: 'https://monobooth.app', paths: ['/', '/blog', '/features'] },
];

const FEATURE_PATTERNS = {
  'ai-background-removal': {
    patterns: [/background\s*(remov|eras|remove)/i, /remove\s*background/i, /ai\s*background/i, /selfie\s*segmentation/i],
    category: 'AI/ML',
    priority: 'high',
    description: 'AI-powered background removal/replacement'
  },
  'gif-boomerang': {
    patterns: [/\bgif\b/i, /boomerang/i, /animated\s*export/i, /animated\s*strip/i],
    category: 'Export',
    priority: 'high',
    description: 'Animated GIF/Boomerang export'
  },
  'video-export': {
    patterns: [/\bvideo\b/i, /mp4/i, /webm/i, /record\s*video/i, /video\s*booth/i],
    category: 'Export',
    priority: 'medium',
    description: 'Video recording/export'
  },
  'dual-camera': {
    patterns: [/dual\s*cam|dual\s*camera|bereal|front.*back|simultaneous/i],
    category: 'Camera',
    priority: 'high',
    description: 'Dual camera (front + back) like BeReal'
  },
  'face-filters': {
    patterns: [/face\s*filter|lens|AR\s*filter|face\s*effect|beauty\s*filter/i],
    category: 'Effects',
    priority: 'medium',
    description: 'AR face filters/lenses'
  },
  'stickes-drag-drop': {
    patterns: [/drag.*drop.*sticker|sticker.*drag|resize.*sticker|rotate.*sticker/i],
    category: 'Stickers',
    priority: 'high',
    description: 'Drag & drop stickers with resize/rotate'
  },
  'custom-stickers': {
    patterns: [/custom\s*sticker|upload\s*sticker|my\s*sticker|personal\s*sticker/i],
    category: 'Stickers',
    priority: 'medium',
    description: 'User upload custom stickers'
  },
  'community-gallery': {
    patterns: [/community\s*(wall|gallery|board)|shared\s*strip|public\s*gallery|feed/i],
    category: 'Social',
    priority: 'high',
    description: 'Community gallery/wall for sharing strips'
  },
  'shared-albums': {
    patterns: [/shared\s*album|event\s*album|group\s*album|collaborative/i],
    category: 'Social',
    priority: 'medium',
    description: 'Event/shared albums for groups'
  },
  'pose-challenges': {
    patterns: [/pose\s*challenge|pose\s*idea|pose\s*guide|vibe\s*check|challenge/i],
    category: 'UX',
    priority: 'high',
    description: 'Guided pose challenges'
  },
  'doodle-mode': {
    patterns: [/doodle|draw\s*on|drawing\s*mode|hand\s*draw/i],
    category: 'Effects',
    priority: 'medium',
    description: 'Draw/doodle on strips'
  },
  'ai-theme-generation': {
    patterns: [/ai\s*theme|custom\s*theme|generate\s*theme|ai\s*design|theme\s*generator/i],
    category: 'AI/ML',
    priority: 'high',
    description: 'AI-generated custom themes'
  },
  'watermark': {
    patterns: [/watermark/i],
    category: 'Branding',
    priority: 'medium',
    description: 'Custom watermark'
  },
  'photo-shapes': {
    patterns: [/photo\s*shape|circle\s*photo|heart\s*shape|rounded\s*photo|polaroid\s*shape/i],
    category: 'Effects',
    priority: 'medium',
    description: 'Photo shapes (circle, heart, rounded, polaroid)'
  },
  'reposition-crop': {
    patterns: [/reposition|crop\s*photo|pan\s*zoom|adjust\s*photo|move\s*photo/i],
    category: 'Editing',
    priority: 'high',
    description: 'Per-photo pan/zoom/reposition'
  },
  'instagram-exports': {
    patterns: [/instagram\s*story|ig\s*story|story\s*format|9.*16|1080.*1920|1.*1|1080.*1080/i],
    category: 'Export',
    priority: 'high',
    description: 'Instagram-optimized exports (Story 9:16, Post 1:1)'
  },
  'print-feature': {
    patterns: [/\bprint\b/i, /print\s*strip/i],
    category: 'Export',
    priority: 'medium',
    description: 'Print functionality'
  },
  'no-signup': {
    patterns: [/no\s*sign\s*up|no\s*signup|without\s*signing\s*up|instant\s*access/i],
    category: 'UX',
    priority: 'high',
    description: 'No signup required'
  },
  'privacy-first': {
    patterns: [/privacy|on\s*your\s*device|never\s*upload|local\s*only|client\s*side/i],
    category: 'UX',
    priority: 'high',
    description: 'Privacy-first, local processing'
  },
  'multiplayer-remote': {
    patterns: [/multiplayer|remote\s*booth|duo\s*mode|squad|collaborative\s*booth/i],
    category: 'Social',
    priority: 'medium',
    description: 'Multiplayer/remote booth sessions'
  },
  'templates-themes': {
    patterns: [/template|theme|preset|aesthetic|style\s*pack/i],
    category: 'Design',
    priority: 'medium',
    description: 'Pre-designed templates/themes'
  },
  'analytics-dashboard': {
    patterns: [/analytics|dashboard|stats|insights|metrics/i],
    category: 'Business',
    priority: 'low',
    description: 'User analytics/dashboard'
  },
  'api-access': {
    patterns: [/api|webhook|integration|developer/i],
    category: 'Business',
    priority: 'low',
    description: 'API/integration access'
  },
  'white-label': {
    patterns: [/white\s*label|whitelabel|custom\s*brand|branding/i],
    category: 'Business',
    priority: 'low',
    description: 'White-label/branding options'
  },
  'subscription': {
    patterns: [/subscription|monthly|pro\s*plan|premium|upgrade/i],
    category: 'Business',
    priority: 'low',
    description: 'Subscription/monetization'
  },
  'mobile-app': {
    patterns: [/mobile\s*app|ios\s*app|android\s*app|download\s*app/i],
    category: 'Platform',
    priority: 'low',
    description: 'Native mobile app'
  },
  'pwa': {
    patterns: [/pwa|progressive\s*web|install\s*app|add\s*to\s*home/i],
    category: 'Platform',
    priority: 'medium',
    description: 'PWA installable'
  },
  'offline-support': {
    patterns: [/offline|service\s*worker|cache\s*first/i],
    category: 'Platform',
    priority: 'medium',
    description: 'Offline support'
  },
  'accessibility': {
    patterns: [/accessible|a11y|screen\s*reader|wcag|keyboard\s*navigation/i],
    category: 'UX',
    priority: 'high',
    description: 'Accessibility features'
  },
  'multi-language': {
    patterns: [/language|translate|i18n|español|français|deutsch|中文|日本語|한국어/i],
    category: 'UX',
    priority: 'medium',
    description: 'Multi-language support'
  },
};

async function get(url, timeout = 15000) {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(timeout),
      headers: { 'user-agent': 'SnapGridSEOAudit/1.0 (+https://snapgrid.app/llms.txt)' },
    });
    if (!res.ok) return { ok: false, status: res.status, finalUrl: res.url };
    return { ok: true, status: res.status, body: await res.text(), finalUrl: res.url };
  } catch (err) {
    return { ok: false, error: String(err.message || err) };
  }
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractText(html) {
  const visible = stripTags(html);
  return visible.toLowerCase();
}

function detectFeatures(html) {
  const text = extractText(html);
  const detected = {};
  for (const [key, config] of Object.entries(FEATURE_PATTERNS)) {
    detected[key] = config.patterns.some(p => p.test(text));
  }
  return detected;
}

async function probeSite(site) {
  const results = {
    name: site.name,
    origin: site.origin,
    reachable: false,
    pages: {},
    features: {},
    newContent: [],
    designPatterns: [],
    errors: []
  };

  for (const pagePath of site.paths) {
    const url = new URL(pagePath, site.origin).href;
    const res = await get(url);
    if (res.ok) {
      results.reachable = true;
      const features = detectFeatures(res.body);
      results.pages[pagePath] = {
        url: res.finalUrl,
        status: res.status,
        wordCount: stripTags(res.body).split(/\s+/).filter(Boolean).length,
        features
      };
      
      // Merge features
      for (const [key, val] of Object.entries(features)) {
        if (val) results.features[key] = true;
      }
      
      // Check for new blog/content (compare with previous snapshot)
      if (pagePath.includes('blog') || pagePath.includes('guides') || pagePath.includes('articles')) {
        const links = [...res.body.matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)]
          .filter(([, href]) => href.includes('/blog') || href.includes('/guide') || href.includes('/article'))
          .map(([, href, text]) => ({ url: href, title: stripTags(text).substring(0, 100) }));
        results.newContent.push(...links.slice(0, 20));
      }
      
      // Extract design patterns (colors, fonts, layout hints)
      const colorMatches = [...res.body.matchAll(/#[0-9a-f]{6}/gi)];
      const fonts = [...res.body.matchAll(/font-family\s*:\s*([^;]+)/gi)].map(m => m[1].trim());
      results.designPatterns.push({
        page: pagePath,
        colors: [...new Set(colorMatches.map(m => m[0].toLowerCase()))].slice(0, 10),
        fonts: [...new Set(fonts)].slice(0, 5)
      });
    } else {
      results.errors.push({ page: pagePath, error: res.error || `HTTP ${res.status}` });
    }
  }
  
  // Check for PWA manifest
  const manifestRes = await get(new URL('/manifest.webmanifest', site.origin).href);
  if (manifestRes.ok) {
    results.features.pwa = true;
    results.features.offline_support = true;
  }
  
  // Check for service worker
  const swRes = await get(new URL('/sw.js', site.origin).href);
  if (swRes.ok) {
    results.features.offline_support = true;
  }
  
  return results;
}

async function probeUs() {
  const dist = path.join(ROOT, 'dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    return { name: 'SnapGrid', origin: 'https://sayps.github.io', reachable: false, error: 'Not built' };
  }
  const pages = {};
  const allFeatures = {};
  
  // Check index page
  const indexHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const indexFeatures = detectFeatures(indexHtml);
  pages['/'] = { url: 'https://sayps.github.io', wordCount: stripTags(indexHtml).split(/\s+/).filter(Boolean).length, features: indexFeatures };
  for (const [key, val] of Object.entries(indexFeatures)) if (val) allFeatures[key] = true;
  
  // Check photobooth page
  const photoboothPath = path.join(dist, 'photobooth', 'index.html');
  if (fs.existsSync(photoboothPath)) {
    const pbHtml = fs.readFileSync(photoboothPath, 'utf8');
    const pbFeatures = detectFeatures(pbHtml);
    pages['/photobooth'] = { url: 'https://sayps.github.io/photobooth', wordCount: stripTags(pbHtml).split(/\s+/).filter(Boolean).length, features: pbFeatures };
    for (const [key, val] of Object.entries(pbFeatures)) if (val) allFeatures[key] = true;
  }
  
  // Check blog pages
  const blogDir = path.join(dist, 'blog');
  if (fs.existsSync(blogDir)) {
    const blogFiles = fs.readdirSync(blogDir, { recursive: true }).filter(f => f.endsWith('index.html'));
    for (const file of blogFiles.slice(0, 5)) { // Sample first 5 blog posts
      const blogHtml = fs.readFileSync(path.join(blogDir, file), 'utf8');
      const blogFeatures = detectFeatures(blogHtml);
      const blogUrl = '/blog/' + path.dirname(file);
      pages[blogUrl] = { url: `https://sayps.github.io${blogUrl}`, wordCount: stripTags(blogHtml).split(/\s+/).filter(Boolean).length, features: blogFeatures };
      for (const [key, val] of Object.entries(blogFeatures)) if (val) allFeatures[key] = true;
    }
  }
  
  // Check for PWA manifest
  const manifestPath = path.join(dist, 'manifest.webmanifest');
  if (fs.existsSync(manifestPath)) {
    allFeatures.pwa = true;
    allFeatures.offline_support = true;
  }
  
  // Check for service worker
  const swPath = path.join(dist, 'sw.js');
  if (fs.existsSync(swPath)) {
    allFeatures.offline_support = true;
  }
  
  return {
    name: 'SnapGrid',
    origin: 'https://sayps.github.io',
    reachable: true,
    features: allFeatures,
    pages
  };
}

function generateGapReport(current, previous, us) {
  const lines = [];
  lines.push(`# Competitor Gap Analysis - ${new Date().toISOString().split('T')[0]}`);
  lines.push('');
  
  // Feature comparison table
  lines.push('## Feature Comparison');
  lines.push('');
  lines.push('| Feature | Category | Priority | SnapGrid | ' + RIVALS.map(r => r.name).join(' | ') + ' |');
  lines.push('|---------|----------|----------|----------|' + RIVALS.map(() => '----------|').join(''));
  
  const allFeatures = new Set([...Object.keys(FEATURE_PATTERNS)]);
  for (const site of [us, ...current]) {
    if (site.features) {
      for (const key of Object.keys(site.features)) allFeatures.add(key);
    }
  }
  
  for (const feature of [...allFeatures].sort()) {
    const config = FEATURE_PATTERNS[feature] || { category: 'Unknown', priority: 'medium', description: feature };
    const usHas = us.features?.[feature] ? '✅' : '❌';
    const rivalCells = RIVALS.map(r => {
      const site = current.find(s => s.name === r.name);
      return site?.features?.[feature] ? '✅' : '❌';
    }).join(' | ');
    lines.push(`| ${feature} | ${config.category} | ${config.priority} | ${usHas} | ${rivalCells} |`);
  }
  lines.push('');
  
  // Missing high-priority features
  lines.push('## Missing High-Priority Features (SnapGrid gaps)');
  lines.push('');
  const missingHigh = [];
  for (const [feature, config] of Object.entries(FEATURE_PATTERNS)) {
    if (config.priority === 'high' && !us.features?.[feature]) {
      const rivalsWith = RIVALS.filter(r => {
        const site = current.find(s => s.name === r.name);
        return site?.features?.[feature];
      }).map(r => r.name);
      if (rivalsWith.length > 0) {
        missingHigh.push({ feature, config, rivals: rivalsWith });
      }
    }
  }
  
  if (missingHigh.length > 0) {
    for (const item of missingHigh) {
      lines.push(`### ${item.feature}`);
      lines.push(`**Category:** ${item.config.category} | **Priority:** ${item.config.priority}`);
      lines.push(`**Description:** ${item.config.description}`);
      lines.push(`**Competitors with this:** ${item.rivals.join(', ')}`);
      lines.push('');
    }
  } else {
    lines.push('No high-priority gaps detected! 🎉');
    lines.push('');
  }
  
  // New content detected
  lines.push('## New Content Detected (This Week)');
  lines.push('');
  for (const site of current) {
    if (site.newContent.length > 0) {
      lines.push(`### ${site.name}`);
      for (const content of site.newContent.slice(0, 10)) {
        lines.push(`- [${content.title}](${content.url})`);
      }
      lines.push('');
    }
  }
  
  // Changes since last run
  if (previous) {
    lines.push('## Changes Since Last Run');
    lines.push('');
    let hasChanges = false;
    for (const site of current) {
      const before = previous.sites?.[site.name];
      if (!before) {
        lines.push(`### ${site.name}: New to tracking`);
        hasChanges = true;
        continue;
      }
      if (before.reachable !== site.reachable) {
        lines.push(`- ${site.name}: reachable ${before.reachable} → ${site.reachable}`);
        hasChanges = true;
      }
      // Check feature changes
      const oldFeatures = new Set(Object.keys(before.features || {}).filter(k => before.features[k]));
      const newFeatures = new Set(Object.keys(site.features || {}).filter(k => site.features[k]));
      const added = [...newFeatures].filter(f => !oldFeatures.has(f));
      const removed = [...oldFeatures].filter(f => !newFeatures.has(f));
      if (added.length > 0) {
        lines.push(`- ${site.name}: NEW features: ${added.join(', ')}`);
        hasChanges = true;
      }
      if (removed.length > 0) {
        lines.push(`- ${site.name}: REMOVED features: ${removed.join(', ')}`);
        hasChanges = true;
      }
    }
    if (!hasChanges) {
      lines.push('No significant changes detected.');
    }
    lines.push('');
  }
  
  // Implementation suggestions
  lines.push('## Suggested Implementation Queue');
  lines.push('');
  const suggestions = [];
  
  // High priority missing features
  for (const item of missingHigh) {
    suggestions.push({
      feature: item.feature,
      priority: 'high',
      effort: estimateEffort(item.feature),
      reason: `Competitors (${item.rivals.join(', ')}) have this; SEO/keyword opportunity`
    });
  }
  
  // Medium priority
  for (const [feature, config] of Object.entries(FEATURE_PATTERNS)) {
    if (config.priority === 'medium' && !us.features?.[feature]) {
      const rivalsWith = RIVALS.filter(r => {
        const site = current.find(s => s.name === r.name);
        return site?.features?.[feature];
      }).map(r => r.name);
      if (rivalsWith.length > 0) {
        suggestions.push({
          feature,
          priority: 'medium',
          effort: estimateEffort(feature),
          reason: `Competitors (${rivalsWith.join(', ')}) have this`
        });
      }
    }
  }
  
  // Sort by priority then effort
  suggestions.sort((a, b) => {
    const pOrder = { high: 0, medium: 1, low: 2 };
    const eOrder = { low: 0, medium: 1, high: 2 };
    return pOrder[a.priority] - pOrder[b.priority] || eOrder[a.effort] - eOrder[b.effort];
  });
  
  for (const s of suggestions) {
    lines.push(`- [ ] **${s.feature}** (${s.priority} priority, ${s.effort} effort) - ${s.reason}`);
  }
  lines.push('');
  
  // Design trends
  lines.push('## Design Trends Observed');
  lines.push('');
  const allColors = {};
  const allFonts = {};
  for (const site of current) {
    for (const pattern of site.designPatterns) {
      for (const color of pattern.colors) allColors[color] = (allColors[color] || 0) + 1;
      for (const font of pattern.fonts) allFonts[font] = (allFonts[font] || 0) + 1;
    }
  }
  lines.push('### Common Color Palettes');
  for (const [color, count] of Object.entries(allColors).sort((a, b) => b[1] - a[1]).slice(0, 10)) {
    lines.push(`- ${color} (seen on ${count} pages)`);
  }
  lines.push('');
  lines.push('### Common Fonts');
  for (const [font, count] of Object.entries(allFonts).sort((a, b) => b[1] - a[1]).slice(0, 5)) {
    lines.push(`- ${font} (seen on ${count} pages)`);
  }
  lines.push('');
  
  return lines.join('\n');
}

function estimateEffort(feature) {
  const highEffort = ['ai-background-removal', 'ai-theme-generation', 'face-filters', 'multiplayer-remote', 'mobile-app', 'analytics-dashboard'];
  const lowEffort = ['watermark', 'print-feature', 'no-signup', 'privacy-first', 'pwa', 'offline-support', 'accessibility'];
  if (highEffort.includes(feature)) return 'high';
  if (lowEffort.includes(feature)) return 'low';
  return 'medium';
}

async function main() {
  console.log('🔍 Scraping competitors...');
  const current = [];
  for (const rival of RIVALS) {
    console.log(`  Probing ${rival.name}...`);
    current.push(await probeSite(rival));
  }
  
  console.log('  Probing SnapGrid...');
  const us = await probeUs();
  
  const previous = fs.existsSync(SNAPSHOT) ? JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8')) : null;
  
  const report = generateGapReport(current, previous, us);
  fs.mkdirSync(path.dirname(GAP_REPORT), { recursive: true });
  fs.writeFileSync(GAP_REPORT, report, 'utf8');
  
  // Update snapshot with current features
  const snapshot = {
    takenAt: new Date().toISOString(),
    sites: {}
  };
  snapshot.sites[us.name] = us;
  for (const site of current) snapshot.sites[site.name] = site;
  fs.writeFileSync(SNAPSHOT, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
  
  console.log(`✅ Gap report written to ${GAP_REPORT}`);
  console.log(`📊 Snapshot updated at ${SNAPSHOT}`);
  
  // Print summary
  const missingHigh = [];
  for (const [feature, config] of Object.entries(FEATURE_PATTERNS)) {
    if (config.priority === 'high' && !us.features?.[feature]) {
      const rivalsWith = RIVALS.filter(r => {
        const site = current.find(s => s.name === r.name);
        return site?.features?.[feature];
      }).map(r => r.name);
      if (rivalsWith.length > 0) missingHigh.push({ feature, rivals: rivalsWith });
    }
  }
  
  console.log('\n📋 Summary:');
  console.log(`  High-priority gaps: ${missingHigh.length}`);
  for (const item of missingHigh) {
    console.log(`  - ${item.feature} (competitors: ${item.rivals.join(', ')})`);
  }
}

main().catch(err => {
  console.error('❌ Scraping failed:', err);
  process.exit(1);
});