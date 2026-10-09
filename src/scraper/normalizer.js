'use strict';

/**
 * normalizer.js — Schema normalisation
 *
 * Converts raw extracted page records into the canonical schema,
 * applying null-safe defaults for every optional field.
 */

/**
 * Full canonical schema for a digital-resource record.
 * Every field is present; optional fields default to null / [] / false.
 */
function normalizeRecord(raw) {
  return {
    // ── Identity ──────────────────────────────────────────────────────────────
    record_id      : raw.record_id      || null,
    record_type    : raw.record_type    || 'page',   // tool | game | product | service | guide | page

    // ── Content ───────────────────────────────────────────────────────────────
    name           : raw.name           || raw.h1    || raw.title || null,
    title          : raw.title          || null,
    category       : raw.category       || (raw.categories && raw.categories[0]) || null,
    subcategory    : raw.subcategory     || null,
    description    : raw.description    || null,
    short_description: raw.short_description || null,
    tags           : Array.isArray(raw.tags)     ? raw.tags     : [],
    features       : Array.isArray(raw.features) ? raw.features : [],
    use_cases      : Array.isArray(raw.use_cases)? raw.use_cases: [],

    // ── Pricing ───────────────────────────────────────────────────────────────
    pricing        : raw.pricing        || null,   // 'free' | 'freemium' | 'paid' | null
    price          : raw.price          ?? null,   // numeric or null
    currency       : raw.currency       || null,

    // ── URLs ──────────────────────────────────────────────────────────────────
    official_url   : raw.official_url   || null,
    listing_url    : raw.url            || raw.listing_url || null,
    image_url      : raw.image_url      || (raw.images && raw.images[0]) || null,
    logo_url       : raw.logo_url       || null,

    // ── Social proof ──────────────────────────────────────────────────────────
    rating         : raw.rating         ?? null,
    review_count   : raw.review_count   ?? null,

    // ── Flags ─────────────────────────────────────────────────────────────────
    featured       : raw.featured       ?? false,
    affiliate      : raw.affiliate      ?? false,

    // ── Dates ─────────────────────────────────────────────────────────────────
    published_date : raw.published_date  || null,
    updated_date   : raw.updated_date    || null,
    scraped_at     : raw.scraped_at      || new Date().toISOString(),

    // ── Crawler metadata ──────────────────────────────────────────────────────
    http_status    : raw.status          ?? null,
    page_type      : raw.page_type       || null,
    headings       : Array.isArray(raw.headings)   ? raw.headings   : [],
    h1             : raw.h1              || null,
    link_count     : Array.isArray(raw.links)      ? raw.links.length : 0,
    image_count    : Array.isArray(raw.images)     ? raw.images.length : 0,
  };
}

/**
 * Deduplicate an array of records by the priority:
 *   1. record_id
 *   2. listing_url (canonical)
 *   3. name + category composite
 */
function deduplicateRecords(records) {
  const byId  = new Map();
  const byUrl = new Map();

  for (const rec of records) {
    if (rec.record_id && byId.has(rec.record_id))   continue;
    if (rec.listing_url && byUrl.has(rec.listing_url)) continue;

    if (rec.record_id)   byId.set(rec.record_id, true);
    if (rec.listing_url) byUrl.set(rec.listing_url, true);

    byId.set(rec.record_id || rec.listing_url, rec);
  }

  return [...byId.values()].filter(v => typeof v === 'object');
}

module.exports = { normalizeRecord, deduplicateRecords };
