import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loader = ({ message = "Loading...", fullScreen = false }) => {
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: fullScreen ? '100vh' : '200px',
    color: 'var(--primary)',
    textAlign: 'center'
  };

  const textStyle = {
    marginTop: '1rem',
    fontWeight: '500',
    color: 'var(--text-light)'
  };

  return (
    <div style={containerStyle}>
      {/* Fallback spinner icon */}
      <Loader2 size={40} className="animate-spin" />
      <span style={textStyle}>{message}</span>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};
