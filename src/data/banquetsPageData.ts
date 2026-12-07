import { HOTEL_IMAGES, type ImageAsset } from '../config/images';

export interface BanquetVenue {
  id: string;
  number: string;
  eyebrow: string;
  name: string;
  capacity: string;
  description: string;
  positioning: string;
  ctaLabel: string;
  image: ImageAsset;
}

export const BANQUETS_HERO = {
  eyebrow: 'GRAND CELEBRATIONS AT ANJU SHREE',
  headingLine1: 'Where Every Celebration',
  headingLine2: 'Becomes Extraordinary',
  description:
    "From magnificent weddings to intimate gatherings, discover thoughtfully presented event spaces designed for life's most memorable occasions.",
  primaryCta: 'Explore Our Venues',
  secondaryCta: 'Plan Your Event',
  image: HOTEL_IMAGES.gallery.banquetGrand,
} as const;

export const BANQUETS_INTRO = {
  headingLine1: 'Every Occasion Deserves',
  headingLine2: 'a Beautiful Setting',
  body: 'Some moments deserve more than a gathering. They deserve a setting that brings people together, creates lasting memories and makes every occasion feel special.',
  primaryImage: HOTEL_IMAGES.facilities.banquet,
  secondaryImage: HOTEL_IMAGES.gallery.banquetReception,
} as const;

export const BANQUET_VENUES: BanquetVenue[] = [
  {
    id: 'jal-tarang-lawn',
    number: '01',
    eyebrow: 'THE GRAND OUTDOOR EXPERIENCE',
    name: 'Jal-Tarang Lawn',
    capacity: '3,000–3,500 Guests',
    description:
      'Premier expansive outdoor lawn, ideal for grand royal weddings and mega galas.',
    positioning: 'The grand outdoor celebration destination.',
    ctaLabel: 'Enquire About Jal-Tarang Lawn',
    image: HOTEL_IMAGES.ctaStay,
  },
  {
    id: 'mridang-hall',
    number: '02',
    eyebrow: 'GRAND INDOOR CELEBRATIONS',
    name: 'Mridang Hall',
    capacity: '350–450 Guests',
    description:
      'Grand indoor ballroom featuring crystal chandeliers, acoustic walls, and stage.',
    positioning: 'The grand indoor celebration venue.',
    ctaLabel: 'Enquire About Mridang Hall',
    image: HOTEL_IMAGES.gallery.banquetGrand,
  },
  {
    id: 'sitar-hall',
    number: '03',
    eyebrow: 'CELEBRATIONS & CORPORATE GATHERINGS',
    name: 'Sitar Hall',
    capacity: '80–100 Guests',
    description:
      'Modern air-conditioned space perfect for engagements, sangeet functions, and corporate meets.',
    positioning: 'A versatile venue for celebrations and professional gatherings.',
    ctaLabel: 'Enquire About Sitar Hall',
    image: HOTEL_IMAGES.gallery.banquetReception,
  },
  {
    id: 'sarangi-hall',
    number: '04',
    eyebrow: 'INTIMATE CELEBRATIONS',
    name: 'Sarangi Hall',
    capacity: '25–30 Guests',
    description:
      'Intimate setting tailored for family reunions, birthdays, and private dinners.',
    positioning: 'An intimate space for personal celebrations.',
    ctaLabel: 'Enquire About Sarangi Hall',
    image: HOTEL_IMAGES.facilities.dining,
  },
  {
    id: 'veena-hall',
    number: '05',
    eyebrow: 'PRIVATE GATHERINGS & MEETINGS',
    name: 'Veena Hall',
    capacity: '15–20 Guests',
    description:
      'Cozy executive room ideal for strategic board meetings, rituals, or private gatherings.',
    positioning: 'A private venue for smaller gatherings and meetings.',
    ctaLabel: 'Enquire About Veena Hall',
    image: HOTEL_IMAGES.facilities.conference,
  },
];

export const CELEBRATION_OCCASIONS: string[] = [
  'Grand Weddings',
  'Mega Galas',
  'Engagements',
  'Sangeet Celebrations',
  'Corporate Meetings',
  'Family Reunions',
  'Birthday Celebrations',
  'Private Dinners',
  'Rituals',
  'Private Gatherings',
];

export const EVENT_TYPES = [
  'Wedding',
  'Reception',
  'Engagement',
  'Sangeet',
  'Corporate Event',
  'Birthday',
  'Family Gathering',
  'Other',
] as const;

export const BANQUETS_FINAL_CTA = {
  headingLine1: 'Your Celebration Deserves',
  headingLine2: 'an Extraordinary Setting',
  description:
    'Begin planning your special occasion with Hotel Anju Shree. Connect with our team to explore the right setting for your celebration.',
  primaryCta: 'Plan Your Event',
  secondaryCta: 'Contact Our Team',
  image: HOTEL_IMAGES.signature,
} as const;
