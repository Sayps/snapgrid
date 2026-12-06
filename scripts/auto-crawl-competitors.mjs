/**
 * Automated Competitor Crawler for SnapGrid
 * 
 * Uses Puppeteer to crawl competitor websites and extract:
 * - New features and layout templates
 * - Design changes and UI patterns
 * - Blog content and SEO keywords
 * - Pricing/business model changes
 * - Technical implementations
 * 
 * Runs on a schedule via cron job
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'docs/research/competitive-intel');
const CRAWL_DIR = path.join(DATA_DIR, 'crawls');
const CHANGES_DIR = path.join(DATA_DIR, 'changes');

fs.mkdirSync(CRAWL_DIR, { recursive: true });
fs.mkdirSync(CHANGES_DIR, { recursive: true });

const COMPETITOR_SITES = [
  {
    id: 'rollbooth',
    name: 'RollBooth',
    baseUrl: 'https://rollbooth.com',
    priorityPaths: [
      '/',
      '/layout',
      '/filter-cam',
      '/polaroid-booth',
      '/community-board',
      '/blog',
      '/photobooth-online',
      '/gen-z-photobooth',
      '/vintage-photobooth',
      '/photostrip-maker',
      '/build-frame',
    ],
    deepPaths: [
      '/about',
      '/contact',
      '/privacy',
      '/terms',
    ],
  },
  {
    id: 'bopbooth',
    name: 'BopBooth',
    baseUrl: 'https://bopbooth.com',
    priorityPaths: [
      '/',
      '/app.html',
      '/customize.html',
      '/korean-4-cut.html',
      '/polaroid-maker.html',
      '/photo-dump-grid.html',
      '/aesthetic-photo-filters.html',
      '/features.html',
      '/blog',
    ],
    deepPaths: [
      '/about.html',
      '/contact.html',
      '/privacy.html',
      '/terms.html',
    ],
  },
  {
    id: 'lensbooth',
    name: 'LensBooth',
    baseUrl: 'https://lensbooth.app',
    priorityPaths: [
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
    ],
    deepPaths: [
      '/about',
      '/contact',
      '/privacy',
      '/terms',
    ],
  },
  {
    id: 'photoboothOnline',
    name: 'Photobooth-Online',
    baseUrl: 'https://www.photobooth-online.com',
    priorityPaths: [
      '/',
      '/capture',
      '/templates',
      '/christmas-photo-booth',
      '/cute-photo-booth',
      '/life4cutsusa-online',
      '/graduation-photo-booth',
      '/instagram-story-photo-strips',
      '/wedding-photo-booth',
      '/long-distance-photo-booth',
      '/blog',
    ],
    deepPaths: [
      '/about',
      '/contact',
      '/privacy',
      '/terms',
    ],
  },
];

async function crawlCompetitor(site, browser) {
  const results = {
    siteId: site.id,
    siteName: site.name,
    baseUrl: site.baseUrl,
    crawledAt: new Date().toISOString(),
    pages: {},
    errors: [],
  };

  const allPaths = [...site.priorityPaths, ...site.deepPaths];
  
  for (const pagePath of allPaths) {
    const url = new URL(pagePath, site.baseUrl).href;
    const page = await browser.newPage();
    
    try {
      console.log(`  📄 Crawling ${site.name}: ${pagePath}`);
      
      // Navigate to page
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      
      // Wait for content to load
      await new Promise(r => setTimeout(r, 2000));
      
      // Get page content
      const html = await page.content();
      const text = await page.evaluate(() => document.body.innerText);
      
      // Extract structured data
      const features = extractFeatures(text, html);
      const layouts = extractLayouts(text, html);
      const blogPosts = extractBlogPosts(html);
      const designPatterns = extractDesignPatterns(html);
      const seoData = extractSeoData(html);
      
      results.pages[pagePath] = {
        url,
        features,
        layouts,
        blogPosts,
        designPatterns,
        seoData,
        textLength: text.length,
      };
      
    } catch (error) {
      console.error(`  ❌ Error crawling ${url}:`, error.message);
      results.errors.push({ page: pagePath, error: error.message });
    } finally {
      await page.close();
    }
  }
  
  return results;
}

function extractFeatures(text, html) {
  const combined = text + ' ' + html;
  const lowerText = combined.toLowerCase();
  
  const features = {
    hasMultiplayer: /multiplayer|remote.?booth|duo.?booth|squad.?booth|shoot.?together|long.?distance|join.?from.?anywhere/i.test(combined),
    hasAiBackgroundRemoval: /ai.?background|background.?removal|remove.?bg|cut.?out.?person|selfie.?segmentation|mediapipe/i.test(combined),
    hasGifBoomerang: /gif.?boomerang|boomerang|animated.?gif/i.test(combined),
    hasVideoExport: /video.?export|mp4|webm|download.?video|reels|tiktok/i.test(combined),
    hasCommunityGallery: /community|gallery|wall|featured|showcase|user.?photos|submissions/i.test(combined),
    hasDoodleMode: /doodle|draw|drawing|annotate|sketch/i.test(combined),
    hasPoseChallenges: /pose.?challenge|pose.?guide|pose.?idea|strike.?a.?pose/i.test(combined),
    hasDualCamera: /dual.?camera|front.?back|both.?camera|bereal|simultaneous/i.test(combined),
    hasPhotoShapes: /photo.?shape|shape.?mask|circle.?mask|heart.?shape|polaroid.?shape|rounded/i.test(combined),
    hasWatermark: /watermark|custom.?watermark|branding/i.test(combined),
    hasInstagramExports: /instagram.?export|9:16|1:1|story.?export|post.?export/i.test(combined),
    hasPrintFeature: /print|print.?ready|pdf|300.?dpi|bleed|crop.?marks/i.test(combined),
    hasPwa: /pwa|progressive.?web.?app|manifest|service.?worker/i.test(combined),
    hasOfflineSupport: /offline|offline.?support|works.?offline/i.test(combined),
    hasMultiLanguage: /language|translate|i18n|hreflang|中文|日本語|한국어|Français|Deutsch/i.test(combined),
    hasAccessibility: /accessibility|wcag|aria|screen.?reader|keyboard.?nav|reduced.?motion|high.?contrast/i.test(combined),
    hasFaceFilters: /face.?filter|ar.?filter|ears|glasses|makeup|beauty.?filter/i.test(combined),
    hasCustomStickers: /custom.?sticker|upload.?sticker|own.?sticker/i.test(combined),
    hasStickersDragDrop: /drag.?drop|drag.?sticker|resize.?sticker|rotate.?sticker|pinch.?to.?resize/i.test(combined),
    hasSubscription: /subscription|premium|pro|paid|upgrade|tier/i.test(combined),
    hasApiAccess: /api|developer|integration|webhook|rest/i.test(combined),
    hasWhiteLabel: /white.?label|whitelabel|business|enterprise/i.test(combined),
    hasAnalyticsDashboard: /analytics|dashboard|insights|stats|metrics/i.test(combined),
    layoutCount: 0,
    filterCount: 0,
    stickerCount: 0,
    blogPostCount: 0,
  };
  
  // Extract counts
  const layoutMatch = combined.match(/(\d+)\s*(layouts?|frames?|templates?|styles?)/i);
  if (layoutMatch) features.layoutCount = parseInt(layoutMatch[1]);
  
  const filterMatch = combined.match(/(\d+)\s*(filters?|effects?)/i);
  if (filterMatch) features.filterCount = parseInt(filterMatch[1]);
  
  const stickerMatch = combined.match(/(\d+)\s*(stickers?)/i);
  if (stickerMatch) features.stickerCount = parseInt(stickerMatch[1]);
  
  const blogMatch = combined.match(/(\d+)\s*(posts?|articles?|guides?)/i);
  if (blogMatch) features.blogPostCount = parseInt(blogMatch[1]);
  
  // Extract languages
  const langMatches = combined.match(/简体中文|繁體中文|日本語|한국어|Français|Deutsch|Español|Português|Tiếng Việt|Bahasa|हिन्दी|ไทย/gi);
  if (langMatches) {
    features.languages = [...new Set(langMatches.map(l => l.toLowerCase()))];
    features.hasMultiLanguage = true;
  }
  
  return features;
}

function extractLayouts(text, html) {
  const layouts = [];
  const combined = text + ' ' + html;
  
  const layoutKeywords = [
    '4-cut', '3-cut', '2-cut', '6-cut', '9-cut',
    'polaroid', 'instant', 'photo card', 'puri',
    'diptych', 'collage', 'grid', 'strip',
    'vintage', 'y2k', 'noir', 'cinema',
    'square', 'story', 'boomerang',
    'meme', 'frame', 'contact sheet',
    'quad', 'webcam', 'classic', 'noir',
    'gen z', 'eye cuts', 'red light',
    'low freq', 'star cuts', 'ciao',
    'glow', 'christmas', 'thanksgiving',
    'birthday', 'wedding', 'graduation',
    'halloween', 'barbie', 'pink',
    'dream', 'doll', 'penguin',
    'golden', 'evergreen', 'sepia',
    'warm negative', 'good times',
    'blue porcelain', 'bubblegum',
  ];
  
  const foundLayouts = new Set();
  
  for (const keyword of layoutKeywords) {
    const regex = new RegExp(keyword, 'gi');
    if (regex.test(combined)) {
      foundLayouts.add(keyword);
    }
  }
  
  for (const name of foundLayouts) {
    layouts.push({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      description: '',
      photoCount: name.includes('9-cut') ? 9 : name.includes('6-cut') ? 6 : name.includes('4-cut') ? 4 : name.includes('3-cut') ? 3 : name.includes('2-cut') ? 2 : 1,
      isNew: false,
      isTrending: false,
      tags: [],
      thumbnailUrl: '',
    });
  }
  
  return layouts;
}

function extractBlogPosts(html) {
  const posts = [];
  
  const blogPatterns = [
    /<a[^>]+href=["']([^"']*\/blog\/[^"']+)["'][^>]*>([^<]+)<\/a>/gi,
    /<a[^>]+href=["']([^"']*\/guides?\/[^"']+)["'][^>]*>([^<]+)<\/a>/gi,
    /<a[^>]+href=["']([^"']*\/articles?\/[^"']+)["'][^>]*>([^<]+)<\/a>/gi,
  ];
  
  for (const pattern of blogPatterns) {
    let match;
    while ((match = pattern.exec(html)) !== null) {
      const url = match[1];
      const title = match[2].trim();
      if (title.length > 10 && title.length < 200) {
        posts.push({
          title,
          url: url.startsWith('http') ? url : '',
          category: 'Blog',
          date: '',
          excerpt: '',
          keywords: [],
        });
      }
    }
  }
  
  const seen = new Set();
  return posts.filter(p => {
    if (seen.has(p.title)) return false;
    seen.add(p.title);
    return true;
  }).slice(0, 50);
}

function extractDesignPatterns(html) {
  const patterns = {
    colorPalette: [],
    fonts: [],
    borderRadius: '',
    spacing: '',
    buttonStyles: [],
    cardStyles: [],
    animations: [],
    layoutPattern: '',
  };
  
  const colorMatches = html.match(/#[0-9a-fA-F]{6}/g);
  if (colorMatches) {
    patterns.colorPalette = [...new Set(colorMatches.map(c => c.toLowerCase()))].slice(0, 20);
  }
  
  const fontMatches = html.match(/font-family\s*:\s*([^;]+)/gi);
  if (fontMatches) {
    patterns.fonts = [...new Set(fontMatches.map(f => f.replace(/font-family\s*:\s*/i, '').trim()))].slice(0, 10);
  }
  
  if (html.includes('grid') || html.includes('grid-template')) patterns.layoutPattern = 'grid';
  else if (html.includes('flex') || html.includes('flexbox')) patterns.layoutPattern = 'flexbox';
  else patterns.layoutPattern = 'unknown';
  
  if (html.includes('transition')) patterns.animations.push('CSS transitions');
  if (html.includes('animation')) patterns.animations.push('CSS animations');
  if (html.includes('framer-motion') || html.includes('motion')) patterns.animations.push('Framer Motion');
  if (html.includes('gsap')) patterns.animations.push('GSAP');
  if (html.includes('lenis')) patterns.animations.push('Lenis smooth scroll');
  
  return patterns;
}

