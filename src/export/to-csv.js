'use strict';

/**
 * to-csv.js — CSV export using csv-writer
 *
 * Produces the canonical records.csv with the full schema.
 */

const createCsvWriter = require('csv-writer').createObjectCsvWriter;
const path            = require('path');
const config          = require('../config');

const HEADERS = [
  { id: 'record_id',        title: 'record_id' },
  { id: 'record_type',      title: 'record_type' },
  { id: 'name',             title: 'name' },
  { id: 'title',            title: 'title' },
  { id: 'category',         title: 'category' },
  { id: 'subcategory',      title: 'subcategory' },
  { id: 'description',      title: 'description' },
  { id: 'short_description',title: 'short_description' },
  { id: 'tags',             title: 'tags' },
  { id: 'features',         title: 'features' },
  { id: 'use_cases',        title: 'use_cases' },
  { id: 'pricing',          title: 'pricing' },
  { id: 'price',            title: 'price' },
  { id: 'currency',         title: 'currency' },
  { id: 'official_url',     title: 'official_url' },
  { id: 'listing_url',      title: 'listing_url' },
  { id: 'image_url',        title: 'image_url' },
  { id: 'logo_url',         title: 'logo_url' },
  { id: 'rating',           title: 'rating' },
  { id: 'review_count',     title: 'review_count' },
  { id: 'featured',         title: 'featured' },
  { id: 'affiliate',        title: 'affiliate' },
  { id: 'published_date',   title: 'published_date' },
  { id: 'updated_date',     title: 'updated_date' },
  { id: 'scraped_at',       title: 'scraped_at' },
  { id: 'http_status',      title: 'http_status' },
  { id: 'page_type',        title: 'page_type' },
];

/** Write an array of normalised records to a CSV file. */
async function writeCsv(records, outPath) {
  const resolvedPath = outPath || path.join(config.OUTPUT_DIR, 'records.csv');

  const writer = createCsvWriter({
    path   : resolvedPath,
    header : HEADERS,
  });

  // Serialise arrays to pipe-separated strings for CSV compatibility
  const rows = records.map(r => ({
    ...r,
    tags    : Array.isArray(r.tags)      ? r.tags.join(' | ')      : (r.tags      || ''),
    features: Array.isArray(r.features)  ? r.features.join(' | ')  : (r.features  || ''),
    use_cases: Array.isArray(r.use_cases)? r.use_cases.join(' | ') : (r.use_cases || ''),
    featured : r.featured  ? 'TRUE' : 'FALSE',
    affiliate: r.affiliate ? 'TRUE' : 'FALSE',
    price    : r.price  ?? '',
    rating   : r.rating ?? '',
    review_count: r.review_count ?? '',
  }));

  await writer.writeRecords(rows);
  console.log(`  ✔ CSV  → ${resolvedPath}  (${rows.length} rows)`);
}

module.exports = { writeCsv };
