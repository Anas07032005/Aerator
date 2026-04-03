import React from 'react';

export const Button = ({ children, variant = 'primary', size = 'md', onClick, disabled, className, ...props }) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    borderRadius: 'var(--radius-md)',
    fontWeight: '600',
    transition: 'all 0.2s',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
  };

  const variants = {
    primary: {
      backgroundColor: 'var(--primary)',
      color: '#FFF',
    },
    secondary: {
      backgroundColor: 'var(--secondary)',
      color: '#FFF',
    },
    outline: {
      backgroundColor: 'transparent',
      border: '2px solid var(--primary)',
      color: 'var(--primary)',
    },
    danger: {
      backgroundColor: 'var(--danger)',
      color: '#FFF',
    }
  };

  const sizes = {
    sm: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
    md: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
    lg: { padding: '1rem 2rem', fontSize: '1.125rem' }
  };

  const style = {
    ...baseStyle,
    ...variants[variant],
    ...sizes[size]
  };

  return (
    <button
      style={style}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};
