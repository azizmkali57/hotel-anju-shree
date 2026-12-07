import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { HOTEL_IMAGES } from '../../config/images';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

export function IntroSection() {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Desktop: Full clip-path image mask + subtle parallax scrub + staggered line reveal
      mm.add(MOTION_MEDIA.desktop, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        tl.from('.intro-img-mask', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.25,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
        })
          .from(
            '.intro-img-inner',
            {
              scale: 1.12,
              duration: 1.45,
              ease: MOTION_EASE.editorial,
              immediateRender: false,
              clearProps: 'transform',
            },
            0
          )
          .from(
            '.intro-eyebrow',
            {
              y: 16,
              opacity: 0,
              duration: 0.7,
              ease: MOTION_EASE.editorial,
              immediateRender: false,
              clearProps: 'transform,opacity',
            },
            0.2
          )
          .from(
            '.intro-line-inner',
            {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.12,
              ease: MOTION_EASE.reveal,
              immediateRender: false,
              clearProps: 'transform',
            },
            0.3
          )
          .from(
            '.intro-stagger',
            {
              y: 20,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: MOTION_EASE.smooth,
              immediateRender: false,
              clearProps: 'transform,opacity',
            },
            0.55
          );

        // Subtle controlled image drift on scroll
        gsap.fromTo(
          '.intro-img-parallax',
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: '.intro-img-mask',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );
      });

      // Tablet & Mobile: Clean simplified reveals without scrub
      mm.add(`${MOTION_MEDIA.tablet}, ${MOTION_MEDIA.mobile}`, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        tl.from('.intro-img-mask', {
          opacity: 0,
          y: 20,
          duration: 0.85,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
        })
          .from(
            '.intro-line-inner',
            {
              yPercent: 105,
              duration: 0.8,
              stagger: 0.1,
              ease: MOTION_EASE.reveal,
              immediateRender: false,
              clearProps: 'transform',
            },
            0.15
          )
          .from(
            '.intro-stagger',
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: MOTION_EASE.smooth,
              immediateRender: false,
              clearProps: 'transform,opacity',
            },
            0.3
          );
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
      id="about"
      className="relative bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Asymmetric Left Image Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="intro-img-mask overflow-hidden bg-[#F8F4EC]">
              <div className="intro-img-parallax">
                <img
                  src={HOTEL_IMAGES.intro.src}
                  alt={HOTEL_IMAGES.intro.alt}
                  loading="lazy"
                  decoding="async"
                  className="intro-img-inner aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Editorial architectural caption bar */}
            <div className="intro-stagger mt-4 flex items-center justify-between border-t border-[#171717]/10 pt-3.5 text-[11px] uppercase tracking-[0.22em] text-[#777777]">
              <span>01 · The Philosophy</span>
              <span className="text-[#8B1027] font-medium">Warmth &amp; Poise</span>
            </div>
          </div>

          {/* Right Editorial Narrative Column (5 cols) */}
          <div className="lg:col-span-5">
            <h2 className="type-section text-[#171717]">
              <span className="line-mask">
                <span className="intro-line-inner line-inner">A Stay That Feels</span>
              </span>
              <span className="line-mask mt-1">
                <span className="intro-line-inner line-inner italic text-[#8B1027]">
                  Like Home
                </span>
              </span>
            </h2>

            <p className="intro-stagger mt-7 type-body text-[#171717]/82">
              At Hotel Anju Shree, hospitality is measured not by grandeur alone,
              but by the quiet ease of feeling genuinely welcomed. Thoughtfully
              appointed rooms, sunlit gathering spaces, and unhurried personal
              attention come together to create stays guests remember fondly.
            </p>

            <p className="intro-stagger mt-4 type-body text-[#777777]">
              Whether visiting with family, hosting an intimate milestone, or
              travelling on business, every detail is shaped around comfort,
              trust, and gracious Indian hospitality.
            </p>

            {/* Expandable Story Note */}
            {expanded && (
              <div className="mt-6 border-l-2 border-[#D9A51B] bg-[#FFFDF8] p-5 text-sm leading-relaxed text-[#171717]/85">
                <p className="font-editorial text-xl font-medium text-[#8B1027] mb-1.5">
                  Our Hospitality Ethos
                </p>
                <p>
                  Guided by timeless Indian warmth—<em>Atithi Devo Bhava</em>—our
                  team focuses on calm rooms, wholesome dining, spotless care, and
                  responsive assistance from check-in to farewell.
                </p>
              </div>
            )}

            {/* Editorial Text Pillars */}
            <div className="intro-stagger mt-9 grid grid-cols-2 gap-8 border-y border-[#171717]/10 py-6">
              <div>
                <p className="font-editorial text-2xl font-medium text-[#171717]">
                  Thoughtful Spaces
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#777777]">
                  Calm architecture crafted for unhurried rest.
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-medium text-[#171717]">
                  Gracious Service
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#777777]">
                  Attentive care tailored to families &amp; professionals.
                </p>
              </div>
            </div>

            <div className="intro-stagger mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#6E0B1E] cursor-pointer"
              >
                <span>{expanded ? 'Show Less' : 'Explore About Us'}</span>
                {expanded ? (
                  <ChevronUp className="h-4 w-4 text-[#D9A51B]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#D9A51B]" aria-hidden="true" />
                )}
              </button>

              <a
                href="#facilities"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#facilities')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] hover:text-[#8B1027] transition-colors py-2 relative after:content-[''] after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:bg-[#8B1027] after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                <span>View Facilities</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
