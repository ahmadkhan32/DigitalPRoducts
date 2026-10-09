-- ============================================================
-- Waris Digital Hub — Supabase Database Schema
-- Run this SQL in your Supabase SQL Editor to create all tables.
-- ============================================================

-- ── Enable UUID extension ──────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── 1. records — main scraped catalogue table ────────────────────────────────
create table if not exists public.records (
  id               uuid primary key default uuid_generate_v4(),
  record_id        text unique not null,
  record_type      text check (record_type in ('tool','game','product','service','guide','page')) not null,

  -- Content
  name             text,
  title            text,
  category         text,
  subcategory      text,
  description      text,
  short_description text,
  tags             text[]   default '{}',
  features         text[]   default '{}',
  use_cases        text[]   default '{}',

  -- Pricing
  pricing          text,               -- 'free' | 'freemium' | 'paid' | null
  price            numeric,
  currency         text,

  -- URLs
  official_url     text,
  listing_url      text,
  image_url        text,
  logo_url         text,

  -- Social proof
  rating           numeric,
  review_count     integer,

  -- Flags
  featured         boolean default false,
  affiliate        boolean default false,

  -- Dates
  published_date   timestamptz,
  updated_date     timestamptz,
  scraped_at       timestamptz default now(),

  -- Crawler metadata
  http_status      integer,
  page_type        text,

  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- ── 2. sitemap — one row per discovered URL ───────────────────────────────────
create table if not exists public.sitemap (
  id           uuid primary key default uuid_generate_v4(),
  url          text unique not null,
  page_type    text,
  status       integer,
  depth        integer,
  is_public    boolean default true,
  is_duplicate boolean default false,
  error        text,
  crawled_at   timestamptz default now()
);

-- ── 3. failed_urls — error tracking ──────────────────────────────────────────
create table if not exists public.failed_urls (
  id         uuid primary key default uuid_generate_v4(),
  url        text not null,
  error      text,
  depth      integer,
  retries    integer default 0,
  failed_at  timestamptz default now()
);

-- ── 4. crawl_runs — audit log of each crawl session ──────────────────────────
create table if not exists public.crawl_runs (
  id               uuid primary key default uuid_generate_v4(),
  target_url       text,
  crawled_at       timestamptz,
  pages_visited    integer,
  successful       integer,
  failed           integer,
  unique_records   integer,
  duplicates       integer,
  guide_records    integer,
  tool_records     integer,
  game_records     integer,
  product_records  integer,
  created_at       timestamptz default now()
);

-- ── Indexes ───────────────────────────────────────────────────────────────────
create index if not exists idx_records_record_type  on public.records (record_type);
create index if not exists idx_records_category     on public.records (category);
create index if not exists idx_records_featured     on public.records (featured);
create index if not exists idx_records_scraped_at   on public.records (scraped_at desc);
create index if not exists idx_sitemap_page_type    on public.sitemap (page_type);
create index if not exists idx_sitemap_status       on public.sitemap (status);

-- ── Row Level Security (RLS) — public read, authenticated write ───────────────
alter table public.records      enable row level security;
alter table public.sitemap      enable row level security;
alter table public.failed_urls  enable row level security;
alter table public.crawl_runs   enable row level security;

-- Public read access
create policy "Public read records"
  on public.records for select using (true);

create policy "Public read sitemap"
  on public.sitemap for select using (true);

-- Authenticated / service role write
create policy "Service insert records"
  on public.records for insert
  with check (auth.role() = 'service_role');

create policy "Service upsert records"
  on public.records for update
  using (auth.role() = 'service_role');

create policy "Service insert sitemap"
  on public.sitemap for insert
  with check (auth.role() = 'service_role');

-- ── Auto-update updated_at ────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger records_updated_at
  before update on public.records
  for each row execute function public.set_updated_at();

-- ── Useful views ──────────────────────────────────────────────────────────────

-- Summary view by record type
create or replace view public.v_records_summary as
select
  record_type,
  count(*)                                   as total,
  count(*) filter (where featured  = true)   as featured_count,
  count(*) filter (where affiliate = true)   as affiliate_count,
  count(*) filter (where price is not null)  as with_price,
  max(scraped_at)                            as last_scraped
from public.records
group by record_type
order by total desc;

-- Guide listing
create or replace view public.v_guides as
select
  record_id, name, title, category, description,
  listing_url, image_url, scraped_at
from public.records
where record_type = 'guide'
order by record_id;

-- Tool listing
create or replace view public.v_tools as
select
  record_id, name, title, category, subcategory,
  description, tags, pricing, price, official_url,
  listing_url, image_url, logo_url, featured, rating, scraped_at
from public.records
where record_type = 'tool'
order by featured desc, name;

-- Sitemap overview
create or replace view public.v_sitemap_overview as
select
  page_type,
  count(*)                                 as total_urls,
  count(*) filter (where status = 200)     as ok_200,
  count(*) filter (where status != 200 and status is not null) as non_200,
  count(*) filter (where is_duplicate)     as duplicates,
  count(*) filter (where error != '')      as errors
from public.sitemap
group by page_type
order by total_urls desc;