function extractSeoData(html) {
  const seo = {
    title: '',
    description: '',
    h1: '',
    h2s: [],
    structuredData: [],
    canonicalUrl: '',
    ogTags: {},
    twitterCard: {},
  };
  
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (titleMatch) seo.title = titleMatch[1].trim();
  
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  if (descMatch) seo.description = descMatch[1].trim();
  
  const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  if (h1Match) seo.h1 = h1Match[1].trim();
  
  const h2Matches = html.match(/<h2[^>]*>([^<]+)<\/h2>/gi);
  if (h2Matches) {
    seo.h2s = h2Matches.map(h => h.replace(/<\/?h2[^>]*>/gi, '').trim()).slice(0, 20);
  }
  
  const jsonLdMatches = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  if (jsonLdMatches) {
    for (const match of jsonLdMatches) {
      const json = match.replace(/<\/?script[^>]*>/gi, '').trim();
      try {
        seo.structuredData.push(JSON.parse(json));
      } catch (e) {
        // Ignore parse errors
      }
    }
  }
  
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  if (canonicalMatch) seo.canonicalUrl = canonicalMatch[1];
  
  const ogMatches = html.match(/<meta[^>]+property=["']og:([^"']+)["'][^>]+content=["']([^"']+)["']/gi);
  if (ogMatches) {
    for (const match of ogMatches) {
      const propMatch = match.match(/property=["']og:([^"']+)["']/);
      const contentMatch = match.match(/content=["']([^"']+)["']/);
      if (propMatch && contentMatch) {
        seo.ogTags[propMatch[1]] = contentMatch[1];
      }
    }
  }
  
  const twitterMatches = html.match(/<meta[^>]+name=["']twitter:([^"']+)["'][^>]+content=["']([^"']+)["']/gi);
  if (twitterMatches) {
    for (const match of twitterMatches) {
      const nameMatch = match.match(/name=["']twitter:([^"']+)["']/);
      const contentMatch = match.match(/content=["']([^"']+)["']/);
      if (nameMatch && contentMatch) {
        seo.twitterCard[nameMatch[1]] = contentMatch[1];
      }
    }
  }
  
  return seo;
}

