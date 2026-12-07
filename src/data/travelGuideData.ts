import { HOTEL_IMAGES, type ImageAsset } from '../config/images';

export type ExperienceCategoryId =
  | 'spiritual-heritage'
  | 'temples-sacred'
  | 'history-architecture'
  | 'culture-local'
  | 'riverfront';

export interface TravelDestination {
  id: string;
  number: string;
  name: string;
  category: string;
  categoryId: ExperienceCategoryId;
  description: string;
  mapsQuery: string;
  lat: number;
  lng: number;
  image: ImageAsset;
}

export interface DayStage {
  id: string;
  timeLabel: string;
  title: string;
  description: string;
  destinations: string[];
  image: ImageAsset;
}

export interface SuggestedItinerary {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  stops: { name: string; note: string; mapsQuery: string }[];
}

export const TRAVEL_HERO = {
  eyebrow: 'A JOURNEY THROUGH UJJAIN',
  headingLine1: 'An Ancient City.',
  headingLine2: 'A Thousand Stories.',
  description:
    'Discover the spiritual heritage, timeless architecture and unforgettable experiences of Ujjain, with Hotel Anju Shree as your place to return to.',
  primaryCta: 'Explore Ujjain',
  secondaryCta: 'Plan Your Journey',
  image: HOTEL_IMAGES.ujjain.ramGhat,
} as const;

export const CITY_INTRO = {
  locationLabel: 'UJJAIN · MADHYA PRADESH · SHIPRA RIVER',
  headingLine1: 'Welcome to the',
  headingLine2: 'City of Mahakal',
  body: 'Set along the sacred Shipra River, Ujjain is a city shaped by centuries of spiritual tradition, historic landmarks and cultural heritage. From revered temples to beautiful riverfront experiences, every corner offers another story to discover.',
  primaryImage: HOTEL_IMAGES.ujjain.mahakaleshwar,
  secondaryImage: HOTEL_IMAGES.intro,
} as const;

export const EXPERIENCE_CATEGORIES: {
  id: ExperienceCategoryId;
  number: string;
  label: string;
  summary: string;
}[] = [
  {
    id: 'spiritual-heritage',
    number: '01',
    label: 'Spiritual Heritage',
    summary: 'Revered Jyotirlinga precincts and sacred pilgrimage corridors.',
  },
  {
    id: 'temples-sacred',
    number: '02',
    label: 'Temples & Sacred Places',
    summary: 'Historic shrines woven into the living faith of Ujjain.',
  },
  {
    id: 'history-architecture',
    number: '03',
    label: 'History & Architecture',
    summary: 'Astronomical observatories, river palaces and ancient caves.',
  },
  {
    id: 'culture-local',
    number: '04',
    label: 'Culture & Local Life',
    summary: 'Learning traditions, local crafts and vibrant city markets.',
  },
  {
    id: 'riverfront',
    number: '05',
    label: 'Riverfront Experiences',
    summary: 'Quiet morning and evening reflections along the Shipra River.',
  },
];

