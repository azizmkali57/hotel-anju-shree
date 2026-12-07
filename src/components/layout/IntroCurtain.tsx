import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { gsap, MOTION_EASE } from '../../motion/gsapSetup';

export function IntroCurtain() {
  const [done, setDone] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        '.curtain-logo',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.55, ease: MOTION_EASE.editorial }
      )
        .fromTo(
          '.curtain-rule',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.4, ease: MOTION_EASE.editorial },
          '-=0.25'
        )
        .to(
          curtainRef.current,
          {
            yPercent: -100,
            duration: 0.75,
            ease: 'power4.inOut',
            delay: 0.25,
          }
        );
    }, curtainRef);

    return () => ctx.revert();
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFFDF8] px-6"
    >
      <div className="flex flex-col items-center">
        <img
          src={SITE_CONFIG.brand.logoSrc}
          alt={SITE_CONFIG.brand.logoAlt}
          className="curtain-logo w-56 sm:w-72 md:w-80 lg:w-96 h-auto object-contain"
        />
        <div className="curtain-rule mt-5 h-[1px] w-24 origin-center bg-[#D9A51B]" />
      </div>
    </div>
  );
}