async function detectChanges(previousCrawl, currentCrawl) {
  const changes = {
    siteId: currentCrawl.siteId,
    detectedAt: new Date().toISOString(),
    newFeatures: [],
    removedFeatures: [],
    newLayouts: [],
    newBlogPosts: [],
    designChanges: [],
    seoChanges: [],
  };
  
  if (!previousCrawl) {
    changes.newFeatures.push('Initial crawl - no previous data');
    return changes;
  }
  
  const prevFeatures = previousCrawl.aggregatedFeatures || {};
  const currFeatures = currentCrawl.aggregatedFeatures || {};
  
  for (const [key, value] of Object.entries(currFeatures)) {
    if (prevFeatures[key] !== value) {
      if (value === true && prevFeatures[key] === false) {
        changes.newFeatures.push(key);
      } else if (value === false && prevFeatures[key] === true) {
        changes.removedFeatures.push(key);
      } else if (typeof value === 'number' && value > (prevFeatures[key] || 0)) {
        changes.newFeatures.push(`${key} increased from ${prevFeatures[key]} to ${value}`);
      }
    }
  }
  
  const prevLayouts = new Set((previousCrawl.aggregatedLayouts || []).map(l => l.name.toLowerCase()));
  const currLayouts = new Set((currentCrawl.aggregatedLayouts || []).map(l => l.name.toLowerCase()));
  
  for (const layout of currLayouts) {
    if (!prevLayouts.has(layout)) {
      changes.newLayouts.push(layout);
    }
  }
  
  const prevPosts = new Set((previousCrawl.aggregatedBlogPosts || []).map(p => p.title));
  const currPosts = new Set((currentCrawl.aggregatedBlogPosts || []).map(p => p.title));
  
  for (const post of currPosts) {
    if (!prevPosts.has(post)) {
      changes.newBlogPosts.push(post);
    }
  }
  
  return changes;
}

