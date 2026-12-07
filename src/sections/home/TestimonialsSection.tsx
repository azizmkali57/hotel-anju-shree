import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIAL_SLOTS } from '../../data/hotelData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const current = TESTIMONIAL_SLOTS[index];

  const sectionRef = useRef<HTMLElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const hasMountedSlide = useRef(false);

  // Initial scroll entrance
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        gsap.from('.test-entrance', {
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

  // Gentle slide transition on change
  useEffect(() => {
    if (!hasMountedSlide.current) {
      hasMountedSlide.current = true;
      return;
    }
    if (!slideRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.test-slide-item', {
        y: 12,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: MOTION_EASE.smooth,
        clearProps: 'transform,opacity',
      });
    }, slideRef);

    return () => ctx.revert();
  }, [index]);

  // Calm unhurried auto-advance (paused on hover/focus or reduced motion)
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIAL_SLOTS.length) % TESTIMONIAL_SLOTS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Guest Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="container-editorial max-w-5xl">
        <div className="test-entrance flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#171717]/10 pb-6">
          <div>
            <h2 className="type-section text-[#171717]">
              Reflections &amp;{' '}
              <span className="italic text-[#8B1027]">Guest Stories</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial slot"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#171717]/15 text-[#171717] transition-colors hover:border-[#8B1027] hover:text-[#8B1027] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-medium tracking-[0.2em] text-[#777777] min-w-[3.75rem] text-center">
              0{index + 1} / 0{TESTIMONIAL_SLOTS.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial slot"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#171717]/15 text-[#171717] transition-colors hover:border-[#8B1027] hover:text-[#8B1027] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={slideRef} className="test-entrance mt-8 sm:mt-10">
          <Quote
            className="test-slide-item h-7 w-7 text-[#D9A51B]/80 mb-4"
            aria-hidden="true"
          />
          <h3 className="test-slide-item font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
            {current.headline}
          </h3>
          <p className="test-slide-item mt-5 max-w-3xl font-editorial text-xl sm:text-2xl font-normal italic leading-[1.55] text-[#171717]/82">
            “{current.body}”
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#171717]/10 pt-6">
            <span className="test-slide-item text-xs italic text-[#777777]">
              {current.statusNote}
            </span>

            <div className="flex items-center gap-2.5">
              {TESTIMONIAL_SLOTS.map((slot, i) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View ${slot.label}`}
                  className={`h-1.5 transition-all duration-300 cursor-pointer ${
                    i === index ? 'w-8 bg-[#8B1027]' : 'w-2.5 bg-[#171717]/20 hover:bg-[#171717]/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
