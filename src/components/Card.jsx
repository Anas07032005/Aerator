import React from 'react';

export const Card = ({ children, title, className, noPadding = false, ...props }) => {
  const containerStyle = {
    backgroundColor: 'var(--bg-card)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-md)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    transition: 'transform 0.2s',
  };

  const headerStyle = {
    padding: '1.25rem 1.5rem',
    borderBottom: '1px solid #EAEAEA',
    backgroundColor: '#FAFAFA',
    fontWeight: '600',
    fontSize: '1.125rem',
    color: 'var(--primary)',
  };

  const bodyStyle = {
    padding: noPadding ? '0' : '1.5rem',
    flex: '1',
  };

  return (
    <div style={containerStyle} className={`card ${className || ''}`} {...props}>
      {title && <div style={headerStyle}>{title}</div>}
      <div style={bodyStyle}>
        {children}
      </div>
    </div>
  );
};
