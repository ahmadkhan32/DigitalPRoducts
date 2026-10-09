import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span>⚡</span>
              <span>Digital <span className="grad">Hub</span></span>
            </div>
            <p>
              Your independent curated directory of 47+ digital tools, apps, games, software, and technology guides. Hand-picked, reviewed, and ready to explore.
            </p>
          </div>

          {/* Explore */}
          <div className="footer-col">
            <h4>Explore</h4>
            <Link to="/tools">Tools</Link>
            <Link to="/guides">Guides</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Directory */}
          <div className="footer-col">
            <h4>Directory</h4>
            <Link to="/ai-tools">AI Tools</Link>
            <Link to="/apps">Apps</Link>
            <Link to="/websites">Websites</Link>
            <Link to="/games">Games</Link>
            <Link to="/digital-products">Digital Products</Link>
            <Link to="/services">Services</Link>
            <Link to="/shop">Shop</Link>
          </div>

          {/* Legal */}
          <div className="footer-col">
            <h4>Legal</h4>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/disclaimer">Disclaimer</Link>
            <Link to="/affiliate-disclosure">Affiliate Disclosure</Link>
            <Link to="/refund-policy">Refund Policy</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Digital Hub. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Link to="/admin" style={{ color: 'var(--text-4)', fontSize: 12, textDecoration: 'none' }}>
              Admin Dashboard
            </Link>
            <span style={{ color: 'var(--border)' }}>•</span>
            <span style={{ color: 'var(--text-4)', fontSize: 12 }}>
              Ethical Public Crawl & Directory System
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          border-top: 1px solid var(--border);
          padding: 64px 0 32px;
          margin-top: 80px;
          background: linear-gradient(to bottom, transparent, rgba(6,9,18,.9));
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 48px;
        }
        .footer-brand p {
          color: var(--text-3);
          font-size: 14px;
          line-height: 1.6;
          margin-top: 12px;
          max-width: 320px;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 20px;
          font-weight: 800;
          color: var(--text-1);
        }
        .footer-col h4 {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-1);
          margin-bottom: 16px;
          text-transform: uppercase;
          letter-spacing: .05em;
        }
        .footer-col a {
          display: block;
          color: var(--text-3);
          font-size: 14px;
          margin-bottom: 10px;
          text-decoration: none;
          transition: color .15s;
        }
        .footer-col a:hover {
          color: var(--accent-3);
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 24px;
          border-top: 1px solid var(--border);
          color: var(--text-4);
          font-size: 13px;
          flex-wrap: wrap;
          gap: 12px;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>
    </footer>
  );
}
