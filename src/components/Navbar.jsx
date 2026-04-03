import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wind, LogOut } from 'lucide-react';
import { Button } from './Button';

export const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navStyle = {
    backgroundColor: '#FFF',
    boxShadow: 'var(--shadow-sm)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '72px',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--primary)',
    fontWeight: '700',
    fontSize: '1.25rem',
    textDecoration: 'none'
  };

  const linksContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  };

  const getLinkStyle = ({ isActive }) => ({
    color: isActive ? 'var(--primary)' : 'var(--text-light)',
    fontWeight: isActive ? '600' : '500',
    textDecoration: 'none',
    transition: 'color 0.2s',
  });

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <NavLink to="/" style={logoStyle}>
          <Wind size={28} />
          <span>Smart Aerator</span>
        </NavLink>

        <div style={linksContainerStyle}>
          <NavLink to="/" style={getLinkStyle}>Home</NavLink>
          <NavLink to="/about" style={getLinkStyle}>About</NavLink>
          <NavLink to="/contact" style={getLinkStyle}>Contact</NavLink>
          
          {isAuthenticated && (
            <>
              <NavLink to="/dashboard" style={getLinkStyle}>Dashboard</NavLink>
              <NavLink to="/analytics" style={getLinkStyle}>Analytics</NavLink>
              <NavLink to="/chatbot" style={getLinkStyle}>Chatbot</NavLink>
              <span style={{ width: '1px', height: '24px', backgroundColor: '#EAEAEA', margin: '0 0.5rem' }}></span>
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
      </div>
    </nav>
  );
};
