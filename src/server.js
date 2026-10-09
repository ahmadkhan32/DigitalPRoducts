'use strict';

/**
 * server.js — Express API + Dashboard server
 *
 * Serves:
 *   GET /              → dashboard.html
 *   GET /api/records   → records.json
 *   GET /api/summary   → summary.json
 *   GET /api/sitemap   → site-map entries
 *   GET /api/failures  → failed_urls.json
 */

const express = require('express');
const path = require('path');
const fs = require('fs/promises');
const config = require('./config');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

const OUT = config.OUTPUT_DIR;

async function readJson(file) {
  try {
    const raw = await fs.readFile(path.join(OUT, file), 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// ── API routes ────────────────────────────────────────────────────────────────
app.get('/api/records', async (_, res) => {
  const data = await readJson('records.json');
  res.json(data || []);
});

app.get('/api/summary', async (_, res) => {
  const data = await readJson('summary.json');
  res.json(data || {});
});

app.get('/api/failures', async (_, res) => {
  const data = await readJson('failed_urls.json');
  res.json(data || []);
});

app.get('/api/sitemap', async (_, res) => {
  // Read the CSV and parse it
  try {
    const csv = await fs.readFile(path.join(OUT, 'site-map.csv'), 'utf8');
    const rows = csv.trim().split('\n');
    const hdrs = rows[0].split(',').map(h => h.replace(/"/g, ''));
    const data = rows.slice(1).map(row => {
      const vals = row.split(',').map(v => v.replace(/"/g, ''));
      return Object.fromEntries(hdrs.map((h, i) => [h, vals[i]]));
    });
    res.json(data);
  } catch {
    res.json([]);
  }
});

// ── Dashboard ─────────────────────────────────────────────────────────────────
app.get('/', (_, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(config.PORT, () => {
  console.log(`\n  Dashboard → http://localhost:${config.PORT}`);
  console.log(`  API       → http://localhost:${config.PORT}/api/records\n`);
});
