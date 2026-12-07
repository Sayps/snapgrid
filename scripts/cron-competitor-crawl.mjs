/**
 * Cron Job Setup for Automated Competitor Intelligence
 * 
 * This script sets up a scheduled task to run the competitor crawler
 * every 2 days (as specified in the original crawler) using node-cron.
 * 
 * Usage: 
 * - Run directly: node scripts/cron-competitor-crawl.mjs
 * - Or install as Windows Task Scheduler / systemd service / cron job
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CRAWL_SCRIPT = path.join(ROOT, 'scripts/auto-crawl-competitors-mcp.mjs');
const LOG_DIR = path.join(ROOT, 'docs/research/competitive-intel/logs');
const CRON_LOG = path.join(LOG_DIR, 'cron.log');

fs.mkdirSync(LOG_DIR, { recursive: true });

// Configuration
const CRON_SCHEDULE = '0 2 */2 * *'; // Every 2 days at 2:00 AM
const TIMEZONE = 'America/New_York';

function log(message) {
  const timestamp = new Date().toISOString();
  const line = `[${timestamp}] ${message}\n`;
  fs.appendFileSync(CRON_LOG, line);
  console.log(line.trim());
}

function runCrawler() {
  return new Promise((resolve, reject) => {
    log('🕐 Starting scheduled competitor crawl...');
    
    const child = spawn('node', [CRAWL_SCRIPT], {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, NODE_OPTIONS: '--max-old-space-size=4096' },
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (data) => {
      const output = data.toString();
      stdout += output;
      // Log key progress to cron log
      if (output.includes('Phase') || output.includes('Error') || output.includes('✅') || output.includes('❌') || output.includes('completed')) {
        log(output.trim());
      }
    });

    child.stderr.on('data', (data) => {
      const output = data.toString();
      stderr += output;
      log(`[ERROR] ${output.trim()}`);
    });

    child.on('close', (code) => {
      if (code === 0) {
        log('✅ Scheduled crawl completed successfully');
        resolve({ success: true, stdout, stderr });
      } else {
        log(`❌ Scheduled crawl failed with exit code ${code}`);
        reject(new Error(`Exit code ${code}: ${stderr.slice(-500)}`));
      }
    });

    child.on('error', (err) => {
      log(`❌ Failed to spawn crawler: ${err.message}`);
      reject(err);
    });

    // Timeout after 10 minutes
    setTimeout(() => {
      child.kill('SIGTERM');
      log('⚠️ Crawler timed out after 10 minutes');
      reject(new Error('Timeout'));
    }, 10 * 60 * 1000);
  });
}

// If run directly (not as module), execute once
const isDirectRun = import.meta.url === `file://${process.argv[1]}`;

if (isDirectRun) {
  log('🔧 Running competitor crawler manually...');
  runCrawler()
    .then(() => {
      log('✅ Manual run complete');
      process.exit(0);
    })
    .catch((err) => {
      log(`❌ Manual run failed: ${err.message}`);
      process.exit(1);
    });
}

// Export for use as a module (e.g., with node-cron)
export { runCrawler, CRON_SCHEDULE, TIMEZONE, log };

/**
 * To set up as a persistent cron job:
 * 
 * Option 1: node-cron (runs within Node process)
 *   npm install node-cron
 *   Then create a persistent server that imports this and schedules it
 * 
 * Option 2: Windows Task Scheduler (recommended for Windows)
 *   schtasks /create /tn "SnapGrid Competitor Crawl" /tr "node C:\path\to\photobooth-astro\scripts\cron-competitor-crawl.mjs" /sc DAILY /mo 2 /st 02:00 /rl HIGHEST
 * 
 * Option 3: systemd timer (Linux)
 *   Create /etc/systemd/system/snapgrid-crawl.service and .timer
 * 
 * Option 4: GitHub Actions (cloud, no local machine needed)
 *   Create .github/workflows/competitor-crawl.yml with schedule: '0 2 */2 * *'
 */