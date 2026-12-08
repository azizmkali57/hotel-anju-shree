import { HOTEL_IMAGES, type ImageAsset } from '../config/images';

export interface RoomCategory {
  id: string;
  index: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  occupancyNote: string;
  tariffNote: string;
  image: ImageAsset;
  layoutVariant: 'featured' | 'split' | 'compact';
}

export interface FacilityItem {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image?: ImageAsset;
  confirmationNote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Hotel' | 'Rooms' | 'Dining' | 'Facilities' | 'Events';
  image: ImageAsset;
  size: 'tall' | 'wide' | 'standard';
}

export interface TestimonialSlot {
  id: string;
  label: string;
  headline: string;
  body: string;
  statusNote: string;
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'presidential-suite',
    index: '01',
    category: 'Signature Suite',
    name: 'Presidential Suite',
    tagline: 'Generous proportions bathed in natural morning light and warm timber craftsmanship.',
    description:
      'Designed as an unhurried sanctuary for families and discerning travellers, pairing serene living quarters with refined Indian warmth and quiet privacy.',
    highlights: [
      'Separate living & rest quarters',
      'Curated tea & coffee hospitality tray',
      'Bespoke linen & turndown attention',
      '24-hour in-room dining service',
    ],
    occupancyNote: 'Spacious family & suite accommodation',
    tariffNote: 'From ₹14,999 / night',
    image: HOTEL_IMAGES.rooms.royal,
    layoutVariant: 'featured',
  },
  {
    id: 'executive-suite',
    index: '02',
    category: 'Business & Leisure',
    name: 'Executive Suite',
    tagline: 'Tailored comfort with an intimate lounge alcove for work, reading, and evening repose.',
    description:
      'Thoughtfully proportioned for extended stays and corporate guests, offering a dedicated seating lounge alongside tranquil sleeping quarters.',
    highlights: [
      'Dedicated upholstered lounge sofa & work desk',
      'Ambient warm bedside illumination',
      'High-speed Wi-Fi readiness',
      'Climate-controlled comfort',
    ],
    occupancyNote: 'Ideal for business & extended stays',
    tariffNote: 'From ₹6,999 / night',
    image: HOTEL_IMAGES.rooms.executive,
    layoutVariant: 'split',
  },
  {
    id: 'deluxe-room',
    index: '03',
    category: 'Refined Comfort',
    name: 'Deluxe Room',
    tagline: 'Crisp architectural lines softened by fluted wood panelling and warm ambient light.',
    description:
      'An inviting retreat balancing timeless aesthetics with everyday ease, ideal for couples and solo guests seeking peaceful rest.',
    highlights: [
      'Plush king-style bedding ensemble',
      'Sound-softened drapery & warm lamps',
      'En-suite bath essentials',
      'Complimentary guest parking access',
    ],
    occupancyNote: 'Ideal for business & extended stays',
    tariffNote: 'From ₹4,999 / night',
    image: HOTEL_IMAGES.rooms.deluxe,
    layoutVariant: 'compact',
  },
  {
    id: 'club-room',
    index: '04',
    category: 'Elevated Comfort',
    name: 'Club Room',
    tagline: 'Upper-floor sanctuary with panoramic city views and exclusive Club Lounge privileges.',
    description:
      'For guests who seek a higher tier of personalization, the Club Room offers high-floor city vistas, custom-blended bath amenities, and direct access to our Club Lounge.',
    highlights: [
      'High-floor panoramic city views',
      'Exclusive Club Lounge all-day access',
      'Custom-blended herbal toiletries',
      'Twice-daily housekeeping care',
    ],
    occupancyNote: 'Ideal for discerning travellers',
    tariffNote: 'From ₹8,999 / night',
    image: HOTEL_IMAGES.rooms.classic,
    layoutVariant: 'compact',
  },
  {
    id: 'family-room',
    index: '05',
    category: 'Family Sanctuary',
    name: 'Family Room (King / Twin)',
    tagline: 'Generous dual-bed proportions designed for family pilgrimages and group getaways.',
    description:
      'Spaciously laid out with dual king-size or twin beds, ensuite bathrooms, and thoughtful family comforts so everyone travels together effortlessly.',
    highlights: [
      'Dual King / Twin bed configuration',
      'Interconnecting room option',
      'Large soaking bathtub & rain shower',
      'Front desk & concierge assistance',
    ],
    occupancyNote: 'Ideal for families & group stays',
    tariffNote: 'From ₹11,999 / night',
    image: HOTEL_IMAGES.rooms.family,
    layoutVariant: 'compact',
  },
];

