import { HOTEL_IMAGES, type ImageAsset } from '../config/images';

export const DINING_HERO = {
  eyebrow: 'CULINARY EXCELLENCE',
  headingLine1: 'Restaurants',
  headingLine2: '& Fine Dining',
  description:
    'Discover exceptional culinary experiences, thoughtfully prepared flavours and inviting spaces at Hotel Anju Shree.',
  primaryCta: 'Explore Dining',
  secondaryCta: 'Reserve a Table',
  image: HOTEL_IMAGES.facilities.dining,
} as const;

export const DINING_INTRO = {
  label: 'WHERE FLAVOURS FIND THEIR EXPRESSION',
  headingLine1: 'A Symphony',
  headingLine2: 'of Flavours',
  body: 'From thoughtfully prepared multi-cuisine delicacies to intimate evenings accompanied by carefully crafted drinks, dining at Hotel Anju Shree is an invitation to enjoy flavour, atmosphere and hospitality.',
  primaryImage: HOTEL_IMAGES.gallery.culinary,
  secondaryImage: HOTEL_IMAGES.intro,
} as const;

export const RESHMIE_RESTAURANT = {
  categoryLabel: 'MULTI-CUISINE DELIGHT',
  title: 'Reshmie Restaurant',
  description:
    'Savor authentic Indian, Asian, and Continental delicacies prepared by master chefs using organic locally sourced ingredients. Experience live cooking stations and an opulent buffet spread.',
  cuisines: ['Indian', 'Asian', 'Continental'] as const,
  caption: 'Live cooking stations & curated buffet experience',
  ctaLabel: 'Enquire About Reshmie',
  leadImage: HOTEL_IMAGES.facilities.dining,
  detailImage: HOTEL_IMAGES.gallery.culinary,
} as const;

export const CULINARY_MOMENT = {
  label: 'THE ART OF A MEMORABLE MEAL',
  caption:
    'Unhurried courses, warm table settings and attentive service designed for memorable gatherings.',
  landscapeImage: HOTEL_IMAGES.gallery.banquetReception,
  portraitImage: HOTEL_IMAGES.facilities.banquet,
} as const;

export const SAPPHIRE_LOUNGE = {
  categoryLabel: 'SPIRITS & CONVERSATIONS',
  title: 'The Sapphire Lounge',
  description:
    'Unwind in an intimate setting featuring handcrafted cocktails, fine vintage wines, and light bites amidst soft jazz and mood lighting.',
  elements: [
    'Handcrafted Cocktails',
    'Fine Vintage Wines',
    'Light Bites',
    'Soft Jazz',
    'Intimate Atmosphere',
  ] as const,
  ctaLabel: 'Enquire About The Lounge',
  image: HOTEL_IMAGES.gallery.lounge,
} as const;

export interface DiningGalleryItem {
  id: string;
  title: string;
  category: string;
  image: ImageAsset;
}

export const DINING_GALLERY: DiningGalleryItem[] = [
  {
    id: 'dg-1',
    title: 'Contemporary Dining Hall',
    category: 'Restaurant Interior',
    image: HOTEL_IMAGES.facilities.dining,
  },
  {
    id: 'dg-2',
    title: 'Artisan Table Presentation',
    category: 'Culinary',
    image: HOTEL_IMAGES.gallery.culinary,
  },
  {
    id: 'dg-3',
    title: 'Evening Lounge Ambience',
    category: 'The Sapphire Lounge',
    image: HOTEL_IMAGES.gallery.lounge,
  },
  {
    id: 'dg-4',
    title: 'Formal Banquet Dining',
    category: 'Gatherings',
    image: HOTEL_IMAGES.gallery.banquetReception,
  },
];

export const DINING_ENQUIRY = {
  heading: 'Make Time for Something Wonderful',
  body: 'Planning a dining experience at Hotel Anju Shree? Connect with our team for restaurant and lounge enquiries.',
  primaryCta: 'Enquire Now',
  secondaryCta: 'Contact Hotel',
} as const;

export const DINING_FINAL_CTA = {
  headingLine1: 'Good Food. Beautiful Moments.',
  headingLine2: 'Unforgettable Experiences.',
  primaryCta: 'Explore Our Rooms',
  secondaryCta: 'Contact Us',
  image: HOTEL_IMAGES.signature,
} as const;
