import { useState, useEffect } from 'react';
import { fetchRecords } from '../lib/supabase';
import RecordCard from '../components/RecordCard';

const TOOL_CATS = ['All', 'Design', 'AI Tools', 'Video', 'Writing', 'Productivity',
  'Communication', 'Developer', 'Social', 'Entertainment', 'Shopping', 'Travel', 'Websites', 'Software'];

export default function Tools() {
  const [records, setRecords]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [cat, setCat]           = useState('All');
  const [search, setSearch]     = useState('');

  useEffect(() => {
    fetchRecords({ type: 'tool' })
      .then(setRecords).catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = records.filter(r => {
    const matchCat = cat === 'All' || r.category === cat || r.subcategory === cat;
    const matchQ = !search || (r.name || r.title || '').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <div className="hero-badge">🛠 Tools Directory</div>
          <h1 className="section-title">AI Tools & Software</h1>
          <p className="section-sub">Discover {records.length || '47+'} hand-picked digital tools</p>
        </div>

        {/* Search */}
        <input
          className="input"
          placeholder="🔍  Search tools…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 420, marginBottom: 20 }}
        />

        {/* Category filters */}
        <div className="filter-bar">
          {TOOL_CATS.map(c => (
            <button key={c} className={`filter-pill ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
            <div className="loader" />
          </div>
        ) : (
          <>
            <p style={{ color: 'var(--text-4)', fontSize: 13, marginBottom: 24 }}>
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            </p>
            <div className="grid-3">
              {filtered.map(r => <RecordCard key={r.id || r.record_id} record={r} />)}
            </div>
            {filtered.length === 0 && (
              <p style={{ textAlign: 'center', color: 'var(--text-4)', padding: '60px 0' }}>
                No tools found. Try a different filter.
              </p>
            )}
          </>
        )}
      </div>

      <style>{`
        .page-header { margin-bottom: 40px; }
        .hero-badge {
          display: inline-block; padding: 5px 16px; border-radius: 999px;
          background: var(--surface-2); border: 1px solid var(--border-2);
          font-size: 13px; font-weight: 600; color: var(--accent-3); margin-bottom: 16px;
        }
      `}</style>
    </main>
  );
}
