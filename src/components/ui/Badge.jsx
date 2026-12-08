import React from 'react';

const TONES = {
  primary: 'bg-primary-container text-on-primary-container',
  success: 'bg-success-container text-on-success-container',
  tertiary: 'bg-tertiary-container text-on-tertiary-container',
  neutral: 'bg-surface-low text-muted border border-border/60',
  solidPrimary: 'bg-primary text-on-primary',
};

export function Badge({ children, tone = 'neutral', dot = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold leading-tight shrink-0 ${
        TONES[tone] || TONES.neutral
      } ${className}`}
    >
      {dot && <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />}
      {children}
    </span>
  );
}