function aggregateCrawlData(crawlResult) {
  const aggregated = {
    features: {},
    layouts: [],
    blogPosts: [],
    designPatterns: {},
  };
  
  let featureCounts = {};
  let allLayouts = [];
  let allPosts = [];
  
  for (const [path, page] of Object.entries(crawlResult.pages)) {
    for (const [key, value] of Object.entries(page.features)) {
      if (value === true) featureCounts[key] = true;
      if (typeof value === 'number' && value > (featureCounts[key] || 0)) {
        featureCounts[key] = value;
      }
    }
    
    allLayouts.push(...page.layouts);
    allPosts.push(...page.blogPosts);
  }
  
  aggregated.features = featureCounts;
  aggregated.layouts = allLayouts;
  aggregated.blogPosts = allPosts;
  
  return aggregated;
}

async function saveCrawlResult(crawlResult) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `${crawlResult.siteId}-${timestamp}.json`;
  const filepath = path.join(CRAWL_DIR, filename);
  
  crawlResult.aggregatedFeatures = aggregateCrawlData(crawlResult).features;
  crawlResult.aggregatedLayouts = aggregateCrawlData(crawlResult).layouts;
  crawlResult.aggregatedBlogPosts = aggregateCrawlData(crawlResult).blogPosts;
  
  fs.writeFileSync(filepath, JSON.stringify(crawlResult, null, 2), 'utf8');
  fs.writeFileSync(path.join(CRAWL_DIR, `${crawlResult.siteId}-latest.json`), JSON.stringify(crawlResult, null, 2), 'utf8');
  
  return filepath;
}

