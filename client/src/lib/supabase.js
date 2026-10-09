import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || '';
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Validate credentials so createClient never throws Uncaught Error
const isValidUrl = Boolean(
  rawUrl &&
  rawUrl.startsWith('http') &&
  !rawUrl.includes('your-project.supabase.co')
);
const isValidKey = Boolean(
  rawKey &&
  !rawKey.includes('your-anon-key') &&
  rawKey.length > 20
);

export const isSupabaseConfigured = isValidUrl && isValidKey;

// Curated seed data representing Waris Digital Hub catalogue
export const SEED_RECORDS = [
  // --- AI Tools ---
  {
    record_id: 'tool-chatgpt',
    name: 'ChatGPT',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Conversational AI',
    description: 'Advanced conversational AI model by OpenAI for text generation, coding, analysis, and problem-solving.',
    pricing: 'Freemium',
    price: 20,
    rating: 4.9,
    official_url: 'https://chat.openai.com',
    featured: true
  },
  {
    record_id: 'tool-claude',
    name: 'Claude AI',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Reasoning & Coding',
    description: 'Next-generation AI assistant built by Anthropic with long context windows and advanced analytical capability.',
    pricing: 'Freemium',
    price: 20,
    rating: 4.9,
    official_url: 'https://claude.ai',
    featured: true
  },
  {
    record_id: 'tool-midjourney',
    name: 'Midjourney',
    record_type: 'tool',
    category: 'Design',
    subcategory: 'Generative Art',
    description: 'Premier AI art generation platform creating photorealistic images from natural language prompts.',
    pricing: 'Paid',
    price: 10,
    rating: 4.8,
    official_url: 'https://midjourney.com',
    featured: true
  },
  {
    record_id: 'tool-cursor',
    name: 'Cursor AI',
    record_type: 'tool',
    category: 'Developer',
    subcategory: 'AI Code Editor',
    description: 'The AI-first Code Editor built on VS Code, enabling hyper-fast codebase exploration and coding.',
    pricing: 'Freemium',
    price: 20,
    rating: 4.9,
    official_url: 'https://cursor.com',
    featured: true
  },
  {
    record_id: 'tool-figma',
    name: 'Figma',
    record_type: 'tool',
    category: 'Design',
    subcategory: 'UI/UX Design',
    description: 'Industry-standard collaborative cloud design and prototyping tool for teams.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://figma.com',
    featured: true
  },
  {
    record_id: 'tool-notion',
    name: 'Notion',
    record_type: 'tool',
    category: 'Productivity',
    subcategory: 'Workspace & Notes',
    description: 'The connected workspace where better, faster work happens with integrated AI doc management.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://notion.so',
    featured: true
  },
  {
    record_id: 'tool-grammarly',
    name: 'Grammarly',
    record_type: 'tool',
    category: 'Writing',
    subcategory: 'Grammar & Tone',
    description: 'AI writing assistant that helps you write clearly, mistake-free, and with the right tone.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://grammarly.com',
    featured: false
  },
  {
    record_id: 'tool-perplexity',
    name: 'Perplexity AI',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'AI Search Engine',
    description: 'AI-powered conversational search engine providing direct citations and real-time answers.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://perplexity.ai',
    featured: true
  },
  {
    record_id: 'tool-elevenlabs',
    name: 'ElevenLabs',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Voice Synthesis',
    description: 'Most realistic AI voice cloning, speech generation, and multilingual dubbing software.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://elevenlabs.io',
    featured: false
  },
  {
    record_id: 'tool-runway',
    name: 'Runway Gen-2',
    record_type: 'tool',
    category: 'Video',
    subcategory: 'AI Video',
    description: 'Multimodal AI system that can generate novel videos with text, images, or video clips.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://runwayml.com',
    featured: false
  },
  {
    record_id: 'tool-v0',
    name: 'v0 by Vercel',
    record_type: 'tool',
    category: 'Developer',
    subcategory: 'UI Generation',
    description: 'Generative UI system by Vercel powered by AI to create accessible, modern React components.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://v0.dev',
    featured: true
  },
  {
    record_id: 'tool-webflow',
    name: 'Webflow',
    record_type: 'tool',
    category: 'Websites',
    subcategory: 'Visual Development',
    description: 'Build production-grade responsive websites visually without writing custom code.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://webflow.com',
    featured: false
  },

  // --- Games ---
  {
    record_id: 'game-forza',
    name: 'Forza Horizon 5',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Racing',
    description: 'Lead breathtaking expeditions across the vibrant and ever-evolving open world landscapes of Mexico.',
    pricing: 'Paid',
    rating: 4.8,
    official_url: 'https://forza.net',
    featured: true
  },
  {
    record_id: 'game-hogwarts',
    name: 'Hogwarts Legacy',
    record_type: 'game',
    category: 'Games',
    subcategory: 'RPG',
    description: 'Immersive, open-world action RPG set in the world first introduced in the Harry Potter books.',
    pricing: 'Paid',
    rating: 4.7,
    official_url: 'https://hogwartslegacy.com',
    featured: true
  },
  {
    record_id: 'game-minecraft',
    name: 'Minecraft',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Sandbox',
    description: 'Explore randomly generated worlds and build amazing things from the simplest of homes to grandest castles.',
    pricing: 'Paid',
    rating: 4.9,
    official_url: 'https://minecraft.net',
    featured: true
  },
  {
    record_id: 'game-fortnite',
    name: 'Fortnite',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Action / Battle Royale',
    description: 'Free-to-play Battle Royale game and companion experiences from Epic Games.',
    pricing: 'Free',
    rating: 4.6,
    official_url: 'https://fortnite.com',
    featured: true
  },
  {
    record_id: 'game-genshin',
    name: 'Genshin Impact',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Adventure RPG',
    description: 'Open-world adventure RPG with anime styling and dynamic elemental combat system.',
    pricing: 'Free',
    rating: 4.8,
    official_url: 'https://genshin.hoyoverse.com',
    featured: true
  },

  // --- Digital Products ---
  {
    record_id: 'prod-saas-starter',
    name: 'Next.js SaaS Enterprise Starter',
    record_type: 'product',
    category: 'Software',
    subcategory: 'Code Template',
    description: 'Production-ready SaaS template with Supabase auth, Stripe billing, and dashboard UI.',
    pricing: 'Paid',
    price: 49,
    rating: 4.9,
    featured: true
  },
  {
    record_id: 'prod-notion-os',
    name: 'Ultimate Notion Life OS',
    record_type: 'product',
    category: 'Templates',
    subcategory: 'Productivity',
    description: 'Complete all-in-one Notion workspace system for goals, habit tracking, projects, and finances.',
    pricing: 'Paid',
    price: 19,
    rating: 4.8,
    featured: true
  },
  {
    record_id: 'prod-ai-prompts',
    name: 'AI Prompt Engineering Handbook',
    record_type: 'product',
    category: 'Design Assets',
    subcategory: 'E-Book & Prompts',
    description: '1,000+ curated prompts for ChatGPT, Midjourney, and Claude with repeatable frameworks.',
    pricing: 'Paid',
    price: 15,
    rating: 4.9,
    featured: true
  },
  {
    record_id: 'prod-ui-kit',
    name: 'HyperDesign Figma UI Kit',
    record_type: 'product',
    category: 'Websites',
    subcategory: 'UI Kit',
    description: 'Modern Figma design system with 250+ components, auto-layout 5.0, and dark mode tokens.',
    pricing: 'Paid',
    price: 29,
    rating: 4.8,
    featured: true
  },
  {
    record_id: 'prod-mobile-flutter',
    name: 'Flutter E-Commerce App Starter',
    record_type: 'product',
    category: 'Mobile Apps',
    subcategory: 'Mobile Code',
    description: 'Cross-platform mobile application template with cart, checkout, and state management.',
    pricing: 'Paid',
    price: 39,
    rating: 4.7,
    featured: false
  },

  // --- Guides ---
  {
    record_id: 'guide-0',
    name: 'ChatGPT Beginner Guide',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'A complete beginner guide to prompt engineering and practical daily tasks with ChatGPT.',
    rating: 4.9
  },
  {
    record_id: 'guide-1',
    name: 'DeepSeek Beginner Guide',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'How to use DeepSeek for code generation, mathematical analysis, and conversational problem-solving.',
    rating: 4.8
  },
  {
    record_id: 'guide-2',
    name: 'AI Research Sources Guide',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'The top AI-powered academic and web research tools for synthesising source materials.',
    rating: 4.8
  },
  {
    record_id: 'guide-3',
    name: 'Free vs Paid AI Tools Guide',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'When it is worth upgrading to paid AI tiers versus using capable open and free alternatives.',
    rating: 4.7
  },
  {
    record_id: 'guide-4',
    name: 'Digital Safety & Privacy Guide',
    record_type: 'guide',
    category: 'Productivity',
    description: 'Practical guide to two-factor auth, secure password managers, and data leak prevention.',
    rating: 4.9
  }
];

