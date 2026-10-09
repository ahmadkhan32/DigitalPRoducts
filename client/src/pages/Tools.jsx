import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchRecords } from '../lib/supabase';
import RecordCard from '../components/RecordCard';

const TOOL_CATS = [
  'All',
  'AI Tools',
  'Apps',
  'Websites',
  'Software',
  'Developer',
  'Design',
  'Writing',
  'Productivity',
  'Communication',
  'Social',
  'Entertainment',
  'Shopping',
  'Travel',
  'Services'
];

export default function Tools({ defaultCategory = null, pageTitle = null, pageBadge = null }) {
  const { pathname } = useLocation();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Determine initial category from pathname or prop
  let initialCat = defaultCategory || 'All';
  if (!defaultCategory) {
    if (pathname.includes('ai-tools')) initialCat = 'AI Tools';
    else if (pathname.includes('apps')) initialCat = 'Apps';
    else if (pathname.includes('websites')) initialCat = 'Websites';
    else if (pathname.includes('services')) initialCat = 'Services';
  }

  const [cat, setCat] = useState(initialCat);

  useEffect(() => {
    setCat(initialCat);
  }, [pathname, initialCat]);

  useEffect(() => {
    fetchRecords()
      .then(setRecords)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const title = pageTitle || (
    cat === 'AI Tools' ? 'AI Tools & Intelligent Assistants' :
    cat === 'Apps' ? 'Web & Mobile Applications' :
    cat === 'Websites' ? 'Websites & Online Platforms' :
    cat === 'Services' ? 'Digital Services & Solutions' :
    'Digital Tools, Apps & Software'
  );

  const badge = pageBadge || (
    cat === 'AI Tools' ? '🤖 AI Directory' :
    cat === 'Apps' ? '📱 Apps Directory' :
    cat === 'Websites' ? '🌐 Websites' :
    cat === 'Services' ? '💼 Services' :
    '🛠 Tools Directory'
  );

  const filtered = records.filter(r => {
    const matchCat =
      cat === 'All' ||
      (r.category && r.category.toLowerCase() === cat.toLowerCase()) ||
      (r.subcategory && r.subcategory.toLowerCase() === cat.toLowerCase()) ||
      (cat === 'Apps' && (r.category === 'Apps' || r.record_type === 'tool' || r.category === 'Social' || r.category === 'Communication')) ||
      (cat === 'AI Tools' && (r.category === 'AI Tools' || (r.subcategory && r.subcategory.includes('AI')))) ||
      (cat === 'Services' && (r.category === 'Services' || r.record_type === 'product'));

    const matchQ =
      !search ||
      (r.name || r.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (r.description || '').toLowerCase().includes(search.toLowerCase());

    return matchCat && matchQ;
  });

  return (
    <main style={{ paddingTop: 100, paddingBottom: 80 }}>
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <div className="hero-badge">{badge}</div>
          <h1 className="section-title">{title}</h1>
          <p className="section-sub">
            Explore verified tools, software, platforms, and interactive resources
          </p>
        </div>

        {/* Search */}
        <input
          className="input"
          placeholder="🔍  Search by name, category, or features…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 440, marginBottom: 20 }}
        />

        {/* Category filters */}
        <div className="filter-bar">
          {TOOL_CATS.map(c => (
            <button
              key={c}
              className={`filter-pill ${cat === c ? 'active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
            <div className="loader" />
          </div>
        ) : (
          <>
            <p style={{ color: 'var(--text-4)', fontSize: 13, marginBottom: 24 }}>
              Showing {filtered.length} listing{filtered.length !== 1 ? 's' : ''}
            </p>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-4)' }}>
                <p style={{ fontSize: 40, marginBottom: 12 }}>🔍</p>
                <h3>No listings found</h3>
                <p>Try resetting filters or searching with different keywords.</p>
                <button
                  className="btn btn-outline"
                  onClick={() => { setCat('All'); setSearch(''); }}
                  style={{ marginTop: 16 }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid-3">
                {filtered.map(r => (
                  <RecordCard key={r.record_id || r.id || r.name} record={r} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
