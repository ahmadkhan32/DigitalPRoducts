import { useState, useEffect } from 'react';
import { fetchRecords, fetchSummary } from '../lib/supabase';
import { Link } from 'react-router-dom';

export default function Admin() {
  const [stats, setStats] = useState({ tools_count: 47, guides_count: 17, games_count: 5, products_count: 24 });
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchSummary().then(s => s && setStats(s)).catch(console.error);
    fetchRecords().then(setRecords).catch(console.error);
  }, []);

  const filtered = records.filter(r => {
    const matchType = filter === 'all' || r.record_type === filter;
    const matchQ = !search || (r.name || r.title || '').toLowerCase().includes(search.toLowerCase());
    return matchType && matchQ;
  });

  return (
    <main style={{ paddingTop: 100, paddingBottom: 80 }}>
      <div className="container">
        {/* Notice Badge */}
        <div style={{
          background: 'rgba(234, 179, 8, 0.1)',
          border: '1px solid rgba(234, 179, 8, 0.3)',
          borderRadius: '8px',
          padding: '12px 18px',
          marginBottom: '28px',
          color: '#facc15',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span>⚠️</span>
          <div>
            <strong>Notice:</strong> This static GitHub Pages dashboard is only a front-end interface.
            Do not enter sensitive passwords or private API keys directly into public front-end fields.
          </div>
        </div>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
          <div>
            <div className="hero-badge">⚡ Admin Management</div>
            <h1 className="section-title" style={{ fontSize: 32 }}>Static Dashboard & Control Center</h1>
            <p className="section-sub">Catalogue management, crawl metrics, and submitted listings review</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/submit-product" className="btn btn-primary" style={{ fontSize: 13 }}>
              + Add New Listing
            </Link>
            <a href="https://github.com/ahmadkhan32/DigitalPRoducts" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ fontSize: 13 }}>
              🐙 GitHub Repository
            </a>
          </div>
        </div>

        {/* Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '36px'
        }}>
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ color: 'var(--text-4)', fontSize: '13px', marginBottom: '6px' }}>Total Tool Listings</div>
            <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--accent-2)' }}>{stats.tools_count || 47}+</div>
            <div style={{ color: 'var(--text-3)', fontSize: '12px', marginTop: '4px' }}>Active in directory</div>
          </div>
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ color: 'var(--text-4)', fontSize: '13px', marginBottom: '6px' }}>Published Guides</div>
            <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--accent-1)' }}>{stats.guides_count || 17}</div>
            <div style={{ color: 'var(--text-3)', fontSize: '12px', marginTop: '4px' }}>Editorial articles</div>
          </div>
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ color: 'var(--text-4)', fontSize: '13px', marginBottom: '6px' }}>Featured Games</div>
            <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--accent-3)' }}>{stats.games_count || 5}</div>
            <div style={{ color: 'var(--text-3)', fontSize: '12px', marginTop: '4px' }}>Reviewed interactive apps</div>
          </div>
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ color: 'var(--text-4)', fontSize: '13px', marginBottom: '6px' }}>Crawl Engine Scope</div>
            <div style={{ fontSize: '28px', fontWeight: '800', color: '#10b981' }}>Public Only</div>
            <div style={{ color: 'var(--text-3)', fontSize: '12px', marginTop: '4px' }}>Ethical read-only policy</div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
          <input
            className="input"
            placeholder="🔍 Filter records by name or keywords…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ maxWidth: 360, flex: 1 }}
          />
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['all', 'tool', 'game', 'product', 'guide'].map(t => (
              <button
                key={t}
                className={`filter-pill ${filter === t ? 'active' : ''}`}
                onClick={() => setFilter(t)}
                style={{ textTransform: 'capitalize' }}
              >
                {t === 'all' ? 'All Records' : `${t}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Records Table */}
        <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface-2)' }}>
                <th style={{ padding: '14px 16px', color: 'var(--text-2)' }}>Name</th>
                <th style={{ padding: '14px 16px', color: 'var(--text-2)' }}>Type</th>
                <th style={{ padding: '14px 16px', color: 'var(--text-2)' }}>Category</th>
                <th style={{ padding: '14px 16px', color: 'var(--text-2)' }}>Pricing</th>
                <th style={{ padding: '14px 16px', color: 'var(--text-2)' }}>Rating</th>
                <th style={{ padding: '14px 16px', color: 'var(--text-2)' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.record_id || r.id || r.name} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--text-1)' }}>
                    {r.name || r.title}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      background: 'var(--surface-3)',
                      color: 'var(--accent-2)'
                    }}>
                      {r.record_type}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', color: 'var(--text-3)' }}>
                    {r.category || 'General'}
                  </td>
                  <td style={{ padding: '12px 16px', color: 'var(--text-3)' }}>
                    {r.pricing || 'Free'}
                  </td>
                  <td style={{ padding: '12px 16px', color: '#fbbf24' }}>
                    ★ {r.rating || '4.8'}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    {r.official_url ? (
                      <a href={r.official_url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-2)', textDecoration: 'none' }}>
                        Visit ↗
                      </a>
                    ) : (
                      <span style={{ color: 'var(--text-4)' }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
