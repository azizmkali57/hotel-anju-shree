import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import type { RoomCategory } from '../../data/hotelData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

interface FooterProps {
  onSelectRoom?: (room: RoomCategory) => void;
  onOpenLegal: (doc: 'privacy' | 'terms' | 'cancellation') => void;
  onOpenEnquiry: () => void;
  onNavigate?: (href: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({
  onOpenLegal,
  onOpenEnquiry,
  onNavigate,
}: FooterProps) {
  const currentYear = CURRENT_YEAR;
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        gsap.from('.footer-col', {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, footerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const handleScroll = (href: string) => {
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="bg-[#FFFDF8] border-t border-[#171717]/10 text-[#171717]"
    >
      <div className="container-editorial py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1 — Hotel Branding */}
          <div className="footer-col lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('#home');
              }}
              className="inline-block"
            >
              <img
                src={SITE_CONFIG.brand.logoSrc}
                alt={SITE_CONFIG.brand.logoAlt}
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#777777]">
              Where warm Indian hospitality, serene accommodation, wholesome
              dining, and attentive service come together to make every guest
              feel genuinely at home.
            </p>
            <div className="h-[1px] w-14 bg-[#D9A51B]" />
          </div>

          {/* Columns 2 & 3 — THE HOTEL & EXPERIENCES (side by side on small screens) */}
          <div className="grid grid-cols-2 gap-8 md:contents">
            {/* Column 2 — THE HOTEL */}
            <div className="footer-col lg:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027] mb-4">
                The Hotel
              </p>
              <ul className="space-y-2.5 text-sm">
                {SITE_CONFIG.footerHotelLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleScroll(item.href);
                      }}
                      className="inline-block text-[#171717]/80 hover:text-[#8B1027] transition-colors focus-visible:outline-none focus-visible:text-[#8B1027]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — EXPERIENCES */}
            <div className="footer-col lg:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027] mb-4">
                Experiences
              </p>
              <ul className="space-y-2.5 text-sm">
                {SITE_CONFIG.footerExperienceLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleScroll(item.href);
                      }}
                      className="inline-block text-[#171717]/80 hover:text-[#8B1027] transition-colors focus-visible:outline-none focus-visible:text-[#8B1027]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4 — CONTACT & ADDRESS */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027]">
              Contact &amp; Address
            </p>
            <div className="space-y-2 text-sm text-[#171717]/80">
              <p className="font-medium text-[#171717]">
                {SITE_CONFIG.brand.name}
              </p>
              <p>{SITE_CONFIG.contact.addressLine1}</p>
              <p className="text-xs text-[#777777]">
                {SITE_CONFIG.contact.addressLine2}
              </p>

              {SITE_CONFIG.contact.phoneHref && (
                <p className="pt-1">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="text-xs font-medium text-[#171717] hover:text-[#8B1027] transition-colors"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
              )}

              <p>
                <a
                  href={`mailto:${SITE_CONFIG.contact.emailDisplay}`}
                  className="text-xs text-[#777777] hover:text-[#8B1027] transition-colors"
                >
                  {SITE_CONFIG.contact.emailDisplay}
                </a>
              </p>

              <button
                type="button"
                onClick={onOpenEnquiry}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B1027] hover:text-[#6E0B1E] cursor-pointer pt-1"
              >
                <span>Direct Stay Enquiry</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#777777] mb-3">
                Social Channels
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {SITE_CONFIG.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    title={s.label}
                    onClick={(e) => {
                      if (s.pending) {
                        e.preventDefault();
                        onOpenEnquiry();
                      }
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#171717]/15 text-[#171717]/75 transition-colors hover:border-[#8B1027] hover:text-[#8B1027]"
                  >
                    {s.label === 'Instagram' && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    )}
                    {s.label === 'Facebook' && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    )}
                    {s.label === 'LinkedIn' && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="footer-col mt-14 pt-7 border-t border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#777777]">
          <p>© {currentYear} Hotel Anju Shree. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#8B1027] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#8B1027] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cancellation')}
              className="hover:text-[#8B1027] transition-colors cursor-pointer"
            >
              Cancellation Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
