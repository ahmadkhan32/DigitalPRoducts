'use strict';

/**
 * to-supabase.js — Supabase export module
 *
 * Upserts scraped records into the Supabase `records` table.
 * Requires SUPABASE_URL and SUPABASE_SERVICE_KEY in .env
 */

const { createClient } = require('@supabase/supabase-js');
const fs               = require('fs/promises');
const path             = require('path');
const config           = require('../config');

function getClient() {
  if (!config.SUPABASE_URL || !config.SUPABASE_KEY) {
    throw new Error(
      'Supabase credentials missing. Set SUPABASE_URL and SUPABASE_SERVICE_KEY in .env'
    );
  }
  return createClient(config.SUPABASE_URL, config.SUPABASE_KEY);
}

/**
 * Upsert an array of normalised records into Supabase.
 * Uses record_id as the conflict-resolution key.
 */
async function upsertRecords(records, tableName = 'records') {
  const supabase = getClient();

  // Supabase prefers snake_case column names — our schema already uses them.
  // Arrays must be serialised (Supabase supports native arrays in PostgreSQL).
  const rows = records.map(r => ({
    record_id        : r.record_id,
    record_type      : r.record_type,
    name             : r.name,
    title            : r.title,
    category         : r.category,
    subcategory      : r.subcategory,
    description      : r.description,
    short_description: r.short_description,
    tags             : r.tags      || [],
    features         : r.features  || [],
    use_cases        : r.use_cases || [],
    pricing          : r.pricing,
    price            : r.price,
    currency         : r.currency,
    official_url     : r.official_url,
    listing_url      : r.listing_url,
    image_url        : r.image_url,
    logo_url         : r.logo_url,
    rating           : r.rating,
    review_count     : r.review_count,
    featured         : r.featured  ?? false,
    affiliate        : r.affiliate ?? false,
    published_date   : r.published_date  || null,
    updated_date     : r.updated_date    || null,
    scraped_at       : r.scraped_at      || new Date().toISOString(),
    http_status      : r.http_status,
    page_type        : r.page_type,
  }));

  const BATCH = 50;
  let inserted = 0;

  for (let i = 0; i < rows.length; i += BATCH) {
    const batch = rows.slice(i, i + BATCH);
    const { error, data } = await supabase
      .from(tableName)
      .upsert(batch, { onConflict: 'record_id' });

    if (error) {
      console.error(`[supabase] Batch ${i / BATCH + 1} error:`, error.message);
    } else {
      inserted += batch.length;
      console.log(`[supabase] Upserted batch ${i / BATCH + 1} (${batch.length} rows)`);
    }
  }

  console.log(`[supabase] Total upserted: ${inserted} / ${rows.length}`);
  return inserted;
}

/** Also upsert sitemap entries into the `sitemap` table. */
async function upsertSitemap(sitemapEntries, tableName = 'sitemap') {
  const supabase = getClient();
  const { error } = await supabase
    .from(tableName)
    .upsert(sitemapEntries, { onConflict: 'url' });
  if (error) console.error('[supabase] sitemap upsert error:', error.message);
  else console.log(`[supabase] Sitemap upserted: ${sitemapEntries.length} entries`);
}

/** Standalone CLI: load output/records.json and push to Supabase. */
async function main() {
  const recordsPath = path.join(config.OUTPUT_DIR, 'records.json');
  const sitemapPath = path.join(config.OUTPUT_DIR, 'site-map.csv');

  const records = JSON.parse(await fs.readFile(recordsPath, 'utf8'));
  console.log(`Loaded ${records.length} records from ${recordsPath}`);

  await upsertRecords(records);
}

if (require.main === module) {
  main().catch(e => { console.error(e); process.exit(1); });
}

module.exports = { upsertRecords, upsertSitemap };
