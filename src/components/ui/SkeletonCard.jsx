import React from 'react';

export function SkeletonCard({ variant = 'grid' }) {
  if (variant === 'row') {
    return (
      <div className="rounded-xl bg-surface p-3 shadow-card flex items-center gap-3 animate-pulse">
        <div className="w-16 h-16 rounded-md bg-surface-high shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-2/3 rounded bg-surface-high" />
          <div className="h-3 w-1/2 rounded bg-surface-low" />
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-xl bg-surface p-2.5 shadow-card flex flex-col gap-2.5 animate-pulse">
      <div className="w-full h-32 rounded-md bg-surface-high" />
      <div className="h-4 w-3/4 rounded bg-surface-high" />
      <div className="h-3 w-1/3 rounded bg-surface-low" />
    </div>
  );
}