export const SPIRITUAL_DESTINATIONS: TravelDestination[] = [
  {
    id: 'mahakaleshwar',
    number: '01',
    name: 'Shri Mahakaleshwar Jyotirlinga Temple',
    category: 'Spiritual Heritage',
    categoryId: 'spiritual-heritage',
    description:
      'One of the twelve revered Jyotirlingas of India, standing at the spiritual heart of Ujjain.',
    mapsQuery: 'Shri Mahakaleshwar Jyotirlinga Temple Ujjain',
    lat: 23.1828,
    lng: 75.7682,
    image: HOTEL_IMAGES.ujjain.mahakaleshwar,
  },
  {
    id: 'mahakal-mahalok',
    number: '02',
    name: 'Shri Mahakal Mahalok',
    category: 'Spiritual Heritage',
    categoryId: 'spiritual-heritage',
    description:
      'Expansive sacred corridor featuring sculpted colonnades, murals and contemplative walkways.',
    mapsQuery: 'Mahakal Lok Corridor Ujjain',
    lat: 23.1815,
    lng: 75.7695,
    image: HOTEL_IMAGES.signature,
  },
  {
    id: 'harsiddhi-mata',
    number: '03',
    name: 'Shree Harsiddhi Mata Temple',
    category: 'Temples & Sacred Places',
    categoryId: 'temples-sacred',
    description:
      'Historic Shakti Peetha shrine renowned for its towering twin lamp pillars.',
    mapsQuery: 'Harsiddhi Mata Temple Ujjain',
    lat: 23.1846,
    lng: 75.7646,
    image: HOTEL_IMAGES.ujjain.harsiddhi,
  },
  {
    id: 'kaal-bhairav',
    number: '04',
    name: 'Shri Kaal Bhairav Mandir',
    category: 'Temples & Sacred Places',
    categoryId: 'temples-sacred',
    description:
      'Ancient temple situated near the Shipra River, dedicated to the guardian deity of Ujjain.',
    mapsQuery: 'Kal Bhairav Temple Ujjain',
    lat: 23.2128,
    lng: 75.7885,
    image: HOTEL_IMAGES.ujjain.kalBhairav,
  },
  {
    id: 'ram-ghat',
    number: '05',
    name: 'Ram Ghat & Shipra River',
    category: 'Riverfront Experiences',
    categoryId: 'riverfront',
    description:
      'Sacred bathing ghat along the Shipra River where devotees gather for morning and evening prayers.',
    mapsQuery: 'Ram Ghat Ujjain',
    lat: 23.1862,
    lng: 75.7629,
    image: HOTEL_IMAGES.ujjain.ramGhat,
  },
  {
    id: 'chintaman-ganesh',
    number: '06',
    name: 'Shree Chintaman Ganesh Temple',
    category: 'Temples & Sacred Places',
    categoryId: 'temples-sacred',
    description:
      'Serene riverside temple visited by devotees seeking blessings before major undertakings.',
    mapsQuery: 'Chintaman Ganesh Temple Ujjain',
    lat: 23.1539,
    lng: 75.7364,
    image: HOTEL_IMAGES.intro,
  },
];

export const HERITAGE_DESTINATIONS: TravelDestination[] = [
  {
    id: 'sandipani-ashram',
    number: '01',
    name: 'Maharishi Sandipani Ashram',
    category: 'Culture & Local Life',
    categoryId: 'culture-local',
    description:
      'Traditional hermitage revered as an ancient seat of learning along the banks of the Shipra.',
    mapsQuery: 'Sandipani Ashram Ujjain',
    lat: 23.2041,
    lng: 75.7819,
    image: HOTEL_IMAGES.facilities.banquet,
  },
  {
    id: 'bhartrihari-caves',
    number: '02',
    name: 'Bhartrihari Caves',
    category: 'History & Architecture',
    categoryId: 'history-architecture',
    description:
      'Quiet rock-cut caves near the riverfront associated with classical Sanskrit poet-saint Bhartrihari.',
    mapsQuery: 'Bhartrihari Caves Ujjain',
    lat: 23.2022,
    lng: 75.7686,
    image: HOTEL_IMAGES.gallery.banquetReception,
  },
  {
    id: 'mangalnath-temple',
    number: '03',
    name: 'Mangalnath Temple',
    category: 'Temples & Sacred Places',
    categoryId: 'temples-sacred',
    description:
      'Hilltop riverside shrine overlooking the Shipra River, noted in classical astronomical traditions.',
    mapsQuery: 'Mangalnath Temple Ujjain',
    lat: 23.2189,
    lng: 75.7751,
    image: HOTEL_IMAGES.facilities.dining,
  },
  {
    id: 'jantar-mantar',
    number: '04',
    name: 'Jantar Mantar (Vedh Shala)',
    category: 'History & Architecture',
    categoryId: 'history-architecture',
    description:
      'Historic astronomical observatory featuring masonry sundials and celestial instruments.',
    mapsQuery: 'Jantar Mantar Vedh Shala Ujjain',
    lat: 23.1715,
    lng: 75.7669,
    image: HOTEL_IMAGES.ujjain.vedhShala,
  },
  {
    id: 'kaliyadeh-palace',
    number: '05',
    name: 'Kaliyadeh Palace',
    category: 'History & Architecture',
    categoryId: 'history-architecture',
    description:
      'Historic river-island palace surrounded by the flowing channels of the Shipra River.',
    mapsQuery: 'Kaliyadeh Palace Ujjain',
    lat: 23.2494,
    lng: 75.7878,
    image: HOTEL_IMAGES.rooms.royal,
  },
  {
    id: 'vikram-kirti-mandir',
    number: '06',
    name: 'Vikram Kirti Mandir',
    category: 'Culture & Local Life',
    categoryId: 'culture-local',
    description:
      'Cultural museum and auditorium preserving regional archaeology, manuscripts and heritage.',
    mapsQuery: 'Vikram Kirti Mandir Ujjain',
    lat: 23.1738,
    lng: 75.7888,
    image: HOTEL_IMAGES.rooms.executive,
  },
];

