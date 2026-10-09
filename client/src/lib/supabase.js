import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ── Query helpers ────────────────────────────────────────────────────────────

/** Fetch all records, optionally filtered by type and category */
export async function fetchRecords({ type = null, category = null, search = '' } = {}) {
  let query = supabase
    .from('records')
    .select('*')
    .order('scraped_at', { ascending: false });

  if (type)     query = query.eq('record_type', type);
  if (category) query = query.eq('category', category);
  if (search)   query = query.ilike('name', `%${search}%`);

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

/** Fetch summary stats */
export async function fetchSummary() {
  const { data, error } = await supabase
    .from('scrape_runs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();
  if (error) return null;
  return data;
}

/** Fetch featured records */
export async function fetchFeatured(type, limit = 6) {
  const { data, error } = await supabase
    .from('records')
    .select('*')
    .eq('featured', true)
    .eq('record_type', type)
    .limit(limit);
  if (error) return [];
  return data ?? [];
}
