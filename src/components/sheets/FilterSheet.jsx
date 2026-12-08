import React from 'react';
import { BottomSheet } from './BottomSheet.jsx';
import { Button } from '../ui/Button.jsx';

export function FilterSheet({
  isOpen,
  onClose,
  availableTags,
  filters,
  onChangeFilters,
  onReset,
}) {
  const toggleTag = (tag) => {
    const exists = filters.tags.includes(tag);
    onChangeFilters({
      ...filters,
      tags: exists ? filters.tags.filter((t) => t !== tag) : [...filters.tags, tag],
    });
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Filter & Sort"
      footer={
        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="outline" onClick={onReset}>
            Reset
          </Button>
          <Button onClick={onClose}>Apply</Button>
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        {availableTags.length > 0 && (
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted mb-2.5">
              Product Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => {
                const active = filters.tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`min-h-[40px] px-4 rounded-full text-xs font-bold border transition-colors ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-low text-ink border-border'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted mb-2.5">
            Online Availability
          </h3>
          <button
            type="button"
            onClick={() =>
              onChangeFilters({ ...filters, availableOnly: !filters.availableOnly })
            }
            className={`w-full min-h-[44px] px-4 rounded-xl flex items-center justify-between text-xs font-bold border ${
              filters.availableOnly
                ? 'bg-primary-container text-on-primary-container border-primary'
                : 'bg-surface-low text-ink border-border/60'
            }`}
          >
            <span>Available online today only</span>
            {filters.availableOnly && (
              <span className="material-symbols-outlined text-[18px] text-primary">
                check_circle
              </span>
            )}
          </button>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted mb-2.5">
            Sort By
          </h3>
          <div className="flex flex-col gap-2">
            {[
              { id: 'featured', label: 'Featured' },
              { id: 'price-asc', label: 'Price: Low to High' },
              { id: 'price-desc', label: 'Price: High to Low' },
              { id: 'title-asc', label: 'Alphabetical (A–Z)' },
            ].map((s) => {
              const active = filters.sortBy === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, sortBy: s.id })}
                  className={`min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-bold border ${
                    active
                      ? 'bg-primary-container text-on-primary-container border-primary'
                      : 'bg-surface-low text-ink border-border/60'
                  }`}
                >
                  <span>{s.label}</span>
                  {active && (
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      check_circle
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </BottomSheet>
  );
}
