/**
 * Centralised photography registry for Hotel Anju Shree.
 * Every section uses a dedicated, non-repeated WebP asset stored in `/public/images/`.
 * To replace temporary stock photography with official property shoots, simply
 * swap the `src` file in `/public/images/` or update the path here.
 */

export interface ImageAsset {
  id: string;
  src: string;
  alt: string;
  aspectHint: string;
  caption?: string;
}

export interface VideoAsset {
  id: string;
  label: string;
  caption: string;
  src: string;
  mimeType: string;
  poster: string;
}

export const HERO_VIDEOS: VideoAsset[] = [
  {
    id: 'arrival-exterior',
    label: '01',
    caption: 'Grand Arrival & Courtyard',
    src: '/videos/hero-sequence-1.webm',
    mimeType: 'video/webm',
    poster: '/images/hero-poster-1.webp',
  },
  {
    id: 'signature-hospitality',
    label: '02',
    caption: 'Culinary & Guest Service',
    src: '/videos/hero-sequence-2.webm',
    mimeType: 'video/webm',
    poster: '/images/hero-poster-2.webp',
  },
];

export const HERO_MOBILE_VIDEOS: VideoAsset[] = [
  {
    id: 'mobile-arrival',
    label: '01',
    caption: 'Grand Arrival',
    src: '/videos/hero-mobile-1.mp4',
    mimeType: 'video/mp4',
    poster: '/images/hero-mobile-poster-1.webp',
  },
  {
    id: 'mobile-hospitality',
    label: '02',
    caption: 'Signature Hospitality',
    src: '/videos/hero-mobile-2.mp4',
    mimeType: 'video/mp4',
    poster: '/images/hero-mobile-poster-2.webp',
  },
];

