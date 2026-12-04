import fs from 'node:fs';

function schemas(file) {
  const html = fs.readFileSync(file, 'utf8');
  const out = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(m[1]);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of arr) out.push(item['@type']);
    } catch (e) {
      out.push('INVALID: ' + e.message);
    }
  }
  return out;
}

for (const f of ['dist/index.html', 'dist/duo-photobooth/index.html', 'dist/blog/photo-booth-lighting-guide/index.html']) {
  console.log(f, '->', schemas(f).join(', ') || 'none');
}
