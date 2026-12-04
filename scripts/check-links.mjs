import fs from 'node:fs';
import path from 'node:path';

const root = 'dist';
const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
})(root);

function exists(route) {
  const clean = route.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return true;
  if (clean === '/') return fs.existsSync(path.join(root, 'index.html'));
  const candidates = [
    path.join(root, clean, 'index.html'),
    path.join(root, clean),
    path.join(root, clean + '.html'),
  ];
  return candidates.some((c) => fs.existsSync(c));
}

const broken = [];
const seen = new Set();
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (!href.startsWith('/')) continue;
    if (href.startsWith('//')) continue;
    const key = file + '|' + href;
    if (seen.has(key)) continue;
    seen.add(key);
    if (!exists(href)) broken.push(`${file} -> ${href}`);
  }
}

console.log('html files scanned:', files.length);
console.log('broken internal links:', broken.length ? broken : 'none');

const html = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const canonical = [...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
console.log('canonical tags:', canonical.length, '| unique:', new Set(canonical).size);
