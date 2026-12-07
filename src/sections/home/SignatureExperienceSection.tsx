import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { HOTEL_IMAGES } from '../../config/images';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

interface SignatureExperienceSectionProps {
  onPlanStay: () => void;
}

export function SignatureExperienceSection({
  onPlanStay,
}: SignatureExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Desktop: Controlled scrubbed parallax zoom + line-by-line mask reveal
      mm.add(MOTION_MEDIA.desktop, () => {
        gsap.fromTo(
          '.sig-bg-img',
          { scale: 1.0, yPercent: -5 },
          {
            scale: 1.09,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        });

        tl.from('.sig-eyebrow', {
          y: 14,
          opacity: 0,
          duration: 0.7,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
        })
          .from(
            '.sig-line-inner',
            {
              yPercent: 105,
              duration: 1.0,
              stagger: 0.12,
              ease: MOTION_EASE.reveal,
              immediateRender: false,
              clearProps: 'transform',
            },
            0.15
          )
          .from(
            '.sig-fade',
            {
              y: 18,
              opacity: 0,
              duration: 0.75,
              stagger: 0.12,
              ease: MOTION_EASE.smooth,
              immediateRender: false,
              clearProps: 'transform,opacity',
            },
            0.4
          );
      });

      mm.add(`${MOTION_MEDIA.tablet}, ${MOTION_MEDIA.mobile}`, () => {
        gsap.from('.sig-mobile-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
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

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#171717] py-20 sm:py-24 lg:py-28"
    >
      <img
        src={HOTEL_IMAGES.signature.src}
        alt={HOTEL_IMAGES.signature.alt}
        loading="lazy"
        decoding="async"
        className="sig-bg-img absolute inset-0 h-full w-full object-cover object-center opacity-75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/58 via-black/42 to-black/75"
      />

      <div className="container-editorial relative z-10 text-center max-w-4xl">
        <h2 className="type-hero text-white">
          <span className="line-mask">
            <span className="sig-line-inner sig-mobile-reveal line-inner">
              More Than Just a{' '}
              <span className="italic font-normal text-[#FFFDF8]/95">Stay</span>
            </span>
          </span>
        </h2>

        <p className="sig-fade sig-mobile-reveal mx-auto mt-7 max-w-2xl type-body font-light text-[#FFFDF8]/88">
          It is the quiet morning tea in warm sunlight, the unhurried dinner
          shared with loved ones, and the reassurance that every detail of your
          visit is thoughtfully looked after.
        </p>

        <div className="sig-fade sig-mobile-reveal mt-10 flex justify-center">
          <button
            type="button"
            onClick={onPlanStay}
            className="group inline-flex items-center gap-3 bg-[#FFFDF8] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717] transition-all duration-300 hover:bg-[#8B1027] hover:text-white cursor-pointer"
          >
            <span>Plan Your Visit</span>
            <ArrowRight
              className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
