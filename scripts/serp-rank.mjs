// Google position tracking for the five target queries, via Serper.dev.
//
//   node scripts/serp-rank.mjs            # print the table, append history
//   node scripts/serp-rank.mjs --json     # machine-readable only
//   node scripts/serp-rank.mjs --alert    # output only changes, for CI notifications
//
// The key is never stored in the repo. It is read from SERP_API_KEY, or from
// C:\Users\<you>\.config\snapgrid\serp-key.txt (created once, outside git).
//
// Costs one Serper credit per query, so the weekly job runs it once, not on
// every local check.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HISTORY = path.join(ROOT, 'docs/research/serp-history.json');
const BASELINE = path.join(ROOT, 'docs/research/seo-baseline-2026-12-04.md');
const JSON_ONLY = process.argv.includes('--json');

const QUERIES = [
  'free online photobooth no signup',
  'photo strip maker online free',
  'korean photobooth 4 cut online',
  'virtual photobooth for parties',
  'best online photo booth 2026',
];

const RIVALS = ['bopbooth.com', 'lensbooth.com', 'rollbooth.com', 'polaroidcam.com', 'tryphotobooth.com'];

function readKey() {
  if (process.env.SERP_API_KEY) return process.env.SERP_API_KEY.trim();
  const candidates = [
    path.join(os.homedir(), '.config', 'snapgrid', 'serp-key.txt'),
    path.join(os.homedir(), '.snapgrid-serp-key'),
  ];
  for (const file of candidates) {
    if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8').trim();
  }
  return null;
}

const key = readKey();
if (!key) {
  console.error('No Serper key. Set SERP_API_KEY or create ~/.config/snapgrid/serp-key.txt');
  process.exit(2);
}

const host = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

async function rank(query, attempts = 3) {
  let lastErr;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await rankOnce(query);
    } catch (err) {
      lastErr = err;
      if (i < attempts) await new Promise((r) => setTimeout(r, 1500 * i));
    }
  }
  throw lastErr;
}

async function rankOnce(query) {
  const res = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ q: query, num: 100, gl: 'us', hl: 'en' }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Serper ${res.status}: ${body.slice(0, 160)}`);
  }
  const data = await res.json();
  const organic = (data.organic || []).map((o) => ({
    position: o.position,
    host: host(o.link),
    url: o.link,
    title: o.title,
  }));
  const find = (domain) => organic.find((o) => o.host === domain || o.host.endsWith('.' + domain)) || null;
  return {
    query,
    total: organic.length,
    snapgrid: find('sayps.github.io'),
    rivals: Object.fromEntries(RIVALS.map((d) => [d, find(d)?.position ?? null])),
    top: organic.slice(0, 5).map((o) => `${o.position}. ${o.host}`),
  };
}

const rows = [];
for (const q of QUERIES) {
  rows.push(await rank(q));
}

const takenAt = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const hits = rows.filter((r) => r.snapgrid).length;
const snapshot = { takenAt, hits, of: rows.length, rows };

if (JSON_ONLY) {
  console.log(JSON.stringify(snapshot, null, 2));
} else {
  console.log(`google positions via serper.dev, ${takenAt}`);
  console.log('query'.padEnd(38), 'snapgrid'.padEnd(9), RIVALS.map((d) => d.split('.')[0].slice(0, 7).padEnd(8)).join(''));
  for (const r of rows) {
    console.log(
      r.query.padEnd(38),
      (r.snapgrid ? '#' + r.snapgrid.position : '-').padEnd(9),
      RIVALS.map((d) => String(r.rivals[d] ?? '-').padEnd(8)).join(''),
    );
    console.log('   top 5:', r.top.join(' | '));
  }
  console.log(`\nsnapgrid appears for ${hits}/${rows.length} queries`);
}

// History is a JSON array so a later run can chart it without parsing markdown.
const history = fs.existsSync(HISTORY) ? JSON.parse(fs.readFileSync(HISTORY, 'utf8')) : [];
history.push(snapshot);
fs.mkdirSync(path.dirname(HISTORY), { recursive: true });
fs.writeFileSync(HISTORY, JSON.stringify(history, null, 2) + '\n', 'utf8');

// Append one markdown row inside the ranking-history table, if the table exists.
if (fs.existsSync(BASELINE)) {
  const md = fs.readFileSync(BASELINE, 'utf8');
  const marker = '## Ranking history';
  if (md.includes(marker)) {
    const where = rows.map((r) => `${r.query}: ${r.snapgrid ? '#' + r.snapgrid.position : 'absent'}`).join('; ');
    const rivals = rows
      .flatMap((r) => Object.entries(r.rivals).filter(([, p]) => p).map(([d, p]) => `${d} #${p}`))
      .join(', ');
    const line = `| ${takenAt.slice(0, 10)} (Google) | ${hits}/5 | ${where} | ${rivals} | measured with serper.dev |`;
    if (!md.includes(line)) {
      const lines = md.split('\n');
      const start = lines.findIndex((l) => l.startsWith(marker));
      let lastRow = -1;
      for (let i = start; i < lines.length; i++) {
        if (lines[i].startsWith('|')) lastRow = i;
        else if (lastRow !== -1 && lines[i].trim() === '') break;
      }
      if (lastRow === -1) {
        console.log('ranking table not found; row printed above only');
      } else {
        lines.splice(lastRow + 1, 0, line);
        fs.writeFileSync(BASELINE, lines.join('\n'), 'utf8');
        console.log('inserted a Google row into docs/research/seo-baseline-2026-12-04.md');
      }
    }
  }
}

process.exit(0);