async function loadPreviousCrawl(siteId) {
  const latestPath = path.join(CRAWL_DIR, `${siteId}-latest.json`);
  if (fs.existsSync(latestPath)) {
    return JSON.parse(fs.readFileSync(latestPath, 'utf8'));
  }
  return null;
}

async function saveChanges(changes) {
  if (changes.newFeatures.length === 0 && changes.newLayouts.length === 0 && changes.newBlogPosts.length === 0) {
    return null;
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `changes-${changes.siteId}-${timestamp}.json`;
  const filepath = path.join(CHANGES_DIR, filename);
  
  fs.writeFileSync(filepath, JSON.stringify(changes, null, 2), 'utf8');
  
  const changelogPath = path.join(CHANGES_DIR, 'changelog.md');
  let changelog = fs.existsSync(changelogPath) ? fs.readFileSync(changelogPath, 'utf8') : '# Competitor Changes Changelog\n\n';
  
  changelog += `\n## ${changes.siteId} - ${changes.detectedAt}\n\n`;
  
  if (changes.newFeatures.length > 0) {
    changelog += `### New Features\n`;
    for (const f of changes.newFeatures) changelog += `- ${f}\n`;
    changelog += '\n';
  }
  
  if (changes.newLayouts.length > 0) {
    changelog += `### New Layouts\n`;
    for (const l of changes.newLayouts) changelog += `- ${l}\n`;
    changelog += '\n';
  }
  
  if (changes.newBlogPosts.length > 0) {
    changelog += `### New Blog Posts\n`;
    for (const p of changes.newBlogPosts.slice(0, 10)) changelog += `- ${p}\n`;
    changelog += '\n';
  }
  
  fs.writeFileSync(changelogPath, changelog, 'utf8');
  
  return filepath;
}

async function generateSummaryReport(allResults) {
  const timestamp = new Date().toISOString().split('T')[0];
  const reportPath = path.join(DATA_DIR, `crawl-summary-${timestamp}.md`);
  
  let report = `# Competitor Crawl Summary - ${timestamp}\n\n`;
  report += `**Crawled at:** ${new Date().toISOString()}\n`;
  report += `**Sites crawled:** ${allResults.length}\n\n`;
  
  report += `## Summary by Competitor\n\n`;
  report += `| Competitor | Pages Crawled | Features Detected | Layouts Found | Blog Posts | Errors |\n`;
  report += `|------------|---------------|-------------------|---------------|------------|--------|\n`;
  
  for (const result of allResults) {
    const agg = aggregateCrawlData(result);
    const featureCount = Object.values(agg.features).filter(v => v === true).length;
    report += `| ${result.siteName} | ${Object.keys(result.pages).length} | ${featureCount} | ${agg.layouts.length} | ${agg.blogPosts.length} | ${result.errors.length} |\n`;
  }
  
  report += `\n## Detailed Findings\n\n`;
  
  for (const result of allResults) {
    report += `### ${result.siteName}\n\n`;
    
    const agg = aggregateCrawlData(result);
    
    report += `**Key Features Detected:**\n`;
    for (const [key, value] of Object.entries(agg.features)) {
      if (value === true) {
        report += `- ✅ ${key}\n`;
      } else if (typeof value === 'number' && value > 0) {
        report += `- 📊 ${key}: ${value}\n`;
      }
    }
    
    if (agg.layouts.length > 0) {
      report += `\n**Layouts Found (${agg.layouts.length}):**\n`;
      const layoutNames = [...new Set(agg.layouts.map(l => l.name))].slice(0, 30);
      for (const name of layoutNames) report += `- ${name}\n`;
    }
    
    if (agg.blogPosts.length > 0) {
      report += `\n**Recent Blog Posts (${agg.blogPosts.length}):**\n`;
      for (const post of agg.blogPosts.slice(0, 10)) {
        report += `- ${post.title}${post.url ? ` (${post.url})` : ''}\n`;
      }
    }
    
    if (result.errors.length > 0) {
      report += `\n**Errors:**\n`;
      for (const err of result.errors) {
        report += `- ${err.page}: ${err.error}\n`;
      }
    }
    
    report += `\n---\n\n`;
  }
  
  fs.writeFileSync(reportPath, report, 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'latest-summary.md'), report, 'utf8');
  
  return reportPath;
}

