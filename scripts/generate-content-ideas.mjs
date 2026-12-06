// Generate new blog post ideas based on competitor content trends
// Reads competitor-snapshot.json and generates long-tail keyword ideas
// that SnapGrid should target to outrank competitors

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SNAPSHOT = path.join(ROOT, 'docs/research/competitor-snapshot.json');
const BLOG_POSTS = path.join(ROOT, 'src/data/blog-posts.js');
const OUTPUT = path.join(ROOT, 'docs/research/content-ideas.md');

const KEYWORD_CATEGORIES = {
  'photo-strips': [
    'photo strip size guide',
    'how to make a photo strip at home',
    'photo strip layout ideas',
    'korean 4 cut photo strip',
    '6 cut photo grid layout',
    '9 cut photo dump',
    'diptych photo layout',
    'photo card polaroid style',
    'photo strip caption ideas',
    'photo strip print at home',
  ],
  'online-photobooth': [
    'free online photobooth no signup',
    'browser photo booth no download',
    'online photobooth for parties',
    'virtual photobooth for events',
    'webcam photo strip maker',
    'photo booth for bachelorette',
    'photo booth for graduation',
    'photo booth for corporate events',
    'photo booth for weddings',
    'photo booth for birthday parties',
  ],
  'competitor-comparisons': [
    'snapgrid vs bopbooth',
    'snapgrid vs rollbooth',
    'snapgrid vs photobooth-io',
    'snapgrid vs lensbooth',
    'best free online photobooth 2026',
    'top photobooth websites compared',
    'photobooth apps that don\'t require signup',
    'privacy first photobooth tools',
    'ai photobooth background removal',
    'free photo strip maker online',
  ],
  'aesthetic-themes': [
    'y2k photobooth aesthetic',
    'korean photobooth style guide',
    'vintage film photo strip look',
    'cyberpunk photobooth theme',
    'polaroid photobooth frame',
    'aesthetic photo strip ideas',
    'photo booth lighting setup',
    'photo booth backdrop ideas',
    'photo booth props diy',
    'photo booth caption generator',
  ],
  'platforms-and-trends': [
    'instagram story photo strip size',
    'tiktok photo booth trend',
    'be real dual camera photos',
    'gif boomerang photo strip',
    'photo booth social media post',
    'photo booth for influencers',
    'photo booth for content creators',
    'photo booth for marketing',
    'photo booth for real estate',
    'photo booth for small business',
  ],
};

function getExistingPosts() {
  if (!fs.existsSync(BLOG_POSTS)) return [];
  const content = fs.readFileSync(BLOG_POSTS, 'utf8');
  const slugs = [...content.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
  return slugs;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function generateIdeas(existingPosts) {
  const existingSlugs = new Set(existingPosts.map(slugify));
  const ideas = [];
  
  for (const [category, keywords] of Object.entries(KEYWORD_CATEGORIES)) {
    for (const keyword of keywords) {
      const slug = slugify(keyword);
      if (!existingSlugs.has(slug)) {
        ideas.push({
          keyword,
          slug,
          category,
          priority: category === 'competitor-comparisons' ? 'high' : 'medium',
          intent: category === 'platforms-and-trends' ? 'commercial' : 'informational',
        });
      }
    }
  }
  
  // Sort by priority
  ideas.sort((a, b) => {
    const pOrder = { high: 0, medium: 1, low: 2 };
    return pOrder[a.priority] - pOrder[b.priority];
  });
  
  return ideas;
}

function generateReport(ideas, existingCount) {
  const lines = [];
  lines.push(`# Content Ideas - ${new Date().toISOString().split('T')[0]}`);
  lines.push('');
  lines.push(`**Existing posts:** ${existingCount}`);
  lines.push(`**New ideas:** ${ideas.length}`);
  lines.push('');
  lines.push('## Priority Queue');
  lines.push('');
  
  const high = ideas.filter(i => i.priority === 'high');
  const medium = ideas.filter(i => i.priority === 'medium');
  
  lines.push(`### High Priority (${high.length})`);
  lines.push('');
  for (const idea of high) {
    lines.push(`- [ ] **${idea.keyword}** (slug: \`${idea.slug}\`) - ${idea.intent} intent`);
  }
  lines.push('');
  lines.push(`### Medium Priority (${medium.length})`);
  lines.push('');
  for (const idea of medium) {
    lines.push(`- [ ] **${idea.keyword}** (slug: \`${idea.slug}\`) - ${idea.intent} intent`);
  }
  lines.push('');
  lines.push('## Category Breakdown');
  lines.push('');
  for (const [category, items] of Object.entries(
    ideas.reduce((acc, item) => {
      const key = item.category;
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {})
  )) {
    lines.push(`### ${category} (${items.length})`);
    for (const item of items) {
      lines.push(`- \`${item.slug}\` - ${item.keyword}`);
    }
    lines.push('');
  }
  
  return lines.join('\n');
}

async function main() {
  console.log('📝 Generating content ideas...');
  
  const existingPosts = getExistingPosts();
  const ideas = generateIdeas(existingPosts);
  
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, generateReport(ideas, existingPosts.length), 'utf8');
  
  console.log(`✅ ${ideas.length} new content ideas written to ${OUTPUT}`);
  console.log(`   High priority: ${ideas.filter(i => i.priority === 'high').length}`);
  console.log(`   Medium priority: ${ideas.filter(i => i.priority === 'medium').length}`);
}

main().catch(err => {
  console.error('❌ Failed:', err);
  process.exit(1);
});