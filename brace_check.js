const fs = require('fs');
const content = fs.readFileSync('C:/Users/gabri/Documents/photobooth-astro/src/pages/photobooth.astro', 'utf8');
const lines = content.split('\n');
let depth = 0, inScript = false;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('<script is:inline>')) inScript = true;
  if (inScript && line.includes('</script>')) break;
  if (!inScript) continue;
  
  const opens = (line.match(/{/g) || []).length;
  const closes = (line.match(/}/g) || []).length;
  const prevDepth = depth;
  depth += opens - closes;
  
  if (/^\s*function\s+\w+\s*\(/.test(line)) {
    if (opens === 0) console.log('Line ' + (i+1) + ': function ' + line.trim().split('(')[0].split(' ')[1] + ' starts at depth ' + prevDepth + ', will close when depth returns to ' + prevDepth);
  }
  
  if (line.match(/^\s*}/) && closes === 1 && !line.includes('//')) {
    if (depth !== prevDepth - 1) console.log('Line ' + (i+1) + ': closing brace at depth ' + prevDepth + ' -> ' + depth + ' | ' + line.trim().substring(0,40));
  }
}

console.log('\nFinal depth:', depth);