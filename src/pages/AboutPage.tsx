import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  ABOUT_ARCHITECTURE,
  ABOUT_EXPERIENCE,
  ABOUT_FINAL_CTA,
  ABOUT_HERO,
  ABOUT_HOSPITALITY,
  ABOUT_INTRO,
  ABOUT_PHILOSOPHY,
  ABOUT_VISUAL_MOMENT,
} from '../data/aboutPageData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../motion/gsapSetup';

interface AboutPageProps {
  onExploreRooms: () => void;
  onBookStay: () => void;
}

export function AboutPage({ onExploreRooms, onBookStay }: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        // 01. Hero entrance
        const heroTl = gsap.timeline({ defaults: { ease: MOTION_EASE.reveal } });
        heroTl
          .from('.ab-hero-img', {
            scale: 1.08,
            duration: 1.9,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform',
          })
          .from(
            '.ab-hero-eyebrow',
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
            '.ab-hero-line',
            {
              yPercent: 105,
              duration: 1.0,
              stagger: 0.14,
              clearProps: 'transform',
            },
            0.25
          )
          .from(
            '.ab-hero-fade',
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

        // 02. Brand Introduction — asymmetric image & text
        gsap.from('.ab-intro-primary', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.2,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.ab-intro-sec',
            start: 'top 78%',
            once: true,
          },
        });
        gsap.from('.ab-intro-secondary', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          delay: 0.2,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.ab-intro-sec',
            start: 'top 75%',
            once: true,
          },
        });

        // 03. Philosophy — line-by-line typography reveal
        gsap.from('.ab-phil-line', {
          yPercent: 105,
          duration: 0.95,
          stagger: 0.14,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.ab-phil-sec',
            start: 'top 78%',
            once: true,
          },
        });

        // 04. Art of Hospitality — independent directional reveals
        gsap.from('.ab-hosp-lead', {
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 1.15,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.ab-hosp-sec',
            start: 'top 78%',
            once: true,
          },
        });
        gsap.from('.ab-hosp-detail', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.ab-hosp-sec',
            start: 'top 72%',
            once: true,
          },
        });

        // 05. Architecture — clip-path & subtle desktop parallax
        gsap.from('.ab-arch-main', {
          clipPath: 'inset(0% 0% 0% 100%)',
          duration: 1.2,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.ab-arch-sec',
            start: 'top 78%',
            once: true,
          },
        });

        // 06. Experience themes — staggered editorial typography
        gsap.from('.ab-exp-item', {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.ab-exp-grid',
            start: 'top 82%',
            once: true,
          },
        });

        // 07. Visual Moment — desktop subtle parallax zoom
        mm.add(MOTION_MEDIA.desktop, () => {
          gsap.fromTo(
            '.ab-moment-img',
            { scale: 1.0, yPercent: -4 },
            {
              scale: 1.08,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: '.ab-moment-sec',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
              },
            }
          );
        });
      });
    }, pageRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="bg-[#FFFDF8] text-[#171717]">
      {/* SECTION 01 — CINEMATIC ABOUT HERO */}
      <section className="relative min-h-[84vh] w-full flex flex-col justify-end overflow-hidden bg-[#171717]">
        <img
          src={ABOUT_HERO.image.src}
          alt={ABOUT_HERO.image.alt}
          fetchPriority="high"
          className="ab-hero-img absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/38 to-black/45"
        />

        <div className="container-editorial relative z-10 pt-32 pb-20 sm:pb-24 lg:pb-28 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-3xl">
            <div className="ab-hero-eyebrow flex items-center gap-3.5 mb-5">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#FFFDF8]/90">
                {ABOUT_HERO.eyebrow}
              </span>
            </div>

            <h1 className="type-hero text-white">
              <span className="line-mask">
                <span className="ab-hero-line line-inner">
                  {ABOUT_HERO.headingLine1}
                </span>
              </span>
              <span className="line-mask mt-1">
                <span className="ab-hero-line line-inner italic text-[#FFFDF8]/95">
                  {ABOUT_HERO.headingLine2}
                </span>
              </span>
            </h1>

            <p className="ab-hero-fade mt-6 max-w-xl type-body font-light text-[#FFFDF8]/88">
              {ABOUT_HERO.description}
            </p>

            <div className="ab-hero-fade mt-8">
              <a
                href="#brand-story"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#brand-story')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E]"
              >
                <span>{ABOUT_HERO.ctaLabel}</span>
                <ArrowDown
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — THE BRAND INTRODUCTION (ASYMMETRIC OVERLAP) */}
      <section id="brand-story" className="ab-intro-sec bg-white py-16 sm:py-24 lg:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3.5">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  {ABOUT_INTRO.label}
                </span>
              </div>

              <h2 className="type-section text-[#171717]">
                {ABOUT_INTRO.headingLine1}{' '}
                <span className="block italic text-[#8B1027]">
                  {ABOUT_INTRO.headingLine2}
                </span>
              </h2>

              <p className="type-body text-[#171717]/80">
                {ABOUT_INTRO.body}
              </p>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="ab-intro-primary overflow-hidden bg-[#F8F4EC]">
                <img
                  src={ABOUT_INTRO.primaryImage.src}
                  alt={ABOUT_INTRO.primaryImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="ab-intro-secondary mt-6 sm:mt-0 sm:absolute sm:-bottom-10 sm:-left-10 sm:w-64 lg:w-72 border-4 border-white bg-[#F8F4EC] shadow-lg overflow-hidden">
                <img
                  src={ABOUT_INTRO.secondaryImage.src}
                  alt={ABOUT_INTRO.secondaryImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — THE PHILOSOPHY (TYPOGRAPHY-LED) */}
      <section className="ab-phil-sec bg-[#FFFDF8] py-20 sm:py-28 lg:py-32 border-y border-[#171717]/8">
        <div className="container-editorial max-w-5xl">
          <div className="flex items-center gap-3.5 mb-8">
            <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
            <span className="type-eyebrow text-[#8B1027]">
              {ABOUT_PHILOSOPHY.label}
            </span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[4rem] font-normal leading-[1.1] text-[#171717]">
            <span className="line-mask">
              <span className="ab-phil-line line-inner">
                {ABOUT_PHILOSOPHY.statementLine1}
              </span>
            </span>
            <span className="line-mask mt-2">
              <span className="ab-phil-line line-inner italic text-[#8B1027]">
                {ABOUT_PHILOSOPHY.statementLine2}
              </span>
            </span>
            <span className="line-mask mt-2">
              <span className="ab-phil-line line-inner">
                {ABOUT_PHILOSOPHY.statementLine3}
              </span>
            </span>
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="h-[1px] w-16 bg-[#D9A51B] mb-4" />
              <p className="text-sm leading-relaxed text-[#777777]">
                {ABOUT_PHILOSOPHY.supportingNote}
              </p>
            </div>
            <div className="md:col-span-7 overflow-hidden bg-[#F8F4EC]">
              <img
                src={ABOUT_PHILOSOPHY.accentImage.src}
                alt={ABOUT_PHILOSOPHY.accentImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — THE ART OF HOSPITALITY (MAGAZINE COMPOSITION) */}
      <section className="ab-hosp-sec bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="ab-hosp-lead overflow-hidden bg-[#F8F4EC]">
                <img
                  src={ABOUT_HOSPITALITY.leadImage.src}
                  alt={ABOUT_HOSPITALITY.leadImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3.5">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  {ABOUT_HOSPITALITY.label}
                </span>
              </div>

              <h2 className="type-section text-[#171717]">
                {ABOUT_HOSPITALITY.heading}
              </h2>

              <p className="type-body text-[#171717]/80">
                {ABOUT_HOSPITALITY.body}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {ABOUT_HOSPITALITY.detailImages.map((img) => (
                  <div
                    key={img.id}
                    className="ab-hosp-detail overflow-hidden bg-[#F8F4EC]"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — ARCHITECTURE AND AMBIENCE */}
      <section className="ab-arch-sec bg-[#F8F4EC] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#171717]/10">
            <div>
              <div className="flex items-center gap-3.5 mb-3">
                <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
                <span className="type-eyebrow text-[#8B1027]">
                  {ABOUT_ARCHITECTURE.label}
                </span>
              </div>
              <h2 className="type-section text-[#171717]">
                {ABOUT_ARCHITECTURE.heading}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#777777]">
              {ABOUT_ARCHITECTURE.caption}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 ab-arch-main overflow-hidden bg-white">
              <img
                src={ABOUT_ARCHITECTURE.landscapeImage.src}
                alt={ABOUT_ARCHITECTURE.landscapeImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-4 overflow-hidden bg-white">
              <img
                src={ABOUT_ARCHITECTURE.detailImage.src}
                alt={ABOUT_ARCHITECTURE.detailImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — THE ANJU SHREE EXPERIENCE (4 TYPOGRAPHIC THEMES) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="inline-block h-[1px] w-8 bg-[#D9A51B]" />
              <span className="type-eyebrow text-[#8B1027]">
                {ABOUT_EXPERIENCE.label}
              </span>
            </div>
            <h2 className="type-section text-[#171717]">
              {ABOUT_EXPERIENCE.headingLine1}{' '}
              <span className="italic text-[#8B1027]">
                {ABOUT_EXPERIENCE.headingLine2}
              </span>
            </h2>
          </div>

          <div className="ab-exp-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#171717]/12 pt-10">
            {ABOUT_EXPERIENCE.themes.map((theme, i) => (
              <div
                key={theme.number}
                className={`ab-exp-item group space-y-3 ${
                  i % 2 === 1 ? 'lg:mt-8' : ''
                }`}
              >
                <span className="block text-xs font-semibold tracking-[0.22em] text-[#8B1027]">
                  {theme.number}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717] transition-colors group-hover:text-[#8B1027]">
                  {theme.title}
                </h3>
                <div className="h-[1px] w-10 bg-[#D9A51B] transition-all duration-300 group-hover:w-16" />
                <p className="text-sm leading-relaxed text-[#777777]">
                  {theme.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — A VISUAL MOMENT */}
      <section className="ab-moment-sec relative overflow-hidden bg-[#171717] py-28 sm:py-36 lg:py-44">
        <img
          src={ABOUT_VISUAL_MOMENT.image.src}
          alt={ABOUT_VISUAL_MOMENT.image.alt}
          loading="lazy"
          decoding="async"
          className="ab-moment-img absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/65"
        />
        <div className="container-editorial relative z-10 text-center max-w-4xl">
          <h2 className="type-hero text-white italic font-normal">
            {ABOUT_VISUAL_MOMENT.headline}
          </h2>
        </div>
      </section>

      {/* SECTION 08 — FINAL BRAND STATEMENT */}
      <section className="relative overflow-hidden bg-[#171717] border-t border-white/10 py-20 sm:py-28">
        <img
          src={ABOUT_FINAL_CTA.image.src}
          alt={ABOUT_FINAL_CTA.image.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/92 via-[#171717]/75 to-[#8B1027]/45"
        />

        <div className="container-editorial relative z-10">
          <div className="max-w-3xl">
            <h2 className="type-hero text-white">
              {ABOUT_FINAL_CTA.headingLine1}{' '}
              <span className="block italic font-normal text-[#FFFDF8]/95">
                {ABOUT_FINAL_CTA.headingLine2}
              </span>
            </h2>

            <p className="mt-5 max-w-xl type-body font-light text-[#FFFDF8]/85">
              {ABOUT_FINAL_CTA.description}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={onExploreRooms}
                className="group inline-flex items-center justify-center gap-3 bg-[#FFFDF8] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-[#D9A51B] cursor-pointer"
              >
                <span>{ABOUT_FINAL_CTA.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#8B1027] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onBookStay}
                className="inline-flex items-center justify-center gap-2.5 bg-[#8B1027] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E] cursor-pointer"
              >
                <span>{ABOUT_FINAL_CTA.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
