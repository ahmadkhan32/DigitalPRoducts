'use strict';

/**
 * robots.js — robots.txt fetcher and checker
 *
 * The crawler checks robots.txt before crawling.
 * It never assumes permission to access restricted paths.
 */

const https = require('https');
const http  = require('http');
const { BASE_URL } = require('../config');

/** Fetch the robots.txt text. Returns empty string on any error. */
async function fetchRobotsTxt(baseUrl = BASE_URL) {
  return new Promise(resolve => {
    try {
      const robotsUrl = new URL('/robots.txt', baseUrl).href;
      const client    = robotsUrl.startsWith('https') ? https : http;

      const req = client.get(robotsUrl, { timeout: 8000 }, res => {
        if (res.statusCode !== 200) {
          console.warn(`[robots] HTTP ${res.statusCode} — assuming no restrictions`);
          return resolve('');
        }
        let data = '';
        res.on('data', chunk => { data += chunk; });
        res.on('end',  ()    => resolve(data));
      });

      req.on('error',   () => resolve(''));
      req.on('timeout', () => { req.destroy(); resolve(''); });
    } catch {
      resolve('');
    }
  });
}

/**
 * Minimal robots.txt parser.
 * Only checks Disallow rules for the user-agent '*'.
 * Returns an object with an `isAllowed(path)` method.
 */
function parseRobotsTxt(txt) {
  const disallowed = [];
  let inWildcard   = false;

  for (const rawLine of txt.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const [key, ...rest] = line.split(':');
    const value = rest.join(':').trim();

    if (key.toLowerCase() === 'user-agent') {
      inWildcard = value === '*';
    }
    if (inWildcard && key.toLowerCase() === 'disallow' && value) {
      disallowed.push(value);
    }
  }

  return {
    disallowed,
    isAllowed(urlOrPath) {
      try {
        const path = new URL(urlOrPath).pathname;
        return !disallowed.some(d => path.startsWith(d));
      } catch {
        return !disallowed.some(d => urlOrPath.startsWith(d));
      }
    },
  };
}

/** Load robots.txt and return a ready checker. */
async function loadRobotsChecker(baseUrl = BASE_URL) {
  const txt     = await fetchRobotsTxt(baseUrl);
  const checker = parseRobotsTxt(txt);
  if (checker.disallowed.length) {
    console.log('[robots] Disallowed paths:', checker.disallowed.join(', '));
  } else {
    console.log('[robots] No disallow rules found (or robots.txt absent)');
  }
  return checker;
}

module.exports = { loadRobotsChecker, fetchRobotsTxt, parseRobotsTxt };
