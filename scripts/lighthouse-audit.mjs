/**
 * Lighthouse Performance Audit for SnapGrid
 * 
 * Runs Lighthouse CI to audit performance, accessibility,
 * SEO, best practices, and PWA criteria
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LOGS_DIR = path.join(ROOT, 'logs');
const AUDIT_DIR = path.join(ROOT, 'docs/research/lighthouse');

fs.mkdirSync(LOGS_DIR, { recursive: true });
fs.mkdirSync(AUDIT_DIR, { recursive: true });

const AUDIT_URLS = [
  { name: 'Homepage', url: 'https://sayps.github.io/', paths: ['/'] },
  { name: 'Photobooth', url: 'https://sayps.github.io/photobooth/', paths: ['/photobooth/'] },
  { name: 'Blog Index', url: 'https://sayps.github.io/blog/', paths: ['/blog/'] },
  { name: 'Layouts', url: 'https://sayps.github.io/layouts/', paths: ['/layouts/'] },
  { name: 'Features', url: 'https://sayps.github.io/features/', paths: ['/features/'] },
];

const THRESHOLDS = {
  performance: 90,
  accessibility: 95,
  'best-practices': 90,
  seo: 95,
  pwa: 80,
};

function runCommand(cmd, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { 
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
      shell: true,
      ...options,
    });
    
    let stdout = '';
    let stderr = '';
    
    child.stdout.on('data', (data) => { stdout += data.toString(); });
    child.stderr.on('data', (data) => { stderr += data.toString(); });
    
    child.on('close', (code) => {
      resolve({ code, stdout, stderr });
    });
    
    child.on('error', reject);
  });
}

async function runLighthouseAudit(url, name) {
  console.log(`🔍 Auditing ${name}: ${url}`);
  
  const outputDir = path.join(AUDIT_DIR, name.toLowerCase().replace(/\s+/g, '-'));
  fs.mkdirSync(outputDir, { recursive: true });
  
  // Use lighthouse CI if available, otherwise use npx lighthouse
  const result = await runCommand('npx', [
    'lighthouse@latest',
    url,
    '--output=json',
    `--output-path=${outputDir}`,
    '--chrome-flags=--headless --no-sandbox --disable-setuid-sandbox',
    '--quiet',
  ], { timeout: 180000 });
  
  if (result.code !== 0) {
    // Try alternative: lighthouse-ci
    console.log('   Trying lighthouse-ci...');
    const ciResult = await runCommand('npx', [
      'lhci@latest',
      'autorun',
      `--url=${url}`,
      `--output-dir=${outputDir}`,
    ], { timeout: 180000 });
    
    if (ciResult.code !== 0) {
      throw new Error(`Lighthouse failed: ${result.stderr || ciResult.stderr}`);
    }
  }
  
  // Find the JSON report
  const files = fs.readdirSync(outputDir);
  const jsonFile = files.find(f => f.endsWith('.json') || f.endsWith('.report.json'));
  
  if (!jsonFile) {
    throw new Error('No Lighthouse JSON report found');
  }
  
  const report = JSON.parse(fs.readFileSync(path.join(outputDir, jsonFile), 'utf8'));
  return report;
}

function extractScores(report) {
  const categories = report.categories || {};
  const scores = {};
  
  for (const [key, category] of Object.entries(categories)) {
    if (category.score !== null && category.score !== undefined) {
      scores[key] = Math.round(category.score * 100);
    }
  }
  
  return scores;
}

function extractFailedAudits(report) {
  const audits = report.audits || {};
  const failed = [];
  
  for (const [key, audit] of Object.entries(audits)) {
    if (audit.score !== null && audit.score !== undefined && audit.score < 1) {
      if (audit.scoreDisplayMode !== 'informative' && audit.scoreDisplayMode !== 'notApplicable') {
        failed.push({
          id: key,
          title: audit.title,
          score: Math.round(audit.score * 100),
          description: audit.description,
          displayValue: audit.displayValue,
        });
      }
    }
  }
  
  return failed.sort((a, b) => a.score - b.score);
}

function checkThresholds(scores) {
  const results = {
    passed: [],
    failed: [],
    warnings: [],
  };
  
  for (const [category, threshold] of Object.entries(THRESHOLDS)) {
    const score = scores[category] || 0;
    
    if (score >= threshold) {
      results.passed.push({ category, score, threshold });
    } else if (score >= threshold - 10) {
      results.warnings.push({ category, score, threshold, gap: threshold - score });
    } else {
      results.failed.push({ category, score, threshold, gap: threshold - score });
    }
  }
  
  return results;
}

function generateReport(auditResults) {
  const timestamp = new Date().toISOString().split('T')[0];
  const reportPath = path.join(AUDIT_DIR, `lighthouse-report-${timestamp}.md`);
  
  let report = `# Lighthouse Audit Report - ${timestamp}\n\n`;
  report += `**Audited at:** ${new Date().toISOString()}\n`;
  report += `**URLs tested:** ${auditResults.length}\n\n`;
  
  report += `## Summary\n\n`;
  report += `| Page | Performance | Accessibility | Best Practices | SEO | PWA | Status |\n`;
  report += `|------|-------------|---------------|----------------|-----|-----|--------|\n`;
  
  let allPassed = true;
  
  for (const result of auditResults) {
    const thresholds = result.thresholds;
    const status = thresholds.failed.length > 0 ? '❌ FAIL' : 
                   thresholds.warnings.length > 0 ? '⚠️ WARN' : '✅ PASS';
    
    if (thresholds.failed.length > 0) allPassed = false;
    
    report += `| ${result.name} | ${result.scores.performance || 'N/A'} | ${result.scores.accessibility || 'N/A'} | ${result.scores['best-practices'] || 'N/A'} | ${result.scores.seo || 'N/A'} | ${result.scores.pwa || 'N/A'} | ${status} |\n`;
  }
  
  report += `\n## Detailed Results\n\n`;
  
  for (const result of auditResults) {
    report += `### ${result.name} (${result.url})\n\n`;
    
    report += `**Scores:**\n`;
    for (const [cat, score] of Object.entries(result.scores)) {
      const threshold = THRESHOLDS[cat] || 0;
      const emoji = score >= threshold ? '✅' : score >= threshold - 10 ? '⚠️' : '❌';
      report += `- ${cat}: ${score}/100 (threshold: ${threshold}) ${emoji}\n`;
    }
    
    if (result.failedAudits.length > 0) {
      report += `\n**Failed Audits (${result.failedAudits.length}):**\n\n`;
      for (const audit of result.failedAudits.slice(0, 10)) {
        report += `- **${audit.title}** (${audit.score}/100)\n`;
        report += `  - ${audit.description}\n`;
        if (audit.displayValue) report += `  - Current: ${audit.displayValue}\n`;
      }
    }
    
    report += `\n---\n\n`;
  }
  
  report += `## Recommendations\n\n`;
  
  // Aggregate common failures
  const failureCounts = {};
  for (const result of auditResults) {
    for (const audit of result.failedAudits) {
      failureCounts[audit.id] = (failureCounts[audit.id] || 0) + 1;
    }
  }
  
  const commonFailures = Object.entries(failureCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  
  if (commonFailures.length > 0) {
    report += `### Most Common Issues\n\n`;
    for (const [auditId, count] of commonFailures) {
      const audit = auditResults[0].failedAudits.find(a => a.id === auditId);
      if (audit) {
        report += `- **${audit.title}** (failed on ${count}/${auditResults.length} pages)\n`;
      }
    }
  }
  
  report += `\n### Priority Fixes\n\n`;
  report += `1. **Performance**: Optimize images, enable compression, reduce JavaScript execution time\n`;
  report += `2. **Accessibility**: Fix color contrast, add ARIA labels, ensure keyboard navigation\n`;
  report += `3. **SEO**: Add meta descriptions, fix heading hierarchy, implement structured data\n`;
  report += `4. **PWA**: Ensure manifest is valid, service worker registers, works offline\n`;
  report += `5. **Best Practices**: Fix console errors, use HTTPS, avoid deprecated APIs\n`;
  
  fs.writeFileSync(reportPath, report, 'utf8');
  fs.writeFileSync(path.join(AUDIT_DIR, 'latest-report.md'), report, 'utf8');
  
  return reportPath;
}

async function saveAuditState(auditResults) {
  const stateFile = path.join(AUDIT_DIR, 'last-audit.json');
  const state = {
    timestamp: new Date().toISOString(),
    results: auditResults.map(r => ({
      name: r.name,
      url: r.url,
      scores: r.scores,
      passed: r.thresholds.passed.length,
      warnings: r.thresholds.warnings.length,
      failed: r.thresholds.failed.length,
    })),
  };
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2), 'utf8');
}

async function loadPreviousAudit() {
  const stateFile = path.join(AUDIT_DIR, 'last-audit.json');
  if (fs.existsSync(stateFile)) {
    return JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  }
  return null;
}

function compareWithPrevious(current, previous) {
  if (!previous) return null;
  
  const changes = {
    improved: [],
    regressed: [],
    unchanged: [],
  };
  
  for (const curr of current) {
    const prev = previous.results.find(p => p.name === curr.name);
    if (!prev) continue;
    
    for (const [cat, score] of Object.entries(curr.scores)) {
      const prevScore = prev.scores[cat] || 0;
      const diff = score - prevScore;
      
      if (diff > 5) {
        changes.improved.push({ page: curr.name, category: cat, from: prevScore, to: score, diff });
      } else if (diff < -5) {
        changes.regressed.push({ page: curr.name, category: cat, from: prevScore, to: score, diff });
      } else {
        changes.unchanged.push({ page: curr.name, category: cat, score });
      }
    }
  }
  
  return changes;
}

async function main() {
  console.log('🏎️  Lighthouse Performance Audit');
  console.log('=================================');
  console.log(`📅 ${new Date().toISOString()}`);
  console.log(`🎯 Testing ${AUDIT_URLS.length} URLs\n`);
  
  const previousAudit = await loadPreviousAudit();
  const auditResults = [];
  
  for (const { name, url } of AUDIT_URLS) {
    try {
      const report = await runLighthouseAudit(url, name);
      const scores = extractScores(report);
      const failedAudits = extractFailedAudits(report);
      const thresholds = checkThresholds(scores);
      
      auditResults.push({
        name,
        url,
        scores,
        failedAudits,
        thresholds,
        rawReport: report,
      });
      
      console.log(`   ✅ ${name}: P:${scores.performance} A:${scores.accessibility} BP:${scores['best-practices']} SEO:${scores.seo} PWA:${scores.pwa}`);
      
      if (thresholds.failed.length > 0) {
        console.log(`      ❌ Failed: ${thresholds.failed.map(f => f.category).join(', ')}`);
      }
      if (thresholds.warnings.length > 0) {
        console.log(`      ⚠️  Warnings: ${thresholds.warnings.map(f => f.category).join(', ')}`);
      }
      
    } catch (error) {
      console.error(`   ❌ Failed to audit ${name}:`, error.message);
      auditResults.push({
        name,
        url,
        error: error.message,
        scores: {},
        failedAudits: [],
        thresholds: { passed: [], warnings: [], failed: [] },
      });
    }
    
    // Delay between audits
    await new Promise(r => setTimeout(r, 5000));
  }
  
  // Compare with previous
  const changes = compareWithPrevious(auditResults, previousAudit);
  if (changes) {
    console.log('\n📈 Changes since last audit:');
    if (changes.improved.length > 0) {
      console.log(`   ✅ Improved: ${changes.improved.length}`);
      for (const c of changes.improved.slice(0, 5)) {
        console.log(`      ${c.page} ${c.category}: ${c.from} → ${c.to} (+${c.diff})`);
      }
    }
    if (changes.regressed.length > 0) {
      console.log(`   ❌ Regressed: ${changes.regressed.length}`);
      for (const c of changes.regressed.slice(0, 5)) {
        console.log(`      ${c.page} ${c.category}: ${c.from} → ${c.to} (${c.diff})`);
      }
    }
  }
  
  // Generate report
  const reportPath = generateReport(auditResults);
  console.log(`\n📋 Report saved: ${reportPath}`);
  
  // Save state
  await saveAuditState(auditResults);
  
  // Overall status
  const totalFailed = auditResults.reduce((sum, r) => sum + r.thresholds.failed.length, 0);
  const totalWarnings = auditResults.reduce((sum, r) => sum + r.thresholds.warnings.length, 0);
  
  console.log(`\n${totalFailed > 0 ? '❌' : totalWarnings > 0 ? '⚠️' : '✅'} Audit complete: ${totalFailed} failures, ${totalWarnings} warnings`);
  
  if (totalFailed > 0) {
    process.exit(1);
  }
}

main().catch(err => {
  console.error('❌ Fatal error:', err);
  process.exit(1);
});