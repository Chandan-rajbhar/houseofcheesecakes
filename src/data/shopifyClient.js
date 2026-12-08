import { BRAND_CONFIG } from '../config.js';

export const STOREFRONT_PRODUCTS_QUERY = `
  query GetBakeryMenu($first: Int = 24) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          description
          productType
          tags
          availableForSale
          featuredImage {
            url
            altText
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                availableForSale
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const CHECKOUT_CREATE_MUTATION = `
  mutation CreatePickupCart($lines: [CartLineInput!]!, $note: String) {
    cartCreate(input: { lines: $lines, note: $note }) {
      cart {
        id
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export async function queryShopifyStorefront(query, variables = {}) {
  const { storeDomain, storefrontAccessToken, apiVersion } = BRAND_CONFIG.shopify;
  if (!storeDomain || !storefrontAccessToken) {
    return { ok: false, reason: 'missing_credentials', data: null };
  }

  const endpoint = `https://${storeDomain}/api/${apiVersion}/graphql.json`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Shopify Storefront HTTP ${response.status}`);
  }

  const payload = await response.json();
  if (payload.errors?.length) {
    throw new Error(payload.errors.map((e) => e.message).join('; '));
  }

  return { ok: true, data: payload.data };
}
