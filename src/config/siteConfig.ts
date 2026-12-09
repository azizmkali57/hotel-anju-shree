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
    addressLine1: 'B-1, Indore Road, Goyal Nagar',
    addressLine2: 'Ujjain, Madhya Pradesh 456010',
    phoneDisplay: '+91-7900956316',
    phoneHref: 'tel:+917900956316' as string | null,
    whatsappNumber: '917900956316' as string | null,
    emailDisplay: 'book@anjuushreehotel.com',
    emailConfigured: true,
    googleMapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=B-1+Indore+Road+Goyal+Nagar+Ujjain+Madhya+Pradesh+456010',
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

  footerHotelLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Rooms & Suites', href: '#rooms' },
    { label: 'Contact', href: '#location' },
  ] satisfies NavLinkItem[],

  footerExperienceLinks: [
    { label: 'Dining', href: '#dining' },
    { label: 'Banquets', href: '#banquets' },
    { label: 'Spa & Wellness', href: '#spa-wellness' },
    { label: 'Travel Guide', href: '#travel-guide' },
  ] satisfies NavLinkItem[],

  social: [
    { label: 'Instagram', href: '#location', pending: true },
    { label: 'Facebook', href: '#location', pending: true },
    { label: 'LinkedIn', href: '#location', pending: true },
  ],
} as const;
