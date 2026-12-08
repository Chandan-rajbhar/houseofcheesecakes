import React, { useState } from 'react';
import siteContent from '../../data/site_content.json';
import { SafeImage } from '../components/ui/SafeImage.jsx';

export function HomeScreen({
  favorites,
  onToggleFavorite,
  onOpenProduct,
  onOpenCatalog,
  onOpenNews,
  onOpenReviews,
  onOpenFilter,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [flavorsExpanded, setFlavorsExpanded] = useState(false);

  const {
    hero,
    over50Flavors,
    categoryTiles,
    customerFavorites,
    testimonials,
    inTheNews,
  } = siteContent.home;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onOpenCatalog({ search: searchTerm });
  };

  return (
    <div className="flex flex-col gap-5 py-2">

      {/* Search & Filter */}
      <form onSubmit={handleSearchSubmit} className="px-4 flex items-center gap-2">
        <label className="relative flex-1 flex items-center">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[20px] text-muted absolute left-3.5"
          >
            search
          </span>
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search"
            aria-label="Search"
            className="w-full min-h-[44px] pl-10 pr-4 rounded-full bg-surface border border-border text-sm text-ink placeholder:text-muted shadow-card focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <button
          type="button"
          onClick={onOpenFilter}
          aria-label="Filter"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-border text-ink shadow-card shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">tune</span>
        </button>
      </form>

      {/* Hero Section */}
      <section className="px-4">
        <button
          type="button"
          onClick={() => onOpenCatalog({ category: 'all' })}
          className="w-full text-left rounded-2xl shadow-card relative overflow-hidden active:scale-[0.99] transition-transform block"
        >
          <SafeImage
            src={hero.localImage}
            alt={hero.heading}
            loading="eager"
            className="w-full h-44 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bezel/80 via-bezel/30 to-transparent px-4 py-4 flex flex-col justify-end gap-2 items-start">
            <div>
              <h2 className="text-[21px] font-extrabold leading-tight text-white max-w-[250px] drop-shadow-sm">
                {hero.heading}
              </h2>
              <p className="text-xs font-semibold text-white/90 mt-0.5">
                {over50Flavors.heading}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-primary-container">
              <span>Shop All Products</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </button>
      </section>

      {/* Customer Favorites */}
      <section className="flex flex-col gap-2.5">
        <div className="px-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-ink">{customerFavorites.heading}</h2>
          <button
            type="button"
            onClick={() => onOpenCatalog({ category: 'all' })}
            className="inline-flex items-center justify-center min-h-[32px] px-4 rounded-full bg-surface border border-border text-xs font-bold text-muted hover:text-ink"
          >
            All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 px-4 pb-1">
          {customerFavorites.items.slice(0, 2).map((item) => {
            const isFav = favorites.includes(item.handle);
            return (
              <article
                key={item.handle}
                className="rounded-xl bg-surface p-2 shadow-card flex flex-col gap-2"
              >
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(item.handle)}
                    className="w-full block rounded-md overflow-hidden"
                  >
                    <SafeImage
                      src={item.localImage}
                      alt={item.title}
                      loading="eager"
                      className="w-full h-24 object-cover rounded-md"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item.handle)}
                    aria-label={item.title}
                    className="absolute top-1.5 left-1.5 w-7 h-7 rounded-full bg-surface/90 flex items-center justify-center shadow-card"
                  >
                    <span
                      className={`material-symbols-outlined text-[15px] ${
                        isFav ? 'text-tertiary' : 'text-muted'
                      }`}
                      style={isFav ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    >
                      favorite
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(item.handle)}
                    aria-label={`Quick add ${item.title}`}
                    className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-card"
                  >
                    <span className="material-symbols-outlined text-[16px]">add</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProduct(item.handle)}
                  className="flex items-center justify-between gap-1.5 px-1 text-left"
                >
                  <h3 className="text-xs font-extrabold text-ink truncate">
                    {item.title}
                  </h3>
                  <span className="text-[11px] font-extrabold text-tertiary tabular-nums shrink-0">
                    {item.priceText}
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Category Tiles */}
      <section className="flex flex-col gap-2.5">
        <div className="px-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-ink">Collections</h2>
          <button
            type="button"
            onClick={() => onOpenCatalog({ category: 'all' })}
            className="inline-flex items-center justify-center min-h-[32px] px-4 rounded-full bg-surface border border-border text-xs font-bold text-muted hover:text-ink"
          >
            All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 px-4 pb-1">
          {categoryTiles.items.slice(0, 2).map((tile) => {
            const handle = tile.href.replace('/collections/', '');
            return (
              <button
                key={tile.title}
                type="button"
                onClick={() => onOpenCatalog({ category: handle })}
                className="rounded-xl bg-surface p-2 shadow-card flex flex-col gap-2 text-left"
              >
                <SafeImage
                  src={tile.localImage}
                  alt={tile.title}
                  className="w-full h-24 object-cover rounded-md"
                />
                <span className="text-xs font-extrabold text-ink px-1 truncate">{tile.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Over 50+ Cheesecake Flavors */}
      <section className="px-4">
        <button
          type="button"
          onClick={() => setFlavorsExpanded((v) => !v)}
          aria-expanded={flavorsExpanded}
          className="w-full text-left rounded-xl bg-surface p-3.5 shadow-card flex flex-col gap-1"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-ink">{over50Flavors.heading}</h2>
            <span className="material-symbols-outlined text-[18px] text-muted shrink-0" aria-hidden="true">
              {flavorsExpanded ? 'expand_less' : 'expand_more'}
            </span>
          </div>
          <p className={`text-xs text-muted leading-relaxed ${flavorsExpanded ? '' : 'line-clamp-2'}`}>
            {over50Flavors.body}
          </p>
        </button>
      </section>

      {/* Testimonials */}
      {testimonials.items.length > 0 && (
        <section className="flex flex-col gap-2">
          <div className="px-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-ink">Customer Reviews</h2>
            <button
              type="button"
              onClick={onOpenReviews}
              className="inline-flex items-center justify-center min-h-[32px] px-4 rounded-full bg-surface border border-border text-xs font-bold text-muted hover:text-ink"
            >
              All
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 px-4 pb-1">
            {testimonials.items.slice(0, 2).map((rev, idx) => (
              <article
                key={idx}
                className="rounded-xl bg-surface p-3 shadow-card flex flex-col justify-between gap-2"
              >
                <p className="text-xs text-ink leading-snug line-clamp-3">{rev.quote}</p>
                <span className="text-[11px] font-extrabold text-muted truncate">
                  {rev.author} · {rev.role}
                </span>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* In the News */}
      <section className="flex flex-col gap-2">
        <div className="px-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-ink">{inTheNews.heading}</h2>
          <button
            type="button"
            onClick={onOpenNews}
            className="inline-flex items-center justify-center min-h-[32px] px-4 rounded-full bg-surface border border-border text-xs font-bold text-muted hover:text-ink"
          >
            All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 px-4 pb-1">
          {inTheNews.items.slice(0, 2).map((news) => (
            <button
              key={news.href}
              type="button"
              onClick={onOpenNews}
              className="text-left rounded-xl bg-surface p-2.5 shadow-card flex items-center gap-2"
            >
              <SafeImage
                src={news.localThumbnail}
                alt={news.title}
                className="w-11 h-11 rounded-md object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-extrabold text-ink line-clamp-2 leading-tight">
                  {news.title}
                </p>
                {news.excerpt && (
                  <p className="text-[10px] font-bold text-primary mt-0.5 truncate">{news.excerpt}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
