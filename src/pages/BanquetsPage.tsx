import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  BANQUETS_FINAL_CTA,
  BANQUETS_HERO,
  BANQUETS_INTRO,
  BANQUET_VENUES,
  CELEBRATION_OCCASIONS,
  EVENT_TYPES,
} from '../data/banquetsPageData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../motion/gsapSetup';

interface BanquetsPageProps {
  onContact: () => void;
}

export function BanquetsPage({ onContact }: BanquetsPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  // Interactive venue explorer state
  const [activeVenueId, setActiveVenueId] = useState(BANQUET_VENUES[0].id);
  const activeVenue =
    BANQUET_VENUES.find((v) => v.id === activeVenueId) ?? BANQUET_VENUES[0];

  // Plan Your Event form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [preferredVenue, setPreferredVenue] = useState<string>(
    BANQUET_VENUES[0].name
  );
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const selectedVenueRef = BANQUET_VENUES.find(
    (v) => v.name === preferredVenue
  );

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        // 01. Hero entrance
        const heroTl = gsap.timeline({ defaults: { ease: MOTION_EASE.reveal } });
        heroTl
          .from('.bq-hero-img', {
            scale: 1.08,
            duration: 1.85,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform',
          })
          .from(
            '.bq-hero-eyebrow',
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
            '.bq-hero-line',
            {
              yPercent: 105,
              duration: 1.0,
              stagger: 0.13,
              clearProps: 'transform',
            },
            0.25
          )
          .from(
            '.bq-hero-fade',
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

        // 02. Intro
        gsap.from('.bq-intro-img', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.15,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.bq-intro-sec',
            start: 'top 78%',
            once: true,
          },
        });

        // Individual venue reveals
        BANQUET_VENUES.forEach((venue, idx) => {
          gsap.from(`.bq-venue-img-${venue.id}`, {
            clipPath:
              idx === 0
                ? 'inset(100% 0% 0% 0%)'
                : idx % 2 === 1
                  ? 'inset(0% 100% 0% 0%)'
                  : 'inset(0% 0% 0% 100%)',
            duration: 1.15,
            ease: MOTION_EASE.reveal,
            immediateRender: false,
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: `.bq-venue-sec-${venue.id}`,
              start: 'top 80%',
              once: true,
            },
          });

          gsap.from(`.bq-venue-copy-${venue.id}`, {
            y: 20,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: MOTION_EASE.smooth,
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: `.bq-venue-sec-${venue.id}`,
              start: 'top 76%',
              once: true,
            },
          });
        });

        // Occasions stagger
        gsap.from('.bq-occasion-item', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.05,
          ease: MOTION_EASE.smooth,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.bq-occasions-grid',
            start: 'top 82%',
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

  const jumpToEnquiry = (venueName: string) => {
    setPreferredVenue(venueName);
    setSubmitted(false);
    document
      .querySelector('#plan-your-event')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (!eventDate) {
      setFormError('Please select a preferred event date.');
      return;
    }
    setFormError(null);
    if (SITE_CONFIG.contact.whatsappNumber) {
      window.open(
        `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
          summaryText
        )}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
    setSubmitted(true);
  };

  const summaryText = [
    'Hotel Anju Shree — Event & Banquet Enquiry',
    `Name: ${fullName}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    `Event Type: ${eventType}`,
    `Preferred Venue: ${preferredVenue}`,
    `Event Date: ${eventDate}`,
    guestCount ? `Estimated Guests: ${guestCount}` : null,
    notes ? `Requirements: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        summaryText
      )}`
    : null;

  const [jalTarang, mridang, sitar, sarangi, veena] = BANQUET_VENUES;

  return (
    <div ref={pageRef} className="bg-[#FFFDF8] text-[#171717]">
      {/* SECTION 01 — CINEMATIC BANQUETS HERO */}
      <section className="relative min-h-[84vh] w-full flex flex-col justify-end overflow-hidden bg-[#171717]">
        <img
          src={BANQUETS_HERO.image.src}
          alt={BANQUETS_HERO.image.alt}
          fetchPriority="high"
          className="bq-hero-img absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/42 to-black/48"
        />

        <div className="container-editorial relative z-10 pt-32 pb-20 sm:pb-24 lg:pb-28">
          <div className="max-w-3xl">
            <div className="bq-hero-eyebrow flex items-center gap-3.5 mb-5">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#FFFDF8]/90">
                {BANQUETS_HERO.eyebrow}
              </span>
            </div>

            <h1 className="type-hero text-white">
              <span className="line-mask">
                <span className="bq-hero-line line-inner">
                  {BANQUETS_HERO.headingLine1}
                </span>
              </span>
              <span className="line-mask mt-1">
                <span className="bq-hero-line line-inner italic text-[#FFFDF8]/95">
                  {BANQUETS_HERO.headingLine2}
                </span>
              </span>
            </h1>

            <p className="bq-hero-fade mt-6 max-w-xl type-body font-light text-[#FFFDF8]/88">
              {BANQUETS_HERO.description}
            </p>

            <div className="bq-hero-fade mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#explore-venues"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#explore-venues')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E]"
              >
                <span>{BANQUETS_HERO.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => jumpToEnquiry('Not Decided')}
                className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-xs px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-white/35 transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
              >
                <span>{BANQUETS_HERO.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — INTRODUCING THE CELEBRATION EXPERIENCE */}
      <section className="bq-intro-sec bg-[#FFFDF8] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="type-section text-[#171717]">
                {BANQUETS_INTRO.headingLine1}{' '}
                <span className="italic text-[#8B1027]">
                  {BANQUETS_INTRO.headingLine2}
                </span>
              </h2>
              <div className="h-[1px] w-16 bg-[#D9A51B]" />
              <p className="type-body text-[#171717]/80">
                {BANQUETS_INTRO.body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="bq-intro-img overflow-hidden bg-[#F8F4EC]">
                <img
                  src={BANQUETS_INTRO.primaryImage.src}
                  alt={BANQUETS_INTRO.primaryImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — EXPLORE OUR VENUES (INTERACTIVE NAVIGATOR) */}
      <section id="explore-venues" className="bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-2xl pb-8 border-b border-[#171717]/10">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#8B1027]">
                OUR EVENT COLLECTION
              </span>
            </div>
            <h2 className="type-section text-[#171717]">
              Spaces for Every{' '}
              <span className="italic text-[#8B1027]">Celebration</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 divide-y divide-[#171717]/10 border-b border-[#171717]/10 lg:border-b-0">
              {BANQUET_VENUES.map((venue) => {
                const isActive = venue.id === activeVenue.id;
                return (
                  <button
                    key={venue.id}
                    type="button"
                    onClick={() => setActiveVenueId(venue.id)}
                    aria-expanded={isActive}
                    className="w-full py-5 text-left group cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`text-xs font-semibold tracking-[0.2em] ${
                            isActive ? 'text-[#8B1027]' : 'text-[#777777]'
                          }`}
                        >
                          {venue.number}
                        </span>
                        <span
                          className={`font-editorial text-2xl sm:text-3xl font-medium transition-colors ${
                            isActive
                              ? 'text-[#8B1027]'
                              : 'text-[#171717] group-hover:text-[#8B1027]'
                          }`}
                        >
                          {venue.name}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#777777]">
                        {venue.capacity}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="overflow-hidden bg-[#F8F4EC]">
                <img
                  key={activeVenue.image.src}
                  src={activeVenue.image.src}
                  alt={activeVenue.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="type-eyebrow text-[#8B1027]">
                    {activeVenue.eyebrow}
                  </p>
                  <h3 className="mt-1.5 type-room text-[#171717]">
                    {activeVenue.name}
                  </h3>
                </div>
                <span className="font-editorial text-xl sm:text-2xl italic text-[#8B1027]">
                  {activeVenue.capacity}
                </span>
              </div>

              <p className="type-body text-[#171717]/80">
                {activeVenue.description}
              </p>

              <button
                type="button"
                onClick={() => jumpToEnquiry(activeVenue.name)}
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer"
              >
                <span>{activeVenue.ctaLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — JAL-TARANG LAWN (GRAND OUTDOOR SHOWCASE) */}
      <section
        className={`bq-venue-sec-${jalTarang.id} bg-[#FFFDF8] py-16 sm:py-24 border-t border-[#171717]/8`}
      >
        <div className="container-editorial space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <p className={`bq-venue-copy-${jalTarang.id} type-eyebrow text-[#8B1027] mb-3`}>
                {jalTarang.eyebrow}
              </p>
              <h2 className={`bq-venue-copy-${jalTarang.id} type-section text-[#171717]`}>
                {jalTarang.name}
              </h2>
            </div>
            <div className={`bq-venue-copy-${jalTarang.id} lg:col-span-4 lg:text-right`}>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                Capacity
              </span>
              <span className="font-editorial text-3xl sm:text-4xl italic text-[#8B1027]">
                {jalTarang.capacity}
              </span>
            </div>
          </div>

          <div className={`bq-venue-img-${jalTarang.id} overflow-hidden bg-[#F8F4EC]`}>
            <img
              src={jalTarang.image.src}
              alt={jalTarang.image.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] lg:aspect-[21/9] w-full object-cover"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-2">
            <p className={`bq-venue-copy-${jalTarang.id} max-w-2xl type-body text-[#171717]/80`}>
              {jalTarang.description}
            </p>
            <button
              type="button"
              onClick={() => jumpToEnquiry(jalTarang.name)}
              className={`bq-venue-copy-${jalTarang.id} shrink-0 group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer`}
            >
              <span>{jalTarang.ctaLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 05 — MRIDANG HALL (GRAND INDOOR BALLROOM) */}
      <section className={`bq-venue-sec-${mridang.id} bg-white py-16 sm:py-24`}>
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className={`lg:col-span-7 bq-venue-img-${mridang.id} overflow-hidden bg-[#F8F4EC]`}>
              <img
                src={mridang.image.src}
                alt={mridang.image.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className={`bq-venue-copy-${mridang.id} type-eyebrow text-[#8B1027]`}>
                {mridang.eyebrow}
              </p>
              <h2 className={`bq-venue-copy-${mridang.id} type-section text-[#171717]`}>
                {mridang.name}
              </h2>
              <p className={`bq-venue-copy-${mridang.id} font-editorial text-3xl italic text-[#8B1027]`}>
                {mridang.capacity}
              </p>
              <p className={`bq-venue-copy-${mridang.id} type-body text-[#171717]/80`}>
                {mridang.description}
              </p>
              <button
                type="button"
                onClick={() => jumpToEnquiry(mridang.name)}
                className={`bq-venue-copy-${mridang.id} group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer`}
              >
                <span>{mridang.ctaLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — SITAR HALL (REVERSED ASYMMETRIC) */}
      <section className={`bq-venue-sec-${sitar.id} bg-[#F8F4EC] py-16 sm:py-24`}>
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
              <p className={`bq-venue-copy-${sitar.id} type-eyebrow text-[#8B1027]`}>
                {sitar.eyebrow}
              </p>
              <h2 className={`bq-venue-copy-${sitar.id} type-section text-[#171717]`}>
                {sitar.name}
              </h2>
              <p className={`bq-venue-copy-${sitar.id} font-editorial text-2xl sm:text-3xl italic text-[#8B1027]`}>
                {sitar.capacity}
              </p>
              <p className={`bq-venue-copy-${sitar.id} type-body text-[#171717]/80`}>
                {sitar.description}
              </p>
              <button
                type="button"
                onClick={() => jumpToEnquiry(sitar.name)}
                className={`bq-venue-copy-${sitar.id} group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer`}
              >
                <span>{sitar.ctaLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className={`lg:col-span-7 order-1 lg:order-2 bq-venue-img-${sitar.id} overflow-hidden bg-white`}>
              <img
                src={sitar.image.src}
                alt={sitar.image.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 & 08 — SARANGI HALL & VEENA HALL (INTIMATE & EXECUTIVE DUO) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {[sarangi, veena].map((venue, i) => (
            <article
              key={venue.id}
              className={`bq-venue-sec-${venue.id} lg:col-span-6 ${
                i === 1 ? 'lg:mt-12' : ''
              } space-y-5`}
            >
              <div className={`bq-venue-img-${venue.id} overflow-hidden bg-[#F8F4EC]`}>
                <img
                  src={venue.image.src}
                  alt={venue.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className={`bq-venue-copy-${venue.id} flex items-baseline justify-between gap-4 border-t border-[#171717]/12 pt-5`}>
                <div>
                  <p className="type-eyebrow text-[#8B1027]">{venue.eyebrow}</p>
                  <h3 className="mt-1.5 type-room text-[#171717]">{venue.name}</h3>
                </div>
                <span className="font-editorial text-xl italic text-[#8B1027]">
                  {venue.capacity}
                </span>
              </div>

              <p className={`bq-venue-copy-${venue.id} type-body text-[#171717]/80`}>
                {venue.description}
              </p>

              <button
                type="button"
                onClick={() => jumpToEnquiry(venue.name)}
                className={`bq-venue-copy-${venue.id} group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B1027] hover:text-[#6E0B1E] cursor-pointer`}
              >
                <span>{venue.ctaLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 09 — CELEBRATIONS OF EVERY KIND */}
      <section className="bg-[#FFFDF8] py-16 sm:py-24 border-y border-[#171717]/8">
        <div className="container-editorial">
          <div className="max-w-2xl mb-10">
            <h2 className="type-section text-[#171717]">
              Made for Moments{' '}
              <span className="italic text-[#8B1027]">That Matter</span>
            </h2>
          </div>

          <div className="bq-occasions-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-[#171717]/10">
            {CELEBRATION_OCCASIONS.map((occasion, idx) => (
              <div
                key={occasion}
                className="bq-occasion-item border-r border-b border-[#171717]/10 p-5 sm:p-6 bg-white/60 hover:bg-white transition-colors"
              >
                <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#8B1027]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 font-editorial text-xl font-medium text-[#171717]">
                  {occasion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — PLAN YOUR EVENT (ENQUIRY FORM) */}
      <section id="plan-your-event" className="bg-white py-16 sm:py-24">
        <div className="container-editorial max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="type-section text-[#171717]">
              Let&apos;s Make Your Celebration{' '}
              <span className="italic text-[#8B1027]">Extraordinary</span>
            </h2>
            {selectedVenueRef && (
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#777777]">
                Selected Venue Reference: {selectedVenueRef.name} ·{' '}
                {selectedVenueRef.capacity}
              </p>
            )}
          </div>

          {submitted ? (
            <div className="border border-[#171717]/12 bg-[#FFFDF8] p-8 space-y-5">
              <div className="flex items-center gap-3 text-[#8B1027]">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                  Event Enquiry Prepared
                </h3>
              </div>
              <pre className="whitespace-pre-wrap bg-white border border-[#171717]/10 p-5 text-xs font-sans text-[#171717]/85 leading-relaxed">
                {summaryText}
              </pre>
              <div className="flex flex-wrap gap-3">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#8B1027] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D9A51B]" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="border border-[#171717]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] cursor-pointer"
                >
                  Edit Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#171717]/12 bg-[#FFFDF8] p-6 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="ev-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="ev-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="ev-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="ev-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="ev-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="ev-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ev-type"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Event Type
                  </label>
                  <select
                    id="ev-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none cursor-pointer"
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label
                    htmlFor="ev-venue"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Preferred Venue
                  </label>
                  <select
                    id="ev-venue"
                    value={preferredVenue}
                    onChange={(e) => setPreferredVenue(e.target.value)}
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none cursor-pointer"
                  >
                    {BANQUET_VENUES.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name}
                      </option>
                    ))}
                    <option value="Not Decided">Not Decided</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ev-date"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Event Date *
                  </label>
                  <input
                    id="ev-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none cursor-pointer"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="ev-guests"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Estimated Guests
                  </label>
                  <input
                    id="ev-guests"
                    type="number"
                    min="1"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    placeholder="e.g. 250"
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ev-notes"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                >
                  Additional Requirements
                </label>
                <textarea
                  id="ev-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share seating preferences, ceremony timings, or hospitality requirements..."
                  className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none resize-none"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 text-xs font-medium text-[#8B1027]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="submit"
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer"
              >
                <span>Submit Event Enquiry</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 11 — CINEMATIC FINAL CTA */}
      <section className="relative overflow-hidden bg-[#171717] py-20 sm:py-28">
        <img
          src={BANQUETS_FINAL_CTA.image.src}
          alt={BANQUETS_FINAL_CTA.image.alt}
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
            {BANQUETS_FINAL_CTA.headingLine1}{' '}
            <span className="block italic font-normal text-[#FFFDF8]/95">
              {BANQUETS_FINAL_CTA.headingLine2}
            </span>
          </h2>
          <p className="mt-5 max-w-xl type-body font-light text-[#FFFDF8]/85">
            {BANQUETS_FINAL_CTA.description}
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() => jumpToEnquiry('Not Decided')}
              className="group inline-flex items-center justify-center gap-3 bg-[#8B1027] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E] cursor-pointer"
            >
              <span>{BANQUETS_FINAL_CTA.primaryCta}</span>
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
              <span>{BANQUETS_FINAL_CTA.secondaryCta}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
