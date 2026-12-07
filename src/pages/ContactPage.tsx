import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  AlertCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface ContactPageProps {
  onBackHome: () => void;
}

const TOPICS = [
  'Room Reservation',
  'Banquets & Events',
  'Dining & Restaurant',
  'Corporate & Conferences',
  'General Enquiry',
] as const;

export function ContactPage({ onBackHome }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setError('Please provide a phone number or email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please share a brief message or enquiry.');
      return;
    }
    setError(null);
    if (SITE_CONFIG.contact.whatsappNumber) {
      const summary = [
        'Hotel Anju Shree — Contact Enquiry',
        `Name: ${name}`,
        `Phone: ${phone || 'Not provided'}`,
        email ? `Email: ${email}` : null,
        `Topic: ${topic}`,
        `Message: ${message}`,
      ]
        .filter(Boolean)
        .join('\n');
      window.open(
        `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
          summary
        )}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FFFDF8] text-[#171717] pt-28 sm:pt-32">
      {/* Main Swiss Editorial Contact Layout */}
      <main className="container-editorial py-10 sm:py-16 lg:py-20">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column — Direct Information */}
          <div className="lg:col-span-5">
            <h1 className="type-section text-[#171717]">
              Get in Touch{' '}
              <span className="block italic text-[#8B1027]">
                with Hotel Anju Shree
              </span>
            </h1>

            <p className="mt-5 type-body text-[#777777] max-w-md">
              Simple, direct assistance for room reservations, family
              celebrations, dining bookings, and corporate stays.
            </p>

            <div className="mt-10 divide-y divide-[#171717]/10 border-y border-[#171717]/10">
              {/* Address */}
              <div className="py-6 flex items-start gap-4">
                <MapPin
                  className="h-5 w-5 shrink-0 text-[#8B1027] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
                    Address
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#171717]">
                    {SITE_CONFIG.contact.addressLine1}
                  </p>
                  <p className="text-xs text-[#777777] mt-0.5">
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                  <a
                    href={SITE_CONFIG.contact.googleMapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B1027] hover:text-[#6E0B1E]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#D9A51B]" aria-hidden="true" />
                    <span>Open Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="py-6 flex items-start gap-4">
                <Phone
                  className="h-5 w-5 shrink-0 text-[#8B1027] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
                    Reservations &amp; Front Desk
                  </p>
                  {SITE_CONFIG.contact.phoneHref ? (
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="mt-1.5 inline-block text-sm font-medium text-[#171717] hover:text-[#8B1027]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-sm font-medium text-[#171717]">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="py-6 flex items-start gap-4">
                <Mail
                  className="h-5 w-5 shrink-0 text-[#8B1027] mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
                    Email
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#171717]">
                    {SITE_CONFIG.contact.emailDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Clean Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#171717]/10 p-6 sm:p-10 lg:p-12">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
              Send a Direct Message
            </h2>
            <p className="mt-2 text-sm text-[#777777]">
              Share your dates or enquiry details and our hospitality desk will
              assist you promptly.
            </p>

            {submitted ? (
              <div className="mt-8 border border-[#171717]/12 bg-[#FFFDF8] p-6 space-y-4">
                <div className="flex items-center gap-3 text-[#8B1027]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                    Message Prepared
                  </h3>
                </div>
                <p className="text-sm text-[#171717]/80 leading-relaxed">
                  Thank you, <strong>{name}</strong>. Your{' '}
                  <strong>{topic}</strong> enquiry has been recorded.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="border border-[#171717]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:border-[#8B1027] hover:text-[#8B1027] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="bg-[#8B1027] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#6E0B1E] cursor-pointer"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none cursor-pointer"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Preferred dates, guest count, or any questions..."
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none resize-none"
                    required
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 text-xs font-medium text-[#8B1027]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="pt-3">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
