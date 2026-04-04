import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wind, LogOut, Menu, X } from 'lucide-react';
import { Button } from './Button';

export const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getLinkStyle = ({ isActive }) => ({
    color: isActive ? 'var(--primary)' : 'var(--text-light)',
    fontWeight: isActive ? '600' : '500',
    textDecoration: 'none',
    transition: 'color 0.2s',
  });

  const navLinks = (
    <>
      <NavLink to="/" style={getLinkStyle}>Home</NavLink>
      <NavLink to="/about" style={getLinkStyle}>About</NavLink>
      <NavLink to="/contact" style={getLinkStyle}>Contact</NavLink>

      {isAuthenticated && (
        <>
          <NavLink to="/dashboard" style={getLinkStyle}>Dashboard</NavLink>
          <NavLink to="/analytics" style={getLinkStyle}>Analytics</NavLink>
          <NavLink to="/chatbot" style={getLinkStyle}>Chatbot</NavLink>
        </>
      )}
    </>
  );

  return (
    <>
      <style>{`
        .navbar {
          background-color: #fff;
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 72px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary);
          font-weight: 700;
          font-size: 1.25rem;
          text-decoration: none;
        }

        /* Desktop links */
        .navbar-links-desktop {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .navbar-divider {
          width: 1px;
          height: 24px;
          background-color: #EAEAEA;
          margin: 0 0.5rem;
        }

        /* Hamburger button */
        .navbar-hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--primary);
          padding: 0.25rem;
          line-height: 0;
        }

        /* Mobile drawer overlay */
        .navbar-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.3);
          z-index: 999;
        }

        /* Mobile drawer */
        .navbar-drawer {
          display: none;
          position: fixed;
          top: 0;
          right: 0;
          height: 100dvh;
          width: 260px;
          background: #fff;
          z-index: 1000;
          flex-direction: column;
          padding: 1.5rem;
          box-shadow: -4px 0 24px rgba(0,0,0,0.1);
          transform: translateX(100%);
          transition: transform 0.25s ease;
        }

        .navbar-drawer.open {
          transform: translateX(0);
        }

        .navbar-drawer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .navbar-drawer-close {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-light);
          padding: 0.25rem;
          line-height: 0;
        }

        .navbar-drawer-links {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          flex: 1;
        }

        .navbar-drawer-links a {
          font-size: 1rem;
          padding: 0.75rem 0.5rem;
          border-bottom: 1px solid #F0F0F0;
        }

        .navbar-drawer-footer {
          padding-top: 1.5rem;
          border-top: 1px solid #EAEAEA;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        @media (max-width: 768px) {
          .navbar-links-desktop {
            display: none;
          }

          .navbar-hamburger {
            display: block;
          }

          .navbar-overlay {
            display: block;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.25s ease;
          }

          .navbar-overlay.open {
            opacity: 1;
            pointer-events: all;
          }

          .navbar-drawer {
            display: flex;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="navbar-container">
          <NavLink to="/" className="navbar-logo">
            <Wind size={28} />
            <span>Smart Aerator</span>
          </NavLink>

          {/* Desktop nav */}
          <div className="navbar-links-desktop">
            {navLinks}
            {isAuthenticated && (
              <>
                <span className="navbar-divider" />
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </Button>
              </>
            )}
            {!isAuthenticated && (
              <Button variant="primary" size="sm" onClick={() => navigate('/login')}>
                Login
              </Button>
            )}
          </div>

          {/* Hamburger */}
          <button
            className="navbar-hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`navbar-overlay ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile drawer */}
      <div className={`navbar-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="navbar-drawer-header">
          <NavLink to="/" className="navbar-logo">
            <Wind size={24} />
            <span>Smart Aerator</span>
          </NavLink>
          <button
            className="navbar-drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <div className="navbar-drawer-links">
          {navLinks}
        </div>

        <div className="navbar-drawer-footer">
          {isAuthenticated ? (
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={() => navigate('/login')}>
              Login
            </Button>
          )}
        </div>
      </div>
    </>
  );
};
