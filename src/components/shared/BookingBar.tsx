import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Calendar, Users, BedDouble, ArrowRight, AlertCircle } from 'lucide-react';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../../motion/gsapSetup';

export interface BookingQuery {
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  nights: number;
  roomCategory?: string;
}

interface BookingBarProps {
  onCheckAvailability: (query: BookingQuery) => void;
}

function formatDateInput(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(today.getDate() + 2);
  return {
    todayStr: formatDateInput(today),
    tomorrowStr: formatDateInput(tomorrow),
    dayAfterStr: formatDateInput(dayAfter),
  };
}

export function BookingBar({ onCheckAvailability }: BookingBarProps) {
  const [{ todayStr, tomorrowStr, dayAfterStr }] = useState(getDefaultDates);
  const [checkIn, setCheckIn] = useState(tomorrowStr);
  const [checkOut, setCheckOut] = useState(dayAfterStr);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        gsap.from('.booking-shell', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          delay: 0.95,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform,opacity',
        });

        gsap.from('.booking-field', {
          y: 12,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          delay: 1.15,
          ease: MOTION_EASE.smooth,
          clearProps: 'transform,opacity',
        });
      });
    }, barRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const computeNights = (start: string, end: string): number => {
    if (!start || !end) return 0;
    const s = new Date(`${start}T00:00:00`);
    const e = new Date(`${end}T00:00:00`);
    return Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  };

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    setError(null);
    if (val && checkOut && val >= checkOut) {
      const next = new Date(`${val}T00:00:00`);
      next.setDate(next.getDate() + 1);
      setCheckOut(formatDateInput(next));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates.');
      return;
    }
    if (checkIn < todayStr) {
      setError('Check-in date cannot be in the past.');
      return;
    }
    const nights = computeNights(checkIn, checkOut);
    if (nights < 1) {
      setError('Check-out date must be at least one night after check-in.');
      return;
    }
    setError(null);
    onCheckAvailability({ checkIn, checkOut, guests, rooms, nights });
  };

  return (
    <section
      ref={barRef}
      aria-label="Hotel Stay Booking Search"
      className="relative z-20 bg-white pb-4"
    >
      <div className="container-editorial -mt-10 sm:-mt-12">
        <div className="booking-shell bg-[#FFFDF8] border border-[#171717]/12 border-t-2 border-t-[#D9A51B] shadow-[0_18px_45px_rgba(23,23,23,0.07)]">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[#171717]/10"
          >
            {/* Check-In */}
            <div className="booking-field lg:col-span-3 p-4 sm:p-5 lg:p-6 flex flex-col justify-center transition-colors duration-200 hover:bg-[#F8F4EC]/50 focus-within:bg-[#F8F4EC]/60">
              <label
                htmlFor="booking-checkin"
                className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777] mb-1.5"
              >
                <Calendar className="h-3.5 w-3.5 text-[#8B1027]" aria-hidden="true" />
                <span>Check-In</span>
              </label>
              <input
                id="booking-checkin"
                type="date"
                min={todayStr}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                className="w-full bg-transparent text-sm sm:text-[15px] font-medium text-[#171717] focus:outline-none cursor-pointer"
                required
              />
            </div>

            {/* Check-Out */}
            <div className="booking-field lg:col-span-3 p-4 sm:p-5 lg:p-6 flex flex-col justify-center transition-colors duration-200 hover:bg-[#F8F4EC]/50 focus-within:bg-[#F8F4EC]/60">
              <label
                htmlFor="booking-checkout"
                className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777] mb-1.5"
              >
                <Calendar className="h-3.5 w-3.5 text-[#8B1027]" aria-hidden="true" />
                <span>Check-Out</span>
              </label>
              <input
                id="booking-checkout"
                type="date"
                min={checkIn || todayStr}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setError(null);
                }}
                className="w-full bg-transparent text-sm sm:text-[15px] font-medium text-[#171717] focus:outline-none cursor-pointer"
                required
              />
            </div>

            {/* Guests */}
            <div className="booking-field lg:col-span-2 p-4 sm:p-5 lg:p-6 flex flex-col justify-center sm:border-t lg:border-t-0 border-[#171717]/10 transition-colors duration-200 hover:bg-[#F8F4EC]/50 focus-within:bg-[#F8F4EC]/60">
              <label
                htmlFor="booking-guests"
                className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777] mb-1.5"
              >
                <Users className="h-3.5 w-3.5 text-[#8B1027]" aria-hidden="true" />
                <span>Guests</span>
              </label>
              <select
                id="booking-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-transparent text-sm sm:text-[15px] font-medium text-[#171717] focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            {/* Rooms */}
            <div className="booking-field lg:col-span-2 p-4 sm:p-5 lg:p-6 flex flex-col justify-center sm:border-t lg:border-t-0 border-[#171717]/10 transition-colors duration-200 hover:bg-[#F8F4EC]/50 focus-within:bg-[#F8F4EC]/60">
              <label
                htmlFor="booking-rooms"
                className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777] mb-1.5"
              >
                <BedDouble className="h-3.5 w-3.5 text-[#8B1027]" aria-hidden="true" />
                <span>Rooms</span>
              </label>
              <select
                id="booking-rooms"
                value={rooms}
                onChange={(e) => setRooms(Number(e.target.value))}
                className="w-full bg-transparent text-sm sm:text-[15px] font-medium text-[#171717] focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Room' : 'Rooms'}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit CTA */}
            <div className="booking-field sm:col-span-2 lg:col-span-2 p-3 sm:p-4 flex items-stretch bg-[#F8F4EC]/75 sm:border-t lg:border-t-0 border-[#171717]/10">
              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-2 bg-[#8B1027] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#6E0B1E] cursor-pointer"
              >
                <span>Check Availability</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#D9A51B] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </form>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 border-t border-[#8B1027]/20 bg-[#8B1027]/5 px-5 py-3 text-xs font-medium text-[#8B1027]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
