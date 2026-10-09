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
              <span>Waris <span className="grad">Digital Hub</span></span>
            </div>
            <p>Your curated directory of 47+ digital tools, AI apps, games and resources — hand-picked and reviewed.</p>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>Directory</h4>
            <Link to="/tools">AI Tools</Link>
            <Link to="/products">Digital Products</Link>
            <Link to="/games">Games</Link>
            <Link to="/guides">Guides</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/submit">Submit Product</Link>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/disclaimer">Disclaimer</Link>
            <Link to="/affiliate">Affiliate Disclosure</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Waris Digital Hub. All rights reserved.</p>
          <p style={{ color: 'var(--text-4)', fontSize: 12 }}>
            Built with React + Supabase · Deployed on Vercel
          </p>
        </div>
      </div>

      <style>{`
        .footer {
          border-top: 1px solid var(--border);
          padding: 64px 0 32px;
          margin-top: 80px;
          background: linear-gradient(to bottom, transparent, rgba(6,9,18,.8));
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 48px;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 18px;
          font-weight: 800;
          color: var(--text-1);
          margin-bottom: 16px;
        }
        .footer-brand p {
          color: var(--text-4);
          font-size: 14px;
          line-height: 1.7;
          max-width: 280px;
        }
        .footer-col h4 {
          color: var(--text-1);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: .5px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }
        .footer-col a {
          display: block;
          color: var(--text-4);
          font-size: 14px;
          margin-bottom: 10px;
          transition: color .15s;
        }
        .footer-col a:hover { color: var(--text-1); }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border);
          padding-top: 24px;
          color: var(--text-4);
          font-size: 13px;
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
          .footer-bottom { flex-direction: column; gap: 8px; text-align: center; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
}
