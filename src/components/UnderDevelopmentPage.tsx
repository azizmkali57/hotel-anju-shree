import { ArrowLeft, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface UnderDevelopmentPageProps {
  pageTitle: string;
  onBackHome: () => void;
  onContact: () => void;
}

export function UnderDevelopmentPage({
  pageTitle,
  onBackHome,
  onContact,
}: UnderDevelopmentPageProps) {
  return (
    <div className="bg-[#FFFDF8] text-[#171717] pt-28 sm:pt-32">
      <main className="container-editorial py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl border border-[#171717]/12 bg-white p-8 sm:p-14 lg:p-16 text-center">
          <img
            src={SITE_CONFIG.brand.logoSrc}
            alt={SITE_CONFIG.brand.logoAlt}
            className="mx-auto h-14 sm:h-16 w-auto object-contain"
          />

          <div className="mx-auto mt-6 h-[1px] w-16 bg-[#D9A51B]" />

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B1027]">
            Under Development
          </p>

          <h1 className="mt-3 type-section text-[#171717]">
            {pageTitle}
          </h1>

          <p className="mx-auto mt-5 max-w-xl type-body text-[#777777]">
            This dedicated page is currently being crafted for Hotel Anju Shree.
            In the meantime, you can explore highlights on our homepage or reach
            our reservations desk directly.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="group inline-flex items-center justify-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
            >
              <ArrowLeft
                className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Back to Home</span>
            </button>

            <button
              type="button"
              onClick={onContact}
              className="inline-flex items-center justify-center gap-2 border border-[#171717]/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:border-[#8B1027] hover:text-[#8B1027] cursor-pointer"
            >
              <Mail className="h-4 w-4 text-[#8B1027]" aria-hidden="true" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
