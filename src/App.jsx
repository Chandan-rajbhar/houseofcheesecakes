import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import productsData from '../data/products.json';
import { bakeryRepository } from './data/bakeryRepository.js';
import { getStoreStatus } from './domain/storeHours.js';
import {
  addItemToCart,
  removeCartItem,
  updateCartItemQuantity,
} from './domain/cartLogic.js';
import { useAppShell } from './hooks/useAppShell.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { Header } from './components/layout/Header.jsx';
import { BottomNav } from './components/layout/BottomNav.jsx';
import { ToastContainer } from './components/ui/ToastContainer.jsx';
import { LocationSheet } from './components/sheets/LocationSheet.jsx';
import { FilterSheet } from './components/sheets/FilterSheet.jsx';
import { AuthSheet } from './components/sheets/AuthSheet.jsx';

import { SplashScreen } from './screens/SplashScreen.jsx';
import { HomeScreen } from './screens/HomeScreen.jsx';
import { CatalogScreen } from './screens/CatalogScreen.jsx';
import { ProductDetailScreen } from './screens/ProductDetailScreen.jsx';
import { CartScreen } from './screens/CartScreen.jsx';
import { NewsScreen } from './screens/NewsScreen.jsx';
import { OurStoryScreen } from './screens/OurStoryScreen.jsx';
import { ContactScreen } from './screens/ContactScreen.jsx';
import { PoliciesScreen } from './screens/PoliciesScreen.jsx';
import { OrdersScreen } from './screens/OrdersScreen.jsx';
import { ReviewsScreen } from './screens/ReviewsScreen.jsx';
import { MoreScreen } from './screens/MoreScreen.jsx';

const ROOT_TABS = new Set(['home', 'catalog', 'cart', 'news', 'more']);
const FOCUSED_FLOWS = new Set(['splash', 'product-detail', 'checkout']);
const STICKY_CTA_SCREENS = new Set(['product-detail', 'checkout']);

