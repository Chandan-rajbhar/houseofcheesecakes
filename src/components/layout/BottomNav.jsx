import React from 'react';

const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'catalog', label: 'Menu', icon: 'restaurant' },
  { id: 'cart', label: 'Cart', icon: 'shopping_bag' },
  { id: 'news', label: 'In the News', icon: 'newspaper' },
  { id: 'more', label: 'More', icon: 'menu' },
];

export function BottomNav({ activeScreen, cartCount, onSelectTab }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="absolute bottom-0 left-0 right-0 z-40 bg-surface border-t border-border pt-1.5 pb-1"
    >
      <div className="grid grid-cols-5 items-center">
        {TABS.map((tab, idx) => {
          const isActive = activeScreen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={tab.label}
              className={`relative flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors duration-150 ${
                idx < TABS.length - 1 ? 'border-r border-border/80' : ''
              } ${isActive ? 'text-primary' : 'text-muted hover:text-ink'}`}
            >
              <div className="relative inline-flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[21px]"
                  aria-hidden="true"
                >
                  {tab.icon}
                </span>
                {tab.id === 'cart' && cartCount > 0 && (
                  <span className="absolute -top-1 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-tertiary text-on-tertiary text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] leading-tight mt-0.5 whitespace-nowrap ${
                  isActive
                    ? 'font-bold underline underline-offset-[3px] decoration-primary decoration-[1.5px]'
                    : 'font-semibold'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="w-9 h-1 rounded-full bg-muted/45 mx-auto mt-1" aria-hidden="true" />
    </nav>
  );
}