// Fallback client mockup when Supabase credentials aren't set
const mockClient = {
  from(tableName) {
    return {
      select() {
        return {
          order() {
            return Promise.resolve({ data: SEED_RECORDS, error: null });
          },
          eq() {
            return {
              limit() {
                return Promise.resolve({ data: SEED_RECORDS.slice(0, 6), error: null });
              }
            };
          }
        };
      },
      insert(rows) {
        return Promise.resolve({ data: rows, error: null });
      }
    };
  },
  auth: {
    signUp: () => Promise.resolve({ data: { user: {} }, error: null }),
    signInWithPassword: () => Promise.resolve({ data: { session: {} }, error: null }),
    signOut: () => Promise.resolve({ error: null })
  }
};

// Only initialize Supabase client if valid URL and key exist
export const supabase = isSupabaseConfigured
  ? createClient(rawUrl, rawKey)
  : mockClient;

// ── Query helpers ────────────────────────────────────────────────────────────

/** Fetch all records, optionally filtered by type and category */
export async function fetchRecords({ type = null, category = null, search = '' } = {}) {
  try {
    if (isSupabaseConfigured) {
      let query = supabase
        .from('records')
        .select('*')
        .order('scraped_at', { ascending: false });

      if (type)     query = query.eq('record_type', type);
      if (category && category !== 'All') query = query.eq('category', category);
      if (search)   query = query.ilike('name', `%${search}%`);

      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
  } catch (err) {
    console.warn('[Supabase] Falling back to local catalog:', err.message);
  }

  // Fallback to local rich dataset
  let results = [...SEED_RECORDS];
  if (type) {
    results = results.filter(r => r.record_type === type);
  }
  if (category && category !== 'All') {
    results = results.filter(r => r.category === category || r.subcategory === category);
  }
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(r =>
      (r.name || '').toLowerCase().includes(q) ||
      (r.description || '').toLowerCase().includes(q)
    );
  }
  return results;
}

/** Fetch summary stats */
export async function fetchSummary() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('scrape_runs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  return {
    total_records: SEED_RECORDS.length,
    tools_count: SEED_RECORDS.filter(r => r.record_type === 'tool').length,
    guides_count: 17,
    games_count: 5,
    products_count: SEED_RECORDS.filter(r => r.record_type === 'product').length
  };
}

/** Fetch featured records */
export async function fetchFeatured(type, limit = 6) {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('records')
        .select('*')
        .eq('featured', true)
        .eq('record_type', type)
        .limit(limit);
      if (!error && Array.isArray(data) && data.length > 0) {
        return data;
      }
    } catch {
      // Fallback
    }
  }

  return SEED_RECORDS
    .filter(r => r.record_type === type && r.featured)
    .slice(0, limit);
}
