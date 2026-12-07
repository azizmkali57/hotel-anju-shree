import { useEffect, useRef, useState } from 'react';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

interface NavbarProps {
  onBookNow: () => void;
  onNavigate?: (href: string) => void;
  solidHeader?: boolean;
}

export function Navbar({
  onBookNow,
  onNavigate,
  solidHeader = false,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const drawerLinksRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);

  // Header initial entrance animation
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        gsap.from('.nav-entrance', {
          y: -14,
          opacity: 0,
          duration: 0.8,
          stagger: 0.05,
          delay: 0.25,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform,opacity',
        });
      });
    }, headerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  // Scroll direction & sticky background refinement
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 48);
      if (Math.abs(y - lastScrollY.current) > 8) {
        setScrollDirection(y > lastScrollY.current && y > 160 ? 'down' : 'up');
        lastScrollY.current = y;
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll & animate drawer items cleanly on mobile open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      const mm = gsap.matchMedia();
      const ctx = gsap.context(() => {
        mm.add(MOTION_MEDIA.motionSafe, () => {
          gsap.from('.mobile-nav-item', {
            x: 24,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            delay: 0.1,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform,opacity',
          });
        });
      }, drawerLinksRef);
      return () => {
        ctx.revert();
        mm.revert();
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const useSolid = solidHeader || isScrolled;
  const compactPadding = useSolid && scrollDirection === 'down';

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          useSolid
            ? `bg-[#FFFDF8]/96 backdrop-blur-md border-b border-[#171717]/10 text-[#171717] ${
                compactPadding ? 'py-2.5' : 'py-3.5'
              }`
            : 'bg-gradient-to-b from-black/62 via-black/26 to-transparent py-4 lg:py-6 text-white'
        }`}
      >
        <div className="container-editorial flex items-center justify-between">
          {/* Official Brand Logo — Unmodified */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="nav-entrance group flex items-center focus:outline-none"
            aria-label="Hotel Anju Shree Home"
          >
            <div className="inline-flex items-center transition-all duration-300">
              <img
                src={SITE_CONFIG.brand.logoSrc}
                alt={SITE_CONFIG.brand.logoAlt}
                className={`w-auto object-contain transition-all duration-300 ${
                  useSolid
                    ? compactPadding
                      ? 'h-9 sm:h-10'
                      : 'h-10 sm:h-11'
                    : 'h-10 sm:h-11 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
                }`}
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`nav-entrance relative whitespace-nowrap text-[11px] xl:text-[12px] font-medium tracking-[0.12em] uppercase transition-colors duration-200 py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
                  useSolid
                    ? 'text-[#171717]/85 hover:text-[#8B1027] after:bg-[#8B1027]'
                    : 'text-white/90 hover:text-white after:bg-[#D9A51B]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Book Now CTA & Mobile Menu Toggle */}
          <div className="nav-entrance flex items-center gap-3">
            <button
              type="button"
              onClick={onBookNow}
              className={`group hidden sm:inline-flex items-center gap-2.5 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer ${
                useSolid
                  ? 'bg-[#8B1027] text-white hover:bg-[#6E0B1E]'
                  : 'bg-[#8B1027] text-white border border-[#D9A51B]/55 hover:bg-[#6E0B1E]'
              }`}
            >
              <CalendarCheck
                className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>Book Now</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center p-2 transition-colors cursor-pointer ${
                useSolid
                  ? 'text-[#171717] hover:text-[#8B1027]'
                  : 'text-white hover:text-[#D9A51B]'
              }`}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Panel */}
        <aside
          ref={drawerLinksRef}
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#FFFDF8] text-[#171717] flex flex-col justify-between p-6 sm:p-8 shadow-2xl transition-transform duration-400 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#171717]/10 pb-5">
              <img
                src={SITE_CONFIG.brand.logoSrc}
                alt={SITE_CONFIG.brand.logoAlt}
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#171717] hover:text-[#8B1027] transition-colors cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8 flex flex-col">
              {SITE_CONFIG.navigation.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="mobile-nav-item group flex items-baseline justify-between border-b border-[#171717]/8 py-4 transition-colors hover:border-[#8B1027]/40"
                >
                  <span className="font-editorial text-2xl font-medium text-[#171717] group-hover:text-[#8B1027] transition-colors">
                    {item.label}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#777777]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#171717]/10 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookNow();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#8B1027] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4 text-[#D9A51B]" aria-hidden="true" />
              <span>Book Your Stay</span>
            </button>
            <p className="text-center text-xs text-[#777777]">
              {SITE_CONFIG.brand.tagline}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
