import { useEffect, useState, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../../data/hotelData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

const CATEGORIES = ['All', 'Hotel', 'Rooms', 'Dining', 'Facilities', 'Events'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const lightboxContentRef = useRef<HTMLDivElement>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  // Individual clip-path staggered reveals on initial scroll
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.desktop, () => {
        gsap.from('.gal-header-line', {
          yPercent: 105,
          duration: 0.9,
          stagger: 0.12,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.gal-header',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.gal-item-card', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.05,
          stagger: 0.11,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.gal-grid',
            start: 'top 80%',
            once: true,
          },
        });
      });

      mm.add(`${MOTION_MEDIA.tablet}, ${MOTION_MEDIA.mobile}`, () => {
        gsap.from('.gal-item-card', {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: MOTION_EASE.editorial,
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.gal-grid',
            start: 'top 84%',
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

  // Lightbox entrance animation & keyboard listeners
  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    if (
      lightboxContentRef.current &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.fromTo(
        lightboxContentRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.35, ease: MOTION_EASE.editorial }
      );
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredItems.length]);

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const getGridSpanClass = (idx: number) => {
    if (activeCategory !== 'All') {
      return 'md:col-span-6 lg:col-span-4 aspect-[4/3]';
    }
    switch (idx) {
      case 0:
        return 'md:col-span-5 lg:col-span-4 aspect-[3/4]';
      case 1:
        return 'md:col-span-7 lg:col-span-8 aspect-[16/10]';
      case 2:
        return 'md:col-span-6 lg:col-span-5 aspect-[4/5]';
      case 3:
        return 'md:col-span-6 lg:col-span-7 aspect-[16/10]';
      case 4:
        return 'md:col-span-5 lg:col-span-4 aspect-[4/5]';
      case 5:
      default:
        return 'md:col-span-7 lg:col-span-8 aspect-[16/10]';
    }
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="bg-[#F8F4EC] py-14 sm:py-16 lg:py-20"
    >
      <div className="container-editorial">
        {/* Header & Category Filters */}
        <div className="gal-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171717]/10">
          <div>
            <h2 className="type-section text-[#171717]">
              <span className="line-mask">
                <span className="gal-header-line line-inner">
                  Atmosphere &amp;{' '}
                  <span className="italic text-[#8B1027]">Architecture</span>
                </span>
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex flex-wrap gap-2 sm:gap-2.5"
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 cursor-pointer border ${
                    selected
                      ? 'bg-[#8B1027] text-white border-[#8B1027]'
                      : 'bg-transparent text-[#171717]/75 border-[#171717]/15 hover:border-[#8B1027] hover:text-[#8B1027]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="gal-grid mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`gal-item-card group relative overflow-hidden bg-[#171717] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B1027] ${getGridSpanClass(
                idx
              )}`}
            >
              <img
                src={item.image.src}
                alt={item.image.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-400"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between text-white lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-all duration-400">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9A51B]">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-editorial text-xl sm:text-2xl font-medium">
                    {item.title}
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center border border-white/35 bg-black/35">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta > 50) goPrev();
            if (delta < -50) goNext();
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-3 text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-2 sm:left-6 z-20 p-3 text-white/80 hover:text-white bg-black/45 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-2 sm:right-6 z-20 p-3 text-white/80 hover:text-white bg-black/45 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            ref={lightboxContentRef}
            className="max-w-5xl w-full flex flex-col items-center"
          >
            <img
              src={activeItem.image.src}
              alt={activeItem.image.alt}
              className="max-h-[76vh] w-auto max-w-full object-contain"
            />
            <div className="mt-5 w-full max-w-2xl flex items-center justify-between text-white border-t border-white/15 pt-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9A51B]">
                  {activeItem.category}
                </p>
                <p className="font-editorial text-xl sm:text-2xl">{activeItem.title}</p>
              </div>
              <span className="text-xs tracking-[0.2em] text-white/70">
                0{lightboxIndex + 1} / 0{filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
