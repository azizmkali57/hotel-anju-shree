import { HOTEL_IMAGES, type ImageAsset } from '../config/images';

export interface WellnessRitual {
  id: string;
  number: string;
  name: string;
  description: string;
  note: string;
  image: ImageAsset;
}

export interface SensoryItem {
  id: string;
  label: string;
  description: string;
  image: ImageAsset;
}

export interface SpaFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SPA_HERO = {
  heading: 'Return to Yourself.',
  description:
    'Discover a sanctuary where ancient wellness traditions meet the comfort of contemporary luxury.',
  primaryCta: 'Explore Wellness',
  secondaryCta: 'Enquire About a Treatment',
  image: HOTEL_IMAGES.signature,
} as const;

export const SPA_INTRO = {
  headingLine1: 'Where Stillness Becomes',
  headingLine2: 'an Experience.',
  body: 'At Hotel Anju Shree, wellness is an opportunity to slow down and reconnect. Step into a peaceful environment where thoughtful hospitality, restorative experiences and moments of quiet come together.',
  primaryImage: HOTEL_IMAGES.intro,
  secondaryImage: HOTEL_IMAGES.rooms.royal,
} as const;

export const WELLNESS_RITUALS: WellnessRitual[] = [
  {
    id: 'abhyanga',
    number: '01',
    name: 'Traditional Abhyanga',
    description:
      'A traditional Ayurvedic oil massage experience, thoughtfully prepared with warm oils and unhurried attention.',
    note: 'Subject to treatment availability · Enquire for details',
    image: HOTEL_IMAGES.rooms.executive,
  },
  {
    id: 'shirodhara',
    number: '02',
    name: 'Shirodhara',
    description:
      'A traditional Ayurvedic wellness ritual involving a gentle, steady stream of warm oil in a quiet setting.',
    note: 'Subject to treatment availability · Enquire for details',
    image: HOTEL_IMAGES.rooms.deluxe,
  },
  {
    id: 'hydrotherapy',
    number: '03',
    name: 'Hydrotherapy',
    description:
      'A water-focused relaxation experience designed around calm reflections and restorative stillness.',
    note: 'Subject to facility availability · Enquire for details',
    image: HOTEL_IMAGES.ctaStay,
  },
  {
    id: 'steam-sauna',
    number: '04',
    name: 'Steam & Sauna',
    description:
      'A quiet heat-based relaxation experience set within warm timber textures and soft ambient lighting.',
    note: 'Subject to facility availability · Enquire for details',
    image: HOTEL_IMAGES.rooms.classic,
  },
  {
    id: 'wellness-detox',
    number: '05',
    name: 'Wellness & Detox Programmes',
    description:
      'Personalised wellness experiences tailored around unhurried rest, natural ingredients and peaceful spaces.',
    note: 'Available upon advance enquiry with our wellness desk',
    image: HOTEL_IMAGES.gallery.lounge,
  },
];

export const SENSORY_ITEMS: SensoryItem[] = [
  {
    id: 'touch',
    label: 'Touch',
    description:
      'Warm linens, natural textures and unhurried, attentive care.',
    image: HOTEL_IMAGES.rooms.royal,
  },
  {
    id: 'aroma',
    label: 'Aroma',
    description:
      'Subtle botanical notes and calming herbal infusions.',
    image: HOTEL_IMAGES.intro,
  },
  {
    id: 'water',
    label: 'Water',
    description:
      'Quiet reflections and gentle aquatic stillness.',
    image: HOTEL_IMAGES.signature,
  },
  {
    id: 'stillness',
    label: 'Stillness',
    description:
      'Softly lit treatment spaces designed for uninterrupted calm.',
    image: HOTEL_IMAGES.rooms.executive,
  },
  {
    id: 'balance',
    label: 'Balance',
    description:
      'An unhurried rhythm that restores poise between travel and rest.',
    image: HOTEL_IMAGES.gallery.lounge,
  },
];

export const SPA_FAQS: SpaFaqItem[] = [
  {
    id: 'spa-faq-1',
    question: 'What wellness experiences are available?',
    answer:
      'Proposed experiences include Traditional Abhyanga, Shirodhara, Hydrotherapy, Steam & Sauna, and personalised Wellness & Detox Programmes. Please enquire with our team for currently active offerings.',
  },
  {
    id: 'spa-faq-2',
    question: 'Do I need to book a treatment in advance?',
    answer:
      'Advance enquiry is recommended so our wellness team can confirm availability and prepare your preferred experience.',
  },
  {
    id: 'spa-faq-3',
    question: 'Can non-resident guests use the spa?',
    answer:
      'Non-resident access is subject to property availability and prior confirmation. Please contact our front desk for guidance.',
  },
  {
    id: 'spa-faq-4',
    question: 'Are personalised wellness experiences available?',
    answer:
      'Yes, you may share your preferences through our wellness enquiry form so our team can advise on suitable options.',
  },
  {
    id: 'spa-faq-5',
    question: 'How can I enquire about treatment prices?',
    answer:
      'Current treatment tariffs and session details are shared directly upon enquiry by our wellness and reservations desk.',
  },
  {
    id: 'spa-faq-6',
    question: 'What are the spa operating hours?',
    answer:
      'Operating hours are confirmed directly by our front desk when scheduling your visit.',
  },
];
