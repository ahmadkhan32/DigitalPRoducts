'use strict';

/**
 * index.js — Main Playwright + Cheerio crawler
 *
 * Architecture:
 *   robots.txt → URL discovery → Playwright render → Cheerio extract
 *   → classify → normalize → deduplicate → JSON / CSV / Supabase
 *
 * Ethical constraints enforced:
 *   ✓ Public pages only          ✓ robots.txt respected
 *   ✓ No login / auth bypass     ✓ No form submissions
 *   ✓ No CAPTCHA bypass          ✓ Rate-limited (DELAY_MS between requests)
 *   ✓ No admin actions           ✓ No personal data harvested
 */

const { chromium }           = require('playwright');
const cheerio                = require('cheerio');
const fs                     = require('fs/promises');
const path                   = require('path');

const config                 = require('../config');
const { normalizeUrl, isExcluded, classifyUrl } = require('./classifier');
const { extractPage }        = require('./extractor');
const { normalizeRecord, deduplicateRecords }   = require('./normalizer');
const { loadRobotsChecker }  = require('./robots');
const { writeCsv }           = require('../export/to-csv');

const sleep = ms => new Promise(r => setTimeout(r, ms));

// ─── Guide seed URLs ──────────────────────────────────────────────────────────
const GUIDE_URLS = config.GUIDE_INDICES.map(
  i => `${config.BASE_URL}guide.html?guide=${i}`
);

// ─── Core crawl ───────────────────────────────────────────────────────────────

