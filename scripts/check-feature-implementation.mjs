/**
 * Feature Implementation Checker for SnapGrid
 * 
 * Verifies that planned features are actually implemented
 * in the photobooth.astro file and checks for regressions
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PHOTOBOOTH_FILE = path.join(ROOT, 'src/pages/photobooth.astro');
const FEATURES_DIR = path.join(ROOT, 'docs/research/competitive-intel');
const STATE_DIR = path.join(ROOT, '.automation-state');

fs.mkdirSync(FEATURES_DIR, { recursive: true });
fs.mkdirSync(STATE_DIR, { recursive: true });

const PLANNED_FEATURES = [
  // Core photobooth features
  { id: 'camera-access', name: 'Camera Access', pattern: /getUserMedia|navigator\.mediaDevices/, required: true },
  { id: 'photo-capture', name: 'Photo Capture', pattern: /capture|takePhoto|snap/, required: true },
  { id: 'countdown-timer', name: 'Countdown Timer', pattern: /countdown|3.*second|timer/, required: true },
  { id: 'layout-selector', name: 'Layout Selector', pattern: /layout|LAYOUTS|layoutSelector/, required: true },
  { id: 'filter-system', name: 'Filter System', pattern: /filter|FILTERS|applyFilter/, required: true },
  { id: 'sticker-system', name: 'Sticker System', pattern: /sticker|STICKERS|dragDrop/, required: true },
  { id: 'text-overlay', name: 'Text Overlay', pattern: /caption|text.*overlay|customText/, required: true },
  { id: 'watermark', name: 'Custom Watermark', pattern: /watermark|Watermark/, required: true },
  { id: 'date-overlay', name: 'Date Overlay', pattern: /date.*overlay|timestamp|DateOverlay/, required: true },
  { id: 'photo-shapes', name: 'Photo Shapes', pattern: /shape|Shape|circle|heart|polaroid|rounded/, required: true },
  { id: 'reposition-crop', name: 'Photo Reposition/Crop', pattern: /reposition|crop|zoom|pan/, required: true },
  { id: 'ai-bg-removal', name: 'AI Background Removal', pattern: /background.*removal|removeBg|mediapipe|selfieSegmentation/i, required: true },
  { id: 'dual-camera', name: 'Dual Camera (BeReal)', pattern: /dualCamera|frontBack|bothCameras|beReal/i, required: true },
  { id: 'gif-boomerang', name: 'GIF Boomerang Export', pattern: /boomerang|gifBoomerang|animatedGif/i, required: true },
  { id: 'video-export', name: 'Video Export', pattern: /videoExport|mp4|webm|MediaRecorder/i, required: false },
  { id: 'instagram-exports', name: 'Instagram Exports (9:16, 1:1)', pattern: /instagram|9:16|1:1|storyExport|postExport/i, required: true },
  { id: 'print-feature', name: 'Print Feature', pattern: /print|Print|pdf|300dpi/i, required: true },
  { id: 'community-gallery', name: 'Community Gallery', pattern: /community|gallery|wall|featured/i, required: true },
  { id: 'doodle-mode', name: 'Doodle/Drawing Mode', pattern: /doodle|draw|canvas|annotation/i, required: true },
  { id: 'pose-challenges', name: 'Pose Challenges', pattern: /pose.*challenge|poseGuide|poseIdeas/i, required: true },
  { id: 'face-filters', name: 'Face Filters', pattern: /faceFilter|arFilter|faceMesh|landmark|face.*filter/i, required: false },
  { id: 'custom-stickers', name: 'Custom Sticker Upload', pattern: /customSticker|uploadSticker|fileInput|sticker.*upload/i, required: false },
  { id: 'stickers-drag-drop', name: 'Sticker Drag/Drop/Resize', pattern: /drag.*drop|resize.*sticker|rotate.*sticker|transform/i, required: true },
  { id: 'pwa-manifest', name: 'PWA Manifest', pattern: /manifest|webmanifest/, required: true },
  { id: 'service-worker', name: 'Service Worker', pattern: /serviceWorker|sw\.js|register.*serviceWorker/i, required: true },
  { id: 'offline-support', name: 'Offline Support', pattern: /offline|cache|CacheStorage/i, required: true },
  { id: 'accessibility', name: 'Accessibility (WCAG)', pattern: /aria-|role=|tabindex|screenReader|accessibility/i, required: true },
  { id: 'multi-language', name: 'Multi-language Support', pattern: /i18n|translate|language|hreflang/i, required: false },
  { id: 'share-modal', name: 'Share Modal', pattern: /shareModal|nativeShare|clipboard|download/i, required: true },
  { id: 'analytics', name: 'Analytics/Events', pattern: /analytics|gtag|event.*track|plausible/i, required: false },
  { id: 'json-ld-schema', name: 'JSON-LD Schema', pattern: /application\/ld\+json|SoftwareApplication/i, required: true },
  { id: 'seo-pages', name: 'SEO Landing Pages', pattern: /seo-pages|seoPages|landingPage|seoPages\.js/i, required: true },
  { id: 'blog-posts', name: 'Blog Posts (50+)', pattern: /blogPosts|blog.*posts|blog-posts\.js/i, required: true },
  { id: 'dark-mode', name: 'Dark Mode Support', pattern: /darkMode|prefers-color-scheme|color-scheme/i, required: false },
  { id: 'reduced-motion', name: 'Reduced Motion', pattern: /prefers-reduced-motion|reducedMotion|motion-reduce/i, required: false },
  { id: 'keyboard-nav', name: 'Keyboard Navigation', pattern: /tabindex|keydown|keyboard|focus/i, required: true },
  { id: 'touch-support', name: 'Touch Support', pattern: /touch|pointer|gesture/i, required: true },
  { id: 'responsive', name: 'Responsive Design', pattern: /media.*query|@media|responsive|mobile/i, required: true },
  { id: 'performance', name: 'Performance Optimizations', pattern: /lazy|defer|preload|intersectionObserver/i, required: true },
  { id: 'error-handling', name: 'Error Handling', pattern: /try.*catch|error|ErrorBoundary|fallback/i, required: true },
  { id: 'state-management', name: 'State Management', pattern: /state|useState|useReducer|context/i, required: true },
  { id: 'local-storage', name: 'LocalStorage Persistence', pattern: /localStorage|sessionStorage|IndexedDB/i, required: true },
  { id: 'web-workers', name: 'Web Workers', pattern: /Worker|worker|offscreenCanvas/i, required: false },
  { id: 'wasm', name: 'WASM/ML Models', pattern: /wasm|tensorflow|mediapipe|onnx/i, required: true },
];

const LAYOUT_KEYS = [
  'classic',
  'vintage',
  'square',
  'booth',
  'burst',
  'framed',
  'polaroid',
  'cinematic',
  'duo',
  '6-cut',
  '9-cut',
  'photo-card',
  'puri-4-cut',
  'diptych',
  '3-cut',
  '2-cut',
  'story-strip',
  'square-collage',
  '1-large-3-small',
  '2x2-grid',
  '4-plus-1',
  'double-polaroid',
  'tilted-trio',
  'solo-polaroid',
  'photo-card-instax',
  'solo-shot',
  'gif-boomerang',
];

function checkFileExists(filepath) {
  return fs.existsSync(filepath);
}

function readFile(filepath) {
  return fs.readFileSync(filepath, 'utf8');
}

function checkPattern(content, pattern) {
  return pattern.test(content);
}

function checkFilePattern(filepath, pattern) {
  if (!fs.existsSync(filepath)) return false;
  const content = fs.readFileSync(filepath, 'utf8');
  return pattern.test(content);
}

function extractLayouts(content) {
  const found = [];
  for (const key of LAYOUT_KEYS) {
    // Check for layout definition or reference
    const patterns = [
      new RegExp(`['"]${key}['"]\\s*:`, 'i'),
      new RegExp(`id['"]?\\s*[:=]\\s*['"]${key}['"]`, 'i'),
      new RegExp(`'${key}'|"${key}"`, 'i'),
    ];
    
    if (patterns.some(p => p.test(content))) {
      found.push(key);
    }
  }
  return found;
}

function extractFilters(content) {
  const filterSection = content.match(/FILTERS?\s*[=:]\s*\[([\s\S]*?)\]/i);
  if (!filterSection) return [];
  
  const filterNames = filterSection[1].match(/'([^']+)'|"([^"]+)"/g);
  return filterNames ? filterNames.map(f => f.replace(/['"]/g, '')) : [];
}

function extractStickers(content) {
  const stickerSection = content.match(/STICKERS?\s*[=:]\s*\[([\s\S]*?)\]/i);
  if (!stickerSection) return [];
  
  const stickerNames = stickerSection[1].match(/'([^']+)'|"([^"]+)"/g);
  return stickerNames ? stickerNames.map(s => s.replace(/['"]/g, '')) : [];
}

async function main() {
  console.log('🔍 Feature Implementation Check');
  console.log('================================');
  console.log(`📅 ${new Date().toISOString()}`);
  
  if (!checkFileExists(PHOTOBOOTH_FILE)) {
    console.error('❌ photobooth.astro not found!');
    process.exit(1);
  }
  
  const content = readFile(PHOTOBOOTH_FILE);
  console.log(`📄 File size: ${(content.length / 1024).toFixed(1)} KB`);
  
  const results = {
    timestamp: new Date().toISOString(),
    fileSize: content.length,
    features: [],
    layouts: [],
    filters: [],
    stickers: [],
    summary: {
      total: PLANNED_FEATURES.length,
      implemented: 0,
      missing: 0,
      requiredMissing: 0,
      optionalMissing: 0,
    },
  };
  
  // Check each planned feature
  for (const feature of PLANNED_FEATURES) {
    let implemented = false;
    
    // Special handling for features that exist in data files
    if (feature.id === 'seo-pages') {
      implemented = checkFilePattern(
        path.join(ROOT, 'src/data/seo-pages.js'),
        /slug:|export.*seoPages|seoPages/
      );
    } else if (feature.id === 'blog-posts') {
      implemented = checkFilePattern(
        path.join(ROOT, 'src/data/blog-posts.js'),
        /slug:|export.*blogPosts|blogPosts/
      );
    } else {
      implemented = checkPattern(content, feature.pattern);
    }
    
    const result = {
      id: feature.id,
      name: feature.name,
      required: feature.required,
      implemented,
      pattern: feature.pattern.toString(),
    };
    
    results.features.push(result);
    
    if (implemented) {
      results.summary.implemented++;
      console.log(`   ✅ ${feature.name}`);
    } else {
      results.summary.missing++;
      if (feature.required) {
        results.summary.requiredMissing++;
        console.log(`   ❌ ${feature.name} (REQUIRED)`);
      } else {
        results.summary.optionalMissing++;
        console.log(`   ⚠️  ${feature.name} (optional)`);
      }
    }
  }
  
  // Extract layouts
  results.layouts = extractLayouts(content);
  console.log(`\n📐 Layouts found: ${results.layouts.length}`);
  console.log(`   ${results.layouts.join(', ')}`);
  
  // Check for missing expected layouts
  const missingLayouts = LAYOUT_KEYS.filter(k => !results.layouts.includes(k));
  if (missingLayouts.length > 0) {
    console.log(`   Missing expected: ${missingLayouts.slice(0, 10).join(', ')}${missingLayouts.length > 10 ? '...' : ''}`);
  }
  
  // Extract filters
  results.filters = extractFilters(content);
  console.log(`\n🎨 Filters found: ${results.filters.length}`);
  if (results.filters.length > 0) {
    console.log(`   ${results.filters.slice(0, 20).join(', ')}${results.filters.length > 20 ? '...' : ''}`);
  }
  
  // Extract stickers
  results.stickers = extractStickers(content);
  console.log(`\n🎭 Stickers found: ${results.stickers.length}`);
  if (results.stickers.length > 0) {
    console.log(`   ${results.stickers.slice(0, 20).join(', ')}${results.stickers.length > 20 ? '...' : ''}`);
  }
  
  // Check blog posts
  const blogPostsFile = path.join(ROOT, 'src/data/blog-posts.js');
  if (checkFileExists(blogPostsFile)) {
    const blogContent = readFile(blogPostsFile);
    const postCount = (blogContent.match(/slug:/g) || []).length;
    console.log(`\n📝 Blog posts: ${postCount}`);
    results.blogPostCount = postCount;
  }
  
  // Check SEO pages
  const seoPagesFile = path.join(ROOT, 'src/data/seo-pages.js');
  if (checkFileExists(seoPagesFile)) {
    const seoContent = readFile(seoPagesFile);
    const pageCount = (seoContent.match(/slug:/g) || []).length;
    console.log(`📄 SEO pages: ${pageCount}`);
    results.seoPageCount = pageCount;
  }
  
  // Summary
  console.log('\n📊 Summary');
  console.log('==========');
  console.log(`Total features checked: ${results.summary.total}`);
  console.log(`✅ Implemented: ${results.summary.implemented}`);
  console.log(`❌ Missing (required): ${results.summary.requiredMissing}`);
  console.log(`⚠️  Missing (optional): ${results.summary.optionalMissing}`);
  console.log(`📐 Layouts: ${results.layouts.length}/${LAYOUT_KEYS.length}`);
  console.log(`🎨 Filters: ${results.filters.length}`);
  console.log(`🎭 Stickers: ${results.stickers.length}`);
  console.log(`📝 Blog posts: ${results.blogPostCount || 'N/A'}`);
  console.log(`📄 SEO pages: ${results.seoPageCount || 'N/A'}`);
  
  const implementationRate = (results.summary.implemented / results.summary.total * 100).toFixed(1);
  console.log(`\n📈 Implementation rate: ${implementationRate}%`);
  
  // Save results
  const outputPath = path.join(FEATURES_DIR, `feature-check-${new Date().toISOString().split('T')[0]}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf8');
  fs.writeFileSync(path.join(STATE_DIR, 'last-feature-check.json'), JSON.stringify(results, null, 2), 'utf8');
  
  console.log(`\n💾 Results saved: ${outputPath}`);
  
  // Compare with previous
  const previousPath = path.join(STATE_DIR, 'previous-feature-check.json');
  if (fs.existsSync(previousPath)) {
    const previous = JSON.parse(fs.readFileSync(previousPath, 'utf8'));
    
    const newlyImplemented = results.features
      .filter(f => f.implemented && !previous.features.find(p => p.id === f.id && p.implemented))
      .map(f => f.name);
    
    const regressed = results.features
      .filter(f => !f.implemented && previous.features.find(p => p.id === f.id && p.implemented))
      .map(f => f.name);
    
    if (newlyImplemented.length > 0) {
      console.log(`\n🎉 Newly implemented: ${newlyImplemented.join(', ')}`);
    }
    
    if (regressed.length > 0) {
      console.log(`\n⚠️  Regressions detected: ${regressed.join(', ')}`);
    }
  }
  
  // Save as previous for next run
  fs.writeFileSync(previousPath, JSON.stringify(results, null, 2), 'utf8');
  
  // Exit with error if required features missing
  if (results.summary.requiredMissing > 0) {
    console.log('\n❌ Required features missing - check implementation');
    process.exit(1);
  }
  
  console.log('\n✅ Feature check passed!');
}

main().catch(err => {
  console.error('❌ Fatal error:', err);
  process.exit(1);
});