export default function App() {
  useAppShell();

  const [hasSeenSplash, setHasSeenSplash] = useLocalStorage('yhanne_splash_seen_v2', false);
  const [customer, setCustomer] = useLocalStorage('yhanne_customer_usa_v2', {
    signedIn: true,
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@example.com',
    phone: '+1 (856) 555-0194',
  });
  const [cart, setCart] = useLocalStorage('yhanne_cart_v2', []);
  const [orders, setOrders] = useLocalStorage('yhanne_orders_v2', []);
  const [favorites, setFavorites] = useLocalStorage('yhanne_favorites_v2', []);
  const [orderNotes, setOrderNotes] = useLocalStorage('yhanne_order_notes_v2', '');
  const [hoursOverride, setHoursOverride] = useLocalStorage('yhanne_hours_override', 'auto');

  const [products, setProducts] = useState(productsData.products);

  const [nav, setNav] = useState(() => ({
    screen: hasSeenSplash ? 'home' : 'splash',
    history: [],
    routeParams: {},
    navProgressKey: 0,
  }));

  const [filters, setFilters] = useState({
    tags: [],
    availableOnly: false,
    sortBy: 'featured',
  });

  const [activeSheet, setActiveSheet] = useState(null);
  const [toasts, setToasts] = useState([]);
  const mainRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'creamy-ivory');
    try {
      window.localStorage.removeItem('yhanne_profile');
      window.localStorage.removeItem('yhanne_customer_v2');
      window.localStorage.removeItem('yhanne_customer_v3');
      window.localStorage.removeItem('yhanne_customer_us_v1');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    bakeryRepository.fetchCatalog().then(({ products: loaded }) => {
      if (mounted && loaded?.length) {
        setProducts(loaded);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [nav.screen, nav.navProgressKey]);

  const showToast = useCallback((message, icon = 'check_circle') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, icon }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const selectRootTab = useCallback((tabId) => {
    setActiveSheet(null);
    setNav((prev) => ({
      screen: tabId,
      history: [],
      routeParams: {},
      navProgressKey: prev.navProgressKey + 1,
    }));
  }, []);

  const pushScreen = useCallback((screen, routeParams = {}) => {
    setActiveSheet(null);
    setNav((prev) => ({
      screen,
      history: [...prev.history, { screen: prev.screen, routeParams: prev.routeParams }],
      routeParams,
      navProgressKey: prev.navProgressKey + 1,
    }));
  }, []);

  const goBack = useCallback(() => {
    setNav((prev) => {
      if (prev.history.length === 0) {
        return {
          screen: 'home',
          history: [],
          routeParams: {},
          navProgressKey: prev.navProgressKey + 1,
        };
      }
      const nextHistory = [...prev.history];
      const last = nextHistory.pop();
      return {
        screen: last.screen,
        history: nextHistory,
        routeParams: last.routeParams || {},
        navProgressKey: prev.navProgressKey + 1,
      };
    });
  }, []);

  const storeStatus = useMemo(
    () => getStoreStatus(new Date(), hoursOverride),
    [hoursOverride]
  );

  const availableTags = useMemo(
    () => [...new Set(products.flatMap((p) => p.tags || []))],
    [products]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleToggleFavorite = useCallback(
    (handle) => {
      setFavorites((prev) =>
        prev.includes(handle) ? prev.filter((h) => h !== handle) : [...prev, handle]
      );
    },
    [setFavorites]
  );

  const handleAddToCart = useCallback(
    (product, variant, quantity = 1) => {
      setCart((prev) => addItemToCart(prev, product, variant, quantity));
      showToast(`${product.title} (${variant.title})`, 'shopping_bag');
    },
    [setCart, showToast]
  );

  const handleOrderPlaced = useCallback(
    (newOrder) => {
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setOrderNotes('');
      showToast(`${newOrder.code} · ${newOrder.pickupSlot}`, 'celebration');
      setNav((prev) => ({
        screen: 'orders',
        history: [],
        routeParams: {},
        navProgressKey: prev.navProgressKey + 1,
      }));
    },
    [setOrders, setCart, setOrderNotes, showToast]
  );

  const showBottomNav = !FOCUSED_FLOWS.has(nav.screen) && activeSheet === null;
  const isSplash = nav.screen === 'splash';
  const mainBottomPadding = isSplash
    ? ''
    : STICKY_CTA_SCREENS.has(nav.screen)
    ? 'pb-20'
    : showBottomNav
    ? 'pb-14'
    : 'pb-4';

  const canGoBack = nav.history.length > 0 || !ROOT_TABS.has(nav.screen);

  const activeProduct =
    products.find((p) => p.handle === nav.routeParams?.handle) || products[0];

  return (
    <div className="desktop-stage">
      <div className="phone-bezel">
        <div className="phone-screen-wrap">
          <div id="app-shell">
            {isSplash ? (
              <SplashScreen
                customer={customer}
                onLoginAndEnter={(nextCustomer) => {
                  setCustomer(nextCustomer);
                  setHasSeenSplash(true);
                  selectRootTab('home');
                }}
                onContinue={() => {
                  setHasSeenSplash(true);
                  selectRootTab('home');
                }}
              />
            ) : (
              <>
                <Header
                  screen={nav.screen}
                  routeParams={nav.routeParams}
                  canGoBack={canGoBack}
                  onBack={goBack}
                  storeStatus={storeStatus}
                  cartCount={cartCount}
                  customer={customer}
                  onOpenLocation={() => setActiveSheet('location')}
                  onOpenCart={() => selectRootTab('cart')}
                  onOpenAuth={() => setActiveSheet('auth')}
                />

            <main
              ref={mainRef}
              className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar ${mainBottomPadding}`}
            >
              {nav.screen === 'home' && (
                <HomeScreen
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  onOpenProduct={(handle, title) =>
                    pushScreen('product-detail', { handle, title })
                  }
                  onOpenCatalog={(params = {}) => pushScreen('catalog', params)}
                  onOpenNews={() => selectRootTab('news')}
                  onOpenReviews={() => pushScreen('reviews')}
                  onOpenFilter={() => setActiveSheet('filter')}
                />
              )}

              {nav.screen === 'catalog' && (
                <CatalogScreen
                  key={nav.navProgressKey}
                  products={products}
                  initialCategory={nav.routeParams?.category || 'all'}
                  initialSearch={nav.routeParams?.search || ''}
                  filters={filters}
                  onChangeFilters={setFilters}
                  onOpenFilter={() => setActiveSheet('filter')}
                  onOpenProduct={(handle, title) =>
                    pushScreen('product-detail', { handle, title })
                  }
                  onToggleFavorite={handleToggleFavorite}
                  favorites={favorites}
                />
              )}

              {nav.screen === 'product-detail' && activeProduct && (
                <ProductDetailScreen
                  key={activeProduct.handle}
                  product={activeProduct}
                  isFavorite={favorites.includes(activeProduct.handle)}
                  onToggleFavorite={handleToggleFavorite}
                  onAddToCart={handleAddToCart}
                />
              )}

              {(nav.screen === 'cart' || nav.screen === 'checkout') && (
                <CartScreen
                  mode={nav.screen === 'checkout' ? 'checkout' : 'cart'}
                  cart={cart}
                  customer={customer}
                  storeStatus={storeStatus}
                  orderNotes={orderNotes}
                  onUpdateOrderNotes={setOrderNotes}
                  onUpdateQty={(id, delta) =>
                    setCart((prev) => updateCartItemQuantity(prev, id, delta))
                  }
                  onRemoveItem={(id) => setCart((prev) => removeCartItem(prev, id))}
                  onGoCheckout={() => pushScreen('checkout')}
                  onOrderPlaced={handleOrderPlaced}
                  onBrowseMenu={() => selectRootTab('catalog')}
                  onShowToast={showToast}
                />
              )}

              {nav.screen === 'news' && <NewsScreen />}
              {nav.screen === 'reviews' && <ReviewsScreen />}
              {nav.screen === 'our-story' && <OurStoryScreen />}
              {nav.screen === 'contact' && <ContactScreen />}
              {nav.screen === 'policies' && <PoliciesScreen />}
              {nav.screen === 'orders' && (
                <OrdersScreen orders={orders} onBrowseMenu={() => selectRootTab('catalog')} />
              )}

              {nav.screen === 'more' && (
                <MoreScreen
                  customer={customer}
                  onOpenAuth={() => setActiveSheet('auth')}
                  onReplaySplash={() =>
                    setNav({
                      screen: 'splash',
                      history: [],
                      routeParams: {},
                      navProgressKey: 0,
                    })
                  }
                  hoursOverride={hoursOverride}
                  onChangeHoursOverride={setHoursOverride}
                  ordersCount={orders.length}
                  onNavigate={(target) => pushScreen(target)}
                  onShowToast={showToast}
                />
              )}
            </main>

            {showBottomNav && (
              <BottomNav
                activeScreen={nav.screen}
                cartCount={cartCount}
                onSelectTab={selectRootTab}
              />
            )}
              </>
            )}

            <ToastContainer toasts={toasts} onDismiss={dismissToast} />

            <LocationSheet
              isOpen={activeSheet === 'location'}
              onClose={() => setActiveSheet(null)}
              storeStatus={storeStatus}
              onNavigateContact={() => pushScreen('contact')}
            />

            <FilterSheet
              isOpen={activeSheet === 'filter'}
              onClose={() => setActiveSheet(null)}
              availableTags={availableTags}
              filters={filters}
              onChangeFilters={setFilters}
              onReset={() => setFilters({ tags: [], availableOnly: false, sortBy: 'featured' })}
            />

            <AuthSheet
              isOpen={activeSheet === 'auth'}
              onClose={() => setActiveSheet(null)}
              customer={customer}
              onSaveCustomer={(next) => {
                setCustomer(next);
                showToast(`Signed in: ${next.name}`, 'person');
              }}
              onSignOut={() => {
                setCustomer((prev) => ({ ...prev, signedIn: false }));
                showToast('Signed out', 'logout');
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
