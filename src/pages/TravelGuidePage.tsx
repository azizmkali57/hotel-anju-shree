import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Navigation,
} from 'lucide-react';
import {
  CITY_INTRO,
  DAY_STAGES,
  EXPERIENCE_CATEGORIES,
  HERITAGE_DESTINATIONS,
  LOCAL_EXPERIENCES,
  MAP_LOCATIONS,
  SPIRITUAL_DESTINATIONS,
  SUGGESTED_ITINERARIES,
  TRAVEL_HERO,
  TRAVEL_INFO_BLOCKS,
  type ExperienceCategoryId,
} from '../data/travelGuideData';
import { HOTEL_IMAGES } from '../config/images';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../motion/gsapSetup';

interface TravelGuidePageProps {
  onBookStay: () => void;
  onExploreRooms: () => void;
  onExploreDining: () => void;
  onContact: () => void;
}

const MAPS_URL = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export function TravelGuidePage({
  onBookStay,
  onExploreRooms,
  onExploreDining,
  onContact,
}: TravelGuidePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  const [activeExpCat, setActiveExpCat] = useState<ExperienceCategoryId>(
    'spiritual-heritage'
  );
  const [activeDayId, setActiveDayId] = useState(DAY_STAGES[0].id);
  const [activePinId, setActivePinId] = useState(MAP_LOCATIONS[0].id);
  const [activeItineraryId, setActiveItineraryId] = useState(
    SUGGESTED_ITINERARIES[0].id
  );

  const allDestinations = [...SPIRITUAL_DESTINATIONS, ...HERITAGE_DESTINATIONS];
  const filteredDestinations = allDestinations.filter(
    (d) => d.categoryId === activeExpCat
  );
  const activeDay =
    DAY_STAGES.find((s) => s.id === activeDayId) ?? DAY_STAGES[0];
  const activePin =
    MAP_LOCATIONS.find((m) => m.id === activePinId) ?? MAP_LOCATIONS[0];
  const activeItinerary =
    SUGGESTED_ITINERARIES.find((it) => it.id === activeItineraryId) ??
    SUGGESTED_ITINERARIES[0];

  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    activePin.lng - 0.02
  }%2C${activePin.lat - 0.015}%2C${activePin.lng + 0.02}%2C${
    activePin.lat + 0.015
  }&layer=mapnik&marker=${activePin.lat}%2C${activePin.lng}`;

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        const heroTl = gsap.timeline({ defaults: { ease: MOTION_EASE.reveal } });
        heroTl
          .from('.tg-hero-img', {
            scale: 1.08,
            duration: 1.85,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform',
          })
          .from(
            '.tg-hero-eyebrow',
            {
              y: 14,
              opacity: 0,
              duration: 0.7,
              ease: MOTION_EASE.editorial,
              clearProps: 'transform,opacity',
            },
            0.15
          )
          .from(
            '.tg-hero-line',
            {
              yPercent: 105,
              duration: 1.0,
              stagger: 0.13,
              clearProps: 'transform',
            },
            0.25
          )
          .from(
            '.tg-hero-fade',
            {
              y: 16,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: MOTION_EASE.smooth,
              clearProps: 'transform,opacity',
            },
            0.55
          );

        gsap.from('.tg-intro-img', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.15,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.tg-intro-sec',
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('.tg-spiritual-card', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.tg-spiritual-grid',
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.tg-heritage-card', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: MOTION_EASE.smooth,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.tg-heritage-grid',
            start: 'top 80%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const [mahakal, ...otherSpiritual] = SPIRITUAL_DESTINATIONS;

  return (
    <div ref={pageRef} className="bg-[#FFFDF8] text-[#171717]">
      {/* SECTION 01 — CINEMATIC DESTINATION HERO */}
      <section className="relative min-h-[85vh] w-full flex flex-col justify-end overflow-hidden bg-[#171717]">
        <img
          src={TRAVEL_HERO.image.src}
          alt={TRAVEL_HERO.image.alt}
          fetchPriority="high"
          className="tg-hero-img absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/40 to-black/48"
        />

        <div className="container-editorial relative z-10 pt-32 pb-20 sm:pb-24 lg:pb-28">
          <div className="max-w-3xl">
            <div className="tg-hero-eyebrow flex items-center gap-3.5 mb-5">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#FFFDF8]/90">
                {TRAVEL_HERO.eyebrow}
              </span>
            </div>

            <h1 className="type-hero text-white">
              <span className="line-mask">
                <span className="tg-hero-line line-inner">
                  {TRAVEL_HERO.headingLine1}
                </span>
              </span>
              <span className="line-mask mt-1">
                <span className="tg-hero-line line-inner italic text-[#FFFDF8]/95">
                  {TRAVEL_HERO.headingLine2}
                </span>
              </span>
            </h1>

            <p className="tg-hero-fade mt-6 max-w-xl type-body font-light text-[#FFFDF8]/88">
              {TRAVEL_HERO.description}
            </p>

            <div className="tg-hero-fade mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#discover-ujjain"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#discover-ujjain')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E]"
              >
                <span>{TRAVEL_HERO.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#plan-journey"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#plan-journey')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-xs px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-white/35 transition-colors hover:bg-white hover:text-[#171717]"
              >
                <span>{TRAVEL_HERO.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — DISCOVER THE CITY */}
      <section id="discover-ujjain" className="tg-intro-sec bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3.5">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  {CITY_INTRO.locationLabel}
                </span>
              </div>

              <h2 className="type-section text-[#171717]">
                {CITY_INTRO.headingLine1}{' '}
                <span className="block italic text-[#8B1027]">
                  {CITY_INTRO.headingLine2}
                </span>
              </h2>

              <p className="type-body text-[#171717]/80">{CITY_INTRO.body}</p>
            </div>

            <div className="lg:col-span-7">
              <div className="tg-intro-img overflow-hidden bg-[#F8F4EC]">
                <img
                  src={CITY_INTRO.primaryImage.src}
                  alt={CITY_INTRO.primaryImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — EXPLORE UJJAIN BY EXPERIENCE */}
      <section className="bg-[#FFFDF8] py-16 sm:py-24 border-y border-[#171717]/8">
        <div className="container-editorial">
          <div className="max-w-2xl mb-10">
            <h2 className="type-section text-[#171717]">
              Find Your Way{' '}
              <span className="italic text-[#8B1027]">Through the City</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 divide-y divide-[#171717]/10 border-b border-[#171717]/10 lg:border-b-0">
              {EXPERIENCE_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeExpCat;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveExpCat(cat.id)}
                    className="w-full py-4 text-left group cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`text-xs font-semibold tracking-[0.2em] ${
                          isActive ? 'text-[#8B1027]' : 'text-[#777777]'
                        }`}
                      >
                        {cat.number}
                      </span>
                      <span
                        className={`font-editorial text-2xl font-medium transition-colors ${
                          isActive
                            ? 'text-[#8B1027]'
                            : 'text-[#171717] group-hover:text-[#8B1027]'
                        }`}
                      >
                        {cat.label}
                      </span>
                    </div>
                    <p className="mt-1 pl-7 text-xs text-[#777777]">
                      {cat.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredDestinations.map((dest) => (
                <article
                  key={dest.id}
                  className="bg-white border border-[#171717]/10 overflow-hidden"
                >
                  <img
                    src={dest.image.src}
                    alt={dest.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5 space-y-2.5">
                    <p className="type-eyebrow text-[#8B1027]">
                      {dest.category}
                    </p>
                    <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                      {dest.name}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#777777]">
                      {dest.description}
                    </p>
                    <a
                      href={MAPS_URL(dest.mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B1027] hover:text-[#6E0B1E]"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#D9A51B]" aria-hidden="true" />
                      <span>Directions</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — SPIRITUAL UJJAIN */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-editorial space-y-12">
          <div className="max-w-2xl">
            <h2 className="type-section text-[#171717]">
              Where Faith Becomes{' '}
              <span className="italic text-[#8B1027]">an Experience</span>
            </h2>
          </div>

          {/* Featured Mahakaleshwar */}
          {mahakal && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-b border-[#171717]/10 pb-12">
              <div className="lg:col-span-7 overflow-hidden bg-[#F8F4EC]">
                <img
                  src={mahakal.image.src}
                  alt={mahakal.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="type-eyebrow text-[#8B1027]">
                  {mahakal.number} · {mahakal.category}
                </p>
                <h3 className="type-room text-[#171717]">{mahakal.name}</h3>
                <p className="type-body text-[#171717]/80">
                  {mahakal.description}
                </p>
                <a
                  href={MAPS_URL(mahakal.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#8B1027] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D9A51B]" aria-hidden="true" />
                  <span>Directions on Maps</span>
                </a>
              </div>
            </article>
          )}

          {/* Supporting Spiritual Destinations */}
          <div className="tg-spiritual-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherSpiritual.map((dest) => (
              <article
                key={dest.id}
                className="tg-spiritual-card space-y-4"
              >
                <div className="overflow-hidden bg-[#F8F4EC]">
                  <img
                    src={dest.image.src}
                    alt={dest.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B1027]">
                    {dest.number} · {dest.category}
                  </p>
                  <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                    {dest.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#777777]">
                    {dest.description}
                  </p>
                  <a
                    href={MAPS_URL(dest.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B1027] hover:text-[#6E0B1E]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#D9A51B]" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — HERITAGE & CULTURE */}
      <section className="bg-[#F8F4EC] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-2xl mb-12">
            <h2 className="type-section text-[#171717]">
              Stories Written in{' '}
              <span className="italic text-[#8B1027]">Stone and Time</span>
            </h2>
          </div>

          <div className="tg-heritage-grid grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {HERITAGE_DESTINATIONS.map((dest) => (
              <article
                key={dest.id}
                className="tg-heritage-card grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-white p-5 border border-[#171717]/8"
              >
                <div className="sm:col-span-5 overflow-hidden bg-[#F8F4EC]">
                  <img
                    src={dest.image.src}
                    alt={dest.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B1027]">
                    {dest.number} · {dest.category}
                  </p>
                  <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                    {dest.name}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#777777]">
                    {dest.description}
                  </p>
                  <a
                    href={MAPS_URL(dest.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B1027]"
                  >
                    <Navigation className="h-3 w-3 text-[#D9A51B]" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — THE CITY THROUGH THE DAY */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#171717]/10">
            <h2 className="type-section text-[#171717]">
              Ujjain, From{' '}
              <span className="italic text-[#8B1027]">Dawn to Dusk</span>
            </h2>

            <div className="flex flex-wrap gap-2">
              {DAY_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveDayId(stage.id)}
                  className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                    stage.id === activeDay.id
                      ? 'bg-[#8B1027] text-white border-[#8B1027]'
                      : 'bg-transparent text-[#171717]/75 border-[#171717]/15 hover:border-[#8B1027]'
                  }`}
                >
                  {stage.timeLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 overflow-hidden bg-[#F8F4EC]">
              <img
                key={activeDay.image.src}
                src={activeDay.image.src}
                alt={activeDay.image.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="type-eyebrow text-[#8B1027]">
                {activeDay.timeLabel}
              </p>
              <h3 className="type-room text-[#171717]">{activeDay.title}</h3>
              <p className="type-body text-[#171717]/80">
                {activeDay.description}
              </p>
              <ul className="space-y-2 border-t border-[#171717]/10 pt-4 text-sm text-[#171717]/85">
                {activeDay.destinations.map((d) => (
                  <li key={d} className="flex items-center gap-2.5">
                    <span className="h-[1px] w-3 bg-[#D9A51B]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — INTERACTIVE DESTINATION MAP */}
      <section className="bg-[#FFFDF8] py-16 sm:py-24 border-y border-[#171717]/8">
        <div className="container-editorial">
          <div className="max-w-2xl mb-10">
            <h2 className="type-section text-[#171717]">
              Explore Everything{' '}
              <span className="italic text-[#8B1027]">Around You</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Clickable Destination Pins List */}
            <div className="lg:col-span-5 max-h-[460px] overflow-y-auto divide-y divide-[#171717]/10 border border-[#171717]/12 bg-white">
              {MAP_LOCATIONS.map((loc) => {
                const isSelected = loc.id === activePin.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setActivePinId(loc.id)}
                    className={`w-full p-4 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#F8F4EC]' : 'hover:bg-[#FFFDF8]'
                    }`}
                  >
                    <MapPin
                      className={`h-4 w-4 shrink-0 mt-1 ${
                        isSelected ? 'text-[#8B1027]' : 'text-[#777777]'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B1027]">
                        {loc.category}
                      </p>
                      <p className="font-editorial text-lg font-medium text-[#171717]">
                        {loc.name}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Map + Active Pin Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="border border-[#171717]/12 bg-white overflow-hidden">
                <iframe
                  title={`Map of ${activePin.name}`}
                  src={osmEmbedUrl}
                  className="h-[340px] sm:h-[380px] w-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="bg-white border border-[#171717]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B1027]">
                    {activePin.category}
                  </p>
                  <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                    {activePin.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#777777]">
                    {activePin.note}
                  </p>
                </div>

                <a
                  href={MAPS_URL(activePin.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 bg-[#8B1027] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#6E0B1E] transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D9A51B]" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — PLAN YOUR UJJAIN JOURNEY (ITINERARIES) */}
      <section id="plan-journey" className="bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-2xl mb-10">
            <h2 className="type-section text-[#171717]">
              Your Journey,{' '}
              <span className="italic text-[#8B1027]">Beautifully Planned</span>
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#777777]">
              Suggested Self-Guided Itineraries
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mb-10">
            {SUGGESTED_ITINERARIES.map((it) => (
              <button
                key={it.id}
                type="button"
                onClick={() => setActiveItineraryId(it.id)}
                className={`px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                  it.id === activeItinerary.id
                    ? 'bg-[#8B1027] text-white border-[#8B1027]'
                    : 'bg-transparent text-[#171717]/80 border-[#171717]/15 hover:border-[#8B1027]'
                }`}
              >
                {it.number} · {it.title}
              </button>
            ))}
          </div>

          <div className="border border-[#171717]/12 bg-[#FFFDF8] p-6 sm:p-10">
            <h3 className="font-editorial text-3xl font-medium text-[#171717]">
              {activeItinerary.title}
            </h3>
            <p className="mt-1 text-sm text-[#777777]">
              {activeItinerary.subtitle}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeItinerary.stops.map((stop, idx) => (
                <div
                  key={stop.name}
                  className="bg-white border border-[#171717]/10 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#8B1027]">
                      STOP 0{idx + 1}
                    </span>
                    <h4 className="mt-2 font-editorial text-xl font-medium text-[#171717]">
                      {stop.name}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#777777]">
                      {stop.note}
                    </p>
                  </div>

                  <a
                    href={MAPS_URL(stop.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B1027]"
                  >
                    <Navigation className="h-3 w-3 text-[#D9A51B]" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — LOCAL EXPERIENCES */}
      <section className="bg-[#F8F4EC] py-16 sm:py-20">
        <div className="container-editorial">
          <h2 className="type-section text-[#171717] mb-10">
            Experience the{' '}
            <span className="italic text-[#8B1027]">Soul of Ujjain</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LOCAL_EXPERIENCES.map((exp, idx) => (
              <div
                key={exp.title}
                className="bg-white border border-[#171717]/10 p-6 sm:p-8 space-y-3"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-[#8B1027]">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                  {exp.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#777777]">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — TRAVEL INFORMATION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <h2 className="type-section text-[#171717] mb-10">
            Everything You Need{' '}
            <span className="italic text-[#8B1027]">Before You Arrive</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRAVEL_INFO_BLOCKS.map((block) => (
              <div
                key={block.title}
                className="border-t border-[#171717]/12 pt-6 space-y-4"
              >
                <h3 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  {block.title}
                </h3>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#171717]/80">
                  {block.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-[1px] w-3 shrink-0 bg-[#D9A51B]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#171717]/10">
            <a
              href="https://shrimahakaleshwar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B1027] hover:text-[#6E0B1E]"
            >
              <span>Official Shri Mahakaleshwar Temple Portal</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#D9A51B]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 11 — HOTEL ANJU SHREE AS YOUR STARTING POINT */}
      <section className="bg-[#FFFDF8] py-16 sm:py-24 border-t border-[#171717]/8">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 overflow-hidden bg-[#F8F4EC]">
            <img
              src={HOTEL_IMAGES.rooms.royal.src}
              alt={HOTEL_IMAGES.rooms.royal.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="type-section text-[#171717]">
              Explore the City.{' '}
              <span className="italic text-[#8B1027]">Return to Comfort.</span>
            </h2>
            <p className="type-body text-[#171717]/80">
              After a day of exploring Ujjain&apos;s spiritual and cultural
              treasures, return to the comfort and hospitality of Hotel Anju
              Shree.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreRooms}
                className="bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer"
              >
                Discover Your Stay
              </button>
              <button
                type="button"
                onClick={onExploreDining}
                className="border border-[#171717]/20 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] hover:border-[#8B1027] hover:text-[#8B1027] transition-colors cursor-pointer"
              >
                Explore Dining
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — FINAL CINEMATIC CTA */}
      <section className="relative overflow-hidden bg-[#171717] py-20 sm:py-28">
        <img
          src={HOTEL_IMAGES.ctaStay.src}
          alt={HOTEL_IMAGES.ctaStay.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/92 via-[#171717]/74 to-[#8B1027]/45"
        />
        <div className="container-editorial relative z-10 max-w-3xl">
          <h2 className="type-hero text-white">
            Your Ujjain Story{' '}
            <span className="italic font-normal text-[#FFFDF8]/95">
              Begins Here
            </span>
          </h2>
          <p className="mt-5 max-w-xl type-body font-light text-[#FFFDF8]/85">
            Discover the timeless charm of Ujjain and experience thoughtful
            hospitality at Hotel Anju Shree.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={onBookStay}
              className="group inline-flex items-center justify-center gap-3 bg-[#8B1027] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E] cursor-pointer"
            >
              <span>Book Your Stay</span>
              <ArrowRight
                className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={onContact}
              className="inline-flex items-center justify-center gap-2.5 bg-[#FFFDF8] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-[#D9A51B] cursor-pointer"
            >
              <span>Contact Our Concierge</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
