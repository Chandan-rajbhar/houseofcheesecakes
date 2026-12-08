import React from 'react';

/**
 * Renders floating toast notifications anchored inside #app-shell at z-[80].
 */
export function ToastContainer({ toasts, onDismiss }) {
  if (!toasts?.length) return null;

  return (
    <div
      aria-live="polite"
      className="absolute top-14 left-4 right-4 z-[80] flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          onClick={() => onDismiss(toast.id)}
          className="pointer-events-auto rounded-xl bg-ink text-bg px-4 py-3 shadow-nav flex items-center gap-2.5 animate-fade-in cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-[18px] text-gold shrink-0"
            aria-hidden="true"
          >
            {toast.icon || 'check_circle'}
          </span>
          <p className="text-xs font-bold leading-snug flex-1">{toast.message}</p>
        </div>
      ))}
    </div>
  );
}
