import React, { useState } from 'react';
import { SafeImage } from '../components/ui/SafeImage.jsx';
import { Badge } from '../components/ui/Badge.jsx';

export function ProductDetailScreen({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}) {
  const firstAvailable = product.variants.find((v) => v.available) || product.variants[0];
  const [selectedVariantId, setSelectedVariantId] = useState(firstAvailable?.id);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const images = product.images || [];
  const lineTotal = ((Number(selectedVariant?.price) || 0) * quantity).toFixed(2);
  const canAdd = Boolean(selectedVariant && selectedVariant.available);

  return (
    <>
      <div className="flex flex-col gap-4 py-2">
        {/* Image Gallery (shown only if product has images) */}
        {images.length > 0 && (
          <div className="px-4">
            <div className="relative">
              <SafeImage
                src={images[activeImageIdx]?.localImage}
                alt={images[activeImageIdx]?.alt || product.title}
                loading="eager"
                className="w-full h-60 object-cover rounded-xl shadow-card"
              />
              <button
                type="button"
                onClick={() => onToggleFavorite(product.handle)}
                aria-label={isFavorite ? 'Remove favorite' : 'Favorite'}
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-surface/90 flex items-center justify-center shadow-card"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isFavorite ? 'text-tertiary' : 'text-muted'
                  }`}
                  style={isFavorite ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  favorite
                </span>
              </button>
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 mt-2 overflow-x-auto no-scrollbar">
                {images.map((img, idx) => (
                  <button
                    key={img.id || idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Photo ${idx + 1}`}
                    className={`w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 ${
                      activeImageIdx === idx ? 'border-primary' : 'border-transparent opacity-70'
                    }`}
                  >
                    <SafeImage
                      src={img.localImage}
                      alt={img.alt || product.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Title, Tags & Description (only render fields present in products.json) */}
        <div className="px-4 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-2xl font-extrabold text-ink leading-tight">{product.title}</h2>
            {images.length === 0 && (
              <button
                type="button"
                onClick={() => onToggleFavorite(product.handle)}
                aria-label="Favorite"
                className="w-11 h-11 rounded-full bg-surface flex items-center justify-center shadow-card shrink-0"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isFavorite ? 'text-tertiary' : 'text-muted'
                  }`}
                  style={isFavorite ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  favorite
                </span>
              </button>
            )}
          </div>

          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {product.tags.map((tag) => (
                <Badge key={tag} tone="primary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {product.descriptionText && (
            <p className="text-sm text-muted leading-relaxed whitespace-pre-line">
              {product.descriptionText}
            </p>
          )}
        </div>

        {/* Variants */}
        {product.variants.length > 0 && (
          <section className="px-4 flex flex-col gap-2">
            <h3 className="text-sm font-extrabold text-ink">Options</h3>
            <div className="flex flex-col gap-2">
              {product.variants.map((variant) => {
                const selected = variant.id === selectedVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`rounded-xl p-3.5 text-left flex items-center justify-between gap-3 transition-all ${
                      selected
                        ? 'bg-primary-container border-2 border-primary'
                        : 'bg-surface border border-border'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-sm font-extrabold text-ink block truncate">
                        {variant.title}
                      </span>
                      {!variant.available && (
                        <span className="text-[11px] font-bold text-muted">Sold out online</span>
                      )}
                    </div>
                    <span className="text-sm font-extrabold text-tertiary tabular-nums shrink-0">
                      ${Number(variant.price).toFixed(2)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Quantity Stepper */}
        {canAdd && (
          <div className="px-4">
            <div className="flex items-center justify-between rounded-xl bg-surface p-3 shadow-card">
              <span className="text-sm font-extrabold text-ink">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-11 rounded-full bg-surface-low text-ink flex items-center justify-center text-lg font-bold"
                >
                  -
                </button>
                <span className="text-base font-extrabold tabular-nums w-6 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center text-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Add to Cart CTA Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-sm border-t border-border px-4 py-3">
        <button
          type="button"
          disabled={!canAdd}
          onClick={() => canAdd && onAddToCart(product, selectedVariant, quantity)}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-primary text-on-primary shadow-nav font-bold text-sm active:scale-[0.98] transition-transform disabled:opacity-45 disabled:pointer-events-none"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            shopping_bag
          </span>
          <span className="tabular-nums">
            {canAdd ? `Add to cart · $${lineTotal}` : 'Sold out online'}
          </span>
        </button>
      </div>
    </>
  );
}
