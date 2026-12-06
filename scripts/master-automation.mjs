/**
 * Master Automation Orchestrator for SnapGrid
 * 
 * This script coordinates all automated tasks:
 * 1. Competitor crawling and intelligence gathering
 * 2. SERP rank tracking
 * 3. Content gap analysis
 * 4. Feature implementation tracking
 * 5. Build and deploy verification
 * 6. Performance monitoring
 * 
 * Runs via cron jobs and can be triggered manually
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LOGS_DIR = path.join(ROOT, 'logs');
const STATE_DIR = path.join(ROOT, '.automation-state');

fs.mkdirSync(LOGS_DIR, { recursive: true });
fs.mkdirSync(STATE_DIR, { recursive: true });

const TASKS = {
  competitorCrawl: {
    name: 'Competitor Crawl & Intelligence',
    script: 'auto-crawl-competitors.mjs',
    schedule: '0 2 * * *', // Daily at 2 AM UTC
    timeout: 300000, // 5 minutes
    enabled: true,
  },
  serpTracking: {
    name: 'SERP Rank Tracking',
    script: 'serp-rank.mjs',
    schedule: '0 3 * * 1', // Weekly on Monday at 3 AM UTC
    timeout: 120000,
    enabled: true,
  },
  contentGapAnalysis: {
    name: 'Content Gap Analysis',
    script: 'generate-content-ideas.mjs',
    schedule: '0 4 * * 1', // Weekly on Monday at 4 AM UTC
    timeout: 60000,
    enabled: true,
  },
  competitiveIntelReport: {
    name: 'Competitive Intelligence Report',
    script: 'competitive-intelligence.js',
    schedule: '0 5 * * 1', // Weekly on Monday at 5 AM UTC
    timeout: 60000,
    enabled: true,
  },
  buildAndDeploy: {
    name: 'Build & Deploy Verification',
    script: 'build-and-deploy.mjs',
    schedule: '0 6 * * *', // Daily at 6 AM UTC
    timeout: 180000,
    enabled: true,
  },
  performanceAudit: {
    name: 'Lighthouse Performance Audit',
    script: 'lighthouse-audit.mjs',
    schedule: '0 7 * * 0', // Weekly on Sunday at 7 AM UTC
    timeout: 300000,
    enabled: true,
  },
  featureImplementationCheck: {
    name: 'Feature Implementation Check',
    script: 'check-feature-implementation.mjs',
    schedule: '0 8 * * 1', // Weekly on Monday at 8 AM UTC
    timeout: 60000,
    enabled: true,
  },
};

async function runTask(taskId, task) {
  const startTime = Date.now();
  const logFile = path.join(LOGS_DIR, `${taskId}-${new Date().toISOString().replace(/[:.]/g, '-')}.log`);
  
  console.log(`\n🔄 Running: ${task.name}`);
  console.log(`   Script: ${task.script}`);
  console.log(`   Log: ${logFile}`);
  
  const logStream = fs.createWriteStream(logFile, { flags: 'a' });
  logStream.write(`=== ${task.name} started at ${new Date().toISOString()} ===\n`);
  
  return new Promise((resolve, reject) => {
    const child = spawn('node', [path.join(ROOT, 'scripts', task.script)], {
      cwd: ROOT,
      timeout: task.timeout,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    
    let stdout = '';
    let stderr = '';
    
    child.stdout.on('data', (data) => {
      const text = data.toString();
      stdout += text;
      logStream.write(`[STDOUT] ${text}`);
      console.log(`   ${text.trim()}`);
    });
    
    child.stderr.on('data', (data) => {
      const text = data.toString();
      stderr += text;
      logStream.write(`[STDERR] ${text}`);
      console.error(`   ${text.trim()}`);
    });
    
    child.on('close', (code) => {
      const duration = Date.now() - startTime;
      const success = code === 0;
      
      logStream.write(`\n=== Completed in ${duration}ms with exit code ${code} ===\n`);
      logStream.end();
      
      // Update task state
      const stateFile = path.join(STATE_DIR, `${taskId}.json`);
      const state = {
        taskId,
        lastRun: new Date().toISOString(),
        duration,
        success,
        exitCode: code,
        stdout: stdout.slice(-5000),
        stderr: stderr.slice(-5000),
      };
      fs.writeFileSync(stateFile, JSON.stringify(state, null, 2), 'utf8');
      
      if (success) {
        console.log(`   ✅ Completed in ${duration}ms`);
        resolve({ success: true, duration, stdout, stderr });
      } else {
        console.log(`   ❌ Failed after ${duration}ms (exit code: ${code})`);
        resolve({ success: false, duration, stdout, stderr, exitCode: code });
      }
    });
    
    child.on('error', (err) => {
      logStream.write(`\n=== Error: ${err.message} ===\n`);
      logStream.end();
      reject(err);
    });
  });
}

async function runAllTasks() {
  console.log('🤖 Master Automation Starting');
  console.log('===============================');
  console.log(`📅 ${new Date().toISOString()}`);
  console.log(`📁 Working directory: ${ROOT}`);
  
  const results = {};
  
  for (const [taskId, task] of Object.entries(TASKS)) {
    if (!task.enabled) {
      console.log(`\n⏭️  Skipping ${task.name} (disabled)`);
      results[taskId] = { skipped: true };
      continue;
    }
    
    try {
      results[taskId] = await runTask(taskId, task);
    } catch (error) {
      console.error(`\n❌ Task ${task.name} threw error:`, error.message);
      results[taskId] = { success: false, error: error.message };
    }
  }
  
  // Generate summary
  const summary = {
    runAt: new Date().toISOString(),
    totalTasks: Object.keys(TASKS).length,
    successful: Object.values(results).filter(r => r.success).length,
    failed: Object.values(results).filter(r => r.success === false).length,
    skipped: Object.values(results).filter(r => r.skipped).length,
    results,
  };
  
  const summaryPath = path.join(LOGS_DIR, `automation-summary-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2), 'utf8');
  
  // Print summary
  console.log('\n📊 Automation Summary');
  console.log('=====================');
  console.log(`✅ Successful: ${summary.successful}`);
  console.log(`❌ Failed: ${summary.failed}`);
  console.log(`⏭️  Skipped: ${summary.skipped}`);
  console.log(`📝 Summary saved: ${summaryPath}`);
  
  // Check for critical failures
  const criticalFailures = Object.entries(results)
    .filter(([id, r]) => r.success === false && TASKS[id].enabled)
    .map(([id]) => TASKS[id].name);
  
  if (criticalFailures.length > 0) {
    console.log('\n⚠️  Critical failures:');
    for (const name of criticalFailures) {
      console.log(`   - ${name}`);
    }
  }
  
  return summary;
}

async function runSpecificTask(taskId) {
  const task = TASKS[taskId];
  if (!task) {
    throw new Error(`Unknown task: ${taskId}`);
  }
  
  console.log(`🎯 Running specific task: ${task.name}`);
  return await runTask(taskId, task);
}

async function getTaskStatus() {
  console.log('📋 Task Status');
  console.log('==============');
  
  for (const [taskId, task] of Object.entries(TASKS)) {
    const stateFile = path.join(STATE_DIR, `${taskId}.json`);
    let status = 'Never run';
    
    if (fs.existsSync(stateFile)) {
      const state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
      const lastRun = new Date(state.lastRun);
      const now = new Date();
      const hoursAgo = (now - lastRun) / (1000 * 60 * 60);
      
      status = `${state.success ? '✅' : '❌'} Last run: ${lastRun.toLocaleString()} (${hoursAgo.toFixed(1)}h ago, ${state.duration}ms)`;
    }
    
    console.log(`  ${task.enabled ? '🟢' : '🔴'} ${task.name}: ${status}`);
    console.log(`     Schedule: ${task.schedule}`);
    console.log(`     Script: ${task.script}`);
  }
}

async function enableTask(taskId) {
  TASKS[taskId].enabled = true;
  await saveTasksConfig();
  console.log(`✅ Enabled ${TASKS[taskId].name}`);
}

async function disableTask(taskId) {
  TASKS[taskId].enabled = false;
  await saveTasksConfig();
  console.log(`🔴 Disabled ${TASKS[taskId].name}`);
}

async function saveTasksConfig() {
  const configPath = path.join(STATE_DIR, 'tasks-config.json');
  fs.writeFileSync(configPath, JSON.stringify(TASKS, null, 2), 'utf8');
}

async function loadTasksConfig() {
  const configPath = path.join(STATE_DIR, 'tasks-config.json');
  if (fs.existsSync(configPath)) {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    Object.assign(TASKS, config);
  }
}

async function main() {
  await loadTasksConfig();
  
  const args = process.argv.slice(2);
  
  if (args.includes('--status') || args.includes('-s')) {
    await getTaskStatus();
    return;
  }
  
  if (args.includes('--enable')) {
    const taskId = args[args.indexOf('--enable') + 1];
    await enableTask(taskId);
    return;
  }
  
  if (args.includes('--disable')) {
    const taskId = args[args.indexOf('--disable') + 1];
    await disableTask(taskId);
    return;
  }
  
  if (args.includes('--task') || args.includes('-t')) {
    const taskId = args[args.indexOf('--task') + 1] || args[args.indexOf('-t') + 1];
    await runSpecificTask(taskId);
    return;
  }
  
  // Default: run all tasks
  await runAllTasks();
}

main().catch(err => {
  console.error('❌ Fatal error:', err);
  process.exit(1);
});