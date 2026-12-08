import React from 'react';
import siteContent from '../../../data/site_content.json';
import { SafeImage } from '../ui/SafeImage.jsx';

const SCREEN_TITLES = {
  catalog: 'Cheesecakes & Menu',
  'product-detail': '',
  cart: 'Cart',
  checkout: 'Check Out',
  news: siteContent.home.inTheNews.heading,
  reviews: 'Customer Reviews',
  'our-story': siteContent.pages.ourStory.title,
  contact: siteContent.pages.contact.title,
  policies: 'Policies',
  orders: 'Orders',
  more: siteContent.home.footer.address.name,
};

export function Header({
  screen,
  routeParams,
  canGoBack,
  onBack,
  storeStatus,
  cartCount,
  customer,
  onOpenLocation,
  onOpenCart,
  onOpenAuth,
}) {
  const isHome = screen === 'home' && !canGoBack;

  if (isHome) {
    return (
      <header className="shrink-0 z-30 px-4 pt-3 pb-2 flex items-center justify-between gap-2 bg-bg">
        <button
          type="button"
          onClick={onOpenLocation}
          aria-label="Store hours and location"
          className="flex items-center min-h-[44px] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
        >
          <SafeImage
            src={siteContent.home.header.logoLocalImage}
            alt={siteContent.home.footer.address.name}
            loading="eager"
            className="h-9 w-auto object-contain rounded-md shrink-0"
          />
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAuth}
            aria-label={customer?.signedIn ? `Customer profile: ${customer.name}` : 'Customer sign in'}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-ink shadow-card shrink-0"
          >
            <span className="material-symbols-outlined text-[21px] text-primary" aria-hidden="true">
              person
            </span>
            {customer?.signedIn && (
              <span
                className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-surface"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Cart ${cartCount}`}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-ink shadow-card shrink-0"
          >
            <span className="material-symbols-outlined text-[21px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-tertiary text-on-tertiary text-[11px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>
    );
  }

  const titleText =
    screen === 'product-detail' && routeParams?.title
      ? routeParams.title
      : SCREEN_TITLES[screen] || siteContent.home.footer.address.name;

  return (
    <header className="shrink-0 z-30 px-4 pt-3 pb-2 flex items-center justify-between gap-2 bg-bg">
      {canGoBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-ink shadow-card shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
      ) : (
        <div className="w-11 shrink-0" />
      )}

      <h1 className="text-base font-extrabold text-ink truncate text-center flex-1">
        {titleText}
      </h1>

      {screen !== 'cart' && screen !== 'checkout' ? (
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Cart ${cartCount}`}
          className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-ink shadow-card shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-tertiary text-on-tertiary text-[11px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      ) : (
        <div className="w-11 shrink-0" />
      )}
    </header>
  );
}
