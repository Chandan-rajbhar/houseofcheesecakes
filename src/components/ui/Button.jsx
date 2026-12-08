import React from 'react';

const VARIANTS = {
  primary: 'bg-primary text-on-primary shadow-card hover:opacity-95',
  secondary: 'bg-primary-container text-on-primary-container hover:opacity-95',
  outline: 'bg-surface border border-border text-ink hover:bg-surface-low',
  ghost: 'bg-transparent text-ink hover:bg-surface-low',
  danger: 'bg-error-container text-on-error-container',
};

const SIZES = {
  sm: 'min-h-[36px] px-3.5 py-1.5 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-sm',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold transition-transform duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-45 disabled:pointer-events-none ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