async function main() {
  console.log('🚀 Starting automated competitor crawl (Puppeteer)...');
  console.log(`📅 ${new Date().toISOString()}`);
  console.log(`🎯 Targets: ${COMPETITOR_SITES.map(s => s.name).join(', ')}`);
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  
  const allResults = [];
  
  try {
    for (const site of COMPETITOR_SITES) {
      console.log(`\n🔍 Crawling ${site.name}...`);
      
      try {
        const previousCrawl = await loadPreviousCrawl(site.id);
        const currentCrawl = await crawlCompetitor(site, browser);
        
        const changes = await detectChanges(previousCrawl, currentCrawl);
        
        if (changes.newFeatures.length > 0 || changes.newLayouts.length > 0 || changes.newBlogPosts.length > 0) {
          console.log(`  📢 Changes detected for ${site.name}:`);
          console.log(`     New features: ${changes.newFeatures.length}`);
          console.log(`     New layouts: ${changes.newLayouts.length}`);
          console.log(`     New blog posts: ${changes.newBlogPosts.length}`);
          await saveChanges(changes);
        } else {
          console.log(`  ✅ No significant changes for ${site.name}`);
        }
        
        const savedPath = await saveCrawlResult(currentCrawl);
        console.log(`  💾 Saved to ${savedPath}`);
        
        allResults.push(currentCrawl);
        
      } catch (error) {
        console.error(`  ❌ Failed to crawl ${site.name}:`, error.message);
      }
      
      await new Promise(r => setTimeout(r, 3000));
    }
    
    const reportPath = await generateSummaryReport(allResults);
    console.log(`\n📋 Summary report: ${reportPath}`);
    
    console.log('\n✅ Automated competitor crawl completed!');
    
  } finally {
    await browser.close();
  }
}

main().catch(err => {
  console.error('❌ Fatal error:', err);
  process.exit(1);
});