export const FACILITY_CATEGORIES: FacilityItem[] = [
  {
    id: 'dining',
    number: '01',
    category: 'Restaurant & Dining',
    title: 'Culinary Warmth, Served Fresh',
    subtitle: 'All-day dining & thoughtful regional hospitality',
    description:
      'From unhurried morning breakfasts to memorable family dinners, our dining room celebrates fresh ingredients, balanced flavours, and attentive table service.',
    details: [
      'Curated regional & contemporary menu',
      'Warm, family-friendly dining ambience',
      'In-room dining service on request',
    ],
    image: HOTEL_IMAGES.facilities.dining,
    confirmationNote: 'Dining timings & menu details subject to final property confirmation.',
  },
  {
    id: 'events',
    number: '02',
    category: 'Event Spaces',
    title: 'Gatherings Worth Remembering',
    subtitle: 'Banquets, family milestones & intimate celebrations',
    description:
      'Adaptable banquet halls styled with warm lighting and graceful proportions—ready to host milestone celebrations, receptions, and curated private dinners.',
    details: [
      'Flexible seating & floral stage arrangements',
      'Custom banquet catering coordination',
      'Dedicated hospitality host support',
    ],
    image: HOTEL_IMAGES.facilities.banquet,
    confirmationNote: 'Hall capacities & event packages subject to final property confirmation.',
  },
  {
    id: 'conference',
    number: '03',
    category: 'Conference Facilities',
    title: 'Focused Spaces for Modern Teams',
    subtitle: 'Executive boardrooms & corporate offsites',
    description:
      'Quiet, well-lit meeting environments designed for productive discussions, leadership briefings, and seamless business hospitality.',
    details: [
      'Boardroom & presentation-ready layout',
      'Refreshment & working lunch service',
      'High-speed connectivity support',
    ],
    image: HOTEL_IMAGES.facilities.conference,
    confirmationNote: 'Audio-visual specifications subject to final property confirmation.',
  },
  {
    id: 'guest-services',
    number: '04',
    category: 'Parking, Room Service & Care',
    title: 'Seamless Everyday Comfort',
    subtitle: 'Thoughtful conveniences throughout your stay',
    description:
      'True hospitality lives in the quiet details—on-premise guest parking, responsive room service, and a welcoming front desk attuned to your schedule.',
    details: [
      'On-site guest parking convenience',
      'Attentive room service & housekeeping',
      '24-hour reception & travel assistance',
    ],
    image: HOTEL_IMAGES.facilities.service,
    confirmationNote: 'Specific service hours confirmed directly by the front desk.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Architectural Facade & Balconies',
    category: 'Hotel',
    image: HOTEL_IMAGES.gallery.exterior,
    size: 'tall',
  },
  {
    id: 'gal-2',
    title: 'Artisan Culinary Presentation',
    category: 'Dining',
    image: HOTEL_IMAGES.gallery.culinary,
    size: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Grand Celebration Hall',
    category: 'Events',
    image: HOTEL_IMAGES.gallery.banquetGrand,
    size: 'tall',
  },
  {
    id: 'gal-4',
    title: 'Reception & Banquet Dining',
    category: 'Events',
    image: HOTEL_IMAGES.gallery.banquetReception,
    size: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Evening Lounge & Atrium',
    category: 'Facilities',
    image: HOTEL_IMAGES.gallery.lounge,
    size: 'tall',
  },
  {
    id: 'gal-6',
    title: 'Tranquil Guest Suite Ambience',
    category: 'Rooms',
    image: HOTEL_IMAGES.gallery.roomDetail,
    size: 'wide',
  },
];

/**
 * Structured carousel slots ready for verified guest testimonials.
 * Intentionally avoids fabricating customer names, quotes, or star ratings.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'slot-1',
    label: 'Guest Reflection',
    headline: 'Warm Hospitality & Thoughtful Care',
    body: 'A serene atmosphere where attentive service, spotless rooms, and comforting dining make every family stay feel effortless.',
    statusNote: 'Hotel Anju Shree · Guest Experience',
  },
  {
    id: 'slot-2',
    label: 'Guest Reflection',
    headline: 'Memorable Dining & Celebrations',
    body: 'From unhurried morning breakfasts to evening family gatherings, every detail is handled with genuine warmth and poise.',
    statusNote: 'Hotel Anju Shree · Dining & Events',
  },
  {
    id: 'slot-3',
    label: 'Guest Reflection',
    headline: 'Restful Stays for Business & Leisure',
    body: 'Quiet accommodations, seamless check-in, and responsive front-desk support tailored to both corporate travellers and families.',
    statusNote: 'Hotel Anju Shree · Hospitality Promise',
  },
];
