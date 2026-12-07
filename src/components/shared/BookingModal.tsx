import { useEffect, useState, type FormEvent } from 'react';
import {
  X,
  CalendarCheck,
  MessageCircle,
  CheckCircle2,
  Info,
  AlertCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { ROOM_CATEGORIES } from '../../data/hotelData';
import type { BookingQuery } from './BookingBar';

interface BookingModalProps {
  isOpen: boolean;
  initialQuery: BookingQuery | null;
  initialSubject?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialQuery,
  initialSubject,
  onClose,
}: BookingModalProps) {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [roomPreference, setRoomPreference] = useState(
    () => initialQuery?.roomCategory || 'Any Available Category'
  );
  const [notes, setNotes] = useState(() =>
    initialSubject ? `Enquiry regarding: ${initialSubject}` : ''
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildSummaryText = () => {
    const parts = [
      `Hotel Anju Shree — Reservation Enquiry`,
      `Guest: ${guestName || 'Guest'}`,
      `Phone: ${guestPhone || 'Not provided'}`,
      guestEmail ? `Email: ${guestEmail}` : null,
      initialQuery
        ? `Check-in: ${initialQuery.checkIn} | Check-out: ${initialQuery.checkOut} (${initialQuery.nights} night${initialQuery.nights > 1 ? 's' : ''})`
        : null,
      initialQuery
        ? `Guests: ${initialQuery.guests} | Rooms: ${initialQuery.rooms}`
        : null,
      `Preferred Room: ${roomPreference}`,
      notes ? `Notes: ${notes}` : null,
    ].filter(Boolean);
    return parts.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!guestPhone.trim() && !guestEmail.trim()) {
      setFormError('Please provide a phone number or email address so our desk can respond.');
      return;
    }
    setFormError(null);

    if (SITE_CONFIG.contact.bookingEngineUrl) {
      window.open(SITE_CONFIG.contact.bookingEngineUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (SITE_CONFIG.contact.whatsappNumber) {
      const waUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        buildSummaryText()
      )}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    setSubmitted(true);
  };

  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        buildSummaryText()
      )}`
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-xs"
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-[#FFFDF8] border border-[#171717]/15 border-t-2 border-t-[#D9A51B] shadow-2xl p-6 sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking enquiry dialog"
          className="absolute top-4 right-4 p-2 text-[#171717]/70 hover:text-[#8B1027] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-2">
          <span className="inline-block h-[1px] w-6 bg-[#D9A51B]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027]">
            Reservation &amp; Stay Enquiry
          </span>
        </div>

        <h3
          id="booking-modal-title"
          className="font-editorial text-3xl sm:text-4xl font-medium text-[#171717]"
        >
          Plan Your Stay at Hotel Anju Shree
        </h3>

        {/* Stay Summary Banner when triggered from BookingBar or Room */}
        {initialQuery && (
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F7F2E8] border border-[#171717]/10 p-4 text-xs">
            <div>
              <span className="block uppercase tracking-[0.15em] text-[#777777] text-[10px]">
                Check-In
              </span>
              <span className="mt-0.5 block font-semibold text-[#171717]">
                {initialQuery.checkIn}
              </span>
            </div>
            <div>
              <span className="block uppercase tracking-[0.15em] text-[#777777] text-[10px]">
                Check-Out
              </span>
              <span className="mt-0.5 block font-semibold text-[#171717]">
                {initialQuery.checkOut}
              </span>
            </div>
            <div>
              <span className="block uppercase tracking-[0.15em] text-[#777777] text-[10px]">
                Duration
              </span>
              <span className="mt-0.5 block font-semibold text-[#171717]">
                {initialQuery.nights} Night{initialQuery.nights > 1 ? 's' : ''}
              </span>
            </div>
            <div>
              <span className="block uppercase tracking-[0.15em] text-[#777777] text-[10px]">
                Party
              </span>
              <span className="mt-0.5 block font-semibold text-[#171717]">
                {initialQuery.guests} Guests · {initialQuery.rooms} Room
                {initialQuery.rooms > 1 ? 's' : ''}
              </span>
            </div>
          </div>
        )}

        {/* Honest Booking Engine Notice */}
        <div className="mt-4 flex items-start gap-2.5 bg-[#FFFDF8] border border-[#D9A51B]/45 p-3.5 text-xs text-[#171717]/80">
          <Info className="h-4 w-4 shrink-0 text-[#8B1027] mt-0.5" aria-hidden="true" />
          <p>
            Direct online payment &amp; live inventory sync is pending PMS
            connection. Submitting this form prepares an official enquiry for
            our reservations desk—no booking is confirmed until verified by our
            team.
          </p>
        </div>

        {submitted ? (
          <div className="mt-7 border border-[#171717]/12 bg-[#F7F2E8]/60 p-6 space-y-4">
            <div className="flex items-center gap-3 text-[#8B1027]">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <h4 className="font-editorial text-2xl font-medium text-[#171717]">
                Enquiry Summary Prepared
              </h4>
            </div>
            <p className="text-sm leading-relaxed text-[#171717]/80">
              Thank you, <strong>{guestName}</strong>. Your stay preferences have
              been formatted below. Once the property’s official WhatsApp or
              reservations mailbox is linked in configuration, enquiries dispatch
              automatically.
            </p>
            <pre className="whitespace-pre-wrap bg-white border border-[#171717]/10 p-4 text-xs font-sans text-[#171717]/85 leading-relaxed">
              {buildSummaryText()}
            </pre>

            <div className="flex flex-wrap gap-3 pt-2">
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#8B1027] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#D9A51B]" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="bg-[#171717] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#8B1027] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full border border-[#171717]/20 bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777] mb-1.5"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="w-full border border-[#171717]/20 bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-[#171717]/20 bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-room"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777] mb-1.5"
                >
                  Preferred Room Category
                </label>
                <select
                  id="enquiry-room"
                  value={roomPreference}
                  onChange={(e) => setRoomPreference(e.target.value)}
                  className="w-full border border-[#171717]/20 bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                >
                  <option value="Any Available Category">
                    Any Available Category
                  </option>
                  {ROOM_CATEGORIES.map((r) => (
                    <option key={r.id} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-notes"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777] mb-1.5"
              >
                Special Requests / Event Details
              </label>
              <textarea
                id="enquiry-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Arrival timing, family celebration notes, or conference requirements..."
                className="w-full border border-[#171717]/20 bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
              />
            </div>

            {formError && (
              <div
                role="alert"
                className="flex items-center gap-2 text-xs font-medium text-[#8B1027]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#8B1027] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4 text-[#D9A51B]" aria-hidden="true" />
                <span>Request Availability &amp; Tariff</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="border border-[#171717]/20 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:border-[#171717] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
