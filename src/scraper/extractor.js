'use strict';

/**
 * extractor.js — Cheerio-based data extraction helpers
 *
 * All extraction is read-only; no forms are submitted.
 */

const { normalizeUrl, classifyUrl, buildRecordId } = require('./classifier');

/** Collapse whitespace and trim a string. Returns null for empty/missing. */
function clean(value) {
  if (value == null) return null;
  const v = String(value).replace(/\s+/g, ' ').trim();
  return v || null;
}

/**
 * Extract every internal link from a Cheerio document.
 * Returns an array of { text, url } objects.
 */
function extractLinks($, pageUrl) {
  const links = [];
  $('a[href]').each((_, el) => {
    const href       = $(el).attr('href');
    const normalized = normalizeUrl(href, pageUrl);
    if (!normalized) return;
    links.push({ text: clean($(el).text()), url: normalized });
  });
  return links;
}

/**
 * Extract all image sources (src + data-src) from a Cheerio document.
 * Resolves relative URLs against the page URL.
 */
function extractImages($, pageUrl) {
  const seen = new Set();
  $('img').each((_, el) => {
    const src = $(el).attr('src') || $(el).attr('data-src');
    if (!src) return;
    try {
      const abs = new URL(src, pageUrl).href;
      seen.add(abs);
    } catch { /* ignore malformed */ }
  });
  return [...seen];
}

/**
 * Extract form field names and types from a page.
 * Used for contact / submit-product pages (structure only — never submitted).
 */
function extractFormFields($) {
  const forms = [];
  $('form').each((_, form) => {
    const fields = [];
    $(form).find('input, textarea, select').each((_, field) => {
      fields.push({
        tag  : field.name,
        name : $(field).attr('name') || $(field).attr('id') || null,
        type : $(field).attr('type') || field.name,
        label: clean(
          $(`label[for="${$(field).attr('id')}"]`).text() ||
          $(field).attr('placeholder')
        ),
      });
    });
    forms.push({ action: $(form).attr('action') || null, fields });
  });
  return forms;
}

/**
 * Full page extraction.
 * Returns a structured record ready for normalisation.
 */
function extractPage($, url) {
  const pageType = classifyUrl(url);
  const recordId = buildRecordId(url, pageType);

  // Headings (deduped)
  const headings = [
    ...new Set(
      $('h1, h2, h3')
        .map((_, el) => clean($(el).text()))
        .get()
        .filter(Boolean)
    ),
  ];

  // Meta description
  const description = clean(
    $('meta[name="description"]').attr('content') ||
    $('meta[property="og:description"]').attr('content')
  );

  // Meta keywords → tags array
  const keywordsStr = $('meta[name="keywords"]').attr('content');
  const tags = keywordsStr
    ? keywordsStr.split(',').map(t => clean(t)).filter(Boolean)
    : [];

  // Category chip text (tool/product cards)
  const categories = [
    ...new Set(
      $('.cat-chip, .guide-cat, .eyebrow')
        .map((_, el) => clean($(el).text()))
        .get()
        .filter(Boolean)
    ),
  ];

  return {
    record_id      : recordId,
    record_type    : mapPageTypeToRecordType(pageType),
    page_type      : pageType,
    url,
    title          : clean($('title').text()),
    h1             : clean($('h1').first().text()),
    description,
    headings,
    tags,
    categories,
    links          : extractLinks($, url),
    images         : extractImages($, url),
    forms          : extractFormFields($),
    scraped_at     : new Date().toISOString(),
  };
}

function mapPageTypeToRecordType(pageType) {
  const map = {
    'home'          : 'page',
    'guide-index'   : 'page',
    'guide-detail'  : 'guide',
    'about'         : 'page',
    'contact'       : 'page',
    'shop'          : 'page',
    'submit-product': 'page',
    'tool-detail'   : 'tool',
    'legal'         : 'page',
    'page'          : 'page',
  };
  return map[pageType] || 'page';
}

module.exports = { extractPage, extractLinks, extractImages, clean };
