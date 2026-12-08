import productsData from '../../data/products.json';
import siteContent from '../../data/site_content.json';
import { queryShopifyStorefront, STOREFRONT_PRODUCTS_QUERY, CHECKOUT_CREATE_MUTATION } from './shopifyClient.js';

const CACHE_KEY = 'yhanne_extracted_catalog_v1';

/**
 * Repository serving extracted houseofcheesecakes.net data (with optional Shopify Storefront GraphQL).
 */
export const bakeryRepository = {
  getSiteContent() {
    return siteContent;
  },

  async fetchCatalog() {
    try {
      const live = await queryShopifyStorefront(STOREFRONT_PRODUCTS_QUERY, { first: 250 });
      if (live.ok && live.data?.products?.edges?.length) {
        const mapped = live.data.products.edges.map(({ node }) => {
          const variants = node.variants.edges.map(({ node: v }) => ({
            id: v.id,
            title: v.title,
            price: Number(v.price.amount).toFixed(2),
            available: v.availableForSale,
          }));
          const prices = variants.map((v) => Number(v.price)).filter((n) => !Number.isNaN(n));
          const minPrice = prices.length ? Math.min(...prices) : null;
          const maxPrice = prices.length ? Math.max(...prices) : null;
          return {
            id: node.id,
            handle: node.handle,
            title: node.title,
            url: `/products/${node.handle}`,
            tags: node.tags || [],
            collections: [],
            descriptionText: node.description || '',
            available: variants.some((v) => v.available),
            minPrice: minPrice !== null ? minPrice.toFixed(2) : null,
            maxPrice: maxPrice !== null ? maxPrice.toFixed(2) : null,
            priceRangeText:
              minPrice !== null && maxPrice !== null
                ? minPrice === maxPrice
                  ? `$${minPrice.toFixed(2)}`
                  : `From $${minPrice.toFixed(2)}`
                : null,
            variants,
            images: node.featuredImage?.url
              ? [{ localImage: node.featuredImage.url, alt: node.featuredImage.altText || '' }]
              : [],
            primaryImage: node.featuredImage?.url || null,
          };
        });
        window.localStorage.setItem(CACHE_KEY, JSON.stringify(mapped));
        return { products: mapped, source: 'shopify' };
      }
    } catch {
      // Fall back to extracted site JSON
    }

    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(productsData.products));
    } catch {
      // Ignore quota errors
    }

    return { products: productsData.products, source: 'extracted' };
  },

  async createPickupCheckout({ items, note, pickupSlot, contact }) {
    try {
      const live = await queryShopifyStorefront(CHECKOUT_CREATE_MUTATION, {
        lines: items.map((item) => ({
          merchandiseId: item.variantId,
          quantity: item.quantity,
        })),
        note: `SAME-DAY PICKUP: ${pickupSlot} | ${contact.name} (${contact.phone}) | ${note || ''}`,
      });
      if (live.ok && live.data?.cartCreate?.cart?.checkoutUrl) {
        return {
          mode: 'shopify',
          checkoutUrl: live.data.cartCreate.cart.checkoutUrl,
        };
      }
    } catch {
      // Fall through to client-side pickup order confirmation
    }

    return {
      mode: 'local',
      checkoutUrl: null,
    };
  },
};
