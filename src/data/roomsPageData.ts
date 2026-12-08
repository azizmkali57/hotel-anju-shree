import { HOTEL_IMAGES, type ImageAsset } from '../config/images';

export interface RoomSuiteItem {
  id: string;
  categoryLabel: string;
  title: string;
  price: string;
  description: string;
  amenities: string[];
  primaryAction: string;
  secondaryAction: string;
  images: ImageAsset[];
  layout: 'left-image' | 'right-image' | 'immersive' | 'spacious' | 'presidential';
}

export interface StatItem {
  value: string;
  label: string;
}

export interface PolicyItem {
  id: string;
  title: string;
  content: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ROOMS_PAGE_HERO = {
  eyebrow: 'OPULENT STAYS',
  headingLine1: 'Luxury Rooms',
  headingLine2: '& Suites',
  description:
    'Every room at Hotel Anjushree is a private sanctuary — masterfully crafted to envelop you in warmth, serenity, and five-star indulgence in the holy city of Ujjain.',
  primaryCta: 'Explore Rooms',
  secondaryCta: 'Book a Stay',
  image: HOTEL_IMAGES.rooms.royal,
} as const;

export const ROOMS_PAGE_INTRO = {
  eyebrow: 'A WORLD UNTO ITSELF',
  headingLine1: 'Sanctuary Crafted for',
  headingLine2: 'Every Guest',
  paragraphs: [
    'Hotel Anjushree offers a curated collection of rooms and suites, each designed to be a personal haven. Whether you seek a tranquil retreat after visiting Mahakaleshwar Temple, a productive business trip, or a grand family vacation — our accommodations seamlessly blend heritage warmth with world-class amenities.',
    'From our intimate Deluxe Rooms to the sweeping Presidential Suite, every corner reflects our commitment to understated luxury and flawless service.',
  ],
  image: HOTEL_IMAGES.intro,
  stats: [
    { value: '100+', label: 'Opulent Rooms & Suites' },
    { value: '24/7', label: 'Dedicated Concierge Service' },
    { value: '5★', label: 'Star Rated Luxury Hotel' },
    { value: '2 PM', label: 'Flexible Check-In Policy' },
  ] satisfies StatItem[],
} as const;

export const ROOMS_COLLECTION: RoomSuiteItem[] = [
  {
    id: 'deluxe-room',
    categoryLabel: 'ROOM CATEGORY 01',
    title: 'Deluxe Room',
    price: 'From ₹4,999 / night',
    description:
      'Our signature Deluxe Rooms are a thoughtful expression of contemporary elegance. Rich wooden accents, plush king-size or twin beds, and soft ambient lighting create a cocoon of calm. Wind down with a film on your 55-inch Smart TV or sink into a deep-fill bath with premium herbal toiletries.',
    amenities: [
      'King or Twin Bed Configuration',
      '55" Smart LED TV',
      'High-Speed Complimentary Wi-Fi',
      'Mini-Bar & Electronic Safe',
      'Premium Bath Amenities',
      '24-Hour Room Service',
      'Air Conditioning & Blackout Curtains',
      'Tea / Coffee Maker',
    ],
    primaryAction: 'Book This Room',
    secondaryAction: 'Call to Enquire',
    images: [HOTEL_IMAGES.rooms.deluxe, HOTEL_IMAGES.gallery.roomDetail],
    layout: 'left-image',
  },
  {
    id: 'executive-suite',
    categoryLabel: 'ROOM CATEGORY 02',
    title: 'Executive Suite',
    price: 'From ₹6,999 / night',
    description:
      'Designed for the discerning traveler who values space and productivity. The Executive Room features refined interiors with an extra-large floor plan, a dedicated ergonomic work desk, and sweeping city views. Exclusive Club Lounge access is included for early-morning briefings or after-dinner unwinding.',
    amenities: [
      'Spacious King-Size Bed',
      'Dedicated Ergonomic Work Desk',
      'City-View Balcony or Bay Window',
      'Club Lounge Access',
      'Complimentary Daily Newspaper',
      'Pillow Menu & Turndown Service',
      '55" Smart TV + Streaming Apps',
      'Express Laundry Service',
    ],
    primaryAction: 'Book This Room',
    secondaryAction: 'Call to Enquire',
    images: [HOTEL_IMAGES.rooms.executive, HOTEL_IMAGES.facilities.conference],
    layout: 'right-image',
  },
  {
    id: 'club-room',
    categoryLabel: 'ROOM CATEGORY 03',
    title: 'Club Room',
    price: 'From ₹8,999 / night',
    description:
      'For guests who demand a higher tier of personalization, the Club Room delivers. Situated on premium upper floors, each Club Room offers breathtaking high-floor city views, custom-blended bath amenities, and direct access to our exclusive Club Lounge with all-day cocktails and private meeting pods.',
    amenities: [
      'High-Floor Panoramic City Views',
      'Exclusive Club Lounge All-Day Access',
      'Custom-Blended Herbal Toiletries',
      'Complimentary In-Room Dining Credit',
      'Premium Nespresso Coffee Machine',
      'Twice-Daily Housekeeping',
      'Luxury Bathrobes & Slippers',
      'Priority Airport Transfer',
    ],
    primaryAction: 'Book This Room',
    secondaryAction: 'Call to Enquire',
    images: [HOTEL_IMAGES.rooms.classic, HOTEL_IMAGES.gallery.lounge],
    layout: 'immersive',
  },
  {
    id: 'family-room',
    categoryLabel: 'ROOM CATEGORY 04',
    title: 'Family Room (King / Twin)',
    price: 'From ₹11,999 / night',
    description:
      "Perfect for family pilgrimages and group getaways, our Family Rooms offer generous dual king-size beds, spacious ensuite bathrooms, and a thoughtful layout that ensures every family member's comfort. Interconnecting options are available on request, making extended-family retreats effortless.",
    amenities: [
      'Dual King-Size Beds',
      'Interconnecting Room Option',
      "Children's Welcome Amenity Kit",
      'Extra Rollaway Bed or Crib on Request',
      'Large Soaking Bathtub',
      '65" Smart TV + Kids Channels',
      'Babysitting Service Available',
      'In-Room Board Games & Books',
    ],
    primaryAction: 'Book This Room',
    secondaryAction: 'Call to Enquire',
    images: [HOTEL_IMAGES.rooms.family, HOTEL_IMAGES.facilities.service],
    layout: 'spacious',
  },
  {
    id: 'presidential-suite',
    categoryLabel: 'OUR FINEST — SUITE CATEGORY 05',
    title: 'Presidential Suite',
    price: 'From ₹14,999 / night',
    description:
      'The pinnacle of all we offer. The Presidential Suite is a 120 m² private residence within the hotel — commanding sweeping city panoramas, a private balcony for sunrise rituals, a chromatherapy Jacuzzi, and dedicated round-the-clock butler service. Arrive, and every detail is already attended to.',
    amenities: [
      '120 m² Private Living Residence',
      'Private Balcony with City Panorama',
      'Chromatherapy Jacuzzi & Rain Shower',
      'Dedicated Butler Service 24/7',
      'Separate Living Room & Private Dining',
      'Bespoke Pillow & Bath Menu',
      'Private Bar & Wine Cellar Access',
      'Complimentary Airport Limousine Transfer',
    ],
    primaryAction: 'Reserve the Suite',
    secondaryAction: 'Call Concierge',
    images: [HOTEL_IMAGES.rooms.royal, HOTEL_IMAGES.rooms.presidentialDetail],
    layout: 'presidential',
  },
];

export const IN_ROOM_AMENITIES: string[] = [
  'High-Speed Wi-Fi',
  '55" Smart TV',
  'Tea & Coffee',
  'Electronic Safe',
  'Luxury Toiletries',
  '24/7 Room Service',
  'Mini-Bar',
  'Laundry Service',
  'Blackout Curtains',
  'Concierge Service',
  'Airport Transfer',
  'Turndown Service',
];

export const STAY_POLICIES: PolicyItem[] = [
  {
    id: 'check-in-out',
    title: 'Check-In / Check-Out',
    content:
      'Standard check-in at 2:00 PM, check-out at 12:00 PM. Early check-in and late check-out available subject to availability. Please inform us in advance.',
  },
  {
    id: 'occupancy',
    title: 'Occupancy',
    content:
      'Maximum 2 adults per Deluxe & Club Room. Family Rooms accommodate up to 2 adults + 2 children. Interconnecting rooms for larger groups on request.',
  },
  {
    id: 'payment-cancellation',
    title: 'Payment & Cancellation',
    content:
      'We accept all major credit & debit cards, UPI, and net banking. Free cancellation up to 48 hours before arrival. Non-refundable rates available at a discount.',
  },
  {
    id: 'breakfast-dining',
    title: 'Breakfast & Dining',
    content:
      'Complimentary buffet breakfast is included with all room categories. Access to our multi-cuisine restaurant Reshmie, the pool bar, and 24-hour room service.',
  },
  {
    id: 'special-requests',
    title: 'Special Requests',
    content:
      'Anniversary, honeymoon, and birthday setups can be arranged. Contact our concierge team in advance. Subject to availability and may attract additional charges.',
  },
  {
    id: 'smoke-free',
    title: 'Smoke-Free Property',
    content:
      'Hotel Anjushree is a completely smoke-free property. Smoking is strictly prohibited in all rooms and indoor areas. Designated outdoor areas are available.',
  },
];

export const ROOMS_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What amenities are included in all rooms at Hotel Anjushree?',
    answer:
      'Every room at Hotel Anjushree includes complimentary high-speed Wi-Fi, a 55-inch Smart LED TV, mini-bar, electronic safe, tea and coffee maker, blackout curtains, air conditioning, luxury herbal bath amenities, and 24-hour room service.',
  },
  {
    id: 'faq-2',
    question: 'What is the check-in and check-out time?',
    answer:
      'Standard check-in is at 2:00 PM and check-out is at 12:00 PM. Early check-in and late check-out can be arranged subject to room availability — please inform our reservations team in advance.',
  },
  {
    id: 'faq-3',
    question: 'Are the rooms suitable for families visiting Mahakaleshwar Temple?',
    answer:
      'Yes. Our Family Rooms feature dual king-size beds, spacious ensuite bathrooms, and interconnecting room options on request, making them ideal for family pilgrimages and group stays near Mahakaleshwar Temple.',
  },
  {
    id: 'faq-4',
    question: 'Is breakfast included in the room rate?',
    answer:
      'Yes, complimentary buffet breakfast is included with all room and suite categories, alongside access to our multi-cuisine restaurant Reshmie, the pool bar, and 24-hour in-room dining.',
  },
  {
    id: 'faq-5',
    question: 'Can I request a room with a city view?',
    answer:
      'Yes. Our Executive Rooms, Club Rooms, and Presidential Suite offer sweeping city views or private balconies. You may note your view preference when submitting your booking enquiry.',
  },
  {
    id: 'faq-6',
    question: 'What is the cancellation policy?',
    answer:
      'We offer free cancellation up to 48 hours prior to arrival on standard bookings. Discounted non-refundable rates are also available upon request.',
  },
];

export const ROOMS_FINAL_CTA = {
  eyebrow: 'BEGIN YOUR ROYAL STAY',
  headingLine1: 'Ready to Experience',
  headingLine2: 'Anjushree?',
  description:
    'Reserve your room directly with us for the best available rates, complimentary perks, and personalised pre-arrival service from our concierge team.',
  primaryCta: 'Reserve Your Room',
  phoneLabel: 'Call +91 7905425362',
  phoneHref: 'tel:+917905425362',
  image: HOTEL_IMAGES.ctaStay,
} as const;
