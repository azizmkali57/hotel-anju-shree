import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HOTEL_IMAGES } from '../config/images';
import {
  SENSORY_ITEMS,
  SPA_FAQS,
  SPA_HERO,
  SPA_INTRO,
  WELLNESS_RITUALS,
} from '../data/spaWellnessData';
import { gsap, MOTION_EASE, MOTION_MEDIA } from '../motion/gsapSetup';

export function SpaWellnessPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const [activeSenseId, setActiveSenseId] = useState(SENSORY_ITEMS[0].id);
  const activeSense =
    SENSORY_ITEMS.find((s) => s.id === activeSenseId) ?? SENSORY_ITEMS[0];

  const [openFaqId, setOpenFaqId] = useState<string | null>(SPA_FAQS[0].id);

  // Enquiry form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [guests, setGuests] = useState('1');
  const [experience, setExperience] = useState(WELLNESS_RITUALS[0].name);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(MOTION_MEDIA.motionSafe, () => {
        const heroTl = gsap.timeline({ defaults: { ease: MOTION_EASE.reveal } });
        heroTl
          .from('.sp-hero-img', {
            scale: 1.08,
            duration: 1.9,
            ease: MOTION_EASE.editorial,
            clearProps: 'transform',
          })
          .from(
            '.sp-hero-line',
            {
              yPercent: 105,
              duration: 1.05,
              stagger: 0.12,
              clearProps: 'transform',
            },
            0.25
          )
          .from(
            '.sp-hero-fade',
            {
              y: 16,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: MOTION_EASE.smooth,
              clearProps: 'transform,opacity',
            },
            0.55
          );

        gsap.from('.sp-intro-img', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.15,
          ease: MOTION_EASE.reveal,
          immediateRender: false,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: '.sp-intro-sec',
            start: 'top 78%',
            once: true,
          },
        });

        WELLNESS_RITUALS.forEach((r, idx) => {
          gsap.from(`.sp-ritual-img-${r.id}`, {
            clipPath:
              idx % 2 === 0
                ? 'inset(0% 100% 0% 0%)'
                : 'inset(0% 0% 0% 100%)',
            duration: 1.15,
            ease: MOTION_EASE.reveal,
            immediateRender: false,
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: `.sp-ritual-block-${r.id}`,
              start: 'top 80%',
              once: true,
            },
          });
        });
      });
    }, pageRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const jumpToEnquiry = (ritualName: string) => {
    setExperience(ritualName);
    setSubmitted(false);
    document
      .querySelector('#wellness-enquiry')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setFormError('Please provide a contact number or email address.');
      return;
    }
    setFormError(null);
    if (SITE_CONFIG.contact.whatsappNumber) {
      window.open(
        `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
          summaryText
        )}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
    setSubmitted(true);
  };

  const summaryText = [
    'Hotel Anju Shree — Spa & Wellness Enquiry',
    `Name: ${fullName}`,
    phone ? `Phone: ${phone}` : null,
    email ? `Email: ${email}` : null,
    preferredDate ? `Preferred Date: ${preferredDate}` : null,
    `Guests: ${guests}`,
    `Interested Experience: ${experience}`,
    message ? `Message: ${message}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = SITE_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        summaryText
      )}`
    : null;

  return (
    <div ref={pageRef} className="bg-[#FFFDF8] text-[#171717]">
      {/* 01. HERO — A QUIETER KIND OF LUXURY */}
      <section className="relative min-h-[84vh] w-full flex flex-col justify-end overflow-hidden bg-[#171717]">
        <img
          src={SPA_HERO.image.src}
          alt={SPA_HERO.image.alt}
          fetchPriority="high"
          className="sp-hero-img absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/35 to-black/42"
        />

        <div className="container-editorial relative z-10 pt-32 pb-20 sm:pb-24 lg:pb-28">
          <div className="max-w-3xl">
            <h1 className="type-hero text-white">
              <span className="line-mask">
                <span className="sp-hero-line line-inner italic font-normal">
                  {SPA_HERO.heading}
                </span>
              </span>
            </h1>

            <p className="sp-hero-fade mt-6 max-w-xl type-body font-light text-[#FFFDF8]/88">
              {SPA_HERO.description}
            </p>

            <div className="sp-hero-fade mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#wellness-rituals"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#wellness-rituals')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E]"
              >
                <span>{SPA_HERO.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => jumpToEnquiry(WELLNESS_RITUALS[0].name)}
                className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-xs px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white border border-white/35 transition-colors hover:bg-white hover:text-[#171717] cursor-pointer"
              >
                <span>{SPA_HERO.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 02. INTRODUCTION — THE SPACE BETWEEN MOMENTS */}
      <section className="sp-intro-sec bg-white py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="type-section text-[#171717]">
                {SPA_INTRO.headingLine1}{' '}
                <span className="block italic text-[#8B1027]">
                  {SPA_INTRO.headingLine2}
                </span>
              </h2>
              <div className="h-[1px] w-16 bg-[#D9A51B]" />
              <p className="type-body text-[#171717]/80">{SPA_INTRO.body}</p>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="sp-intro-img overflow-hidden bg-[#F8F4EC]">
                <img
                  src={SPA_INTRO.primaryImage.src}
                  alt={SPA_INTRO.primaryImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. WELLNESS EXPERIENCES — EXPLORE THE RITUALS */}
      <section id="wellness-rituals" className="bg-[#FFFDF8] py-16 sm:py-24">
        <div className="container-editorial space-y-16 sm:space-y-24">
          {WELLNESS_RITUALS.map((ritual, idx) => {
            const imgLeft = idx % 2 === 0;
            return (
              <article
                key={ritual.id}
                className={`sp-ritual-block-${ritual.id} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center`}
              >
                <div
                  className={`lg:col-span-7 ${
                    imgLeft ? '' : 'lg:order-2'
                  } sp-ritual-img-${ritual.id} overflow-hidden bg-[#F8F4EC]`}
                >
                  <img
                    src={ritual.image.src}
                    alt={ritual.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                <div
                  className={`lg:col-span-5 ${
                    imgLeft ? '' : 'lg:order-1'
                  } space-y-5`}
                >
                  <span className="block text-xs font-semibold tracking-[0.22em] text-[#8B1027]">
                    {ritual.number}
                  </span>
                  <h2 className="type-room text-[#171717]">{ritual.name}</h2>
                  <p className="type-body text-[#171717]/80">
                    {ritual.description}
                  </p>
                  <p className="text-xs italic text-[#777777]">{ritual.note}</p>
                  <button
                    type="button"
                    onClick={() => jumpToEnquiry(ritual.name)}
                    className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer"
                  >
                    <span>Enquire About {ritual.name}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 04. BEYOND THE TREATMENT */}
      <section className="bg-white py-16 sm:py-24 border-y border-[#171717]/8">
        <div className="container-editorial space-y-8">
          <h2 className="type-section text-[#171717]">
            Beyond the <span className="italic text-[#8B1027]">Treatment.</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 overflow-hidden bg-[#F8F4EC]">
              <img
                src={HOTEL_IMAGES.gallery.lounge.src}
                alt={HOTEL_IMAGES.gallery.lounge.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-4 space-y-5">
              <div className="overflow-hidden bg-[#F8F4EC]">
                <img
                  src={HOTEL_IMAGES.rooms.deluxe.src}
                  alt={HOTEL_IMAGES.rooms.deluxe.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="text-sm leading-relaxed text-[#777777]">
                Warm linens, soft ambient light, botanical stillness and quiet
                spaces prepared for unhurried rest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05. A SANCTUARY FOR EVERY SENSE */}
      <section className="bg-[#F8F4EC] py-16 sm:py-24">
        <div className="container-editorial">
          <h2 className="type-section text-[#171717] mb-10">
            A Sanctuary for{' '}
            <span className="italic text-[#8B1027]">Every Sense</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 divide-y divide-[#171717]/10 border-y border-[#171717]/10">
              {SENSORY_ITEMS.map((sense) => {
                const isActive = sense.id === activeSense.id;
                return (
                  <button
                    key={sense.id}
                    type="button"
                    onClick={() => setActiveSenseId(sense.id)}
                    onMouseEnter={() => setActiveSenseId(sense.id)}
                    className="w-full py-4 text-left flex items-center justify-between cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`font-editorial text-2xl sm:text-3xl font-medium transition-colors ${
                        isActive
                          ? 'text-[#8B1027] italic'
                          : 'text-[#171717] hover:text-[#8B1027]'
                      }`}
                    >
                      {sense.label}
                    </span>
                    <span
                      className={`h-[1px] transition-all duration-300 ${
                        isActive ? 'w-10 bg-[#D9A51B]' : 'w-4 bg-[#171717]/20'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="overflow-hidden bg-white">
                <img
                  key={activeSense.image.src}
                  src={activeSense.image.src}
                  alt={activeSense.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <p className="font-editorial text-2xl italic text-[#8B1027]">
                {activeSense.label}
              </p>
              <p className="type-body text-[#171717]/80">
                {activeSense.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 06. LET TIME DRIFT — POOL & RELAXATION PAUSE */}
      <section className="relative overflow-hidden bg-[#171717] py-24 sm:py-32">
        <img
          src={HOTEL_IMAGES.ctaStay.src}
          alt={HOTEL_IMAGES.ctaStay.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/70"
        />
        <div className="container-editorial relative z-10 text-center max-w-3xl">
          <h2 className="type-hero text-white italic font-normal">
            Let Time Drift.
          </h2>
          <p className="mx-auto mt-5 max-w-xl type-body font-light text-[#FFFDF8]/88">
            Take an unhurried pause beside tranquil water and open-air
            courtyards between your wellness experiences.
          </p>
        </div>
      </section>

      {/* 07. YOUR WELLNESS JOURNEY — PERSONALISED ENQUIRY */}
      <section id="wellness-enquiry" className="bg-white py-16 sm:py-24">
        <div className="container-editorial max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="type-section text-[#171717]">
              Your Time to{' '}
              <span className="italic text-[#8B1027]">Unwind.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl type-body text-[#777777]">
              Tell us how you would like to experience wellness. Our team will
              help you explore the available treatments and experiences.
            </p>
          </div>

          {submitted ? (
            <div className="border border-[#171717]/12 bg-[#FFFDF8] p-8 space-y-5">
              <div className="flex items-center gap-3 text-[#8B1027]">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                  Wellness Enquiry Prepared
                </h3>
              </div>
              <pre className="whitespace-pre-wrap bg-white border border-[#171717]/10 p-5 text-xs font-sans text-[#171717]/85 leading-relaxed">
                {summaryText}
              </pre>
              <div className="flex flex-wrap gap-3">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#8B1027] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D9A51B]" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="border border-[#171717]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] cursor-pointer"
                >
                  Edit Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#171717]/12 bg-[#FFFDF8] p-6 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="sp-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="sp-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="sp-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Contact Number *
                  </label>
                  <input
                    id="sp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label
                    htmlFor="sp-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="sp-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sp-date"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="sp-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none cursor-pointer"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sp-guests"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                  >
                    Guests
                  </label>
                  <input
                    id="sp-guests"
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="sp-exp"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                >
                  Interested Experience
                </label>
                <select
                  id="sp-exp"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none cursor-pointer"
                >
                  {WELLNESS_RITUALS.map((r) => (
                    <option key={r.id} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sp-msg"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-2"
                >
                  Additional Message
                </label>
                <textarea
                  id="sp-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred timing or any questions..."
                  className="w-full border-b border-[#171717]/20 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#8B1027] focus:outline-none resize-none"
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

              <button
                type="submit"
                className="group inline-flex items-center gap-2.5 bg-[#8B1027] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#6E0B1E] transition-colors cursor-pointer"
              >
                <span>Enquire About Wellness</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 08. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#FFFDF8] py-16 sm:py-20 border-t border-[#171717]/8">
        <div className="container-editorial max-w-4xl">
          <h2 className="type-section text-[#171717] mb-10">
            Frequently Asked{' '}
            <span className="italic text-[#8B1027]">Questions</span>
          </h2>

          <div className="divide-y divide-[#171717]/12 border-y border-[#171717]/12">
            {SPA_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-editorial text-xl sm:text-2xl font-medium text-[#171717]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-[#8B1027]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-[#777777]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 09. FINAL CINEMATIC SECTION — GIVE YOURSELF THE MOMENT */}
      <section className="relative overflow-hidden bg-[#171717] py-20 sm:py-28">
        <img
          src={HOTEL_IMAGES.intro.src}
          alt={HOTEL_IMAGES.intro.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/92 via-[#171717]/74 to-[#8B1027]/40"
        />

        <div className="container-editorial relative z-10 max-w-3xl">
          <h2 className="type-hero text-white">
            Make Room for{' '}
            <span className="italic font-normal text-[#FFFDF8]/95">
              Wellbeing.
            </span>
          </h2>
          <p className="mt-5 max-w-xl type-body font-light text-[#FFFDF8]/85">
            Sometimes, the greatest luxury is simply having time for yourself.
          </p>
          <div className="mt-9">
            <button
              type="button"
              onClick={() => jumpToEnquiry(WELLNESS_RITUALS[0].name)}
              className="group inline-flex items-center gap-3 bg-[#8B1027] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white border border-[#D9A51B]/45 transition-colors hover:bg-[#6E0B1E] cursor-pointer"
            >
              <span>Enquire About Your Experience</span>
              <ArrowRight
                className="h-4 w-4 text-[#D9A51B] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
