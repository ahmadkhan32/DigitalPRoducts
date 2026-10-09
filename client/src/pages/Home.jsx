import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchRecords } from '../lib/supabase';
import RecordCard from '../components/RecordCard';

const HERO_STATS = [
  { num: '47+',  label: 'Useful Digital Tools' },
  { num: '17',   label: 'Practical Guides'     },
  { num: '5',    label: 'Featured Games'       },
  { num: '100%', label: 'Free to Browse'       },
];

const MAIN_CATEGORIES = [
  'All',
  'AI Tools',
  'Apps',
  'Websites',
  'Games',
  'Digital Products',
  'Software',
  'Online Tools',
  'Services',
  'Design Tools',
  'Writing Tools',
  'Developer Tools',
  'Productivity',
  'Communication',
  'Social Media',
  'Shopping',
  'Entertainment',
  'Travel',
  'Deals & Offers',
  'Affiliate Products',
  'Tutorials / Articles',
];

export default function Home() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchRecords()
      .then(setRecords)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = records.filter(r => {
    const matchCat =
      category === 'All' ||
      (r.category && r.category.toLowerCase() === category.toLowerCase()) ||
      (r.subcategory && r.subcategory.toLowerCase() === category.toLowerCase()) ||
      (category === 'AI Tools' && (r.category === 'AI Tools' || (r.subcategory && r.subcategory.includes('AI')))) ||
      (category === 'Apps' && (r.category === 'Apps' || r.record_type === 'tool' || r.category === 'Social Media' || r.category === 'Communication')) ||
      (category === 'Games' && r.record_type === 'game') ||
      (category === 'Digital Products' && r.record_type === 'product') ||
      (category === 'Tutorials / Articles' && r.record_type === 'guide');

    const matchSearch =
      !search ||
      (r.name || r.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (r.description || '').toLowerCase().includes(search.toLowerCase());

    return matchCat && matchSearch;
  });

  const tools = filtered.filter(r => r.record_type === 'tool');
  const games = records.filter(r => r.record_type === 'game').slice(0, 5);
  const products = records.filter(r => r.record_type === 'product').slice(0, 4);
  const guides = records.filter(r => r.record_type === 'guide').slice(0, 6);

  return (
    <main>
      {/* ── 1. HERO ── */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-inner">
          <div className="hero-badge">⚡ Digital Hub — Curated Directory</div>
          <h1 className="hero-title">
            Discover the Best<br />
            <span className="grad">Digital Tools & Resources</span>
          </h1>
          <p className="hero-sub">
            Your independent curated directory of 47+ digital tools, AI apps, websites, software, games, and guides.
            Hand-picked, reviewed, and ready to explore.
          </p>
          <div className="hero-btns">
            <Link to="/tools" className="btn btn-primary" style={{ padding: '13px 28px', fontSize: 15 }}>
              🛠 Explore Tools
            </Link>
            <Link to="/guides" className="btn btn-ghost" style={{ padding: '13px 28px', fontSize: 15 }}>
              📖 Read Guides
            </Link>
          </div>

          {/* Stats Bar */}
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

      {/* ── 2. CATEGORY NAVIGATION ── */}
      <section style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-2)', padding: '24px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Explore Categories
            </span>
            <Link to="/tools" style={{ fontSize: 13, color: 'var(--accent-2)', textDecoration: 'none' }}>
              View All Categories →
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6, scrollbarWidth: 'none' }}>
            {MAIN_CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
                style={{ whiteSpace: 'nowrap', fontSize: 13 }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. FEATURED PRODUCTS & OFFERS ── */}
      {products.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-3)', paddingBlock: '64px' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
              <div>
                <div className="hero-badge">📦 Marketplace</div>
                <h2 className="section-title">Featured Products & Offers</h2>
                <p className="section-sub">Verified software, templates, and digital assets</p>
              </div>
              <Link to="/digital-products" className="btn btn-ghost" style={{ fontSize: 13 }}>
                All Products →
              </Link>
            </div>
            <div className="grid-3">
              {products.map(r => <RecordCard key={r.record_id || r.name} record={r} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── 4. TOOL CATALOGUE ── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="hero-badge">🔍 Directory Catalogue</div>
              <h2 className="section-title">Tool Catalogue</h2>
              <p className="section-sub">
                Showing {tools.length} of 47+ verified tools in {category === 'All' ? 'all categories' : category}
              </p>
            </div>
            {/* Search */}
            <input
              className="input"
              placeholder="🔍  Search tools, apps, platforms…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ maxWidth: 320, width: '100%' }}
            />
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="loader" />
              <p>Loading catalogue…</p>
            </div>
          ) : tools.length > 0 ? (
            <>
              <div className="grid-3">
                {tools.slice(0, 12).map(r => <RecordCard key={r.record_id || r.name} record={r} />)}
              </div>
              {tools.length > 12 && (
                <div style={{ textAlign: 'center', marginTop: 40 }}>
                  <Link to="/tools" className="btn btn-primary" style={{ padding: '12px 28px' }}>
                    View All {tools.length} Tools →
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <p>🔍 No tools match your current filter or search criteria.</p>
              <button className="btn btn-outline" onClick={() => { setCategory('All'); setSearch(''); }} style={{ marginTop: 12 }}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── 5. FEATURED GAMES ── */}
      {games.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)', paddingBlock: '80px' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
              <div>
                <div className="hero-badge">🎮 Interactive Games</div>
                <h2 className="section-title">Featured Games</h2>
                <p className="section-sub">Top reviewed games and open-world experiences</p>
              </div>
              <Link to="/games" className="btn btn-ghost" style={{ fontSize: 13 }}>
                View All Games →
              </Link>
            </div>
            <div className="grid-3">
              {games.map(r => <RecordCard key={r.record_id || r.name} record={r} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── 6. EDITORIAL / LEARNING CENTER ── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
            <div>
              <div className="hero-badge">📖 Learning Center</div>
              <h2 className="section-title">Practical Guides & Articles</h2>
              <p className="section-sub">Educational workflows, comparisons, and digital safety tutorials</p>
            </div>
            <Link to="/guides" className="btn btn-ghost" style={{ fontSize: 13 }}>
              All 17 Guides →
            </Link>
          </div>
          <div className="grid-3">
            {guides.map(r => <RecordCard key={r.record_id || r.name} record={r} />)}
          </div>
        </div>
      </section>

      {/* ── 7. ABOUT & EDITORIAL METHOD ── */}
      <section className="about-strip">
        <div className="container">
          <div className="about-strip-inner">
            <div>
              <div className="hero-badge">💡 Editorial Method</div>
              <h2 style={{ fontSize: 32, fontWeight: 800, marginTop: 12, marginBottom: 14 }}>
                About Digital Hub
              </h2>
              <p style={{ color: 'var(--text-3)', lineHeight: 1.8, marginBottom: 16 }}>
                Digital Hub is an independent curated directory of digital tools, applications, software, games, and practical guides.
                Every resource is catalogued with objective use cases, pricing breakdown, and official links so you can discover, compare, and choose with confidence.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn-primary">
                  Learn About Our Method →
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Contact Editorial Team
                </Link>
              </div>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14, color: 'var(--text-1)' }}>
                ⭐ Core Directory Pillars
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <li style={{ display: 'flex', gap: 10 }}>
                  <span style={{ color: 'var(--accent-2)' }}>✓</span>
                  <span style={{ color: 'var(--text-2)', fontSize: 14 }}>
                    <strong>Direct Provider Links:</strong> Always linking directly to official homepages and download channels.
                  </span>
                </li>
                <li style={{ display: 'flex', gap: 10 }}>
                  <span style={{ color: 'var(--accent-2)' }}>✓</span>
                  <span style={{ color: 'var(--text-2)', fontSize: 14 }}>
                    <strong>Transparent Pricing:</strong> Clear tags distinguishing Free, Freemium, Open Source, and Paid tiers.
                  </span>
                </li>
                <li style={{ display: 'flex', gap: 10 }}>
                  <span style={{ color: 'var(--accent-2)' }}>✓</span>
                  <span style={{ color: 'var(--text-2)', fontSize: 14 }}>
                    <strong>Community Submissions:</strong> Anyone can submit a tool for editorial review and verification.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero {
          position: relative;
          padding: 160px 0 80px;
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
          padding: 6px 18px;
          border-radius: 999px;
          background: var(--surface-2);
          border: 1px solid var(--border-2);
          font-size: 13px;
          font-weight: 600;
          color: var(--accent-3);
          letter-spacing: .3px;
          margin-bottom: 24px;
        }
        .hero-title {
          font-size: clamp(34px, 5.5vw, 64px);
          font-weight: 900;
          color: var(--text-1);
          line-height: 1.15;
          margin-bottom: 20px;
        }
        .hero-sub {
          font-size: clamp(15px, 1.8vw, 18px);
          color: var(--text-3);
          max-width: 580px;
          margin: 0 auto 32px;
          line-height: 1.7;
        }
        .hero-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-bottom: 50px; }
        .hero-stats {
          display: flex;
          gap: 40px;
          justify-content: center;
          flex-wrap: wrap;
          padding: 24px 36px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          max-width: 700px;
          margin: 0 auto;
        }
        .hero-stat { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .stat-num { font-size: 26px; font-weight: 900; }
        .stat-label { font-size: 13px; color: var(--text-4); }
        /* States */
        .loading-state, .empty-state {
          display: flex; flex-direction: column; align-items: center;
          gap: 16px; padding: 60px 0; color: var(--text-3); font-size: 15px;
        }
        /* About strip */
        .about-strip {
          background: linear-gradient(135deg, rgba(99,102,241,.06), rgba(139,92,246,.06));
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 80px 0;
        }
        .about-strip-inner {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 48px;
          align-items: center;
        }
        @media (max-width: 860px) {
          .about-strip-inner { grid-template-columns: 1fr; gap: 32px; }
          .hero-stats { gap: 20px; padding: 18px; }
        }
      `}</style>
    </main>
  );
}
