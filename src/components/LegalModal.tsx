import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  docType: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-xs"
      />
      <div className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-[#FFFDF8] border border-[#171717]/15 p-6 sm:p-9 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal document"
          className="absolute top-4 right-4 p-2 text-[#171717]/70 hover:text-[#8B1027] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027]">
          Hotel Anju Shree · Legal Information
        </p>
        <h3
          id="legal-modal-title"
          className="mt-2 font-editorial text-3xl font-medium text-[#171717]"
        >
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h3>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#171717]/80">
          {isPrivacy ? (
            <>
              <p>
                Hotel Anju Shree respects your privacy. Any stay enquiry
                information—such as guest name, contact number, email address,
                and preferred dates—is collected solely to respond to reservation
                or event requests.
              </p>
              <p>
                This website does not sell or share personal guest enquiry
                details with third-party marketers. Final privacy disclosures
                and property data-controller details will be published once
                official booking channels are activated.
              </p>
            </>
          ) : (
            <>
              <p>
                Room categories, illustrative amenities, dining concepts, and
                event spaces showcased on this website are subject to final
                property availability and written confirmation from Hotel Anju
                Shree.
              </p>
              <p>
                Check-in, check-out, cancellation, and tariff policies are
                communicated transparently by the reservations desk at the time
                of booking confirmation. Submitting an enquiry does not
                constitute a confirmed reservation until acknowledged by the
                hotel.
              </p>
            </>
          )}
        </div>

        <div className="mt-7 pt-4 border-t border-[#171717]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#8B1027] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#6E0B1E] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
