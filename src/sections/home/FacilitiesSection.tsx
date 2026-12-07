import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FACILITY_CATEGORIES } from '../../data/hotelData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

interface FacilitiesSectionProps {
  onEnquireFacility: (facilityTitle: string) => void;
}

export function FacilitiesSection({ onEnquireFacility }: FacilitiesSectionProps) {
  const [activeId, setActiveId] = useState(FACILITY_CATEGORIES[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const activeFacility =
    FACILITY_CATEGORIES.find((f) => f.id === activeId) ?? FACILITY_CATEGORIES[0];

  const sectionRef = useRef<HTMLElement>(null);
  const featurePanelRef = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);

  // Initial scroll-triggered reveal of heading, index list & desktop stage
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        gsap.from('.fac-header-line', {
          yPercent: 105,
          duration: 0.9,
          stagger: 0.12,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.fac-header',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.fac-row', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.fac-list',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.fac-stage-initial', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.15,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.fac-stage-initial',
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  // Smooth cross-transition when switching selected facility on desktop
  useEffect(() => {
    if (!hasInteracted.current) return;
    const panel = featurePanelRef.current;
    if (!panel) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.fac-swap-img', {
        scale: 1.05,
        opacity: 0.35,
        duration: 0.65,
        ease: MOTION_EASE.editorial,
        clearProps: 'transform,opacity',
      });
      gsap.from('.fac-swap-copy', {
        y: 12,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: MOTION_EASE.smooth,
        clearProps: 'transform,opacity',
      });
    }, panel);

    return () => ctx.revert();
  }, [activeId]);

  // Auto-rotate through facilities at a fixed 5.5s interval (paused on hover/focus)
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(() => {
      hasInteracted.current = true;
      setActiveId((prevId) => {
        const currentIdx = FACILITY_CATEGORIES.findIndex((f) => f.id === prevId);
        const nextIdx = (currentIdx + 1) % FACILITY_CATEGORIES.length;
        return FACILITY_CATEGORIES[nextIdx].id;
      });
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleSelectFacility = (id: string) => {
    hasInteracted.current = true;
    setActiveId(id);
  };

  return (
    <section
      ref={sectionRef}
      id="facilities"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="container-editorial">
        {/* Editorial Heading */}
        <div className="fac-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171717]/10">
          <div className="max-w-2xl">
            <h2 className="type-section text-[#171717]">
              <span className="line-mask">
                <span className="fac-header-line line-inner">
                  Hospitality Extending
                </span>
              </span>
              <span className="line-mask mt-1">
                <span className="fac-header-line line-inner italic text-[#8B1027]">
                  Beyond Your Room
                </span>
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#777777]">
            From wholesome dining and celebration halls to quiet conference
            suites and everyday guest conveniences, every space supports a
            seamless stay.
          </p>
        </div>

        {/* Desktop Interactive Editorial Split */}
        <div className="mt-10 lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Interactive Numbered Index */}
          <div className="fac-list lg:col-span-5 divide-y divide-[#171717]/10 border-b border-[#171717]/10 lg:border-b-0">
            {FACILITY_CATEGORIES.map((facility) => {
              const isActive = facility.id === activeFacility.id;
              return (
                <div key={facility.id} className="fac-row py-6 sm:py-7">
                  <button
                    type="button"
                    onClick={() => handleSelectFacility(facility.id)}
                    aria-expanded={isActive}
                    className="w-full text-left group cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`text-xs font-semibold tracking-[0.2em] transition-colors duration-300 ${
                            isActive ? 'text-[#8B1027]' : 'text-[#777777]'
                          }`}
                        >
                          {facility.number}
                        </span>
                        <h3
                          className={`font-editorial text-2xl sm:text-[1.85rem] font-medium transition-colors duration-300 ${
                            isActive
                              ? 'text-[#8B1027]'
                              : 'text-[#171717] group-hover:text-[#8B1027]'
                          }`}
                        >
                          {facility.category}
                        </h3>
                      </div>

                      <span
                        className={`h-[1px] transition-all duration-400 ${
                          isActive
                            ? 'w-10 bg-[#D9A51B]'
                            : 'w-4 bg-[#171717]/20 group-hover:w-7 group-hover:bg-[#D9A51B]'
                        }`}
                      />
                    </div>

                    <p className="mt-2 pl-8 text-xs sm:text-sm text-[#777777]">
                      {facility.subtitle}
                    </p>
                  </button>

                  {/* Mobile / Tablet Inline Visual Reveal */}
                  {isActive && (
                    <div className="mt-6 pl-0 sm:pl-8 lg:hidden space-y-4">
                      {facility.image && (
                        <div className="overflow-hidden bg-[#F8F4EC]">
                          <img
                            src={facility.image.src}
                            alt={facility.image.alt}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                      )}
                      <p className="font-editorial text-2xl font-medium text-[#171717]">
                        {facility.title}
                      </p>
                      <p className="text-sm leading-relaxed text-[#171717]/80">
                        {facility.description}
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#171717]/75">
                        {facility.details.map((d) => (
                          <li key={d} className="flex items-center gap-2">
                            <span className="h-1 w-1 bg-[#D9A51B]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => onEnquireFacility(facility.category)}
                        className="group inline-flex items-center gap-2 bg-[#8B1027] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white cursor-pointer"
                      >
                        <span>Enquire About {facility.category}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Large Feature Photography & Narrative */}
          <div ref={featurePanelRef} className="hidden lg:block lg:col-span-7">
            {activeFacility.image && (
              <div className="fac-stage-initial overflow-hidden bg-[#F8F4EC]">
                <img
                  key={activeFacility.image.src}
                  src={activeFacility.image.src}
                  alt={activeFacility.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="fac-swap-img aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
            )}

            <div className="mt-8 grid grid-cols-12 gap-8 items-start">
              <div className="col-span-7">
                <p className="fac-swap-copy type-eyebrow text-[#8B1027]">
                  {activeFacility.number} · {activeFacility.category}
                </p>
                <h4 className="fac-swap-copy mt-2.5 font-editorial text-3xl sm:text-4xl font-medium text-[#171717]">
                  {activeFacility.title}
                </h4>
                <p className="fac-swap-copy mt-3.5 type-body text-[#171717]/80">
                  {activeFacility.description}
                </p>
              </div>

              <div className="col-span-5 border-l border-[#171717]/12 pl-7 space-y-5">
                <ul className="fac-swap-copy space-y-3 text-xs sm:text-[13px] text-[#171717]/82">
                  {activeFacility.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D9A51B]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onEnquireFacility(activeFacility.category)}
                  className="fac-swap-copy group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B1027] hover:text-[#6E0B1E] transition-colors cursor-pointer pt-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:bg-[#8B1027] after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  <span>Request Details</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
