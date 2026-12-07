import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  CULINARY_MOMENT,
  DINING_ENQUIRY,
  DINING_FINAL_CTA,
  DINING_GALLERY,
  DINING_HERO,
  DINING_INTRO,
  RESHMIE_RESTAURANT,
  SAPPHIRE_LOUNGE,
} from '../data/diningPageData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../motion/gsapSetup';

interface DiningPageProps {
  onEnquireDining: (subject: string) => void;
  onExploreRooms: () => void;
  onContact: () => void;
}

export function DiningPage({
  onEnquireDining,
  onExploreRooms,
  onContact,
}: DiningPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        // 01. Hero entrance
        const heroTl = gsap.timeline({ defaults: { ease: MOTION_EASE.reveal } });
        heroTl
          .from('.dn-hero-img', {
            scale: 1.08,
            duration: 1.85,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform',
          })
          .from(
            '.dn-hero-eyebrow',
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
            '.dn-hero-line',
            {
              yPercent: 105,
              duration: 1.0,
              stagger: 0.13,
              clearProps: 'transform',
            },
            0.25
          )
          .from(
            '.dn-hero-fade',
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

        // 02. Intro asymmetric reveal
        gsap.from('.dn-intro-img', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.15,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.dn-intro-sec',
            start: 'top 78%',
            once: true,
          },
        });

        // 03. Reshmie Restaurant
        gsap.from('.dn-reshmie-lead', {
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 1.2,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.dn-reshmie-sec',
            start: 'top 78%',
            once: true,
          },
        });
        gsap.from('.dn-reshmie-copy', {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION_EASE.smooth,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.dn-reshmie-sec',
            start: 'top 76%',
            once: true,
          },
        });

        // 04. Culinary Moment
        gsap.from('.dn-moment-item', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.dn-moment-sec',
            start: 'top 80%',
            once: true,
          },
        });

        // 05. Sapphire Lounge
        gsap.from('.dn-lounge-img', {
          clipPath: 'inset(0% 0% 0% 100%)',
          duration: 1.2,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.dn-lounge-sec',
            start: 'top 78%',
            once: true,
          },
        });
        gsap.from('.dn-lounge-copy', {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION_EASE.smooth,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.dn-lounge-sec',
            start: 'top 76%',
            once: true,
          },
        });

        // 06. Gallery stagger
        gsap.from('.dn-gal-item', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.dn-gal-grid',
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

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + DINING_GALLERY.length) % DINING_GALLERY.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % DINING_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx]);

  return (
    <div ref={pageRef} className="bg-[#FFFDF8] text-[#171717]">
      {/* SECTION 01 — CINEMATIC DINING HERO */}
      <section className="relative min-h-[82vh] w-full flex flex-col justify-end overflow-hidden bg-[#171717]">
        <img
          src={DINING_HERO.image.src}
          alt={DINING_HERO.image.alt}
          fetchPriority="high"
          className="dn-hero-img absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/48"
        />

        <div className="container-editorial relative z-10 pt-32 pb-20 sm:pb-24 lg:pb-28">
          <div className="max-w-3xl">
            <div className="dn-hero-eyebrow flex items-center gap-3.5 mb-5">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#FFFDF8]/90">
                {DINING_HERO.eyebrow}
              </span>
            </div>

            <h1 className="type-hero text-white">
              <span className="line-mask">
                <span className="dn-hero-line line-inner">
                  {DINING_HERO.headingLine1}
                </span>
              </span>
              <span className="line-mask mt-1">
                <span className="dn-hero-line line-inner italic text-[#FFFDF8]/95">
                  {DINING_HERO.headingLine2}
                </span>
              </span>
            </h1>

            <p className="dn-hero-fade mt-6 max-w-xl type-body font-light text-[#FFFDF8]/88">
              {DINING_HERO.description}
            </p>

            <div className="dn-hero-fade mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#reshmie-restaurant"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#reshmie-restaurant')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E]"
              >
                <span>{DINING_HERO.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => onEnquireDining('Table Reservation Enquiry')}
                className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-xs px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-white/35 transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
              >
                <span>{DINING_HERO.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — INTRODUCING THE CULINARY EXPERIENCE */}
      <section className="dn-intro-sec bg-[#FFFDF8] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3.5">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  {DINING_INTRO.label}
                </span>
              </div>

              <h2 className="type-section text-[#171717]">
                {DINING_INTRO.headingLine1}{' '}
                <span className="italic text-[#8B1027]">
                  {DINING_INTRO.headingLine2}
                </span>
              </h2>

              <p className="type-body text-[#171717]/80">
                {DINING_INTRO.body}
              </p>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="dn-intro-img overflow-hidden bg-[#F8F4EC]">
                <img
                  src={DINING_INTRO.primaryImage.src}
                  alt={DINING_INTRO.primaryImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — RESHMIE RESTAURANT */}
      <section
        id="reshmie-restaurant"
        className="dn-reshmie-sec bg-white py-16 sm:py-24"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="dn-reshmie-lead overflow-hidden bg-[#F8F4EC]">
                <img
                  src={RESHMIE_RESTAURANT.leadImage.src}
                  alt={RESHMIE_RESTAURANT.leadImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#777777]">
                {RESHMIE_RESTAURANT.caption}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="dn-reshmie-copy flex items-center gap-3.5">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  {RESHMIE_RESTAURANT.categoryLabel}
                </span>
              </div>

              <h2 className="dn-reshmie-copy type-section text-[#171717]">
                {RESHMIE_RESTAURANT.title}
              </h2>

              <p className="dn-reshmie-copy type-body text-[#171717]/80">
                {RESHMIE_RESTAURANT.description}
              </p>

              <div className="dn-reshmie-copy flex flex-wrap items-center gap-6 border-y border-[#171717]/10 py-5">
                {RESHMIE_RESTAURANT.cuisines.map((c, idx) => (
                  <div key={c} className="flex items-center gap-3">
                    {idx > 0 && (
                      <span className="h-3 w-[1px] bg-[#D9A51B]/60" />
                    )}
                    <span className="font-editorial text-xl sm:text-2xl italic text-[#8B1027]">
                      {c}
                    </span>
                  </div>
                ))}
              </div>

              <div className="dn-reshmie-copy">
                <button
                  type="button"
                  onClick={() => onEnquireDining('Reshmie Restaurant Enquiry')}
                  className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
                >
                  <span>{RESHMIE_RESTAURANT.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — CULINARY MOMENT */}
      <section className="dn-moment-sec bg-[#F8F4EC] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 dn-moment-item overflow-hidden bg-white">
              <img
                src={CULINARY_MOMENT.landscapeImage.src}
                alt={CULINARY_MOMENT.landscapeImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-4 dn-moment-item space-y-5">
              <div className="overflow-hidden bg-white">
                <img
                  src={CULINARY_MOMENT.portraitImage.src}
                  alt={CULINARY_MOMENT.portraitImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <p className="type-eyebrow text-[#8B1027]">
                {CULINARY_MOMENT.label}
              </p>
              <p className="text-sm leading-relaxed text-[#777777]">
                {CULINARY_MOMENT.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — THE SAPPHIRE LOUNGE */}
      <section className="dn-lounge-sec bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <div className="dn-lounge-copy flex items-center gap-3.5">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  {SAPPHIRE_LOUNGE.categoryLabel}
                </span>
              </div>

              <h2 className="dn-lounge-copy type-section text-[#171717]">
                {SAPPHIRE_LOUNGE.title}
              </h2>

              <p className="dn-lounge-copy type-body text-[#171717]/80">
                {SAPPHIRE_LOUNGE.description}
              </p>

              <ul className="dn-lounge-copy grid grid-cols-1 sm:grid-cols-2 gap-3 border-y border-[#171717]/10 py-5 text-sm text-[#171717]/85">
                {SAPPHIRE_LOUNGE.elements.map((el) => (
                  <li key={el} className="flex items-center gap-2.5">
                    <span className="h-[1px] w-3 bg-[#D9A51B]" />
                    <span className="font-editorial text-lg">{el}</span>
                  </li>
                ))}
              </ul>

              <div className="dn-lounge-copy">
                <button
                  type="button"
                  onClick={() => onEnquireDining('The Sapphire Lounge Enquiry')}
                  className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
                >
                  <span>{SAPPHIRE_LOUNGE.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 dn-lounge-img overflow-hidden bg-[#F8F4EC]">
              <img
                src={SAPPHIRE_LOUNGE.image.src}
                alt={SAPPHIRE_LOUNGE.image.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — VISUAL CULINARY GALLERY */}
      <section className="bg-[#FFFDF8] py-16 sm:py-24 border-t border-[#171717]/8">
        <div className="container-editorial">
          <h2 className="type-section text-[#171717] mb-10">
            Culinary <span className="italic text-[#8B1027]">Atmosphere</span>
          </h2>

          <div className="dn-gal-grid grid grid-cols-1 md:grid-cols-12 gap-6">
            {DINING_GALLERY.map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 3
                  ? 'md:col-span-7 aspect-[16/10]'
                  : 'md:col-span-5 aspect-[4/3]';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`dn-gal-item group relative overflow-hidden bg-[#171717] text-left cursor-pointer ${spanClass}`}
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between text-white lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9A51B]">
                        {item.category}
                      </span>
                      <span className="font-editorial text-xl">{item.title}</span>
                    </div>
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — DINING ENQUIRY */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#171717]/8">
        <div className="container-editorial max-w-4xl text-center">
          <h2 className="type-section text-[#171717]">
            {DINING_ENQUIRY.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl type-body text-[#777777]">
            {DINING_ENQUIRY.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onEnquireDining('Dining & Lounge Enquiry')}
              className="bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer"
            >
              {DINING_ENQUIRY.primaryCta}
            </button>
            <button
              type="button"
              onClick={onContact}
              className="border border-[#171717]/20 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] hover:border-[#8B1027] hover:text-[#8B1027] transition-colors cursor-pointer"
            >
              {DINING_ENQUIRY.secondaryCta}
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 08 — FINAL CINEMATIC CTA */}
      <section className="relative overflow-hidden bg-[#171717] py-20 sm:py-28">
        <img
          src={DINING_FINAL_CTA.image.src}
          alt={DINING_FINAL_CTA.image.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/90 via-[#171717]/70 to-[#8B1027]/45"
        />
        <div className="container-editorial relative z-10 max-w-3xl">
          <h2 className="type-hero text-white">
            {DINING_FINAL_CTA.headingLine1}{' '}
            <span className="block italic font-normal text-[#FFFDF8]/95">
              {DINING_FINAL_CTA.headingLine2}
            </span>
          </h2>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={onExploreRooms}
              className="group inline-flex items-center justify-center gap-3 bg-[#FFFDF8] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-[#D9A51B] cursor-pointer"
            >
              <span>{DINING_FINAL_CTA.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 text-[#8B1027] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={onContact}
              className="inline-flex items-center justify-center gap-2.5 bg-[#8B1027] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E] cursor-pointer"
            >
              <span>{DINING_FINAL_CTA.secondaryCta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && DINING_GALLERY[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close dining gallery"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-3 text-white/85 hover:text-white cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx(
                (prev) =>
                  ((prev ?? 0) - 1 + DINING_GALLERY.length) %
                  DINING_GALLERY.length
              )
            }
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 p-3 text-white/80 hover:text-white bg-black/45 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx((prev) => ((prev ?? 0) + 1) % DINING_GALLERY.length)
            }
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 p-3 text-white/80 hover:text-white bg-black/45 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <img
            src={DINING_GALLERY[lightboxIdx].image.src}
            alt={DINING_GALLERY[lightboxIdx].image.alt}
            className="max-h-[80vh] w-auto max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
