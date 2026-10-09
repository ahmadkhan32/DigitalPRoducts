# Waris Digital Hub — Web Scraper & Analysis Tool

> **Academic Assignment** — Web Scraping and Structural Analysis  
> **Target**: [httpswarisalidigitalhub.com](https://httpswarisalidigitalhub.com/)  
> **Stack**: Playwright · Cheerio · Supabase · Node.js · Express

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Website Identification](#2-website-identification)
3. [Technology Stack](#3-technology-stack)
4. [Quick Start](#4-quick-start)
5. [Project Structure](#5-project-structure)
6. [Scraper Architecture](#6-scraper-architecture)
7. [Data Schema](#7-data-schema)
8. [Supabase Setup](#8-supabase-setup)
9. [Ethical Scraping Policy](#9-ethical-scraping-policy)
10. [Exact Color Scheme](#10-exact-color-scheme)

---

## 1. Project Overview

This tool performs a **read-only, ethical structural analysis** of Waris Digital Hub — a static HTML + JavaScript digital-resource directory and marketplace.

**Key findings:**
- Not a conventional WordPress site — uses static `.html` routes
- Admin interface self-describes as a "static GitHub Pages front-end"
- 17 guide records via `/guide.html?guide=N` pattern
- 47+ tool catalogue with client-side JS filtering
- 5 featured games, digital products shop, contact & submission forms

---

## 2. Website Identification

| Item | Finding |
|------|---------|
| **Website** | Waris Digital Hub |
| **URL** | https://httpswarisalidigitalhub.com/ |
| **Niche** | Digital Tools & Technology Resource Directory |
| **Type** | Directory + Marketplace + Educational resource site |
| **Frontend** | HTML + CSS + JavaScript |
| **WordPress** | Not established |
| **Static pages** | Yes (`.html` routes) |
| **Dynamic content** | Yes (JS-rendered catalogue) |
| **Database** | Supabase (this project) |

---

## 3. Technology Stack

```
Scraper:    Playwright (JS rendering) + Cheerio (HTML parsing)
Database:   Supabase (PostgreSQL)
Server:     Express.js (dashboard API)
Export:     JSON + CSV
Language:   Node.js
```

---

## 4. Quick Start

### Prerequisites
- Node.js ≥ 18
- A Supabase project (free tier works)

### Install

```powershell
npm install
npx playwright install chromium
```

### Configure

```powershell
# Edit .env with your Supabase credentials
notepad .env
```

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
```

### Run Scraper

```powershell
npm run scrape
```

### Push to Supabase

```powershell
# 1. First, run the schema SQL in your Supabase SQL Editor:
#    Copy contents of src/db/schema.sql and paste into Supabase > SQL Editor

# 2. Export records to Supabase:
npm run export:supabase
```

### Launch Dashboard

```powershell
npm run dashboard
# → http://localhost:3000
```

---

## 5. Project Structure

```
Digital Product Website/
├── .env                          ← credentials (not committed)
├── .env.example                  ← template
├── package.json
├── public/
│   └── index.html                ← dashboard (exact site colour scheme)
├── src/
│   ├── config.js                 ← central config from .env
│   ├── server.js                 ← Express API + dashboard server
│   ├── scraper/
│   │   ├── index.js              ← main crawler (Playwright + Cheerio)
│   │   ├── classifier.js         ← URL normalisation & page-type classification
│   │   ├── extractor.js          ← Cheerio data extraction
│   │   ├── normalizer.js         ← schema normalisation & deduplication
│   │   └── robots.js             ← robots.txt fetcher & checker
│   ├── export/
│   │   ├── to-csv.js             ← CSV export
│   │   └── to-supabase.js        ← Supabase upsert
│   └── db/
│       ├── schema.sql            ← Supabase PostgreSQL schema
│       └── mongoose-schema.js    ← MongoDB schema (reference)
└── output/                       ← generated after running scraper
    ├── records.json
    ├── records.csv
    ├── site-map.csv
    ├── failed_urls.json
    └── summary.json
```

---

## 6. Scraper Architecture

```
Website (https://httpswarisalidigitalhub.com/)
    │
    ▼
robots.txt check (runtime — never assumed)
    │
    ▼
URL Queue (homepage + 17 guide seed URLs)
    │
    ┌──────────────┼───────────────┐
    ▼              ▼               ▼
  .html         guide=N       dynamic DOM
    │              │               │
    └──────────────┼───────────────┘
                   ▼
           Playwright (renders JS)
                   │
                   ▼
           Cheerio (parses HTML)
                   │
                   ▼
          Classification (page type)
                   │
              ┌────┴────┐──────┐
              ▼         ▼      ▼
            tool      game   guide
              │         │      │
              └────┬────┘──────┘
                   ▼
             Normalisation (schema)
                   │
                   ▼
             Deduplication
                   │
         ┌─────────┼─────────┐
         ▼         ▼         ▼
       JSON       CSV     Supabase
```

---

## 7. Data Schema

### CSV Schema
```
record_id, record_type, name, title, category, subcategory,
description, short_description, tags, features, use_cases,
pricing, price, currency, official_url, listing_url,
image_url, logo_url, rating, review_count,
featured, affiliate, published_date, updated_date, scraped_at,
http_status, page_type
```

### Record Types
| Type | Description |
|------|-------------|
| `tool` | Digital tool or app listing |
| `game` | Featured game |
| `product` | Marketplace product |
| `service` | Online service |
| `guide` | Educational guide article |
| `page` | Static informational page |

### Guide Records (17 known)
| guide=N | Title |
|---------|-------|
| 0 | ChatGPT Beginner Guide |
| 1 | DeepSeek Beginner Guide |
| 2 | AI Research Sources Guide |
| 3 | Free vs Paid AI Tools Guide |
| 4 | Digital Safety Guide |
| 5 | Grammarly Beginner Guide |
| 6 | Notion Content Calendar Guide |
| 7 | Website Tool Selection Guide |
| 8 | Figma Beginner Guide |
| 9 | GitHub Beginner Guide |
| 10 | TikTok + AI Tools Guide |
| 11 | AI Tools for Students |
| 12 | AI Tools for Content Creators |
| 13 | Choosing the Right Digital Tool |
| 14 | Online Privacy and Account Safety |
| 15 | How to Compare Free and Paid Tools |
| 16 | Beginner Digital Productivity Guide |

---

## 8. Supabase Setup

1. Create a Supabase project at https://supabase.com
2. Go to **SQL Editor**
3. Paste the contents of [`src/db/schema.sql`](src/db/schema.sql)
4. Click **Run**
5. Copy your **Project URL** and **service_role key** from Settings → API
6. Add to `.env`
7. Run `npm run export:supabase`

**Tables created:**
- `public.records` — main scraped catalogue
- `public.sitemap` — all discovered URLs
- `public.failed_urls` — error tracking
- `public.crawl_runs` — audit log

**Views created:**
- `v_records_summary` — count by type
- `v_guides` — all guide records
- `v_tools` — all tool records
- `v_sitemap_overview` — URL stats by page type

---

## 9. Ethical Scraping Policy

| Constraint | Implementation |
|-----------|----------------|
| ✅ Public pages only | All auth/admin routes excluded |
| 🤖 robots.txt checked | `src/scraper/robots.js` — checked at startup |
| 🔒 No login/bypass | `/login`, `/admin`, `/dashboard` are blocked |
| 📝 No form submission | Forms are read structurally only |
| ⏱ Rate limited | 1200ms between requests (configurable) |
| 🛡 No CAPTCHA bypass | Crawler stops when challenged |
| 🚫 Read-only | The live site is never modified |
| 🔐 No personal data | Only publicly visible content collected |

**Crawler self-identifies:**
```
User-Agent: WarisDigitalHubResearchCrawler/1.0 (+academic-assignment)
```

---

## 10. Exact Color Scheme

Extracted directly from live CSS (`<style>` block in `index.html`):

| CSS Variable | Hex Value | Role |
|-------------|-----------|------|
| `--bg` | `#060912` | Main background |
| `--bg-2` | `#0a0e1a` | Secondary background |
| `--bg-3` | `#0f1424` | Tertiary background |
| `--blue` | `#3b82f6` | Primary accent (blue) |
| `--blue-2` | `#60a5fa` | Light blue |
| `--purple` | `#8b5cf6` | Secondary accent |
| `--purple-2` | `#a78bfa` | Light purple |
| `--cyan` | `#22d3ee` | Highlight cyan |
| `--green` | `#34d399` | Success / active |
| `--amber` | `#fbbf24` | Warning / featured |
| `--red` | `#f87171` | Error / danger |
| `--txt` | `#e8edf7` | Primary text |
| `--txt-2` | `#a3aec4` | Secondary text |
| `--txt-3` | `#6b768f` | Muted text |
| `--grad` | `135deg #3b82f6→#8b5cf6` | Primary gradient |
| `--grad-2` | `135deg #22d3ee→#3b82f6→#8b5cf6` | Secondary gradient |
| `theme-color` | `#0a0e1a` | Browser theme (meta tag) |

---

## 11. React Web Application (`client/`)

A modern, high-performance React application replicating the entire Waris Digital Hub experience with the exact dark neon color scheme, Supabase database integration, and real-time filtering:

- **Features**:
  - Live AI tools & software catalogue with instant category filtering and search
  - Digital products marketplace with multi-criteria sorting
  - Interactive games & educational guides hub
  - Product & tool submission workflow storing directly to Supabase
  - Supabase authentication & user account interface
- **Tech Stack**: React 18, Vite, React Router 6, Supabase JS client

### Running the Client Locally
```bash
cd client
npm install
npm run dev
```

---

## 12. WordPress PHP Theme (`wordpress-theme/`)

A standalone WordPress theme implementing the identical Waris Digital Hub design system and functionality:

- **Features**:
  - Custom Post Types (`wdh_tool`, `wdh_product`, `wdh_game`)
  - Custom Taxonomies (`tool_category`, `product_category`)
  - Supabase integration via WordPress admin settings panel (`Settings > Waris Digital Hub`)
  - Server-side REST / AJAX endpoint querying Supabase with local CPT fallback
  - Fully responsive with pure vanilla CSS and exact color tokens
- **Installation**:
  1. Copy the `wordpress-theme/` folder into your WordPress installation's `wp-content/themes/` directory.
  2. In WP Admin, navigate to **Appearance > Themes** and activate **Waris Digital Hub**.
  3. Enter your Supabase Project URL and Anon Key in **Settings > Waris Digital Hub**.

---

## 13. Deployment & GitHub

### GitHub Repository
- **URL**: [https://github.com/ahmadkhan32/DigitalPRoducts.git](https://github.com/ahmadkhan32/DigitalPRoducts.git)

### Vercel Deployment
Configured out-of-the-box via `vercel.json`:
1. Connect the GitHub repository `ahmadkhan32/DigitalPRoducts` to Vercel.
2. In Vercel Project Settings, add Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Deploy! Vercel automatically builds `client/` and serves the production SPA.

---

*Waris Digital Hub — Academic & Engineering Implementation*

