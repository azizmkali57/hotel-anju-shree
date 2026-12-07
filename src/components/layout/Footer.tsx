import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { ROOM_CATEGORIES, type RoomCategory } from '../../data/hotelData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

interface FooterProps {
  onSelectRoom: (room: RoomCategory) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
  onOpenEnquiry: () => void;
  onNavigate?: (href: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({
  onSelectRoom,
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Brand Column */}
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

          {/* Quick Navigation */}
          <div className="footer-col lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.footerNavigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll(item.href);
                    }}
                    className="inline-block text-[#171717]/80 hover:text-[#8B1027] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Rooms & Suites */}
          <div className="footer-col lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027] mb-4">
              Accommodation
            </p>
            <ul className="space-y-2.5 text-sm">
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.id}>
                  <button
                    type="button"
                    onClick={() => onSelectRoom(room)}
                    className="text-left text-[#171717]/80 hover:text-[#8B1027] transition-colors cursor-pointer"
                  >
                    {room.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027]">
              Contact &amp; Address
            </p>
            <div className="space-y-2 text-sm text-[#171717]/80">
              <p>{SITE_CONFIG.contact.addressLine1}</p>
              <p className="text-xs text-[#777777]">
                {SITE_CONFIG.contact.addressLine2}
              </p>
              <p className="pt-1 text-xs text-[#777777]">
                {SITE_CONFIG.contact.phoneDisplay}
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
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#777777] mb-2">
                Social Channels
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-medium text-[#171717]/75">
                {SITE_CONFIG.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    onClick={(e) => {
                      if (s.pending) {
                        e.preventDefault();
                        onOpenEnquiry();
                      }
                    }}
                    title={
                      s.pending
                        ? `${s.label} link pending official account handle`
                        : s.label
                    }
                    className="hover:text-[#8B1027] transition-colors"
                  >
                    {s.label}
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
          </div>
        </div>
      </div>
    </footer>
  );
}
