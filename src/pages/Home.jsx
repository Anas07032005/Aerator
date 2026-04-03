import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Activity, ShieldCheck, Zap } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const heroStyle = {
    textAlign: 'center',
    padding: '4rem 1rem',
    background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
    color: '#FFF',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-lg)'
  };

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: '800',
    marginBottom: '1rem',
    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const featureGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '4rem',
  };

  const featureCardStyle = {
    backgroundColor: '#FFF',
    padding: '2rem',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-md)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem'
  };

  const iconWrapperStyle = {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--primary)'
  };

  return (
    <div>
      <div style={heroStyle}>
        <h1 style={titleStyle}>Smart Aerator System</h1>
        <p style={{ fontSize: '1.25rem', opacity: '0.9', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Real-time monitoring and automated control of aquatic environments to maximize biological efficiency and save energy.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Button variant="secondary" size="lg" onClick={() => navigate('/dashboard')} style={{ backgroundColor: '#FFF', color: 'var(--primary)' }}>
            Open Dashboard
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/about')} style={{ borderColor: '#FFF', color: '#FFF' }}>
            Learn More
          </Button>
        </div>
      </div>

      <div style={featureGridStyle}>
        <div style={featureCardStyle}>
          <div style={iconWrapperStyle}>
            <Activity size={32} />
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Live Monitoring</h3>
          <p style={{ color: 'var(--text-light)' }}>Track Dissolved Oxygen (DO) and Temperature in real-time via ThingSpeak integration.</p>
        </div>

        <div style={featureCardStyle}>
          <div style={iconWrapperStyle}>
            <Zap size={32} />
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Energy Savings</h3>
          <p style={{ color: 'var(--text-light)' }}>Automated algorithmic control reduces wasteful traditional 24/7 continuous operation.</p>
        </div>

        <div style={featureCardStyle}>
          <div style={iconWrapperStyle}>
            <ShieldCheck size={32} />
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Fail-Safe Protection</h3>
          <p style={{ color: 'var(--text-light)' }}>Built with advanced fault tolerance, gracefully handling disconnected nodes and APIs.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
