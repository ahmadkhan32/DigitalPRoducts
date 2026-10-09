export default function About() {
  return (
    <main style={{ paddingTop: 100 }}>
      <div className="container" style={{ maxWidth: 860 }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="hero-badge">ℹ About</div>
          <h1 className="section-title">About Waris Digital Hub</h1>
          <p className="section-sub" style={{ maxWidth: 600, margin: '0 auto' }}>
            An independent curated directory of digital tools, apps and websites
          </p>
        </div>

        <div className="about-content">
          <div className="about-block">
            <h2>🎯 Our Mission</h2>
            <p>
              Waris Digital Hub is an independent curated directory of digital tools, apps and websites
              with practical descriptions, use cases, tags and official-provider links. We help users
              discover the best digital resources without the noise.
            </p>
          </div>

          <div className="about-block">
            <h2>📚 What We Cover</h2>
            <div className="about-tags">
              {['AI Tools', 'Design', 'Video', 'Writing', 'Productivity', 'Communication',
                'Developer Tools', 'Social Media', 'Entertainment', 'Shopping', 'Travel',
                'Websites', 'Software', 'Games', 'Digital Products', 'Online Services'].map(t => (
                <span key={t} className="filter-pill" style={{ cursor: 'default' }}>{t}</span>
              ))}
            </div>
          </div>

          <div className="about-block">
            <h2>🏗 Technical Details</h2>
            <div className="about-table">
              <div className="about-row"><span>Frontend</span><span>React.js + Vite</span></div>
              <div className="about-row"><span>Database</span><span>Supabase (PostgreSQL)</span></div>
              <div className="about-row"><span>Scraper</span><span>Playwright + Cheerio + Node.js</span></div>
              <div className="about-row"><span>Deployment</span><span>Vercel</span></div>
              <div className="about-row"><span>Source</span><span>httpswarisalidigitalhub.com</span></div>
            </div>
          </div>

          <div className="about-block">
            <h2>⚖ Editorial Approach</h2>
            <p>
              Every tool and resource in our directory is manually reviewed before listing.
              We check for usefulness, accuracy, availability and value. We do not accept
              paid placements that are not disclosed.
            </p>
          </div>
        </div>
      </div>
      <style>{`
        .hero-badge {
          display: inline-block; padding: 5px 16px; border-radius: 999px;
          background: var(--surface-2); border: 1px solid var(--border-2);
          font-size: 13px; font-weight: 600; color: var(--accent-3); margin-bottom: 16px;
        }
        .about-content { display: flex; flex-direction: column; gap: 48px; }
        .about-block { }
        .about-block h2 { font-size: 22px; font-weight: 800; color: var(--text-1); margin-bottom: 16px; }
        .about-block p { color: var(--text-3); line-height: 1.8; font-size: 15px; }
        .about-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .about-table { border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
        .about-row {
          display: flex; justify-content: space-between;
          padding: 14px 20px; border-bottom: 1px solid var(--border);
          font-size: 14px;
        }
        .about-row:last-child { border-bottom: none; }
        .about-row span:first-child { color: var(--text-4); font-weight: 500; }
        .about-row span:last-child  { color: var(--text-2); font-weight: 600; }
      `}</style>
    </main>
  );
}
