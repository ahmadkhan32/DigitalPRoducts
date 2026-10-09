import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const navLinks = [
    { href: '/',                 label: 'Home'             },
    { href: '/tools',            label: 'Tools'            },
    { href: '/ai-tools',         label: 'AI Tools'         },
    { href: '/apps',             label: 'Apps'             },
    { href: '/websites',         label: 'Websites'         },
    { href: '/games',            label: 'Games'            },
    { href: '/digital-products', label: 'Digital Products' },
    { href: '/services',         label: 'Services'         },
    { href: '/guides',           label: 'Guides / Blog'    },
    { href: '/shop',             label: 'Shop'             },
    { href: '/about',            label: 'About'            },
    { href: '/contact',          label: 'Contact'          },
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Digital <span className="grad">Hub</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              to={href}
              className={`nav-link ${pathname === href ? 'active' : ''}`}
            >
              {label}
            </Link>
          ))}
          {/* Mobile-only additional menu items */}
          <div className="mobile-only-actions" style={{ display: 'none', width: '100%', flexDirection: 'column', gap: 6, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
            <Link to="/submit-product" className="nav-link">🚀 Submit Product</Link>
            <Link to="/admin" className="nav-link">⚡ Admin Dashboard</Link>
            <Link to="/login" className="nav-link">👤 Login / Signup</Link>
          </div>
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          <Link to="/submit-product" className="btn btn-ghost" style={{ fontSize: 13, padding: '7px 12px' }}>
            Submit Product
          </Link>
          <Link to="/admin" className="btn btn-ghost" style={{ fontSize: 13, padding: '7px 12px' }}>
            Admin
          </Link>
          <Link to="/login" className="btn btn-primary" style={{ fontSize: 13, padding: '7px 14px' }}>
            Login / Signup
          </Link>
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle navigation menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
