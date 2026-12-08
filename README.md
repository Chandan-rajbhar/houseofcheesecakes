# Yhanne's House of Cheesecakes — Mobile Web App

> *"The Taste of Love in Every Bite."* — Made from scratch in Clayton, NJ (`835 N. Delsea Dr., Clayton, NJ 08312` · `856-881-0403`)

A warm, mobile-first bakery pickup app built with **React 18 + Vite + Tailwind CSS**, using **ReactDOM Portals** and **localStorage** with zero external UI kits. Desktop viewports (`>=1025px`) render the exact `390×844` mobile layout inside a centered phone bezel; mobile viewports fill the screen natively using `visualViewport` height.

## Key Bakery Rules Implemented
- **Same-Day Ordering & Pickup Only:** No shipping in v1. Checkout enforces live **Clayton, NJ** (`America/New_York`) store hours (`Sun–Mon Closed`, `Tue–Fri 9:00 AM – 5:00 PM`, `Sat 9:00 AM – 3:00 PM`), dynamically disables ordering outside hours, and shows the next available pickup opening time.
- **In-Store Case Notice:** Displays *"A larger variety of flavors/sizes is available at the bakery."* across discovery & catalog views.
- **3 Switchable Theme Presets:** Creamy Ivory (light), Evening Bakery (dark), and Cinnamon Roast (dark) via `data-theme` on `<html>`.
- **Clean Architecture + Shopify Storefront Layer:** Pure domain modules (`src/domain/storeHours.js`, `src/domain/cartLogic.js`) paired with a repository (`src/data/bakeryRepository.js`) and Storefront GraphQL client (`src/data/shopifyClient.js`) with offline `localStorage` caching and mock fallback.

## Getting Started

```bash
npm install
npm run dev
```

Run unit tests (cart math, promo codes, NJ sales tax, store hours, and pickup slot windows):

```bash
npm test
```

Production build check:

```bash
npm run build
```

## Plugging In Shopify Storefront Credentials

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Add your Shopify Storefront API details:
   ```env
   VITE_SHOPIFY_STORE_DOMAIN=your-bakery-store.myshopify.com
   VITE_SHOPIFY_STOREFRONT_TOKEN=your_public_storefront_access_token
   ```
3. `src/data/bakeryRepository.js` automatically queries `STOREFRONT_PRODUCTS_QUERY` and creates pickup carts via `CHECKOUT_CREATE_MUTATION` when credentials are set, falling back cleanly to cached/mock data when offline or unconfigured.

## Previewing Open vs. Closed Hours
Navigate to **More → Appearance & Settings → Store Hours Mode** to toggle between live New Jersey time, **Preview Open**, and **Preview Closed** at any time of day.
