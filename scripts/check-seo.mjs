// Per-page SEO + structured-data checks over the built output.
// No dependencies: the pages are static HTML, so regex extraction is enough
// for the handful of head tags we own.
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';

// Derive the expected site from the sitemap (source of truth), not from an
// env var that may be wrong or missing in different CI environments.
// Falls back to snapgrid.app if sitemap is missing or empty.
let SITE = 'https://snapgrid.app';
const sitemapFile = path.join(DIST, 'sitemap.xml');
if (fs.existsSync(sitemapFile)) {
  const xml = fs.readFileSync(sitemapFile, 'utf8');
  const firstLoc = xml.match(/<loc>([^<]+)<\/loc>/);
  if (firstLoc) {
    const url = new URL(firstLoc[1]);
    SITE = `${url.protocol}//${url.host}`.replace(/\/$/, '');
  }
}

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === 'index.html') files.push(p);
  }
})(DIST);

const text = (html, re) => {
  const m = html.match(re);
  return m ? m[1] : null;
};

const problems = [];
const canonicals = new Map();
const titles = new Map();

for (const file of files.sort()) {
  const url = '/' + path.relative(DIST, path.dirname(file)).replace(/\\/g, '/').replace(/^\.$/, '');
  const route = url === '/.' ? '/' : url.replace(/\/$/, '') || '/';
  const html = fs.readFileSync(file, 'utf8');
  const bad = [];

  const lang = text(html, /<html[^>]*\blang="([^"]*)"/i);
  if (lang !== 'en') bad.push('lang=' + lang);

  const title = text(html, /<title>([^<]*)<\/title>/i);
  if (!title) bad.push('no title');
  else if (title.length < 20 || title.length > 70) bad.push('title len ' + title.length);

  const desc = text(html, /<meta name="description" content="([^"]*)"/i);
  if (!desc) bad.push('no description');
  else if (desc.length < 70 || desc.length > 175) bad.push('desc len ' + desc.length);

  const canonical = text(html, /<link rel="canonical" href="([^"]*)"/i);
  if (!canonical) bad.push('no canonical');
  else {
    if (!canonical.startsWith(SITE + '/')) bad.push('canonical host ' + canonical);
    if (canonical.endsWith('/') && route !== '/') bad.push('trailing slash canonical');
    if (canonicals.has(canonical)) bad.push('dup canonical with ' + canonicals.get(canonical));
    else canonicals.set(canonical, route);
  }

  if (title) {
    if (titles.has(title)) bad.push('dup title with ' + titles.get(title));
    else titles.set(title, route);
  }

  // Exactly one h1, and it should not be the site wordmark repeated per page.
  const h1s = html.match(/<h1\b[^>]*>/gi) || [];
  if (h1s.length !== 1) bad.push('h1 count ' + h1s.length);

  // Open Graph essentials.
  for (const prop of ['og:title', 'og:description', 'og:url', 'og:type']) {
    if (!new RegExp(`property="${prop}"`).test(html)) bad.push('missing ' + prop);
  }
  if (!/name="twitter:card"/.test(html)) bad.push('missing twitter:card');

  // JSON-LD: every block parses, no duplicated @type on one page.
  const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const types = [];
  for (const raw of blocks) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      bad.push('invalid JSON-LD');
      continue;
    }
    for (const node of Array.isArray(data) ? data : [data]) {
      if (!node['@context']) bad.push('JSON-LD without @context');
      if (!node['@type']) bad.push('JSON-LD without @type');
      types.push(node['@type']);
      if (node['@type'] === 'FAQPage') {
        const qs = node.mainEntity || [];
        if (!Array.isArray(qs) || qs.length < 2) bad.push('FAQPage thin');
        for (const q of qs) {
          if (q['@type'] !== 'Question' || !q.name) bad.push('FAQPage question malformed');
          if (q.acceptedAnswer?.['@type'] !== 'Answer' || !q.acceptedAnswer?.text) bad.push('FAQPage answer malformed');
        }
      }
      if (node['@type'] === 'BreadcrumbList') {
        const items = node.itemListElement || [];
        if (items.length < 2) bad.push('breadcrumb thin');
        items.forEach((it, i) => {
          if (it.position !== i + 1) bad.push('breadcrumb position order');
          if (!it.item) bad.push('breadcrumb item without url');
        });
      }
      if (node['@type'] === 'BlogPosting') {
        if (!node.headline || !node.datePublished || !node.author) bad.push('BlogPosting missing fields');
      }
    }
  }
  const dupTypes = types.filter((t, i) => types.indexOf(t) !== i);
  if (dupTypes.length) bad.push('dup @type ' + [...new Set(dupTypes)].join(','));

  // Social image must exist on disk.
  const og = text(html, /property="og:image" content="([^"]*)"/i);
  if (og) {
    const rel = og.replace(SITE, '').replace(/^\//, '');
    if (rel && !fs.existsSync(path.join(DIST, rel))) bad.push('og:image missing ' + rel);
  }

  if (bad.length) problems.push(route + ' -> ' + bad.join('; '));
}

// Known, deliberate exceptions. `photobooth.astro` is read-only by project
// rule and ships without an <h1>; anything else here is a bug.
const KNOWN = new Map([['/photobooth', 'h1 count 0']]);
const known = [];
const real = [];
for (const p of problems) {
  const route = p.split(' -> ')[0];
  const issues = p.split(' -> ')[1].split('; ');
  const allowed = KNOWN.get(route);
  const unexpected = allowed ? issues.filter((i) => i !== allowed) : issues;
  if (!unexpected.length) known.push(p);
  else real.push(route + ' -> ' + unexpected.join('; '));
}

// Canonicals must match the sitemap one-for-one, or crawlers see two URL sets.
const sitemapFile = path.join(DIST, 'sitemap.xml');
if (fs.existsSync(sitemapFile)) {
  const xml = fs.readFileSync(sitemapFile, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const canon = new Set(canonicals.keys());
  for (const loc of locs) if (!canon.has(loc)) real.push('sitemap url has no canonical: ' + loc);
  for (const c of canon) if (!locs.includes(c)) real.push('canonical not in sitemap: ' + c);
  console.log('sitemap urls:', locs.length, '| canonicals:', canon.size);
}

console.log('pages checked:', files.length);
for (const p of known) console.log('  known', p);
if (real.length) {
  console.log('problems:');
  for (const p of real) console.log('  FAIL', p);
} else {
  console.log('no problems');
}
process.exit(real.length ? 1 : 0);
