import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export type LegalDocType = 'privacy' | 'terms' | 'cancellation';

interface LegalPageProps {
  docType: LegalDocType;
  onBackHome: () => void;
  onSwitchDoc: (doc: LegalDocType) => void;
}

export function LegalPage({ docType, onBackHome, onSwitchDoc }: LegalPageProps) {
  const isPrivacy = docType === 'privacy';
  const isCancellation = docType === 'cancellation';
  const pageTitle = isPrivacy
    ? 'Privacy Policy'
    : isCancellation
      ? 'Cancellation Policy'
      : 'Terms & Conditions';

  return (
    <div className="bg-[#FFFDF8] text-[#171717] pt-28 sm:pt-32">
      {/* Main Editorial Document */}
      <main className="container-editorial max-w-4xl py-10 sm:py-16">
        <button
          type="button"
          onClick={onBackHome}
          className="group mb-8 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]/75 hover:text-[#8B1027] transition-colors cursor-pointer"
        >
          <ArrowLeft
            className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span>Back to Home</span>
        </button>
        <div className="border-b border-[#171717]/12 pb-8">
          <h1 className="type-section text-[#171717]">
            {pageTitle}
          </h1>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#777777]">
            Hotel Anju Shree · Effective 2026
          </p>
        </div>

        <article className="mt-10 space-y-8 text-[15px] leading-[1.85] text-[#171717]/85">
          {isPrivacy ? (
            <>
              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  1. Information We Collect
                </h2>
                <p>
                  When you submit a room enquiry, banquet request, or contact
                  message through Hotel Anju Shree, we collect only the details
                  you choose to provide—such as your full name, phone or
                  WhatsApp number, email address, preferred check-in and
                  check-out dates, guest count, and special stay requests.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  2. How We Use Your Details
                </h2>
                <p>
                  Your enquiry details are used strictly to respond to
                  availability requests, share room tariffs, coordinate dining or
                  banquet arrangements, and assist with your arrival at Hotel
                  Anju Shree. We never sell, rent, or trade guest information
                  with third-party advertisers.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  3. Data Security &amp; Retention
                </h2>
                <p>
                  We retain guest correspondence only for as long as needed to
                  fulfil your reservation enquiry, hospitality service, or
                  applicable legal obligations.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  4. Your Rights &amp; Contact
                </h2>
                <p>
                  You may request access to, correction of, or deletion of your
                  enquiry details at any time by contacting our front desk at{' '}
                  <span className="font-medium text-[#171717]">
                    {SITE_CONFIG.contact.emailDisplay}
                  </span>
                  .
                </p>
              </section>
            </>
          ) : isCancellation ? (
            <>
              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  1. Standard Room Reservations
                </h2>
                <p>
                  Standard room reservations may be cancelled free of charge up
                  to 48 hours prior to the scheduled check-in date. Any
                  applicable cancellation terms are also stated clearly in your
                  booking confirmation.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  2. Late Cancellations &amp; No-Shows
                </h2>
                <p>
                  Cancellations requested within 48 hours of arrival, or
                  no-shows without prior notice, may attract a retention charge
                  as communicated at the time of reservation confirmation.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  3. Date Modifications &amp; Early Departures
                </h2>
                <p>
                  Date modifications are accommodated subject to room
                  availability. Please reach out to our reservations desk at{' '}
                  <span className="font-medium text-[#171717]">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </span>{' '}
                  or{' '}
                  <span className="font-medium text-[#171717]">
                    {SITE_CONFIG.contact.emailDisplay}
                  </span>{' '}
                  in advance for assistance.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  4. Banquets &amp; Group Bookings
                </h2>
                <p>
                  Banquet, wedding, and group event reservations follow the
                  specific cancellation and rescheduling schedule outlined in
                  the signed event agreement.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  1. Reservations &amp; Enquiries
                </h2>
                <p>
                  All room categories, suites, dining experiences, and banquet
                  spaces presented on the Hotel Anju Shree website are subject to
                  real-time availability. Submitting an enquiry form prepares a
                  stay request and does not constitute a confirmed booking until
                  formally acknowledged by our reservations desk.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  2. Check-In, Check-Out &amp; Identification
                </h2>
                <p>
                  Standard check-in and check-out timings, early arrival
                  requests, and late departures are communicated at confirmation.
                  All adult guests are required to present valid government-issued
                  photo identification upon arrival in accordance with local
                  hospitality regulations.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  3. Tariffs, Cancellations &amp; Modifications
                </h2>
                <p>
                  Room tariffs, seasonal packages, and applicable taxes are
                  shared transparently at the time of booking confirmation. Any
                  modification or cancellation terms applicable to your stay or
                  banquet reservation will be stated in your confirmation
                  correspondence.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-editorial text-2xl font-medium text-[#8B1027]">
                  4. Property Conduct &amp; Care
                </h2>
                <p>
                  Hotel Anju Shree is committed to providing a peaceful,
                  welcoming environment for families, leisure guests, and
                  business travellers. Guests are requested to respect quiet
                  hours and property guidelines throughout their stay.
                </p>
              </section>
            </>
          )}
        </article>

        {/* Bottom Switcher */}
        <div className="mt-14 pt-8 border-t border-[#171717]/12 flex flex-wrap items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={onBackHome}
            className="bg-[#8B1027] px-6 py-3 font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer"
          >
            Return to Hotel Anju Shree
          </button>

          <div className="flex flex-wrap items-center gap-6">
            {docType !== 'privacy' && (
              <button
                type="button"
                onClick={() => onSwitchDoc('privacy')}
                className="font-semibold uppercase tracking-[0.16em] text-[#171717]/75 hover:text-[#8B1027] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            )}
            {docType !== 'terms' && (
              <button
                type="button"
                onClick={() => onSwitchDoc('terms')}
                className="font-semibold uppercase tracking-[0.16em] text-[#171717]/75 hover:text-[#8B1027] transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            )}
            {docType !== 'cancellation' && (
              <button
                type="button"
                onClick={() => onSwitchDoc('cancellation')}
                className="font-semibold uppercase tracking-[0.16em] text-[#171717]/75 hover:text-[#8B1027] transition-colors cursor-pointer"
              >
                Cancellation Policy
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
