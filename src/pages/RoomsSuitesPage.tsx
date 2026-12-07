import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Phone,
  Plus,
  Minus,
  X,
} from 'lucide-react';
import { BookingBar, type BookingQuery } from '../components/shared/BookingBar';
import {
  IN_ROOM_AMENITIES,
  ROOMS_COLLECTION,
  ROOMS_FAQS,
  ROOMS_FINAL_CTA,
  ROOMS_PAGE_HERO,
  ROOMS_PAGE_INTRO,
  STAY_POLICIES,
  type RoomSuiteItem,
} from '../data/roomsPageData';
import type { ImageAsset } from '../config/images';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../motion/gsapSetup';

interface RoomsSuitesPageProps {
  onBookRoom: (roomTitle: string) => void;
  onCheckAvailability: (query: BookingQuery) => void;
  onBookGeneral: () => void;
}

export function RoomsSuitesPage({
  onBookRoom,
  onCheckAvailability,
  onBookGeneral,
}: RoomsSuitesPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  // Per-room active thumbnail index
  const [activeThumbs, setActiveThumbs] = useState<Record<string, number>>({});
  // Lightbox state
  const [lightboxImages, setLightboxImages] = useState<ImageAsset[] | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  // Single-open FAQ accordion
  const [openFaqId, setOpenFaqId] = useState<string | null>(ROOMS_FAQS[0].id);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        // Hero entrance
        const heroTl = gsap.timeline({ defaults: { ease: MOTION_EASE.reveal } });
        heroTl
          .from('.rs-hero-img', {
            scale: 1.08,
            duration: 1.8,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform',
          })
          .from(
            '.rs-hero-eyebrow',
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
            '.rs-hero-line',
            {
              yPercent: 105,
              duration: 1.0,
              stagger: 0.12,
              clearProps: 'transform',
            },
            0.25
          )
          .from(
            '.rs-hero-fade',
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

        // Intro section
        gsap.from('.rs-intro-img', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.15,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.rs-intro-section',
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('.rs-stat-item', {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.rs-stats-grid',
            start: 'top 85%',
            once: true,
          },
        });

        // Room blocks alternating reveals
        ROOMS_COLLECTION.forEach((room, idx) => {
          const isEven = idx % 2 === 0;
          gsap.from(`.rs-room-img-${room.id}`, {
            clipPath:
              room.layout === 'immersive' || room.layout === 'presidential'
                ? 'inset(100% 0% 0% 0%)'
                : isEven
                  ? 'inset(0% 100% 0% 0%)'
                  : 'inset(0% 0% 0% 100%)',
            duration: 1.15,
            ease: MOTION_EASE.reveal,
            immediateRender: false,
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: `.rs-room-block-${room.id}`,
              start: 'top 80%',
              once: true,
            },
          });

          gsap.from(`.rs-room-copy-${room.id}`, {
            y: 20,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: MOTION_EASE.smooth,
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: `.rs-room-block-${room.id}`,
              start: 'top 78%',
              once: true,
            },
          });
        });

        // Amenities stagger
        gsap.from('.rs-amenity-item', {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: MOTION_EASE.smooth,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.rs-amenities-grid',
            start: 'top 82%',
            once: true,
          },
        });

        // Policies stagger
        gsap.from('.rs-policy-card', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.rs-policies-grid',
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

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxImages) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImages(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx(
          (prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % lightboxImages.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxImages]);

  const openLightbox = (images: ImageAsset[], idx: number) => {
    setLightboxImages(images);
    setLightboxIdx(idx);
  };

  const renderRoomGallery = (room: RoomSuiteItem, aspectClass: string) => {
    const activeIdx = activeThumbs[room.id] ?? 0;
    const currentImg = room.images[activeIdx] ?? room.images[0];

    return (
      <div className="space-y-3">
        <div
          className={`rs-room-img-${room.id} group relative overflow-hidden bg-[#F8F4EC]`}
        >
          <img
            src={currentImg.src}
            alt={currentImg.alt}
            loading="lazy"
            decoding="async"
            className={`${aspectClass} w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
          />
          <button
            type="button"
            onClick={() => openLightbox(room.images, activeIdx)}
            aria-label={`View ${room.title} gallery`}
            className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center bg-black/55 text-white border border-white/25 transition-colors hover:bg-[#8B1027] cursor-pointer"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {room.images.length > 1 && (
          <div className="flex items-center gap-3">
            {room.images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                onClick={() =>
                  setActiveThumbs((prev) => ({ ...prev, [room.id]: i }))
                }
                aria-label={`Select ${room.title} view ${i + 1}`}
                className={`overflow-hidden border-2 transition-all cursor-pointer ${
                  i === activeIdx
                    ? 'border-[#8B1027] opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-14 w-24 object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderRoomDetails = (room: RoomSuiteItem, dark = false) => (
    <div className="space-y-5">
      <p
        className={`rs-room-copy-${room.id} type-eyebrow ${
          dark ? 'text-[#D9A51B]' : 'text-[#8B1027]'
        }`}
      >
        {room.categoryLabel}
      </p>

      <div className={`rs-room-copy-${room.id} flex flex-wrap items-baseline justify-between gap-3`}>
        <h3
          className={`type-room ${dark ? 'text-white' : 'text-[#171717]'}`}
        >
          {room.title}
        </h3>
        <span
          className={`font-editorial text-xl sm:text-2xl italic ${
            dark ? 'text-[#D9A51B]' : 'text-[#8B1027]'
          }`}
        >
          {room.price}
        </span>
      </div>

      <p
        className={`rs-room-copy-${room.id} type-body ${
          dark ? 'text-[#FFFDF8]/82' : 'text-[#171717]/80'
        }`}
      >
        {room.description}
      </p>

      <ul
        className={`rs-room-copy-${room.id} grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-y ${
          dark ? 'border-white/15 text-[#FFFDF8]/85' : 'border-[#171717]/10 text-[#171717]/82'
        } py-5 text-xs sm:text-[13px]`}
      >
        {room.amenities.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-2 h-[1px] w-3 shrink-0 bg-[#D9A51B]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className={`rs-room-copy-${room.id} pt-1 flex flex-wrap items-center gap-4`}>
        <button
          type="button"
          onClick={() => onBookRoom(room.title)}
          className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-[#D9A51B]/40 transition-colors hover:bg-[#6E0B1E] cursor-pointer"
        >
          <span>{room.primaryAction}</span>
          <ArrowRight
            className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <a
          href={ROOMS_FINAL_CTA.phoneHref}
          className={`inline-flex items-center gap-2 border px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
            dark
              ? 'border-white/30 text-white hover:border-[#D9A51B] hover:text-[#D9A51B]'
              : 'border-[#171717]/20 text-[#171717] hover:border-[#8B1027] hover:text-[#8B1027]'
          }`}
        >
          <Phone className="h-3.5 w-3.5 text-[#D9A51B]" aria-hidden="true" />
          <span>{room.secondaryAction}</span>
        </a>
      </div>
    </div>
  );

  return (
    <div ref={pageRef} className="bg-[#FFFDF8] text-[#171717]">
      {/* SECTION 01 — ROOMS & SUITES HERO */}
      <section className="relative min-h-[78vh] sm:min-h-[84vh] w-full flex flex-col justify-end overflow-hidden bg-[#171717]">
        <img
          src={ROOMS_PAGE_HERO.image.src}
          alt={ROOMS_PAGE_HERO.image.alt}
          fetchPriority="high"
          className="rs-hero-img absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/38 to-black/45"
        />

        <div className="container-editorial relative z-10 pt-32 pb-20 sm:pb-24 lg:pb-28">
          <div className="max-w-3xl">
            <div className="rs-hero-eyebrow flex items-center gap-3.5 mb-5">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#FFFDF8]/90">
                {ROOMS_PAGE_HERO.eyebrow}
              </span>
            </div>

            <h1 className="type-hero text-white">
              <span className="line-mask">
                <span className="rs-hero-line line-inner">
                  {ROOMS_PAGE_HERO.headingLine1}
                </span>
              </span>
              <span className="line-mask mt-1">
                <span className="rs-hero-line line-inner italic text-[#FFFDF8]/95">
                  {ROOMS_PAGE_HERO.headingLine2}
                </span>
              </span>
            </h1>

            <p className="rs-hero-fade mt-6 max-w-xl type-body font-light text-[#FFFDF8]/88">
              {ROOMS_PAGE_HERO.description}
            </p>

            <div className="rs-hero-fade mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#room-collection"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#room-collection')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E]"
              >
                <span>{ROOMS_PAGE_HERO.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onBookGeneral}
                className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-xs px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-white/35 transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
              >
                <span>{ROOMS_PAGE_HERO.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — BOOKING BAR */}
      <BookingBar onCheckAvailability={onCheckAvailability} />

      {/* SECTION 03 — INTRODUCTION TO THE ACCOMMODATION COLLECTION */}
      <section className="rs-intro-section bg-white py-14 sm:py-20 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3.5">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  {ROOMS_PAGE_INTRO.eyebrow}
                </span>
              </div>

              <h2 className="type-section text-[#171717]">
                {ROOMS_PAGE_INTRO.headingLine1}{' '}
                <span className="italic text-[#8B1027]">
                  {ROOMS_PAGE_INTRO.headingLine2}
                </span>
              </h2>

              {ROOMS_PAGE_INTRO.paragraphs.map((p) => (
                <p key={p} className="type-body text-[#171717]/80">
                  {p}
                </p>
              ))}

              {/* Restrained Typographic Statistics */}
              <div className="rs-stats-grid grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#171717]/12 pt-7 mt-8">
                {ROOMS_PAGE_INTRO.stats.map((stat) => (
                  <div key={stat.label} className="rs-stat-item">
                    <p className="font-editorial text-3xl sm:text-4xl font-medium text-[#8B1027]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[#777777]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rs-intro-img overflow-hidden bg-[#F8F4EC]">
                <img
                  src={ROOMS_PAGE_INTRO.image.src}
                  alt={ROOMS_PAGE_INTRO.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — ROOM COLLECTION (5 DISTINCT EDITORIAL COMPOSITIONS) */}
      <section id="room-collection" className="bg-[#FFFDF8] py-14 sm:py-20 lg:py-24">
        <div className="container-editorial space-y-16 sm:space-y-24">
          {ROOMS_COLLECTION.map((room) => {
            if (room.layout === 'left-image') {
              return (
                <article
                  key={room.id}
                  className={`rs-room-block-${room.id} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center`}
                >
                  <div className="lg:col-span-7">
                    {renderRoomGallery(room, 'aspect-[16/10]')}
                  </div>
                  <div className="lg:col-span-5">{renderRoomDetails(room)}</div>
                </article>
              );
            }

            if (room.layout === 'right-image') {
              return (
                <article
                  key={room.id}
                  className={`rs-room-block-${room.id} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center`}
                >
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    {renderRoomDetails(room)}
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    {renderRoomGallery(room, 'aspect-[16/10]')}
                  </div>
                </article>
              );
            }

            if (room.layout === 'immersive') {
              return (
                <article
                  key={room.id}
                  className={`rs-room-block-${room.id} space-y-8`}
                >
                  {renderRoomGallery(room, 'aspect-[16/9] lg:aspect-[21/9]')}
                  <div className="max-w-4xl">{renderRoomDetails(room)}</div>
                </article>
              );
            }

            if (room.layout === 'spacious') {
              return (
                <article
                  key={room.id}
                  className={`rs-room-block-${room.id} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start`}
                >
                  <div className="lg:col-span-7">
                    {renderRoomGallery(room, 'aspect-[4/3]')}
                  </div>
                  <div className="lg:col-span-5 lg:pt-6">
                    {renderRoomDetails(room)}
                  </div>
                </article>
              );
            }

            // Presidential Suite — Exclusive Dark Showcase
            return (
              <article
                key={room.id}
                className={`rs-room-block-${room.id} bg-[#171717] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center`}
              >
                <div className="lg:col-span-7">
                  {renderRoomGallery(room, 'aspect-[16/10]')}
                </div>
                <div className="lg:col-span-5">
                  {renderRoomDetails(room, true)}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 05 — IN-ROOM AMENITIES */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial">
          <div className="max-w-2xl pb-8 border-b border-[#171717]/10">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#8B1027]">
                INCLUDED IN EVERY STAY
              </span>
            </div>
            <h2 className="type-section text-[#171717]">
              In-Room Amenities &amp;{' '}
              <span className="italic text-[#8B1027]">Hotel Services</span>
            </h2>
          </div>

          <div className="rs-amenities-grid mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-[#171717]/10">
            {IN_ROOM_AMENITIES.map((amenity, idx) => (
              <div
                key={amenity}
                className="rs-amenity-item border-r border-b border-[#171717]/10 p-5 sm:p-6 transition-colors hover:bg-[#FFFDF8]"
              >
                <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#8B1027]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 font-editorial text-lg sm:text-xl font-medium text-[#171717]">
                  {amenity}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — STAY POLICIES & INFORMATION */}
      <section className="bg-[#F8F4EC] py-14 sm:py-20">
        <div className="container-editorial">
          <div className="max-w-2xl pb-8 border-b border-[#171717]/10">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#8B1027]">GOOD TO KNOW</span>
            </div>
            <h2 className="type-section text-[#171717]">
              Stay Policies &amp;{' '}
              <span className="italic text-[#8B1027]">Information</span>
            </h2>
          </div>

          <div className="rs-policies-grid mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {STAY_POLICIES.map((policy) => (
              <div
                key={policy.id}
                className="rs-policy-card bg-white border border-[#171717]/10 p-6 sm:p-8"
              >
                <h3 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  {policy.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#171717]/80">
                  {policy.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5 mb-3">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  HAVE QUESTIONS?
                </span>
              </div>
              <h2 className="type-section text-[#171717]">
                Frequently Asked{' '}
                <span className="italic text-[#8B1027]">Questions</span>
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#171717]/12 border-y border-[#171717]/12">
              {ROOMS_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId(isOpen ? null : faq.id)
                      }
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-editorial text-xl sm:text-2xl font-medium text-[#171717]">
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[#8B1027]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-sm leading-relaxed text-[#777777]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — FINAL BOOKING CTA */}
      <section className="relative overflow-hidden bg-[#171717] py-20 sm:py-28">
        <img
          src={ROOMS_FINAL_CTA.image.src}
          alt={ROOMS_FINAL_CTA.image.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/92 via-[#171717]/75 to-[#8B1027]/45"
        />

        <div className="container-editorial relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#D9A51B]">
                {ROOMS_FINAL_CTA.eyebrow}
              </span>
            </div>

            <h2 className="type-hero text-white">
              {ROOMS_FINAL_CTA.headingLine1}{' '}
              <span className="italic font-normal text-[#FFFDF8]/95">
                {ROOMS_FINAL_CTA.headingLine2}
              </span>
            </h2>

            <p className="mt-5 max-w-xl type-body font-light text-[#FFFDF8]/86">
              {ROOMS_FINAL_CTA.description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onBookGeneral}
                className="group inline-flex items-center justify-center gap-3 bg-[#8B1027] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E] cursor-pointer"
              >
                <span>{ROOMS_FINAL_CTA.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href={ROOMS_FINAL_CTA.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 bg-[#FFFDF8] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-[#D9A51B]"
              >
                <Phone className="h-4 w-4 text-[#8B1027]" aria-hidden="true" />
                <span>{ROOMS_FINAL_CTA.phoneLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImages && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxImages(null)}
            aria-label="Close room gallery"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-3 text-white/85 hover:text-white cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          {lightboxImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (prev) =>
                      (prev - 1 + lightboxImages.length) %
                      lightboxImages.length
                  )
                }
                aria-label="Previous room photo"
                className="absolute left-3 sm:left-6 z-20 p-3 text-white/80 hover:text-white bg-black/45 cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) => (prev + 1) % lightboxImages.length)
                }
                aria-label="Next room photo"
                className="absolute right-3 sm:right-6 z-20 p-3 text-white/80 hover:text-white bg-black/45 cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <img
            src={lightboxImages[lightboxIdx]?.src}
            alt={lightboxImages[lightboxIdx]?.alt}
            className="max-h-[80vh] w-auto max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
