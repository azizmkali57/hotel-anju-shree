import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_MOBILE_VIDEOS, HERO_VIDEOS } from '../../config/images';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

export function HeroSection() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );
  const activeVideos = isDesktop ? HERO_VIDEOS : HERO_MOBILE_VIDEOS;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Defer video downloads until the page finishes initial load + idle
  const [pageReadyForVideo, setPageReadyForVideo] = useState(false);
  const [unlockedClips, setUnlockedClips] = useState<Record<number, boolean>>({});
  const [readyClips, setReadyClips] = useState<Record<number, boolean>>({});
  const [isInView, setIsInView] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Choreographed Opening Hero Timeline (~2.2s cinematic editorial sequence)
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.reveal } });

        tl.from('.hero-visual-scale', {
          scale: 1.08,
          duration: 1.9,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform',
        })
          .from(
            '.hero-line-inner',
            {
              yPercent: 108,
              duration: 1.05,
              stagger: 0.14,
              ease: MOTION_EASE.reveal,
              clearProps: 'transform',
            },
            0.3
          )
          .from(
            '.hero-desc-reveal',
            {
              y: 18,
              opacity: 0,
              duration: 0.8,
              ease: MOTION_EASE.editorial,
              clearProps: 'transform,opacity',
            },
            0.65
          );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  // Wait until the document finishes initial load + idle before fetching video
  useEffect(() => {
    let cancelled = false;
    let idleHandle: number | undefined;
    let timerHandle: ReturnType<typeof setTimeout> | undefined;

    const scheduleUnlock = () => {
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };

      const trigger = () => {
        if (cancelled) return;
        setPageReadyForVideo(true);
        setUnlockedClips((prev) => ({ ...prev, 0: true }));
      };

      if (typeof win.requestIdleCallback === 'function') {
        idleHandle = win.requestIdleCallback(trigger, { timeout: 1200 });
      } else {
        timerHandle = setTimeout(trigger, 250);
      }
    };

    if (document.readyState === 'complete') {
      scheduleUnlock();
    } else {
      window.addEventListener('load', scheduleUnlock, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleUnlock);
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleHandle !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== undefined) {
        clearTimeout(timerHandle);
      }
    };
  }, []);

  // Pause off-screen hero video playback
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const syncPlayback = useCallback(
    (index: number) => {
      videoRefs.current.forEach((video, i) => {
        if (!video) return;
        const shouldPlay = i === index && !isPaused && isInView && pageReadyForVideo;
        if (shouldPlay && unlockedClips[i]) {
          if (video.paused) {
            video.play().catch(() => {});
          }
        } else if (!video.paused) {
          video.pause();
        }
      });
    },
    [isPaused, isInView, pageReadyForVideo, unlockedClips]
  );

  useEffect(() => {
    syncPlayback(activeIndex);
  }, [activeIndex, syncPlayback]);

  const handleCanPlay = (idx: number) => {
    setReadyClips((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
    if (idx === 0) {
      setUnlockedClips((prev) => (prev[1] ? prev : { ...prev, 1: true }));
    }
    if (idx === activeIndex && !isPaused && isInView) {
      videoRefs.current[idx]?.play().catch(() => {});
    }
  };

  const handleVideoEnded = (idx: number) => {
    if (idx !== activeIndex || isPaused) return;
    const nextIdx = (activeIndex + 1) % activeVideos.length;
    setUnlockedClips((prev) => ({ ...prev, [nextIdx]: true }));
    const nextVideo = videoRefs.current[nextIdx];
    if (nextVideo) {
      nextVideo.currentTime = 0;
    }
    setActiveIndex(nextIdx);
  };

  const currentPoster = activeVideos[activeIndex]?.poster ?? activeVideos[0].poster;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#171717]"
    >
      {/* Instant Lightweight Poster Layer for Zero-Delay First Paint */}
      <img
        src={currentPoster}
        alt="Hotel Anju Shree Grand Arrival & Hospitality"
        fetchPriority="high"
        decoding="async"
        className="hero-visual-scale absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Deferred Lazy-Loaded Dual Video Sequence (Desktop WebM / Mobile & Tablet MP4) */}
      <div className="hero-visual-scale absolute inset-0">
        {activeVideos.map((video, idx) => {
          const isUnlocked = pageReadyForVideo && Boolean(unlockedClips[idx]);
          const isVisible = idx === activeIndex && Boolean(readyClips[idx]);
          return (
            <video
              key={video.id}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={isUnlocked ? video.src : undefined}
              poster={video.poster}
              muted
              playsInline
              preload={isUnlocked ? 'auto' : 'none'}
              onCanPlay={() => handleCanPlay(idx)}
              onEnded={() => handleVideoEnded(idx)}
              aria-hidden={!isVisible}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
                isVisible ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
              }`}
            />
          );
        })}
      </div>

      {/* Targeted contrast scrim for editorial legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/30 to-black/42"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/62 via-black/22 to-transparent"
      />

      {/* Editorial Hero Composition */}
      <div className="container-editorial relative z-10 pt-32 pb-20 sm:pb-24 lg:pb-28">
        <div className="max-w-4xl">
          <h1 className="type-hero text-white">
            <span className="line-mask">
              <span className="hero-line-inner line-inner">Experience Comfort.</span>
            </span>
            <span className="line-mask mt-1">
              <span className="hero-line-inner line-inner italic text-[#FFFDF8]/95">
                Discover Hospitality.
              </span>
            </span>
          </h1>

          <p className="hero-desc-reveal mt-6 sm:mt-7 max-w-xl type-body font-light text-[#FFFDF8]/88">
            Welcome to Hotel Anju Shree, where warm hospitality, thoughtful
            comfort and memorable experiences come together.
          </p>
        </div>
      </div>
    </section>
  );
}
