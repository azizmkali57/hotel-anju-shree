export interface NavLinkItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Hotel Anju Shree',
    tagline: 'Experience Comfort. Discover Hospitality.',
    logoSrc: '/hotel-anju-shree-logo.png',
    logoAlt: 'Hotel Anju Shree Official Logo',
  },

  /**
   * Centralised Contact, Location & Booking Engine Configuration.
   * Replace placeholder values below once client supplies official property details.
   * Note: When `bookingEngineUrl` or `whatsappNumber` is null/empty, the site
   * gracefully falls back to a structured reservation enquiry workflow rather
   * than fabricating instant confirmations.
   */
  contact: {
    addressLine1: 'Hotel Anju Shree',
    addressLine2: 'Main Hospitality Avenue, India',
    phoneDisplay: 'Front Desk & Reservations',
    phoneHref: null as string | null,
    whatsappNumber: null as string | null, // e.g. '9198XXXXXXXX'
    emailDisplay: 'reservations@hotelanjushree.com',
    emailConfigured: false,
    googleMapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Anju+Shree',
    googleMapsEmbedUrl: null as string | null,
    bookingEngineUrl: null as string | null,
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Rooms & Suites', href: '#rooms' },
    { label: 'Dining', href: '#dining' },
    { label: 'Banquets', href: '#banquets' },
    { label: 'Contact', href: '#location' },
  ] satisfies NavLinkItem[],

  footerNavigation: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Rooms & Suites', href: '#rooms' },
    { label: 'Dining', href: '#dining' },
    { label: 'Banquets', href: '#banquets' },
    { label: 'Spa & Wellness', href: '#spa-wellness' },
    { label: 'Travel Guide', href: '#travel-guide' },
    { label: 'Contact', href: '#location' },
  ] satisfies NavLinkItem[],

  social: [
    { label: 'Instagram', href: '#location', pending: true },
    { label: 'Facebook', href: '#location', pending: true },
    { label: 'LinkedIn', href: '#location', pending: true },
  ],
} as const;
