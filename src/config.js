import siteContent from '../data/site_content.json';

export const BRAND_CONFIG = {
  brandName: siteContent.home.footer.address.name,
  tagline: siteContent.home.hero.heading,
  subTagline: siteContent.home.announcementBar.messages[0] || '',
  cityLabel: 'Clayton, NJ',
  address: {
    street: siteContent.home.footer.address.street,
    cityStateZip: siteContent.home.footer.address.cityStateZip,
    full: `${siteContent.home.footer.address.street} ${siteContent.home.footer.address.cityStateZip}`,
    mapsUrl: siteContent.home.footer.address.mapsUrl,
  },
  contact: {
    phoneDisplay: siteContent.home.footer.phone,
    phoneHref: siteContent.home.footer.phoneHref,
    salesEmail: siteContent.pages.contact.salesEmail,
    supportEmail: siteContent.pages.contact.supportEmail,
    socialLinks: siteContent.home.footer.socialLinks,
  },
  storeHours: {
    timezone: 'America/New_York',
    lines: siteContent.home.footer.storeHours,
    // 0 = Sun, 1 = Mon, ..., 6 = Sat
    schedule: {
      0: { label: 'Sunday', open: null, close: null, closed: true },
      1: { label: 'Monday', open: null, close: null, closed: true },
      2: { label: 'Tuesday', open: '09:00', close: '17:00', closed: false },
      3: { label: 'Wednesday', open: '09:00', close: '17:00', closed: false },
      4: { label: 'Thursday', open: '09:00', close: '17:00', closed: false },
      5: { label: 'Friday', open: '09:00', close: '17:00', closed: false },
      6: { label: 'Saturday', open: '09:00', close: '15:00', closed: false },
    },
  },
  shopify: {
    storeDomain: import.meta.env?.VITE_SHOPIFY_STORE_DOMAIN || '',
    storefrontAccessToken: import.meta.env?.VITE_SHOPIFY_STOREFRONT_TOKEN || '',
    apiVersion: '2025-01',
  },
  themePresets: [
    {
      id: 'creamy-ivory',
      name: 'Light',
      isDark: false,
    },
    {
      id: 'evening-bakery',
      name: 'Dark',
      isDark: true,
    },
  ],
};
