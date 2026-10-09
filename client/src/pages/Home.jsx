import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchRecords } from '../lib/supabase';
import RecordCard from '../components/RecordCard';

const HERO_STATS = [
  { num: '47+',  label: 'Useful Digital Tools' },
  { num: '17',   label: 'Practical Guides'     },
  { num: '5',    label: 'Featured Games'        },
  { num: '100%', label: 'Free to Browse'        },
];

const CATEGORIES = [
  'All', 'Apps', 'Games', 'Websites', 'Digital Products',
  'Software', 'Online Tools', 'AI Tools', 'Design Tools', 'Services',
];

export default function Home() {
  const [records, setRecords]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [category, setCategory]   = useState('All');
  const [search, setSearch]       = useState('');

  useEffect(() => {
    fetchRecords()
      .then(setRecords)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = records.filter(r => {
    const matchCat = category === 'All' || r.category === category;
    const matchSearch = !search || (r.name || r.title || '').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const tools   = filtered.filter(r => r.record_type === 'tool').slice(0, 6);
  const games   = records.filter(r => r.record_type === 'game').slice(0, 5);
  const guides  = records.filter(r => r.record_type === 'guide').slice(0, 3);

  return (
    <main>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-inner">
          <div className="hero-badge">✦ Digital Tools Directory</div>
          <h1 className="hero-title">
            Discover the Best<br />
            <span className="grad">Digital Tools & Resources</span>
          </h1>
          <p className="hero-sub">
            Your curated directory of AI tools, apps, games, software and digital products.
            Hand-picked, reviewed and ready to explore.
          </p>
          <div className="hero-btns">
            <Link to="/tools" className="btn btn-primary" style={{ padding: '13px 28px', fontSize: 15 }}>
              🛠 Explore Tools
            </Link>
            <Link to="/guides" className="btn btn-ghost" style={{ padding: '13px 28px', fontSize: 15 }}>
              📖 Read Guides
            </Link>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {HERO_STATS.map(({ num, label }) => (
              <div key={label} className="hero-stat">
                <span className="stat-num grad">{num}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATALOGUE ── */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Tool Catalogue</h2>
          <p className="section-sub">Browse our curated collection of digital tools</p>

          {/* Search + Filter */}
          <div className="catalogue-controls">
            <input
              className="input"
              placeholder="🔍  Search tools, apps, products…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ maxWidth: 360 }}
            />
            <div className="filter-bar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`filter-pill ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="loader" />
              <p>Loading from Supabase…</p>
            </div>
          ) : tools.length > 0 ? (
            <div className="grid-3">
              {tools.map(r => <RecordCard key={r.id || r.record_id} record={r} />)}
            </div>
          ) : (
            <div className="empty-state">
              <p>📭 No records found. Run the scraper first: <code>npm run scrape</code></p>
            </div>
          )}

          {tools.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Link to="/tools" className="btn btn-ghost">View All Tools →</Link>
            </div>
          )}
        </div>
      </section>

      {/* ── FEATURED GAMES ── */}
      {games.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)', paddingBlock: '80px' }}>
          <div className="container">
            <h2 className="section-title">🎮 Featured Games</h2>
            <p className="section-sub">Top digital gaming experiences</p>
            <div className="grid-3">
              {games.map(r => <RecordCard key={r.id || r.record_id} record={r} />)}
            </div>
            <div style={{ textAlign: 'center', marginTop: 36 }}>
              <Link to="/games" className="btn btn-ghost">View All Games →</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── GUIDES ── */}
      {guides.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">📖 Practical Guides</h2>
            <p className="section-sub">Step-by-step guides for digital tools</p>
            <div className="grid-3">
              {guides.map(r => <RecordCard key={r.id || r.record_id} record={r} />)}
            </div>
            <div style={{ textAlign: 'center', marginTop: 36 }}>
              <Link to="/guides" className="btn btn-ghost">View All Guides →</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── ABOUT STRIP ── */}
      <section className="about-strip">
        <div className="container">
          <div className="about-strip-inner">
            <div>
              <h2>About Waris Digital Hub</h2>
              <p>An independent curated directory of digital tools, apps and websites with practical descriptions, use cases, tags and official-provider links.</p>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: 20 }}>Learn More →</Link>
            </div>
            <div className="about-badges">
              {['AI Tools', 'Design', 'Writing', 'Productivity', 'Developer', 'Games'].map(tag => (
                <span key={tag} className="filter-pill" style={{ cursor: 'default' }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero {
          position: relative;
          padding: 160px 0 100px;
          overflow: hidden;
          text-align: center;
        }
        .hero-glow {
          position: absolute;
          width: 600px; height: 600px;
          top: -200px; left: 50%;
          transform: translateX(-50%);
          background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-inner { position: relative; z-index: 1; }
        .hero-badge {
          display: inline-block;
          padding: 6px 20px;
          border-radius: 999px;
          background: var(--surface-2);
          border: 1px solid var(--border-2);
          font-size: 13px;
          font-weight: 600;
          color: var(--accent-3);
          letter-spacing: .3px;
          margin-bottom: 28px;
        }
        .hero-title {
          font-size: clamp(36px, 6vw, 68px);
          font-weight: 900;
          color: var(--text-1);
          line-height: 1.1;
          margin-bottom: 20px;
        }
        .hero-sub {
          font-size: clamp(15px, 2vw, 18px);
          color: var(--text-3);
          max-width: 540px;
          margin: 0 auto 36px;
          line-height: 1.7;
        }
        .hero-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-bottom: 60px; }
        .hero-stats {
          display: flex;
          gap: 48px;
          justify-content: center;
          flex-wrap: wrap;
          padding: 28px 40px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          max-width: 700px;
          margin: 0 auto;
        }
        .hero-stat { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .stat-num { font-size: 28px; font-weight: 900; }
        .stat-label { font-size: 13px; color: var(--text-4); }
        /* Catalogue */
        .catalogue-controls { display: flex; flex-direction: column; gap: 16px; margin-bottom: 32px; }
        /* States */
        .loading-state, .empty-state {
          display: flex; flex-direction: column; align-items: center;
          gap: 16px; padding: 80px 0; color: var(--text-3); font-size: 15px;
        }
        .empty-state code { background: var(--surface-2); padding: 2px 8px; border-radius: 4px; font-size: 13px; }
        /* About strip */
        .about-strip {
          background: linear-gradient(135deg, rgba(99,102,241,.08), rgba(139,92,246,.08));
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 80px 0;
        }
        .about-strip-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        .about-strip h2 { font-size: 28px; font-weight: 800; color: var(--text-1); margin-bottom: 12px; }
        .about-strip p { color: var(--text-3); line-height: 1.7; }
        .about-badges { display: flex; flex-wrap: wrap; gap: 10px; }
        @media (max-width: 768px) {
          .about-strip-inner { grid-template-columns: 1fr; }
          .hero-stats { gap: 24px; padding: 20px; }
        }
      `}</style>
    </main>
  );
}
