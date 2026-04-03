import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ErrorMessage } from '../components/ErrorMessage';
import { Lock, User } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Both fields are required.');
      return;
    }

    const result = login(username, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '70vh',
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem'
  };

  const inputGroupStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem 0.75rem 2.5rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid #EAEAEA',
    backgroundColor: 'var(--bg-input)',
    fontSize: '1rem',
    outline: 'none',
  };

  const iconStyle = {
    position: 'absolute',
    left: '0.75rem',
    color: 'var(--text-light)',
  };

  return (
    <div style={containerStyle}>
      <Card title="System Administrator Login" className="login-card" style={{ maxWidth: '400px' }}>
        <form onSubmit={handleSubmit} style={formStyle}>
          {error && <ErrorMessage error={error} inline />}
          
          <div style={inputGroupStyle}>
            <User size={18} style={iconStyle} />
            <input 
              type="text" 
              placeholder="Username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={inputGroupStyle}>
            <Lock size={18} style={iconStyle} />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>

          <Button type="submit" variant="primary" style={{ marginTop: '0.5rem' }}>
            Sign In
          </Button>
        </form>
      </Card>
      
      <style>{`
        .login-card input:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 2px rgba(108, 92, 231, 0.2) !important;
        }
      `}</style>
    </div>
  );
};

export default Login;
