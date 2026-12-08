import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ROOM_CATEGORIES, type RoomCategory } from '../../data/hotelData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

interface RoomsSectionProps {
  onSelectRoomDetails: (room: RoomCategory) => void;
  onBookRoom: (room: RoomCategory) => void;
}

export function RoomsSection({
  onSelectRoomDetails,
  onBookRoom,
}: RoomsSectionProps) {
  const [featuredRoom, splitRoom, ...compactRooms] = ROOM_CATEGORIES;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Desktop: Alternating directional clip-path reveals & subtle scroll scrub
      mm.add(MOTION_MEDIA.desktop, () => {
        // Section header reveal
        gsap.from('.rooms-header-line', {
          yPercent: 105,
          duration: 0.9,
          stagger: 0.12,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.rooms-header',
            start: 'top 82%',
            once: true,
          },
        });

        // Room 01 — Featured Left-to-Right Clip-Path
        const tl1 = gsap.timeline({
          scrollTrigger: {
            trigger: '.room-block-0',
            start: 'top 78%',
            once: true,
          },
        });
        tl1
          .from('.room-mask-0', {
            clipPath: 'inset(0% 100% 0% 0%)',
            duration: 1.2,
            ease: MOTION_EASE.reveal,
            immediateRender: false,
            clearProps: 'clipPath',
          })
          .from(
            '.room-img-0',
            {
              scale: 1.12,
              duration: 1.4,
              ease: MOTION_EASE.editorial,
              immediateRender: false,
              clearProps: 'transform',
            },
            0
          )
          .from(
            '.room-text-0',
            {
              y: 22,
              opacity: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: MOTION_EASE.smooth,
              immediateRender: false,
              clearProps: 'transform,opacity',
            },
            0.3
          );

        // Room 02 — Reversed Right-to-Left Clip-Path
        const tl2 = gsap.timeline({
          scrollTrigger: {
            trigger: '.room-block-1',
            start: 'top 78%',
            once: true,
          },
        });
        tl2
          .from('.room-mask-1', {
            clipPath: 'inset(0% 0% 0% 100%)',
            duration: 1.2,
            ease: MOTION_EASE.reveal,
            immediateRender: false,
            clearProps: 'clipPath',
          })
          .from(
            '.room-img-1',
            {
              scale: 1.12,
              duration: 1.4,
              ease: MOTION_EASE.editorial,
              immediateRender: false,
              clearProps: 'transform',
            },
            0
          )
          .from(
            '.room-text-1',
            {
              y: 22,
              opacity: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: MOTION_EASE.smooth,
              immediateRender: false,
              clearProps: 'transform,opacity',
            },
            0.28
          );

        // Rooms 03 & 04 — Staggered Bottom-Up Editorial Reveals
        [2, 3].forEach((idx, offset) => {
          const tlCompact = gsap.timeline({
            scrollTrigger: {
              trigger: `.room-block-${idx}`,
              start: 'top 82%',
              once: true,
            },
            delay: offset * 0.14,
          });
          tlCompact
            .from(`.room-mask-${idx}`, {
              clipPath: 'inset(100% 0% 0% 0%)',
              duration: 1.05,
              ease: MOTION_EASE.reveal,
              immediateRender: false,
              clearProps: 'clipPath',
            })
            .from(
              `.room-img-${idx}`,
              {
                scale: 1.1,
                duration: 1.25,
                ease: MOTION_EASE.editorial,
                immediateRender: false,
                clearProps: 'transform',
              },
              0
            )
            .from(
              `.room-text-${idx}`,
              {
                y: 18,
                opacity: 0,
                duration: 0.7,
                stagger: 0.07,
                ease: MOTION_EASE.smooth,
                immediateRender: false,
                clearProps: 'transform,opacity',
              },
              0.25
            );
        });

        // Subtle continuous scroll drift on primary room images
        gsap.utils.toArray<HTMLElement>('.room-parallax').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -2.5 },
            {
              yPercent: 2.5,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        });
      });

      // Tablet & Mobile: Clean short-distance fades without heavy scrubbing
      mm.add(`${MOTION_MEDIA.tablet}, ${MOTION_MEDIA.mobile}`, () => {
        gsap.utils.toArray<HTMLElement>('.room-card-mobile').forEach((card) => {
          gsap.from(card, {
            y: 20,
            opacity: 0,
            duration: 0.75,
            ease: MOTION_EASE.editorial,
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          });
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
      id="rooms"
      className="bg-[#FFFDF8] py-14 sm:py-16 lg:py-20"
    >
      <div className="container-editorial">
        {/* Editorial Section Header */}
        <div className="rooms-header flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#171717]/10">
          <div className="max-w-2xl">
            <h2 className="type-section text-[#171717]">
              <span className="line-mask">
                <span className="rooms-header-line line-inner">
                  Sanctuaries Composed for
                </span>
              </span>
              <span className="line-mask mt-1">
                <span className="rooms-header-line line-inner italic text-[#8B1027]">
                  Restful Living
                </span>
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#777777]">
            Each accommodation category blends warm materiality, quiet acoustics,
            and thoughtful amenities. Specific room configurations and tariffs are
            shared upon enquiry.
          </p>
        </div>

        {/* 01 — Featured Asymmetric Full Showcase */}
        {featuredRoom && (
          <article className="room-block-0 room-card-mobile mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 room-mask-0 overflow-hidden bg-[#F8F4EC]">
              <div className="room-parallax">
                <img
                  src={featuredRoom.image.src}
                  alt={featuredRoom.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="room-img-0 aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-4">
              <div className="room-text-0 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.22em] text-[#777777] mb-4">
                <span>{featuredRoom.category}</span>
                <span className="text-[#8B1027]">Room {featuredRoom.index}</span>
              </div>

              <h3 className="room-text-0 type-room text-[#171717]">
                {featuredRoom.name}
              </h3>

              <p className="room-text-0 mt-3 font-editorial text-xl italic text-[#8B1027]">
                {featuredRoom.tagline}
              </p>

              <p className="room-text-0 mt-4 type-body text-[#171717]/78">
                {featuredRoom.description}
              </p>

              <ul className="room-text-0 mt-6 space-y-2.5 border-t border-[#171717]/10 pt-5 text-xs sm:text-[13px] text-[#171717]/82">
                {featuredRoom.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#D9A51B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="room-text-0 mt-5 text-[11px] uppercase tracking-[0.18em] text-[#777777]">
                {featuredRoom.tariffNote}
              </p>

              <div className="room-text-0 mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookRoom(featuredRoom)}
                  className="group inline-flex items-center gap-2 bg-[#8B1027] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
                >
                  <span>Book Now</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectRoomDetails(featuredRoom)}
                  className="group inline-flex items-center gap-1.5 border border-[#171717]/20 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:border-[#8B1027] hover:text-[#8B1027] cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* 02 — Reversed Editorial Split Showcase */}
        {splitRoom && (
          <article className="room-block-1 room-card-mobile mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 lg:pr-4">
              <div className="room-text-1 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#777777] mb-3.5">
                <span className="text-[#8B1027]">Room {splitRoom.index}</span>
                <span className="h-[1px] w-7 bg-[#D9A51B]" />
                <span>{splitRoom.category}</span>
              </div>

              <h3 className="room-text-1 type-room text-[#171717]">
                {splitRoom.name}
              </h3>

              <p className="room-text-1 mt-3 font-editorial text-xl italic text-[#8B1027]">
                {splitRoom.tagline}
              </p>

              <p className="room-text-1 mt-4 type-body text-[#171717]/78">
                {splitRoom.description}
              </p>

              <div className="room-text-1 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 border-y border-[#171717]/10 py-5 text-xs text-[#171717]/85">
                {splitRoom.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-[1px] w-3 shrink-0 bg-[#D9A51B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="room-text-1 mt-4 text-[11px] uppercase tracking-[0.18em] text-[#8B1027] font-semibold">
                {splitRoom.tariffNote}
              </p>

              <div className="room-text-1 mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookRoom(splitRoom)}
                  className="group inline-flex items-center gap-2 bg-[#8B1027] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
                >
                  <span>Book Now</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectRoomDetails(splitRoom)}
                  className="group inline-flex items-center gap-1.5 border border-[#171717]/20 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:border-[#8B1027] hover:text-[#8B1027] cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 room-mask-1 overflow-hidden bg-[#F8F4EC]">
              <div className="room-parallax">
                <img
                  src={splitRoom.image.src}
                  alt={splitRoom.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="room-img-1 aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </article>
        )}

        {/* 03 & 04 — Staggered Editorial Duo */}
        {compactRooms.length > 0 && (
          <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
            {compactRooms.map((room, i) => {
              const blockIdx = i + 2;
              return (
                <article
                  key={room.id}
                  className={`room-block-${blockIdx} room-card-mobile md:col-span-6 ${
                    i === 1 ? 'md:mt-10 lg:mt-12' : ''
                  }`}
                >
                  <div className={`room-mask-${blockIdx} overflow-hidden bg-[#F8F4EC]`}>
                    <img
                      src={room.image.src}
                      alt={room.image.alt}
                      loading="lazy"
                      decoding="async"
                      className={`room-img-${blockIdx} ${
                        i === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      } w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]`}
                    />
                  </div>

                  <div className="mt-7 border-t border-[#171717]/12 pt-5">
                    <div
                      className={`room-text-${blockIdx} flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#777777]`}
                    >
                      <span>{room.category}</span>
                      <span className="text-[#8B1027]">Room {room.index}</span>
                    </div>

                    <h3
                      className={`room-text-${blockIdx} mt-2.5 type-room text-[#171717]`}
                    >
                      {room.name}
                    </h3>

                    <p
                      className={`room-text-${blockIdx} mt-3 type-body text-[#171717]/78`}
                    >
                      {room.description}
                    </p>

                    <div
                      className={`room-text-${blockIdx} mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#777777]`}
                    >
                      {room.highlights.slice(0, 3).map((item) => (
                        <span key={item} className="inline-flex items-center gap-2">
                          <span className="h-1 w-1 bg-[#D9A51B]" />
                          {item}
                        </span>
                      ))}
                    </div>

                    <p
                      className={`room-text-${blockIdx} mt-4 text-[11px] uppercase tracking-[0.18em] text-[#8B1027] font-semibold`}
                    >
                      {room.tariffNote}
                    </p>

                    <div
                      className={`room-text-${blockIdx} mt-7 flex flex-wrap items-center gap-4`}
                    >
                      <button
                        type="button"
                        onClick={() => onBookRoom(room)}
                        className="group inline-flex items-center gap-2 bg-[#8B1027] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
                      >
                        <span>Book Now</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectRoomDetails(room)}
                        className="group inline-flex items-center gap-1.5 px-2 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#8B1027] cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
