import { useEffect, useRef } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { HOTEL_IMAGES } from '../../config/images';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

interface FinalCtaSectionProps {
  onBookStay: () => void;
  onContactUs: () => void;
}

export function FinalCtaSection({
  onBookStay,
  onContactUs,
}: FinalCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.desktop, () => {
        gsap.fromTo(
          '.cta-bg-img',
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1.0,
            yPercent: 4,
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
            start: 'top 74%',
            once: true,
          },
        });

        tl.from('.cta-eyebrow', {
          y: 14,
          opacity: 0,
          duration: 0.7,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
        })
          .from(
            '.cta-line-inner',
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
            '.cta-stagger',
            {
              y: 18,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: MOTION_EASE.smooth,
              immediateRender: false,
              clearProps: 'transform,opacity',
            },
            0.4
          );
      });

      mm.add(`${MOTION_MEDIA.tablet}, ${MOTION_MEDIA.mobile}`, () => {
        gsap.from('.cta-mobile-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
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
        src={HOTEL_IMAGES.ctaStay.src}
        alt={HOTEL_IMAGES.ctaStay.alt}
        loading="lazy"
        decoding="async"
        className="cta-bg-img absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171717]/92 via-[#171717]/74 to-[#8B1027]/42"
      />

      <div className="container-editorial relative z-10">
        <div className="max-w-3xl">
          <h2 className="type-hero text-white">
            <span className="line-mask">
              <span className="cta-line-inner cta-mobile-reveal line-inner">
                Your Comfortable Stay
              </span>
            </span>
            <span className="line-mask mt-1">
              <span className="cta-line-inner cta-mobile-reveal line-inner italic text-[#FFFDF8]/95">
                Starts Here
              </span>
            </span>
          </h2>

          <p className="cta-stagger cta-mobile-reveal mt-6 max-w-xl type-body font-light text-[#FFFDF8]/86">
            Discover the hospitality of Hotel Anju Shree. Get in touch with us
            to plan your next stay, family gathering, or business visit.
          </p>

          <div className="cta-stagger cta-mobile-reveal mt-9 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onBookStay}
              className="group inline-flex items-center justify-center gap-3 bg-[#8B1027] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border border-[#D9A51B]/45 transition-all duration-300 hover:bg-[#6E0B1E] cursor-pointer"
            >
              <span>Book Your Stay</span>
              <ArrowRight
                className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onContactUs}
              className="inline-flex items-center justify-center gap-2.5 bg-[#FFFDF8] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717] transition-all duration-300 hover:bg-[#D9A51B] hover:text-[#171717] cursor-pointer"
            >
              <Mail className="h-4 w-4 text-[#8B1027]" aria-hidden="true" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