export const HOTEL_IMAGES = {
  hero: {
    id: 'hero-lobby',
    src: '/images/hero-lobby.webp',
    alt: 'Grand double-height marble and brass lobby at Hotel Anju Shree',
    aspectHint: 'landscape',
  },
  intro: {
    id: 'intro-hospitality',
    src: '/images/intro-hospitality.webp',
    alt: 'Sunlit lounge seating with brass accents and curated artwork',
    aspectHint: 'landscape',
  },
  rooms: {
    royal: {
      id: 'room-royal',
      src: '/images/room-presidential.jpg',
      alt: 'Presidential Suite with separate living lounge, work desk, and private bedroom',
      aspectHint: 'landscape',
    },
    presidentialDetail: {
      id: 'room-presidential-detail',
      src: '/images/room-presidential-2.jpg',
      alt: 'Presidential Suite bedroom with tufted headboard, chaise lounge, and sunlit drapes',
      aspectHint: 'landscape',
    },
    executive: {
      id: 'room-executive',
      src: '/images/room-executive.jpg',
      alt: 'Executive Suite featuring spacious wooden flooring, sofa seating, and work desk',
      aspectHint: 'landscape',
    },
    deluxe: {
      id: 'room-deluxe',
      src: '/images/room-deluxe.jpg',
      alt: 'Deluxe Room with twin beds, patterned carpet, and warm ambient lighting',
      aspectHint: 'landscape',
    },
    classic: {
      id: 'room-classic',
      src: '/images/room-club.jpg',
      alt: 'Club Room with tufted leather headboard, king bed, and lounge chairs',
      aspectHint: 'landscape',
    },
    family: {
      id: 'room-family',
      src: '/images/room-family.jpg',
      alt: 'Family Room with dual king-size beds and backlit timber jaali headboards',
      aspectHint: 'landscape',
    },
  },
  facilities: {
    dining: {
      id: 'facility-dining',
      src: '/images/facility-dining.webp',
      alt: 'Contemporary fine dining hall with warm timber tables and brass screens',
      aspectHint: 'landscape',
    },
    banquet: {
      id: 'facility-banquet',
      src: '/images/facility-banquet.webp',
      alt: 'Sunlit banquet and celebration space with draped round tables',
      aspectHint: 'portrait',
    },
    conference: {
      id: 'facility-conference',
      src: '/images/facility-conference.webp',
      alt: 'Dedicated executive conference and meeting suite with glass partitions',
      aspectHint: 'landscape',
    },
    service: {
      id: 'facility-service',
      src: '/images/facility-service.webp',
      alt: 'Serene hospitality courtyard lounge and attentive guest service setting',
      aspectHint: 'landscape',
    },
  },
  signature: {
    id: 'signature-experience',
    src: '/images/signature-experience.webp',
    alt: 'Illuminated architectural pavilion and tranquil evening courtyard reflection',
    aspectHint: 'landscape',
  },
  ctaStay: {
    id: 'cta-stay',
    src: '/images/cta-stay.webp',
    alt: 'Dusk courtyard architecture and peaceful poolside promenade',
    aspectHint: 'landscape',
  },
  gallery: {
    exterior: {
      id: 'gallery-exterior',
      src: '/images/gallery-exterior.webp',
      alt: 'Architectural exterior facade with private recessed balconies against clear sky',
      aspectHint: 'portrait',
    },
    banquetGrand: {
      id: 'gallery-banquet-2',
      src: '/images/gallery-banquet-2.webp',
      alt: 'Grand celebration hall adorned with crystal chandeliers and floral backdrop',
      aspectHint: 'portrait',
    },
    banquetReception: {
      id: 'gallery-banquet-3',
      src: '/images/gallery-banquet-3.webp',
      alt: 'Spacious banquet reception hall arranged for formal dining and gatherings',
      aspectHint: 'landscape',
    },
    lounge: {
      id: 'gallery-lounge',
      src: '/images/gallery-lounge.webp',
      alt: 'Curved lounge seating and intimate conversation tables overlooking glass facade',
      aspectHint: 'portrait',
    },
    culinary: {
      id: 'gallery-culinary',
      src: '/images/gallery-culinary.webp',
      alt: 'Artfully plated gourmet course served in warm evening dining ambience',
      aspectHint: 'landscape',
    },
    heritage: {
      id: 'gallery-heritage',
      src: '/images/gallery-heritage.webp',
      alt: 'Evening architectural facade of Hotel Anju Shree illuminated beside tranquil water',
      aspectHint: 'landscape',
    },
    roomDetail: {
      id: 'gallery-room',
      src: '/images/gallery-room.webp',
      alt: 'Bright sanctuary guest suite with crisp linen bedding and warm timber finish',
      aspectHint: 'landscape',
    },
  },
  ujjain: {
    mahakaleshwar: {
      id: 'ujjain-mahakaleshwar',
      src: '/images/ujjain/mahakaleshwar-temple.webp',
      alt: 'Shri Mahakaleshwar Jyotirlinga Temple architecture in Ujjain, Madhya Pradesh',
      aspectHint: 'landscape',
    },
    ramGhat: {
      id: 'ujjain-ram-ghat',
      src: '/images/ujjain/ram-ghat-shipra.webp',
      alt: 'Shri Ram Ghat along the sacred Shipra River in Ujjain',
      aspectHint: 'landscape',
    },
    vedhShala: {
      id: 'ujjain-vedh-shala',
      src: '/images/ujjain/vedh-shala-ujjain.webp',
      alt: 'Jantar Mantar (Vedh Shala) astronomical observatory in Ujjain',
      aspectHint: 'landscape',
    },
    harsiddhi: {
      id: 'ujjain-harsiddhi',
      src: '/images/ujjain/harsiddhi-temple-deepstambh.webp',
      alt: 'Shree Harsiddhi Mata Temple and Deepstambha lamp pillars in Ujjain',
      aspectHint: 'landscape',
    },
    kalBhairav: {
      id: 'ujjain-kal-bhairav',
      src: '/images/ujjain/kal-bhairav-ujjain.webp',
      alt: 'Shri Kaal Bhairav Mandir in Ujjain, Madhya Pradesh',
      aspectHint: 'landscape',
    },
  },
} as const;
