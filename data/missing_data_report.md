# Missing Data Report — houseofcheesecakes.net

Extracted on 2026-12-08T07:29:37.174Z from `https://www.houseofcheesecakes.net`.

## 1. Products with Missing Fields
- **Missing description (`body_html` empty):** 1
  - `pineapples-n-cream-cheesecake` (Pineapples 'n' Cream Cheesecake) — https://www.houseofcheesecakes.net/products/pineapples-n-cream-cheesecake
- **Missing images (`images: []`):** 1
  - `pineapples-n-cream-cheesecake` (Pineapples 'n' Cream Cheesecake) — https://www.houseofcheesecakes.net/products/pineapples-n-cream-cheesecake
- **Missing prices:** 0
  - None

## 2. Online Inventory / Availability Gaps
- **Products with ALL variants currently `available: false` online:** 27 of 58
  - Consistent with the site's hero notice: *"NOTE: SAME DAY ORDERING & SAME DAY PICK UP ONLY--AVAILABILITY ONLINE IS DIFFERENT FROM IN-HOUSE"*

## 3. Dietary Tags (Sugar-Free / Gluten-Free)
- The Home page rich text mentions *"many available in Sugar-free and Gluten-free"*, however Shopify product `tags` across the catalog only contain: `New Flavor`, `Seasonal`, `best selling`, `Most popular`. No products carry explicit `Sugar-Free` or `Gluten-Free` tags in `products.json` (note: `none` mention it in title/description).

## 4. Collection Metadata Gaps
- **Collections with empty description on storefront HTML:** `cheesecakes`, `cupcakes`, `pies`, `specialty-cakes`, `all-products`, `all`
- **Collections with no collection hero image:** `cheesecakes`, `cupcakes`, `pies`, `specialty-cakes`, `all-products`, `all`

## 5. Image Format & Download Notes
- **HEIC source images on Shopify CDN:** 5
  - `20250227_153844.heic` (https://www.houseofcheesecakes.net/cdn/shop/files/20250227_153844.heic) — used by home:customer_favorites:reeses-chunk-cheesecake, home:customer_favorites_hover:reeses-chunk-cheesecake
  - `20250227_104845.heic` (https://www.houseofcheesecakes.net/cdn/shop/files/20250227_104845.heic) — used by home:customer_favorites:original-cheesecake, home:customer_favorites_hover:original-cheesecake
  - `IMG_20250224_182410.heic` (https://cdn.shopify.com/s/files/1/0730/3279/4371/files/IMG_20250224_182410.heic) — used by product:cheesecake-parfaits-pint:image_0
  - `20250227_153844_65.heic` (https://cdn.shopify.com/s/files/1/0730/3279/4371/files/20250227_153844.heic) — used by product:reeses-chunk-cheesecake:image_0
  - `20250227_104845_120.heic` (https://cdn.shopify.com/s/files/1/0730/3279/4371/files/20250227_104845.heic) — used by product:original-cheesecake:image_0
- **Image download failures:** 0
  - None

## 6. Home / Footer Notes
- **Video section (`section_video_yVrzLB`):** No standalone MP4 URL was exposed in static HTML (`videoSourceUrl: https://www.houseofcheesecakes.net/cdn/shop/videos/c/vp/9163e29257054f81b643faac0c54e527/9163e29257054f81b643faac0c54e527.HD-720p-2.1Mbps-41775243.mp4`); poster thumbnail was extracted.
- **Newsletter confirmation text:** Contains Shopify status message *"This customer is already subscribed!"* in hidden template HTML.
