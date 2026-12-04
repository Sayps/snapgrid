// Weekly maintenance gate. Runs the build and every check script, prints only
// what regressed, and appends one line per run to docs/research/maintenance-log.md.
// Exit code is 0 when everything passes, 1 on any regression — that is what the
// scheduled automation keys off, so it works with no model in the loop.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve the project root from this file so the scheduled command works from
// any working directory the automation host happens to use.
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const CHECKS = [
  ['build', 'npm', ['run', 'build']],
  ['validate-build', 'node', ['scripts/validate-build.mjs']],
  ['check-links', 'node', ['scripts/check-links.mjs']],
  ['check-content', 'node', ['scripts/check-content.mjs']],
  ['check-schema', 'node', ['scripts/check-schema.mjs']],
  ['check-seo', 'node', ['scripts/check-seo.mjs']],
];

const results = [];
for (const [name, cmd, args] of CHECKS) {
  const run = spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: 'utf8',
    shell: process.platform === 'win32',
    timeout: 300000,
  });
  const out = ((run.stdout || '') + (run.stderr || '')).trim();
  results.push({ name, ok: run.status === 0, out });
}

const failed = results.filter((r) => !r.ok);
const pages = (() => {
  const build = results.find((r) => r.name === 'build')?.out || '';
  const m = build.match(/(\d+)\s+page\(s\) built/);
  return m ? Number(m[1]) : null;
})();

// Deployment state is measured, not assumed, but it is deliberately not fatal:
// a domain that is not connected yet is a known blocker, not a regression, and
// making the gate red for it would drown the checks that do catch regressions.
const live = spawnSync('node', ['scripts/check-live.mjs', '--json'], {
  cwd: ROOT,
  encoding: 'utf8',
  shell: process.platform === 'win32',
  timeout: 60000,
});
let liveState = 'unknown';
try {
  liveState = JSON.parse(live.stdout).verdict;
} catch {
  liveState = 'unknown';
}

const stamp = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const summary = failed.length
  ? `REGRESSION ${failed.map((f) => f.name).join(', ')}`
  : `ok ${results.length - 1}/${results.length - 1} checks`;

console.log(`${stamp}  ${summary}  pages=${pages ?? '?'}  live=${liveState}`);

if (failed.length) {
  for (const f of failed) {
    console.log(`\n=== ${f.name} failed ===`);
    // Keep the tail: the first lines are usually npm noise.
    console.log(f.out.split('\n').slice(-40).join('\n'));
  }
}

const logFile = path.join(ROOT, 'docs/research/maintenance-log.md');
fs.mkdirSync(path.dirname(logFile), { recursive: true });
if (!fs.existsSync(logFile)) {
  fs.writeFileSync(logFile, '# Maintenance log\n\nOne line per scheduled run. `ok` means build + all five checks passed.\n\n', 'utf8');
}
fs.appendFileSync(logFile, `- ${stamp} - ${summary} - pages ${pages ?? '?'} - live ${liveState}\n`, 'utf8');

process.exit(failed.length ? 1 : 0);
