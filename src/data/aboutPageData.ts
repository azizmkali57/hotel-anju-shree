import { HOTEL_IMAGES, type ImageAsset } from '../config/images';

export interface ExperienceTheme {
  number: string;
  title: string;
  note: string;
}

export const ABOUT_HERO = {
  eyebrow: 'THE ESSENCE OF ANJUSHREE',
  headingLine1: 'Hospitality Is an Art.',
  headingLine2: 'We Make It a Feeling.',
  description:
    'Discover the philosophy, spaces and thoughtful experiences that define Hotel Anju Shree.',
  ctaLabel: 'Explore the Story',
  image: HOTEL_IMAGES.hero,
} as const;

export const ABOUT_INTRO = {
  label: 'AN INVITATION TO EXPERIENCE MORE',
  headingLine1: 'Every Memorable Stay',
  headingLine2: 'Begins With a Feeling',
  body: 'At Hotel Anju Shree, we believe that comfort, thoughtful spaces and genuine hospitality come together to create experiences worth remembering.',
  primaryImage: HOTEL_IMAGES.gallery.heritage,
  secondaryImage: HOTEL_IMAGES.intro,
} as const;

export const ABOUT_PHILOSOPHY = {
  label: 'THE DETAILS MAKE THE DIFFERENCE',
  statementLine1: 'Thoughtfully designed spaces.',
  statementLine2: 'A welcoming atmosphere.',
  statementLine3: 'An experience that feels effortless.',
  supportingNote:
    'Placeholder editorial statement — ready to be replaced with Hotel Anju Shree’s official brand story.',
  accentImage: HOTEL_IMAGES.rooms.executive,
} as const;

export const ABOUT_HOSPITALITY = {
  label: 'HOSPITALITY, IN EVERY DETAIL',
  heading: 'Crafted Around Calm & Care',
  body: 'We believe great hospitality is found in the details — in the spaces that welcome you, the comfort that surrounds you and the thoughtful touches that make a stay memorable.',
  leadImage: HOTEL_IMAGES.facilities.dining as ImageAsset,
  detailImages: [
    HOTEL_IMAGES.gallery.culinary as ImageAsset,
    HOTEL_IMAGES.rooms.deluxe as ImageAsset,
  ],
} as const;

export const ABOUT_ARCHITECTURE = {
  label: 'SPACES DESIGNED TO BE EXPERIENCED',
  heading: 'Architecture & Ambience',
  caption:
    'Warm materiality, natural light and quiet proportions shaped for unhurried stays.',
  landscapeImage: HOTEL_IMAGES.gallery.banquetReception,
  detailImage: HOTEL_IMAGES.gallery.lounge,
} as const;

export const ABOUT_EXPERIENCE = {
  label: 'A DIFFERENT KIND OF WELCOME',
  headingLine1: 'The Anju Shree',
  headingLine2: 'Experience',
  themes: [
    {
      number: '01',
      title: 'Comfort',
      note: 'Serene rooms and restful proportions designed for unhurried stays.',
    },
    {
      number: '02',
      title: 'Thoughtful Service',
      note: 'Warm, attentive care tailored to every guest’s rhythm.',
    },
    {
      number: '03',
      title: 'Memorable Dining',
      note: 'Unhurried meals and welcoming hospitality shared around the table.',
    },
    {
      number: '04',
      title: 'Relaxing Spaces',
      note: 'Calm lounges and sunlit corners that feel effortlessly inviting.',
    },
  ] satisfies ExperienceTheme[],
} as const;

export const ABOUT_VISUAL_MOMENT = {
  headline: 'Where Every Stay Becomes a Story.',
  image: HOTEL_IMAGES.signature,
} as const;

export const ABOUT_FINAL_CTA = {
  headingLine1: 'Your Story at Anju Shree',
  headingLine2: 'Begins Here.',
  description:
    'Discover a place where comfort, thoughtful hospitality and memorable moments come together.',
  primaryCta: 'Explore Our Rooms',
  secondaryCta: 'Book Your Stay',
  image: HOTEL_IMAGES.ctaStay,
} as const;