export const MAP_LOCATIONS: {
  id: string;
  name: string;
  category: string;
  lat: number;
  lng: number;
  mapsQuery: string;
  note: string;
}[] = [
  {
    id: 'hotel-anju-shree',
    name: 'Hotel Anju Shree',
    category: 'Your Stay',
    lat: 23.1685,
    lng: 75.7885,
    mapsQuery: 'Hotel Anju Shree Ujjain',
    note: 'Your hospitality base in Ujjain.',
  },
  ...SPIRITUAL_DESTINATIONS.map((d) => ({
    id: d.id,
    name: d.name,
    category: d.category,
    lat: d.lat,
    lng: d.lng,
    mapsQuery: d.mapsQuery,
    note: d.description,
  })),
  {
    id: 'iskcon-ujjain',
    name: 'ISKCON Ujjain Temple',
    category: 'Temples & Sacred Places',
    lat: 23.1649,
    lng: 75.7929,
    mapsQuery: 'ISKCON Temple Ujjain',
    note: 'Serene marble temple complex on Bharatpuri Road.',
  },
  ...HERITAGE_DESTINATIONS.map((d) => ({
    id: d.id,
    name: d.name,
    category: d.category,
    lat: d.lat,
    lng: d.lng,
    mapsQuery: d.mapsQuery,
    note: d.description,
  })),
];

export const DAY_STAGES: DayStage[] = [
  {
    id: 'dawn',
    timeLabel: 'DAWN',
    title: 'Temple Surroundings & Quiet Devotion',
    description:
      'Begin early around the sacred precincts of Mahakaleshwar and Mahakal Mahalok as the city awakens.',
    destinations: ['Shri Mahakaleshwar Jyotirlinga Temple', 'Shri Mahakal Mahalok'],
    image: HOTEL_IMAGES.ujjain.mahakaleshwar,
  },
  {
    id: 'morning',
    timeLabel: 'MORNING',
    title: 'Heritage & Timeless Architecture',
    description:
      'Explore Ujjain’s astronomical legacy at Vedh Shala and the serene grounds of Sandipani Ashram.',
    destinations: ['Jantar Mantar (Vedh Shala)', 'Maharishi Sandipani Ashram'],
    image: HOTEL_IMAGES.ujjain.vedhShala,
  },
  {
    id: 'afternoon',
    timeLabel: 'AFTERNOON',
    title: 'Cultural Landmarks & Quiet Retreats',
    description:
      'Discover regional history at Vikram Kirti Mandir or pause at Hotel Anju Shree for an unhurried lunch.',
    destinations: ['Vikram Kirti Mandir', 'Kaliyadeh Palace'],
    image: HOTEL_IMAGES.facilities.dining,
  },
  {
    id: 'evening',
    timeLabel: 'EVENING',
    title: 'Ram Ghat & the Shipra River',
    description:
      'Experience the gentle evening lamps along Ram Ghat and Shree Harsiddhi Mata Temple.',
    destinations: ['Ram Ghat & Shipra River', 'Shree Harsiddhi Mata Temple'],
    image: HOTEL_IMAGES.ujjain.ramGhat,
  },
];

