import { useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Navigation, MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { HOTEL_IMAGES } from '../../config/images';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

interface LocationSectionProps {
  onOpenContactEnquiry: () => void;
}

export function LocationSection({ onOpenContactEnquiry }: LocationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.desktop, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        tl.from('.loc-line-inner', {
          yPercent: 105,
          duration: 0.9,
          stagger: 0.12,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'transform',
        })
          .from(
            '.loc-stagger',
            {
              y: 18,
              opacity: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: MOTION_EASE.smooth,
              immediateRender: false,
              clearProps: 'transform,opacity',
            },
            0.25
          )
          .from(
            '.loc-img-mask',
            {
              clipPath: 'inset(0% 0% 0% 100%)',
              duration: 1.2,
              ease: MOTION_EASE.reveal,
              immediateRender: false,
              clearProps: 'clipPath',
            },
            0.15
          )
          .from(
            '.loc-img-inner',
            {
              scale: 1.1,
              duration: 1.4,
              ease: MOTION_EASE.editorial,
              immediateRender: false,
              clearProps: 'transform',
            },
            0.15
          );
      });

      mm.add(`${MOTION_MEDIA.tablet}, ${MOTION_MEDIA.mobile}`, () => {
        gsap.from('.loc-mobile-reveal', {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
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

  return (
    <section
      ref={sectionRef}
      id="location"
      className="bg-[#FFFDF8] py-14 sm:py-16 lg:py-20 border-t border-[#171717]/8"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Contact & Location Column */}
          <div className="lg:col-span-5">
            <h2 className="type-section text-[#171717]">
              <span className="line-mask">
                <span className="loc-line-inner loc-mobile-reveal line-inner">
                  Visit{' '}
                  <span className="italic text-[#8B1027]">Hotel Anju Shree</span>
                </span>
              </span>
            </h2>

            <p className="loc-stagger loc-mobile-reveal mt-5 type-body text-[#171717]/78">
              Our reservations and guest relations desk welcomes stay enquiries,
              family celebration bookings, and corporate travel coordination.
            </p>

            <div className="loc-stagger loc-mobile-reveal mt-8 space-y-6 border-y border-[#171717]/10 py-7">
              {/* Address */}
              <div className="flex items-start gap-4">
                <MapPin
                  className="h-5 w-5 shrink-0 text-[#8B1027] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
                    Property Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#171717]">
                    {SITE_CONFIG.contact.addressLine1}
                  </p>
                  <p className="text-xs text-[#777777] mt-0.5">
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <Phone
                  className="h-5 w-5 shrink-0 text-[#8B1027] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
                    Reservations &amp; Front Desk
                  </p>
                  {SITE_CONFIG.contact.phoneHref ? (
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="mt-1 inline-block text-sm font-medium text-[#171717] hover:text-[#8B1027]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-[#171717]">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <Mail
                  className="h-5 w-5 shrink-0 text-[#8B1027] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
                    Official Email
                  </p>
                  <button
                    type="button"
                    onClick={onOpenContactEnquiry}
                    className="mt-1 text-left text-sm font-medium text-[#171717] hover:text-[#8B1027] transition-colors cursor-pointer"
                  >
                    {SITE_CONFIG.contact.emailDisplay}
                  </button>
                </div>
              </div>
            </div>

            <div className="loc-stagger loc-mobile-reveal mt-8 flex flex-wrap gap-3.5">
              <a
                href={SITE_CONFIG.contact.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E]"
              >
                <Navigation
                  className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Directions on Google Maps</span>
              </a>

              <button
                type="button"
                onClick={onOpenContactEnquiry}
                className="inline-flex items-center gap-2 border border-[#171717]/20 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:border-[#8B1027] hover:text-[#8B1027] cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#8B1027]" aria-hidden="true" />
                <span>Send Enquiry</span>
              </button>
            </div>
          </div>

          {/* Right Architectural Image + Google Maps Integration Frame */}
          <div className="lg:col-span-7 space-y-5">
            <div className="loc-img-mask loc-mobile-reveal overflow-hidden bg-[#F8F4EC]">
              <img
                src={HOTEL_IMAGES.gallery.heritage.src}
                alt={HOTEL_IMAGES.gallery.heritage.alt}
                loading="lazy"
                decoding="async"
                className="loc-img-inner aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>

            <div className="loc-stagger loc-mobile-reveal border-t border-[#171717]/12 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B1027]">
                  Directions &amp; Arrival
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#777777]">
                  Open Google Maps for turn-by-turn directions to Hotel Anju Shree.
                </p>
              </div>
              <a
                href={SITE_CONFIG.contact.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] underline decoration-[#D9A51B] underline-offset-4 hover:text-[#8B1027]"
              >
                Open Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
