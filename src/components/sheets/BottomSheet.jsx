import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';

/**
 * Reusable portal modal sheet anchored inside #app-shell.
 * Supports backdrop tap, swipe-down dismissal, and Escape key.
 */
export function BottomSheet({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
}) {
  const [dragY, setDragY] = useState(0);
  const startYRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) setDragY(0);
  }, [isOpen]);

  if (!isOpen) return null;

  const portalTarget = document.getElementById('app-shell');
  if (!portalTarget) return null;

  const handleTouchStart = (e) => {
    startYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (startYRef.current === null) return;
    const delta = e.touches[0].clientY - startYRef.current;
    if (delta > 0) setDragY(delta);
  };

  const handleTouchEnd = () => {
    if (dragY > 85) {
      onClose();
    } else {
      setDragY(0);
    }
    startYRef.current = null;
  };

  return ReactDOM.createPortal(
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 z-[60] bg-ink/45 backdrop-blur-[2px] animate-fade-in"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={dragY > 0 ? { transform: `translateY(${dragY}px)` } : undefined}
        className="absolute bottom-0 left-0 right-0 z-[70] max-h-[92%] flex flex-col rounded-t-2xl bg-surface text-ink shadow-bezel border-t border-border/60 animate-sheet-up overflow-hidden"
      >
        {/* Fixed Drag Handle + Header */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="shrink-0 pt-2.5 pb-3 px-5 border-b border-border/60 bg-surface select-none"
        >
          <div className="w-10 h-1 rounded-full bg-border mx-auto mb-3" />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg font-extrabold leading-tight truncate">{title}</h2>
              {subtitle && <p className="text-xs font-medium text-muted mt-0.5 truncate">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className="w-11 h-11 rounded-full bg-surface-low text-ink flex items-center justify-center shrink-0 hover:bg-surface-high"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar overscroll-contain px-5 py-4">
          {children}
        </div>

        {/* Fixed Footer */}
        {footer && (
          <div className="shrink-0 px-5 py-3.5 border-t border-border/60 bg-surface">
            {footer}
          </div>
        )}
      </section>
    </>,
    portalTarget
  );
}
