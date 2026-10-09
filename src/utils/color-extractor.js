'use strict';

/**
 * color-extractor.js — Browser-side color extraction helper
 *
 * Usage: paste the script below into Chrome DevTools console on
 *   https://httpswarisalidigitalhub.com/
 * to extract computed RGB values and convert them to hex.
 *
 * The values in this file are the VERIFIED results from the live CSS :root block.
 */

// ─── Verified color palette ────────────────────────────────────────────────────
// Source: <style> block in https://httpswarisalidigitalhub.com/ (live HTML)
// Extracted by reading --bg, --blue, --purple, etc. from :root {}

const VERIFIED_PALETTE = {
  // ── Backgrounds ──────────────────────────────────────────────────────────────
  '--bg'          : { hex: '#060912', role: 'Main background' },
  '--bg-2'        : { hex: '#0a0e1a', role: 'Secondary background / header' },
  '--bg-3'        : { hex: '#0f1424', role: 'Tertiary background / cards' },

  // ── Surfaces (semi-transparent) ───────────────────────────────────────────────
  '--surface'     : { hex: 'rgba(255,255,255,.04)', role: 'Default glass card' },
  '--surface-2'   : { hex: 'rgba(255,255,255,.06)', role: 'Hovered card' },

  // ── Borders ───────────────────────────────────────────────────────────────────
  '--border'      : { hex: 'rgba(255,255,255,.08)', role: 'Default border' },
  '--border-2'    : { hex: 'rgba(255,255,255,.14)', role: 'Highlighted border' },

  // ── Text ──────────────────────────────────────────────────────────────────────
  '--txt'         : { hex: '#e8edf7', role: 'Primary text' },
  '--txt-2'       : { hex: '#a3aec4', role: 'Secondary text / subtitles' },
  '--txt-3'       : { hex: '#6b768f', role: 'Muted text / placeholders' },

  // ── Brand accents ─────────────────────────────────────────────────────────────
  '--blue'        : { hex: '#3b82f6', role: 'Primary blue accent' },
  '--blue-2'      : { hex: '#60a5fa', role: 'Light blue / links' },
  '--purple'      : { hex: '#8b5cf6', role: 'Purple accent / active nav' },
  '--purple-2'    : { hex: '#a78bfa', role: 'Light purple / category chips' },
  '--cyan'        : { hex: '#22d3ee', role: 'Cyan highlight / guide cats' },
  '--green'       : { hex: '#34d399', role: 'Success / active indicator' },
  '--amber'       : { hex: '#fbbf24', role: 'Warning / featured star' },
  '--red'         : { hex: '#f87171', role: 'Error / danger / required' },

  // ── Gradients ─────────────────────────────────────────────────────────────────
  '--grad'        : { hex: 'linear-gradient(135deg,#3b82f6 0%,#8b5cf6 100%)', role: 'Primary button / logo gradient' },
  '--grad-2'      : { hex: 'linear-gradient(135deg,#22d3ee 0%,#3b82f6 50%,#8b5cf6 100%)', role: 'Heading gradient text' },

  // ── Theme meta ────────────────────────────────────────────────────────────────
  'theme-color'   : { hex: '#0a0e1a', role: 'Browser theme color (meta tag)' },
  'favicon-stop-0': { hex: '#3b82f6', role: 'Favicon gradient start' },
  'favicon-stop-1': { hex: '#8b5cf6', role: 'Favicon gradient end' },
};

// ─── Browser DevTools script ──────────────────────────────────────────────────
const DEVTOOLS_SCRIPT = `
// ── Paste this into Chrome DevTools console on httpswarisalidigitalhub.com ──

// 1. Extract all CSS variables from :root
const vars = {};
[...document.styleSheets].forEach(sheet => {
  try {
    [...sheet.cssRules].forEach(rule => {
      if (rule.cssText && rule.cssText.includes(':root')) {
        const matches = rule.cssText.matchAll(/--[\\w-]+:\\s*[^;]+/g);
        for (const m of matches) {
          const [k, ...v] = m[0].split(':');
          vars[k.trim()] = v.join(':').trim();
        }
      }
    });
  } catch(e) {}
});
console.table(vars);

// 2. Extract computed RGB colors from rendered elements
const els = [...document.querySelectorAll(
  "body,header,nav,main,section,footer,button,a,h1,h2,h3,p,.card,.btn"
)];
const colors = new Map();
for (const el of els) {
  const s = getComputedStyle(el);
  for (const p of ["color","backgroundColor","borderColor"]) {
    const v = s[p];
    if (v && v !== "rgba(0, 0, 0, 0)") {
      colors.set(\`\${el.tagName}:\${p}: \${v}\`, (colors.get(\`\${el.tagName}:\${p}: \${v}\`) || 0) + 1);
    }
  }
}
console.table([...colors.entries()].sort((a,b) => b[1]-a[1]).map(([color, count]) => ({color, count})));
`;

// ─── RGB to Hex helper ────────────────────────────────────────────────────────
function rgbToHex(rgb) {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return rgb;
  const [, r, g, b] = match.map(Number);
  return '#' + [r, g, b].map(n => n.toString(16).padStart(2, '0')).join('');
}

// ─── CLI output ───────────────────────────────────────────────────────────────
if (require.main === module) {
  console.log('\n══════════════════════════════════════════════════');
  console.log('  Waris Digital Hub — Verified Color Palette');
  console.log('  Source: Live CSS :root block (httpswarisalidigitalhub.com)');
  console.log('══════════════════════════════════════════════════\n');

  const rows = Object.entries(VERIFIED_PALETTE).map(([variable, { hex, role }]) => ({
    variable,
    hex,
    role,
  }));

  console.table(rows);

  console.log('\n── DevTools Script ────────────────────────────────');
  console.log('Paste this into Chrome DevTools on the live site:');
  console.log(DEVTOOLS_SCRIPT);
}

module.exports = { VERIFIED_PALETTE, rgbToHex };
