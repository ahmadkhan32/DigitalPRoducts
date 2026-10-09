'use strict';

/**
 * classifier.js — URL and page-type classification
 *
 * Determines the semantic type of every URL the crawler encounters.
 */

const { BASE_URL, BLOCKED_PATHS } = require('../config');

/** Normalise a raw href into a full, fragment-free URL on the same origin. */
function normalizeUrl(href, currentUrl) {
  try {
    const url = new URL(href, currentUrl);
    // Same origin only
    if (url.origin !== new URL(BASE_URL).origin) return null;
    url.hash = '';                       // strip fragments
    return url.href;
  } catch {
    return null;
  }
}

/** Return true for private / restricted routes we must never crawl. */
function isExcluded(url) {
  try {
    const path = new URL(url).pathname.toLowerCase();
    return BLOCKED_PATHS.some(
      route => path === route || path.startsWith(route + '/')
    );
  } catch {
    return true;
  }
}

/**
 * Classify a fully-normalised URL into one of:
 *   home | guide-index | guide-detail | about | contact |
 *   shop | submit-product | legal | tool-detail | page
 */
function classifyUrl(url) {
  try {
    const parsed = new URL(url);
    const path   = parsed.pathname.toLowerCase();
    const params = parsed.searchParams;

    if (path === '/')                         return 'home';
    if (path === '/guides.html')              return 'guide-index';
    if (path === '/guide.html')               return 'guide-detail';
    if (path === '/about.html')               return 'about';
    if (path === '/contact.html')             return 'contact';
    if (path === '/shop.html')                return 'shop';
    if (path === '/submit-product.html')      return 'submit-product';
    if (path === '/tool.html')                return 'tool-detail';
    if (params.has('guide'))                  return 'guide-detail';

    // Legal pages
    const legalKeywords = ['privacy', 'terms', 'disclaimer', 'affiliate', 'refund'];
    if (legalKeywords.some(k => path.includes(k))) return 'legal';

    return 'page';
  } catch {
    return 'page';
  }
}

/** Derive a stable record_id from a URL and page type. */
function buildRecordId(url, pageType) {
  try {
    const parsed = new URL(url);
    const guide  = parsed.searchParams.get('guide');
    if (guide !== null) return `guide-${guide}`;

    const slug = parsed.pathname
      .replace(/^\//, '')
      .replace(/\.html$/, '')
      .replace(/[^a-z0-9]+/gi, '-')
      .toLowerCase() || 'home';

    return `${pageType}-${slug}`;
  } catch {
    return `page-${Date.now()}`;
  }
}

module.exports = { normalizeUrl, isExcluded, classifyUrl, buildRecordId };
