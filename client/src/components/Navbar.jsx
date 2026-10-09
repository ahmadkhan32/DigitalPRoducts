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
    { href: '/',         label: 'Home'       },
    { href: '/tools',    label: 'AI Tools'   },
    { href: '/products', label: 'Products'   },
    { href: '/games',    label: 'Games'      },
    { href: '/guides',   label: 'Guides'     },
    { href: '/about',    label: 'About'      },
    { href: '/contact',  label: 'Contact'    },
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Waris <span className="grad">Digital Hub</span></span>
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
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          <Link to="/submit" className="btn btn-ghost" style={{ fontSize: 13 }}>
            Submit Product
          </Link>
          <Link to="/login" className="btn btn-primary" style={{ fontSize: 13 }}>
            Sign In
          </Link>
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
