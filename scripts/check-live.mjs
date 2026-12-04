// Does the production domain actually serve the site we built?
//
//   node scripts/check-live.mjs          # human summary, exit 1 if not serving us
//   node scripts/check-live.mjs --json   # machine-readable
//
// Why this exists: on 2026-12-04 snapgrid.app was serving a 114-byte GoDaddy
// parking stub that redirected to /lander, while every ranking report blamed
// "index lag". A site that is not served cannot be indexed, so the deployment
// state has to be measured before any ranking number is interpreted.
//
// Verdicts:
//   serving    our pages are live and the live sitemap matches the local build
//   stale      our pages are live but the live sitemap has fewer URLs
//   parked     the domain is a registrar parking page, not our site
//   foreign    something answered, but it is not this build
//   unreachable no answer at all
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = process.env.SITE_ORIGIN || 'https://snapgrid.app';
const JSON_ONLY = process.argv.includes('--json');

const PARKING_MARKERS = [
  '/lander',
  'LANDER_SYSTEM',
  '_signalsDataLayer',
  'parking-lander',
  'window.location.href="/lander"',
];

async function get(url) {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(20000),
      headers: { 'user-agent': 'SnapGrid live check (+https://snapgrid.app)' },
    });
    return { ok: res.ok, status: res.status, body: await res.text(), url: res.url };
  } catch (err) {
    return { ok: false, status: 0, body: '', error: String(err.message || err) };
  }
}

function countSitemap(xml) {
  return (xml.match(/<loc>/g) || []).length;
}

function localSitemapCount() {
  const file = path.join(ROOT, 'dist/sitemap.xml');
  if (!fs.existsSync(file)) return null;
  return countSitemap(fs.readFileSync(file, 'utf8'));
}

const home = await get(ORIGIN + '/');
const sitemap = await get(ORIGIN + '/sitemap.xml');
const localCount = localSitemapCount();
const liveCount = sitemap.ok ? countSitemap(sitemap.body) : null;

const parkingHit = PARKING_MARKERS.find((m) => home.body.includes(m));
const hasTitle = /<title>[^<]*SnapGrid/i.test(home.body);
const hasH1 = /<h1[\s>]/i.test(home.body);

let verdict;
if (home.status === 0) verdict = 'unreachable';
else if (parkingHit) verdict = 'parked';
else if (!hasTitle && !hasH1) verdict = 'foreign';
else if (localCount !== null && liveCount !== null && liveCount < localCount) verdict = 'stale';
else verdict = 'serving';

const detail = {
  origin: ORIGIN,
  verdict,
  homeStatus: home.status,
  homeBytes: home.body.length,
  title: (home.body.match(/<title>([^<]*)<\/title>/i) || [, null])[1],
  hasH1,
  parkingMarker: parkingHit || null,
  localSitemapUrls: localCount,
  liveSitemapUrls: liveCount,
  error: home.error || sitemap.error || null,
};

if (JSON_ONLY) {
  console.log(JSON.stringify(detail, null, 2));
} else {
  const line = [
    `${ORIGIN}`,
    verdict,
    `${detail.homeStatus} ${detail.homeBytes}b`,
    `sitemap local ${localCount ?? '?'} live ${liveCount ?? '?'}`,
  ].join('  ');
  console.log(line);
  if (detail.title) console.log(`  title: ${detail.title}`);
  if (parkingHit) console.log(`  parking marker found: ${parkingHit}`);
  if (detail.error) console.log(`  error: ${detail.error}`);

  if (verdict === 'parked') {
    console.log('\n  The domain is not connected to any host. Every page of this site is');
    console.log('  unreachable, so no content or ranking work can take effect until DNS');
    console.log('  points at a deployment. See docs/research/deployment.md.');
  } else if (verdict === 'stale') {
    console.log(`\n  Live sitemap is ${localCount - liveCount} URL(s) behind the local build.`);
    console.log('  The last deployment did not include the newest pages.');
  } else if (verdict === 'foreign' || verdict === 'unreachable') {
    console.log('\n  Something other than this build answered, or nothing did.');
  }
}

process.exit(verdict === 'serving' ? 0 : 1);
