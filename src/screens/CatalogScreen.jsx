import React, { useMemo, useState } from 'react';
import siteContent from '../../data/site_content.json';
import { SafeImage } from '../components/ui/SafeImage.jsx';
import { Badge } from '../components/ui/Badge.jsx';

const COLLECTION_TABS = [
  { id: 'all', label: 'All' },
  { id: 'cheesecakes', label: 'Cheesecakes' },
  { id: 'cupcakes', label: 'Cupcakes' },
  { id: 'pies', label: 'Pies' },
  { id: 'specialty-cakes', label: 'Specialty Cakes' },
];

export function CatalogScreen({
  products,
  initialCategory = 'all',
  initialSearch = '',
  filters,
  onChangeFilters,
  onOpenFilter,
  onOpenProduct,
  onToggleFavorite,
  favorites,
}) {
  const [selectedCategory, setSelectedCategory] = useState(
    COLLECTION_TABS.some((c) => c.id === initialCategory) ? initialCategory : 'all'
  );
  const [search, setSearch] = useState(initialSearch);
  const [viewMode, setViewMode] = useState('grid');

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      const col = siteContent.collections.find((c) => c.handle === selectedCategory);
      if (col) {
        const handleSet = new Set(col.productHandles);
        list = list.filter((p) => handleSet.has(p.handle));
      }
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.descriptionText && p.descriptionText.toLowerCase().includes(q)) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filters.tags.length > 0) {
      list = list.filter((p) => filters.tags.every((tag) => p.tags.includes(tag)));
    }

    if (filters.availableOnly) {
      list = list.filter((p) => p.available);
    }

    if (filters.sortBy === 'price-asc') {
      list.sort((a, b) => Number(a.minPrice || 0) - Number(b.minPrice || 0));
    } else if (filters.sortBy === 'price-desc') {
      list.sort((a, b) => Number(b.minPrice || 0) - Number(a.minPrice || 0));
    } else if (filters.sortBy === 'title-asc') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [products, selectedCategory, search, filters]);

  const activeFilterCount =
    filters.tags.length +
    (filters.availableOnly ? 1 : 0) +
    (filters.sortBy !== 'featured' ? 1 : 0);

  return (
    <div className="flex flex-col gap-3.5 py-2">
      {/* Search + Grid/List + Filter */}
      <div className="px-4 flex items-center gap-2">
        <label className="relative flex-1 flex items-center">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[19px] text-muted absolute left-3.5"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            aria-label="Search products"
            className="w-full min-h-[44px] pl-10 pr-3 rounded-full bg-surface border border-border text-sm text-ink placeholder:text-muted shadow-card focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>

        <button
          type="button"
          onClick={() => setViewMode((m) => (m === 'grid' ? 'list' : 'grid'))}
          aria-label={`Switch to ${viewMode === 'grid' ? 'list' : 'grid'} view`}
          className="w-11 h-11 rounded-full bg-surface border border-border text-ink flex items-center justify-center shadow-card shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">
            {viewMode === 'grid' ? 'view_list' : 'grid_view'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenFilter}
          aria-label="Filter and sort"
          className="relative w-11 h-11 rounded-full bg-surface border border-border text-ink flex items-center justify-center shadow-card shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">tune</span>
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-on-primary text-[10px] font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Collection Tabs */}
      <div
        role="tablist"
        aria-label="Collections"
        className="flex gap-2 overflow-x-auto no-scrollbar px-4 snap-x snap-mandatory scroll-px-4"
      >
        {COLLECTION_TABS.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.id)}
              className={`snap-start snap-always min-h-[40px] px-4 rounded-full text-xs font-bold shrink-0 transition-colors ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface border border-border text-muted hover:text-ink'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="px-4 flex items-center justify-between">
        <p className="text-xs font-bold text-muted">{filteredProducts.length} products</p>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={() =>
              onChangeFilters({ tags: [], availableOnly: false, sortBy: 'featured' })
            }
            className="text-xs font-bold text-primary"
          >
            Clear
          </button>
        )}
      </div>

      {/* Grid / List */}
      {filteredProducts.length === 0 ? (
        <div className="px-4 py-8">
          <div className="rounded-xl bg-surface p-6 text-center shadow-card flex flex-col items-center gap-2.5">
            <span className="material-symbols-outlined text-[36px] text-primary" aria-hidden="true">
              search_off
            </span>
            <p className="text-sm font-extrabold text-ink">No products found</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearch('');
                onChangeFilters({ tags: [], availableOnly: false, sortBy: 'featured' });
              }}
              className="mt-1 px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-bold"
            >
              Reset
            </button>
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="px-4 product-grid items-stretch">
          {filteredProducts.map((item) => {
            const isFav = favorites.includes(item.handle);
            return (
              <div
                key={item.handle}
                className="rounded-xl bg-surface p-2.5 shadow-card flex flex-col gap-2 h-full"
              >
                {item.primaryImage && (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(item.handle, item.title)}
                      className="w-full block rounded-md overflow-hidden"
                    >
                      <SafeImage
                        src={item.primaryImage}
                        alt={item.title}
                        className={`w-full h-32 object-cover rounded-md ${
                          !item.available ? 'opacity-70 grayscale-[35%]' : ''
                        }`}
                      />
                    </button>
                    {!item.available && (
                      <Badge tone="neutral" className="absolute top-2 left-2">
                        Sold out
                      </Badge>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(item.handle)}
                      aria-label={item.title}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-surface/90 flex items-center justify-center shadow-card"
                    >
                      <span
                        className={`material-symbols-outlined text-[16px] ${
                          isFav ? 'text-tertiary' : 'text-muted'
                        }`}
                        style={isFav ? { fontVariationSettings: "'FILL' 1" } : undefined}
                      >
                        favorite
                      </span>
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onOpenProduct(item.handle, item.title)}
                  className="flex flex-col justify-between flex-1 gap-1 px-0.5 text-left"
                >
                  <h2 className="text-xs font-extrabold text-ink leading-snug line-clamp-2">
                    {item.title}
                  </h2>
                  {item.priceRangeText && (
                    <span className="text-xs font-extrabold text-tertiary tabular-nums">
                      {item.priceRangeText}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="px-4 flex flex-col gap-2.5">
          {filteredProducts.map((item) => (
            <button
              key={item.handle}
              type="button"
              onClick={() => onOpenProduct(item.handle, item.title)}
              className="w-full text-left rounded-xl bg-surface p-2.5 shadow-card flex items-center gap-3"
            >
              {item.primaryImage && (
                <SafeImage
                  src={item.primaryImage}
                  alt={item.title}
                  className="w-16 h-16 rounded-md object-cover shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-extrabold text-ink truncate">{item.title}</h2>
                {item.priceRangeText && (
                  <span className="text-xs font-extrabold text-tertiary tabular-nums">
                    {item.priceRangeText}
                  </span>
                )}
              </div>
              <Badge tone={item.available ? 'success' : 'neutral'}>
                {item.available ? 'Available' : 'Sold out'}
              </Badge>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