export const SUGGESTED_ITINERARIES: SuggestedItinerary[] = [
  {
    id: 'day-in-ujjain',
    number: '01',
    title: 'A Day in Ujjain',
    subtitle: 'Suggested self-guided highlights from morning to evening',
    stops: [
      {
        name: 'Shri Mahakaleshwar Jyotirlinga Temple',
        note: 'Begin with darshan at the sacred Jyotirlinga precinct.',
        mapsQuery: 'Shri Mahakaleshwar Jyotirlinga Temple Ujjain',
      },
      {
        name: 'Shri Mahakal Mahalok',
        note: 'Walk through the sculpted heritage corridor.',
        mapsQuery: 'Mahakal Lok Corridor Ujjain',
      },
      {
        name: 'Jantar Mantar (Vedh Shala)',
        note: 'Visit the historic astronomical observatory.',
        mapsQuery: 'Jantar Mantar Vedh Shala Ujjain',
      },
      {
        name: 'Ram Ghat & Shipra River',
        note: 'Conclude the day along the riverside ghats.',
        mapsQuery: 'Ram Ghat Ujjain',
      },
    ],
  },
  {
    id: 'spiritual-journey',
    number: '02',
    title: 'The Spiritual Journey',
    subtitle: 'Suggested self-guided temple circuit',
    stops: [
      {
        name: 'Shri Mahakaleshwar Jyotirlinga Temple',
        note: 'Central Jyotirlinga shrine of Ujjain.',
        mapsQuery: 'Shri Mahakaleshwar Jyotirlinga Temple Ujjain',
      },
      {
        name: 'Shree Harsiddhi Mata Temple',
        note: 'Revered Shakti Peetha nearby.',
        mapsQuery: 'Harsiddhi Mata Temple Ujjain',
      },
      {
        name: 'Shri Kaal Bhairav Mandir',
        note: 'Historic riverside guardian shrine.',
        mapsQuery: 'Kal Bhairav Temple Ujjain',
      },
      {
        name: 'Shree Chintaman Ganesh Temple',
        note: 'Peaceful Ganesh temple.',
        mapsQuery: 'Chintaman Ganesh Temple Ujjain',
      },
    ],
  },
  {
    id: 'heritage-culture',
    number: '03',
    title: 'Heritage & Culture',
    subtitle: 'Suggested self-guided architectural & cultural route',
    stops: [
      {
        name: 'Maharishi Sandipani Ashram',
        note: 'Traditional seat of learning.',
        mapsQuery: 'Sandipani Ashram Ujjain',
      },
      {
        name: 'Bhartrihari Caves',
        note: 'Ancient riverside rock-cut caves.',
        mapsQuery: 'Bhartrihari Caves Ujjain',
      },
      {
        name: 'Kaliyadeh Palace',
        note: 'Historic river-island palace.',
        mapsQuery: 'Kaliyadeh Palace Ujjain',
      },
      {
        name: 'Vikram Kirti Mandir',
        note: 'Regional museum and cultural archive.',
        mapsQuery: 'Vikram Kirti Mandir Ujjain',
      },
    ],
  },
  {
    id: 'two-day-exploration',
    number: '04',
    title: 'A Two-Day Exploration',
    subtitle: 'Unhurried two-day self-guided pace',
    stops: [
      {
        name: 'Day 1: Mahakaleshwar, Mahalok & Ram Ghat',
        note: 'Focus on the central temple precinct and riverfront.',
        mapsQuery: 'Shri Mahakaleshwar Jyotirlinga Temple Ujjain',
      },
      {
        name: 'Day 1 Evening: Return to Hotel Anju Shree',
        note: 'Dine at Reshmie Restaurant and unwind.',
        mapsQuery: 'Hotel Anju Shree Ujjain',
      },
      {
        name: 'Day 2: Sandipani Ashram, Mangalnath & Kaliyadeh',
        note: 'Explore northern heritage and riverside temples.',
        mapsQuery: 'Mangalnath Temple Ujjain',
      },
      {
        name: 'Day 2 Afternoon: Jantar Mantar & ISKCON Ujjain',
        note: 'Conclude with astronomy and tranquil marble architecture.',
        mapsQuery: 'ISKCON Temple Ujjain',
      },
    ],
  },
];

export const LOCAL_EXPERIENCES = [
  {
    title: 'Traditional Markets',
    description:
      'Browse local lanes around Freeganj and the old city for handicrafts, textiles and devotional keepsakes.',
  },
  {
    title: 'Riverside Evenings',
    description:
      'Walk along the Shipra ghats at dusk as oil lamps illuminate the water.',
  },
  {
    title: 'Local Flavours',
    description:
      'Enjoy regional Malwa hospitality and return to Reshmie Restaurant for multi-cuisine dining.',
  },
] as const;

export const TRAVEL_INFO_BLOCKS = [
  {
    title: 'Getting Here',
    points: [
      'Connected by road to Indore, Bhopal and major Madhya Pradesh highways.',
      'Ujjain Junction Railway Station serves direct rail routes across India.',
      'Devi Ahilya Bai Holkar Airport (Indore) is the nearest major airport.',
    ],
  },
  {
    title: 'Temple Visits',
    points: [
      'Refer to official temple portals for darshan & Bhasma Aarti registration.',
      'Official Mahakaleshwar Portal: shrimahakaleshwar.com',
      'Plan early arrival for major festival days.',
    ],
  },
  {
    title: 'Getting Around',
    points: [
      'Local auto-rickshaws and private cabs operate throughout the city.',
      'Our front desk can share directions and local travel guidance.',
      'Use the interactive map above for direct Google Maps navigation.',
    ],
  },
] as const;
