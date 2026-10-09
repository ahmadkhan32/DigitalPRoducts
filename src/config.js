'use strict';

/**
 * config.js — Centralised runtime configuration
 * Loaded from .env via dotenv.
 */

require('dotenv').config();

module.exports = {
  BASE_URL        : process.env.BASE_URL          || 'https://httpswarisalidigitalhub.com/',
  MAX_PAGES       : parseInt(process.env.MAX_PAGES  || '250', 10),
  DELAY_MS        : parseInt(process.env.REQUEST_DELAY_MS || '1200', 10),
  OUTPUT_DIR      : process.env.OUTPUT_DIR         || './output',
  PORT            : parseInt(process.env.PORT       || '3000', 10),

  SUPABASE_URL    : process.env.SUPABASE_URL        || '',
  SUPABASE_KEY    : process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY || '',

  // Routes to always skip (private / auth / admin)
  BLOCKED_PATHS   : [
    '/admin', '/login', '/signin', '/signup',
    '/logout', '/dashboard', '/add-product',
  ],

  // All 17 known guide indices
  GUIDE_INDICES   : Array.from({ length: 17 }, (_, i) => i),

  // Known guide titles for reference
  GUIDE_TITLES    : [
    'ChatGPT Beginner Guide',
    'DeepSeek Beginner Guide',
    'AI Research Sources Guide',
    'Free vs Paid AI Tools Guide',
    'Digital Safety Guide',
    'Grammarly Beginner Guide',
    'Notion Content Calendar Guide',
    'Website Tool Selection Guide',
    'Figma Beginner Guide',
    'GitHub Beginner Guide',
    'TikTok + AI Tools Guide',
    'AI Tools for Students',
    'AI Tools for Content Creators',
    'Choosing the Right Digital Tool',
    'Online Privacy and Account Safety',
    'How to Compare Free and Paid Tools',
    'Beginner Digital Productivity Guide',
  ],

  // Featured games on homepage
  FEATURED_GAMES  : [
    { name: 'Forza Horizon 5', type: 'Racing' },
    { name: 'Hogwarts Legacy',  type: 'RPG' },
    { name: 'Minecraft',        type: 'Sandbox' },
    { name: 'Fortnite',         type: 'Action' },
    { name: 'Genshin Impact',   type: 'Adventure' },
  ],
};
