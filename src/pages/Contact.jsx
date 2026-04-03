import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ErrorMessage } from '../components/ErrorMessage';
import { Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all fields before sending.');
      return;
    }

    // Mock API Call fallback
    setTimeout(() => {
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid #EAEAEA',
    backgroundColor: 'var(--bg-input)',
    fontSize: '1rem',
    outline: 'none',
    fontFamily: 'inherit',
    marginBottom: '1rem'
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--primary)' }}>Contact Us</h1>
        <p style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>Send queries or bug reports to our admin desk.</p>
      </div>

      <Card>
        {success ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--success)' }}>
            <CheckCircle size={48} style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Message Sent!</h3>
            <p style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>We will get back to you shortly.</p>
            <Button variant="outline" style={{ marginTop: '1.5rem' }} onClick={() => setSuccess(false)}>
              Send another
            </Button>
          </div>
        ) : (
          <form style={{ padding: '0.5rem' }} onSubmit={handleSubmit}>
            {error && <ErrorMessage error={error} inline style={{ marginBottom: '1.5rem' }} />}
            
            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>Full Name</label>
            <input 
              style={inputStyle}
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />

            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>Email Address</label>
            <input 
              style={inputStyle}
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />

            <label style={{ display: 'block', fontWeight: '500', marginBottom: '0.5rem' }}>Message</label>
            <textarea 
              style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }}
              placeholder="How can we help?"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            />

            <Button variant="primary" type="submit" style={{ width: '100%' }}>
              <Send size={18} /> Send Message
            </Button>
          </form>
        )}
      </Card>
      
      <style>{`
        input:focus, textarea:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 2px rgba(108, 92, 231, 0.2) !important;
        }
      `}</style>
    </div>
  );
};

export default Contact;
