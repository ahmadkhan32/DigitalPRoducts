import { useState, useEffect } from 'react';
import { fetchRecords } from '../lib/supabase';
import RecordCard from '../components/RecordCard';

const PRODUCT_CATS = [
  'All',
  'Software',
  'Websites',
  'Templates',
  'Mobile Apps',
  'Development',
  'Marketing',
  'E-commerce',
  'Productivity',
  'Design Assets'
];

export default function Products() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    fetchRecords({ type: 'product' })
      .then(setRecords)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = records
    .filter(r => {
      const matchCat = cat === 'All' || r.category === cat || r.subcategory === cat;
      const matchQ =
        !search ||
        (r.name || r.title || '').toLowerCase().includes(search.toLowerCase()) ||
        (r.description || '').toLowerCase().includes(search.toLowerCase());
      return matchCat && matchQ;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return (a.name || a.title || '').localeCompare(b.name || b.title || '');
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return 0;
    });

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <div className="hero-badge">📦 Digital Products</div>
          <h1 className="section-title">Verified Digital Products & Assets</h1>
          <p className="section-sub">
            Browse our hand-picked collection of software, templates, and digital resources
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20, maxWidth: 640 }}>
          <input
            className="input"
            placeholder="🔍  Search products, templates, software…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: 260 }}
          />
          <select
            className="input"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            style={{ width: 'auto', minWidth: 140, cursor: 'pointer' }}
          >
            <option value="default">Sort by: Default</option>
            <option value="name">Sort by: Name (A-Z)</option>
            <option value="rating">Sort by: Top Rated</option>
          </select>
        </div>

        {/* Category filters */}
        <div className="filter-bar">
          {PRODUCT_CATS.map(c => (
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
              Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}
            </p>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-4)' }}>
                <p style={{ fontSize: 40, marginBottom: 12 }}>🔍</p>
                <h3>No products found</h3>
                <p>Try clearing your filters or searching for something else.</p>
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
                  <RecordCard key={r.id || r.name} record={r} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
