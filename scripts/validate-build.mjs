import fs from 'node:fs';

const sm = fs.readFileSync('dist/sitemap.xml', 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log('sitemap urls:', locs.length, '| studio listed:', locs.some((u) => u.endsWith('/studio')));

const post = fs.readFileSync('dist/blog/photo-strip-sizes-and-dimensions/index.html', 'utf8');
console.log('article ld:', post.includes('BlogPosting'), '| faq ld:', post.includes('FAQPage'), '| breadcrumb:', post.includes('BreadcrumbList'));
console.log('table rendered:', post.includes('600 × 1800'));

const studio = fs.readFileSync('dist/studio/index.html', 'utf8');
console.log('studio canvas:', studio.includes('id="preview"'));
console.log('studio bundled script:', studio.includes('/_astro/') && studio.includes('<script'));

const idx = fs.readFileSync('dist/index.html', 'utf8');
console.log('home links guides:', idx.includes('/blog/'), '| home links studio:', idx.includes('/studio'));

const layouts = fs.readFileSync('dist/layouts/index.html', 'utf8');
const ids = [...layouts.matchAll(/layout=([a-z0-9-]+)/g)].map((m) => m[1]);
console.log('layout links:', [...new Set(ids)].join(', '));

const missing = [];
for (const r of locs) {
  const path = new URL(r).pathname.replace(/^\//, '');
  const file = path === '' ? 'dist/index.html' : path.endsWith('.xml') ? 'dist/' + path : 'dist/' + path + '/index.html';
  if (!fs.existsSync(file)) missing.push(path || 'home');
}
console.log('sitemap entries without a file:', missing.length ? missing : 'none');
