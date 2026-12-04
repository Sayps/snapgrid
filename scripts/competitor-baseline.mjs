// Competitor snapshot: what each rival site publishes, measured the same way
// every week. Fetch-based so it runs in CI with no browser and no API key.
//
//   node scripts/competitor-baseline.mjs            # refresh + print diffs
//   node scripts/competitor-baseline.mjs --json     # machine-readable only
//
// Writes docs/research/competitor-snapshot.json (the baseline) and prints only
// what changed since the last run, so a scheduled job can stay quiet.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SNAPSHOT = path.join(ROOT, 'docs/research/competitor-snapshot.json');
const JSON_ONLY = process.argv.includes('--json');

const RIVALS = [
  { name: 'BopBooth', origin: 'https://bopbooth.com' },
  { name: 'LensBooth', origin: 'https://lensbooth.com' },
  { name: 'RollBooth', origin: 'https://rollbooth.com' },
];

const US = { name: 'SnapGrid', origin: 'https://snapgrid.app' };

// Feature keywords we care about, checked against the rendered HTML.
const FEATURES = {
  'ai-background-removal': /background\s*(remov|eras)|remove\s*background/i,
  gif: /\bgif\b/i,
  boomerang: /boomerang/i,
  video: /\bvideo\b/i,
  webcam: /webcam|getUserMedia|camera/i,
  filters: /\bfilters?\b/i,
  stickers: /stickers?/i,
  layouts: /layouts?/i,
  print: /\bprint/i,
  pdf: /\bpdf\b/i,
  png: /\bpng\b/i,
  'story-9-16': /9\s*[:x]\s*16|story\s*format/i,
  watermark: /watermark/i,
  privacy: /privacy|on your device|never uploaded/i,
  'no-signup': /no\s*sign\s*up|no\s*signup|without\s*signing\s*up/i,
  multiplayer: /multiplayer|remote\s*booth|duo\s*mode|squad/i,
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

const text = (html, re) => {
  const m = html.match(re);
  return m ? m[1].replace(/\s+/g, ' ').trim() : null;
};

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function probe(site) {
  const home = await get(site.origin + '/');
  const result = {
    name: site.name,
    origin: site.origin,
    reachable: home.ok,
    status: home.status ?? null,
  };
  if (!home.ok) {
    result.error = home.error || 'HTTP ' + home.status;
    return result;
  }

  const html = home.body;
  const visible = stripTags(html);
  result.finalUrl = home.finalUrl;
  result.landingPageOnly = /\/lander\/?$/.test(new URL(home.finalUrl).pathname) || visible.split(/\s+/).length < 20;
  result.title = text(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  result.description = text(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  result.h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1])).filter(Boolean);
  result.h2Count = (html.match(/<h2\b/gi) || []).length;
  result.wordCount = visible.split(/\s+/).filter(Boolean).length;
  result.features = Object.entries(FEATURES)
    .filter(([, re]) => re.test(visible))
    .map(([k]) => k);

  // How much long-tail surface does the site publish?
  const sitemap = await get(site.origin + '/sitemap.xml');
  if (sitemap.ok) {
    const locs = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    result.sitemapUrls = locs.length;
    // Rivals publish guides as /blog-slug, /blog/slug or /guides/slug — count
    // all three shapes, or the comparison silently under-reports them.
    result.guideUrls = locs.filter((u) => /\/blog[-_/]|\/guides?[-_/]|\/articles?[-_/]|\/learn[-_/]/i.test(u)).length;
  } else {
    result.sitemapUrls = null;
    result.guideUrls = null;
  }

  const llms = await get(site.origin + '/llms.txt');
  result.hasLlmsTxt = llms.ok;
  if (llms.ok) result.llmsChars = llms.body.length;

  const robots = await get(site.origin + '/robots.txt');
  result.hasRobots = robots.ok;
  if (robots.ok) result.robotsSitemap = /sitemap:/i.test(robots.body);
  return result;
}

