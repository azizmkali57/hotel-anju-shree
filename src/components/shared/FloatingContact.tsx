import { Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export function FloatingContact() {
  const phoneHref = SITE_CONFIG.contact.phoneHref;
  const whatsappNumber = SITE_CONFIG.contact.whatsappNumber;

  if (!phoneHref && !whatsappNumber) return null;

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hello Hotel Anju Shree, I would like to enquire about a stay.'
      )}`
    : null;

  return (
    <div
      aria-label="Direct Contact Actions"
      className="fixed bottom-5 right-5 z-40 flex flex-col gap-3"
    >
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp Hotel Anju Shree"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1027]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.75 14.08c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.8 1.32 1.71 2.13 1.18 1.05 2.17 1.38 2.47 1.53.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
          </svg>
        </a>
      )}

      {phoneHref && (
        <a
          href={phoneHref}
          aria-label={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
          title={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#8B1027] text-white border border-[#D9A51B]/60 shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#6E0B1E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A51B]"
        >
          <Phone className="h-5 w-5 text-[#D9A51B]" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
