import React from 'react';
import { AlertCircle } from 'lucide-react';

export const ErrorMessage = ({ error = "An unknown error occurred", inline = false }) => {
  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem',
    backgroundColor: '#FFEE0011', // light yellow warning fallback
    border: '1px solid var(--danger)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--danger)',
    margin: inline ? '0' : '1rem 0'
  };

  return (
    <div style={containerStyle}>
      <AlertCircle size={24} />
      <span style={{ fontWeight: '500' }}>{error}</span>
    </div>
  );
};