async function probeUs() {
  // Our own numbers come from the build output, not the network.
  const dist = path.join(ROOT, 'dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    console.error('dist/index.html is missing - run `npm run build` first.');
    process.exit(1);
  }
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const sitemapFile = path.join(dist, 'sitemap.xml');
  const locs = fs.existsSync(sitemapFile)
    ? [...fs.readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    : [];
  const visible = stripTags(html);
  return {
    name: US.name,
    origin: US.origin,
    reachable: true,
    title: text(html, /<title[^>]*>([\s\S]*?)<\/title>/i),
    description: text(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i),
    h1: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1])).filter(Boolean),
    h2Count: (html.match(/<h2\b/gi) || []).length,
    wordCount: visible.split(/\s+/).filter(Boolean).length,
    features: Object.entries(FEATURES)
      .filter(([, re]) => re.test(visible))
      .map(([k]) => k),
    sitemapUrls: locs.length,
    guideUrls: locs.filter((u) => /\/blog\//i.test(u)).length,
    // Measure the files the site actually serves, not the repo layout: llms.txt
    // lived at the repo root for weeks without ever being deployed.
    hasLlmsTxt: fs.existsSync(path.join(ROOT, 'dist/llms.txt')),
    llmsChars: fs.existsSync(path.join(ROOT, 'dist/llms.txt')) ? fs.readFileSync(path.join(ROOT, 'dist/llms.txt'), 'utf8').length : 0,
    hasRobots: fs.existsSync(path.join(ROOT, 'dist/robots.txt')),
    robotsSitemap: fs.existsSync(path.join(ROOT, 'dist/robots.txt'))
      ? /sitemap:/i.test(fs.readFileSync(path.join(ROOT, 'dist/robots.txt'), 'utf8'))
      : false,
  };
}

const FIELDS = ['title', 'description', 'h1', 'h2Count', 'wordCount', 'sitemapUrls', 'guideUrls', 'features', 'hasLlmsTxt', 'hasRobots'];

const current = { takenAt: new Date().toISOString(), sites: {} };
current.sites[US.name] = await probeUs();
for (const rival of RIVALS) current.sites[rival.name] = await probe(rival);

const previous = fs.existsSync(SNAPSHOT) ? JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8')) : null;

// Diff against the stored baseline: only changes are reported.
const changes = [];
if (previous) {
  for (const [name, site] of Object.entries(current.sites)) {
    const before = previous.sites?.[name];
    if (!before) {
      changes.push(`${name}: new to the baseline`);
      continue;
    }
    for (const field of FIELDS) {
      const a = JSON.stringify(before[field]);
      const b = JSON.stringify(site[field]);
      if (a !== b) changes.push(`${name}.${field}: ${a} -> ${b}`);
    }
    if (before.reachable !== site.reachable) {
      changes.push(`${name}.reachable: ${before.reachable} -> ${site.reachable}`);
    }
  }
}

// Only rewrite the tracked snapshot when a measured field actually changed, so
// a weekly run with nothing new leaves the working tree clean. `takenAt` is the
// last content change; the run itself is recorded in maintenance-log.md.
fs.mkdirSync(path.dirname(SNAPSHOT), { recursive: true });
const unchanged = previous && changes.length === 0;
if (!unchanged) {
  fs.writeFileSync(SNAPSHOT, JSON.stringify(current, null, 2) + '\n', 'utf8');
}

if (JSON_ONLY) {
  console.log(JSON.stringify(current, null, 2));
  process.exit(0);
}

console.log(`checked ${current.takenAt}`);
for (const [name, s] of Object.entries(current.sites)) {
  console.log(
    [
      name.padEnd(10),
      s.reachable ? 'up  ' : 'DOWN',
      `pages=${s.sitemapUrls ?? '?'}`.padEnd(10),
      `guides=${s.guideUrls ?? '?'}`.padEnd(11),
      `words=${s.wordCount ?? '?'}`.padEnd(11),
      `h2=${s.h2Count ?? '?'}`.padEnd(7),
      `llms=${s.hasLlmsTxt ? 'y' : 'n'}`,
    ].join(' '),
  );
}
console.log(
  previous
    ? `\nchanges since ${previous.takenAt}: ${changes.length}${unchanged ? ' (snapshot untouched)' : ''}`
    : '\nbaseline created',
);
for (const c of changes) console.log('  ' + c);
