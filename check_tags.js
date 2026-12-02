const fs = require('fs');
const content = fs.readFileSync('C:/Users/gabri/Documents/photobooth-astro/src/pages/photobooth.astro', 'utf8');
const lines = content.split('\n');

let depth = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const openTags = (line.match(/<[a-zA-Z]/g) || []).filter(t => !t.includes('/>'));
  const closeTags = (line.match(/<\\/[a-zA-Z]/g) || []);
  const diff = openTags.length - closeTags.length;
  if (diff !== 0) {
    console.log('Line ' + (i+1) + ': depth=' + depth + ' ' + diff + ' -> ' + (depth+diff) + ' | ' + line.substring(0, 100));
    depth += diff;
  }
}
console.log('Final depth:', depth);