async function crawl() {
  await fs.mkdir(config.OUTPUT_DIR, { recursive: true });

  // Step 1 — check robots.txt
  console.log('\n══════════════════════════════════════════════');
  console.log('  Waris Digital Hub — Web Scraper');
  console.log('  Target:', config.BASE_URL);
  console.log('══════════════════════════════════════════════\n');

  const robots = await loadRobotsChecker(config.BASE_URL);

  // Step 2 — launch browser
  const browser  = await chromium.launch({ headless: true });
  const ctx      = await browser.newContext({
    userAgent      : 'WarisDigitalHubResearchCrawler/1.0 (+academic-assignment)',
    extraHTTPHeaders: { 'Accept-Language': 'en-GB,en;q=0.9' },
  });
  const page     = await ctx.newPage();

  // ── Seed queue with homepage + all known guide URLs ──
  const queue    = [config.BASE_URL, ...GUIDE_URLS];
  const visited  = new Set();
  const rawPages = [];
  const failures = [];
  const sitemap  = [];

  let depth = 0;

  // BFS crawler
  while (queue.length && visited.size < config.MAX_PAGES) {
    const url = queue.shift();
    if (!url || visited.has(url)) continue;

    // robots + exclusion check
    if (isExcluded(url))            { logSkip(url, 'excluded-path');  continue; }
    if (!robots.isAllowed(url))     { logSkip(url, 'robots-disallow'); continue; }

    visited.add(url);
    const pageType = classifyUrl(url);
    depth = computeDepth(url);

    console.log(`[${String(visited.size).padStart(3, '0')}] ${pageType.padEnd(14)} ${url}`);

    let status = null;
    try {
      // Step 3 — Playwright renders JavaScript
      const response = await page.goto(url, {
        waitUntil: 'networkidle',
        timeout  : 35000,
      });
      status = response?.status() ?? null;

      // Extra wait for dynamic content
      await page.waitForTimeout(1200);

      // Step 4 — Cheerio parses rendered HTML
      const html = await page.content();
      const $    = cheerio.load(html);

      // Step 5 — Extract structured data
      const raw   = extractPage($, url);
      raw.status  = status;
      raw.depth   = depth;

      // Step 6 — Normalize schema
      const record = normalizeRecord(raw);
      rawPages.push(record);

      // Step 7 — Sitemap entry
      sitemap.push({
        url,
        page_type : pageType,
        status,
        depth,
        is_public : true,
        is_duplicate: false,
        error     : '',
      });

      // Step 8 — Discover new internal links
      for (const link of raw.links || []) {
        const norm = normalizeUrl(link.url, url);
        if (norm && !visited.has(norm) && !isExcluded(norm)) {
          queue.push(norm);
        }
      }

      // Rate limit — ethical crawling
      await sleep(config.DELAY_MS);

    } catch (err) {
      console.error(`  ✗ ERROR: ${err.message}`);
      failures.push({ url, error: err.message, depth });
      sitemap.push({
        url,
        page_type : pageType,
        status    : null,
        depth,
        is_public : false,
        is_duplicate: false,
        error     : err.message,
      });
    }
  }

  await page.close();
  await ctx.close();
  await browser.close();

  // ── Step 9 — Deduplicate ──────────────────────────────────────────────────
  const records = deduplicateRecords(rawPages);

  // ── Step 10 — Count by type ───────────────────────────────────────────────
  const counts = countByType(records);

  const summary = {
    target_url     : config.BASE_URL,
    crawled_at     : new Date().toISOString(),
    pages_visited  : visited.size,
    successful     : rawPages.length,
    failed         : failures.length,
    unique_records : records.length,
    duplicates     : rawPages.length - records.length,
    by_type        : counts,
    guide_records  : counts['guide'] || 0,
    tool_records   : counts['tool']  || 0,
    game_records   : counts['game']  || 0,
    product_records: counts['product'] || 0,
  };

  // ── Step 11 — Write outputs ───────────────────────────────────────────────
  await writeJson('records.json',      records);
  await writeJson('failed_urls.json',  failures);
  await writeJson('summary.json',      summary);
  await writeCsv(records,  path.join(config.OUTPUT_DIR, 'records.csv'));
  await writeSitemapCsv(sitemap);

  printSummary(summary);
  return { records, failures, summary, sitemap };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function logSkip(url, reason) {
  console.log(`  ↷ SKIP (${reason}): ${url}`);
}

function computeDepth(url) {
  try {
    const u = new URL(url);
    const parts = u.pathname.split('/').filter(Boolean);
    return parts.length;
  } catch { return 0; }
}

function countByType(records) {
  return records.reduce((acc, r) => {
    acc[r.record_type] = (acc[r.record_type] || 0) + 1;
    return acc;
  }, {});
}

async function writeJson(filename, data) {
  const outPath = path.join(config.OUTPUT_DIR, filename);
  await fs.writeFile(outPath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`  ✔ Wrote ${outPath}`);
}

async function writeSitemapCsv(sitemap) {
  const lines = [
    'url,page_type,status,depth,is_public,is_duplicate,error',
    ...sitemap.map(r =>
      [r.url, r.page_type, r.status ?? '', r.depth, r.is_public, r.is_duplicate, r.error]
        .map(v => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    ),
  ];
  const outPath = path.join(config.OUTPUT_DIR, 'site-map.csv');
  await fs.writeFile(outPath, lines.join('\n'), 'utf8');
  console.log(`  ✔ Wrote ${outPath}`);
}

function printSummary(s) {
  console.log('\n══════════════════════════════════════════════');
  console.log('  CRAWL COMPLETE');
  console.log('══════════════════════════════════════════════');
  console.log(`  Target URL       : ${s.target_url}`);
  console.log(`  Crawled at       : ${s.crawled_at}`);
  console.log(`  Pages visited    : ${s.pages_visited}`);
  console.log(`  Successful       : ${s.successful}`);
  console.log(`  Failed           : ${s.failed}`);
  console.log(`  Unique records   : ${s.unique_records}`);
  console.log(`  Duplicates       : ${s.duplicates}`);
  console.log('  ── By type ──────────────────────────────');
  for (const [type, count] of Object.entries(s.by_type)) {
    console.log(`  ${type.padEnd(18)}: ${count}`);
  }
  console.log('══════════════════════════════════════════════\n');
}

// ─── Entry point ─────────────────────────────────────────────────────────────
crawl().catch(err => {
  console.error('\n[FATAL]', err.message);
  process.exit(1);
});

module.exports = { crawl };
