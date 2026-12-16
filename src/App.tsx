import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { AUDIENCES, CONTACT_INFO, SERVICES, type AudienceItem } from './data/studioData';

const HERO_IMAGE = '/src/assets/images/hero_sage_sculpture_1797415238721.jpg';
const STUDIO_IMAGE = '/src/assets/images/studio_creative_direction_1797415239594.jpg';

export default function App() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [studioImgError, setStudioImgError] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedAudience, setSelectedAudience] = useState<AudienceItem['id']>('Business Owners');
  const [selectedService, setSelectedService] = useState<string>('Brand Growth Strategy');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const scrollToContact = (options?: {
    audience?: AudienceItem['id'];
    service?: string;
    focusInput?: boolean;
  }) => {
    if (options?.audience) {
      setSelectedAudience(options.audience);
    }
    if (options?.service) {
      setSelectedService(options.service);
    }
    setSubmitted(false);
    setFormError(null);

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (options?.focusInput !== false) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: mailto still works directly
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      nameInputRef.current?.focus();
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Free Growth Concept Request — ${selectedAudience}`
  )}&body=${encodeURIComponent(
    `Name: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\nProfile: ${selectedAudience}\nPrimary Focus: ${selectedService}\n\nBrand & Goals:\n${notes || 'Looking to grow in the next 90 days.'}`
  )}`;

  return (
    <div id="top" className="min-h-screen bg-[#F7F6F2] text-[#111210] flex flex-col">
      {/* Top Navigation — strict 3-zone contract */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/92 backdrop-blur-md border-b border-[#E2E0D8]">
        <div className="max-w-[1220px] mx-auto px-6 sm:px-10 h-16 sm:h-20 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-sm sm:text-base font-semibold tracking-[0.18em] text-[#111210] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#465B4A]"
          >
            AIVISO STUDIO
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm text-[#4A4D48]"
          >
            <a
              href="#services"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#111210] hover:border-[#465B4A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#465B4A]"
            >
              Services
            </a>
            <a
              href="#who-we-help"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#111210] hover:border-[#465B4A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#465B4A]"
            >
              Who We Help
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#111210] hover:border-[#465B4A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#465B4A]"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToContact({ focusInput: true })}
              className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[44px] px-5 sm:px-6 py-2 text-xs sm:text-sm font-medium tracking-wide text-[#F7F6F2] bg-[#111210] hover:bg-[#3E5142] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A]"
            >
              Contact
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-[1220px] mx-auto px-6 sm:px-10 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="animate-reveal text-sm font-medium tracking-[0.06em] text-[#465B4A] mb-5">
                AI-Powered Creative Studio
              </p>

              <h1
                className="animate-reveal-delay-1 font-display font-medium text-[#111210] tracking-[-0.02em] leading-[1.05] text-balance"
                style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.75rem)' }}
              >
                Your Brand Deserves to Grow.
              </h1>

              <p className="animate-reveal-delay-2 mt-7 text-lg sm:text-xl text-[#464944] leading-[1.6] max-w-xl">
                Grow your brand in 90 days with AI-powered content, premium video production, and creative strategy.
              </p>

              <div className="animate-reveal-delay-3 mt-10 flex flex-col items-start gap-4">
                <button
                  type="button"
                  onClick={() => scrollToContact({ focusInput: true })}
                  className="group inline-flex items-center gap-3 min-h-[48px] px-7 py-3.5 text-sm sm:text-base font-medium text-[#F7F6F2] bg-[#111210] hover:bg-[#3E5142] rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A]"
                >
                  <span>Get Your Free Growth Concept</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>

                <p className="text-sm text-[#585B55] leading-relaxed max-w-md">
                  Get a free creative concept and personalized brand growth strategy designed for your business.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 animate-reveal-delay-2">
              <div className="relative h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[520px] w-full overflow-hidden rounded-sm border border-[#E2E0D8] bg-[#EAE7DF]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Sculptural travertine stone and frosted sage green glass installation in natural studio light"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#EFECE4] via-[#E4E8E2] to-[#D6DDD5] text-center">
                    <div className="w-24 h-36 border border-[#465B4A]/30 bg-[#F7F6F2]/60 rounded-sm mb-4" />
                    <span className="font-display text-lg text-[#3A4D3E]">AIVISO STUDIO</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="max-w-[1220px] mx-auto px-6 sm:px-10 py-20 sm:py-28 border-t border-[#E2E0D8]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-14 sm:mb-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.12em] text-[#465B4A] mb-3">
                Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.015em] text-[#111210] leading-[1.12] text-balance">
                Focused Creative Execution
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-base sm:text-lg text-[#4D504B] leading-relaxed max-w-xl">
                Every engagement combines creative direction and AI-accelerated production to move your brand forward in 90 days.
              </p>
            </div>
          </div>

          <div className="border-t border-[#E2E0D8]">
            {SERVICES.map((service) => (
              <button
                key={service.number}
                type="button"
                onClick={() => scrollToContact({ service: service.title, focusInput: true })}
                className="group w-full text-left py-7 sm:py-8 border-b border-[#E2E0D8] hover:border-[#465B4A] transition-colors duration-200 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A]"
              >
                <div className="md:col-span-5 flex items-baseline gap-5 sm:gap-7">
                  <span className="text-xs font-medium tabular-nums text-[#465B4A] shrink-0">
                    {service.number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium text-[#111210] group-hover:text-[#3E5142] transition-colors duration-200">
                    {service.title}
                  </h3>
                </div>

                <p className="md:col-span-6 text-sm sm:text-base text-[#525550] leading-relaxed pl-9 md:pl-0">
                  {service.summary}
                </p>

                <div className="hidden md:flex md:col-span-1 justify-end items-center text-[#525550] group-hover:text-[#3E5142]">
                  <ArrowUpRight
                    className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Who We Help Section */}
        <section
          id="who-we-help"
          className="max-w-[1220px] mx-auto px-6 sm:px-10 py-20 sm:py-28 border-t border-[#E2E0D8]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="h-full min-h-[280px] sm:min-h-[360px] w-full overflow-hidden rounded-sm border border-[#E2E0D8] bg-[#EAE7DF]">
                {!studioImgError ? (
                  <img
                    src={STUDIO_IMAGE}
                    alt="Minimalist creative direction table with cinema lens, sage ceramic vessel, and optical prism"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-10 bg-gradient-to-tr from-[#EAE8E1] to-[#DDE4DC]">
                    <span className="font-display text-lg text-[#3A4D3E]">Creative Direction &amp; Film</span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.12em] text-[#465B4A] mb-3">
                Who We Help
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.015em] text-[#111210] leading-[1.12] mb-10 text-balance">
                Built for Leaders Ready to Stand Out
              </h2>

              <div className="border-t border-[#E2E0D8]">
                {AUDIENCES.map((audience) => (
                  <button
                    key={audience.id}
                    type="button"
                    onClick={() => scrollToContact({ audience: audience.id, focusInput: true })}
                    className="group w-full text-left py-6 border-b border-[#E2E0D8] hover:border-[#465B4A] transition-colors duration-200 flex items-start justify-between gap-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A]"
                  >
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-medium text-[#111210] group-hover:text-[#3E5142] transition-colors duration-200">
                        {audience.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#525550] leading-relaxed">
                        {audience.summary}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 mt-1.5 shrink-0 text-[#465B4A] opacity-50 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Conversion Section */}
        <section
          id="contact"
          className="border-t border-[#E2E0D8] bg-[#F1EFE9]"
        >
          <div className="max-w-[1220px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column — Direct Invitation & Channels */}
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.12em] text-[#465B4A] mb-3">
                  Start the Conversation
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.015em] text-[#111210] leading-[1.1] text-balance">
                  Ready to Grow Your Brand? Let&apos;s Talk.
                </h2>
                <p className="mt-5 text-base text-[#4D504B] leading-relaxed max-w-md">
                  Get a free creative concept and personalized brand growth strategy designed for your business.
                </p>

                <div className="mt-10 pt-8 border-t border-[#DCDAD2] space-y-5">
                  <div>
                    <span className="block text-xs text-[#5B5E58] mb-1.5">Email</span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-base font-medium text-[#111210] hover:text-[#3E5142] underline underline-offset-4 decoration-[#465B4A]/40 hover:decoration-[#3E5142] transition-colors duration-200"
                      >
                        {CONTACT_INFO.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy studio email address"
                        className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 text-xs font-medium text-[#465B4A] hover:text-[#111210] border border-[#D4D2C9] hover:border-[#465B4A] rounded-sm bg-[#F7F6F2] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A]"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs text-[#5B5E58] mb-1.5">Instagram</span>
                    <a
                      href={CONTACT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-base font-medium text-[#111210] hover:text-[#3E5142] underline underline-offset-4 decoration-[#465B4A]/40 hover:decoration-[#3E5142] transition-colors duration-200"
                    >
                      <span>{CONTACT_INFO.instagramHandle}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column — Conversion Form */}
              <div className="lg:col-span-7">
                <div className="bg-[#F7F6F2] border border-[#DFDDD4] rounded-sm p-6 sm:p-10">
                  {submitted ? (
                    <div className="py-6 space-y-6">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#3E5142]">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Concept Request Prepared</span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#111210]">
                        Thank you, {name.trim()}.
                      </h3>

                      <p className="text-sm sm:text-base text-[#4D504B] leading-relaxed max-w-lg">
                        We have prepared your personalized growth concept brief for{' '}
                        <span className="font-medium text-[#111210]">{selectedAudience}</span>{' '}
                        focused on{' '}
                        <span className="font-medium text-[#111210]">{selectedService}</span>.
                        Send it directly to our studio inbox to receive your 90-day concept.
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 text-sm font-medium text-[#F7F6F2] bg-[#111210] hover:bg-[#3E5142] rounded-sm transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A]"
                        >
                          <span>Send via Email</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="inline-flex items-center min-h-[46px] px-5 py-3 text-sm font-medium text-[#4A4D48] hover:text-[#111210] border border-[#D8D6CD] hover:border-[#111210] rounded-sm transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A]"
                        >
                          Edit Details
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-[#3B3E3A] mb-2"
                          >
                            Your Name
                          </label>
                          <input
                            ref={nameInputRef}
                            id="contact-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Morgan"
                            required
                            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#D8D6CD] focus:border-[#465B4A] rounded-sm text-[#111210] placeholder:text-[#8C8F89] outline-none transition-colors duration-200"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-[#3B3E3A] mb-2"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@brand.com"
                            required
                            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#D8D6CD] focus:border-[#465B4A] rounded-sm text-[#111210] placeholder:text-[#8C8F89] outline-none transition-colors duration-200"
                          />
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-medium text-[#3B3E3A] mb-2.5">
                          I am a
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {AUDIENCES.map((item) => {
                            const active = selectedAudience === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setSelectedAudience(item.id)}
                                aria-pressed={active}
                                className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-medium rounded-sm border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A] ${
                                  active
                                    ? 'bg-[#3E5142] text-[#F7F6F2] border-[#3E5142]'
                                    : 'bg-white text-[#3B3E3A] border-[#D8D6CD] hover:border-[#465B4A]'
                                }`}
                              >
                                {item.title}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-xs font-medium text-[#3B3E3A] mb-2"
                        >
                          Primary Focus
                        </label>
                        <select
                          id="contact-service"
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#D8D6CD] focus:border-[#465B4A] rounded-sm text-[#111210] outline-none transition-colors duration-200"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.number} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="Full 90-Day Growth Partnership">
                            Full 90-Day Growth Partnership
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-notes"
                          className="block text-xs font-medium text-[#3B3E3A] mb-2"
                        >
                          Brand or Goal <span className="text-[#72756F] font-normal">(Optional)</span>
                        </label>
                        <textarea
                          id="contact-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Share your website, social handle, or 90-day goal."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D6CD] focus:border-[#465B4A] rounded-sm text-[#111210] placeholder:text-[#8C8F89] outline-none transition-colors duration-200 resize-y"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-medium text-[#8C2D19]">
                          {formError}
                        </p>
                      )}

                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <button
                          type="submit"
                          className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 text-sm font-medium text-[#F7F6F2] bg-[#111210] hover:bg-[#3E5142] rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465B4A]"
                        >
                          <span>Get Your Free Growth Concept</span>
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E0D8] bg-[#F7F6F2]">
        <div className="max-w-[1220px] mx-auto px-6 sm:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm font-medium text-[#111210] tracking-wide">
            AIVISO STUDIO — Creative Thinking. AI Technology. Business Growth.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#525550]">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="hover:text-[#111210] transition-colors duration-200"
            >
              {CONTACT_INFO.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111210] transition-colors duration-200"
            >
              {CONTACT_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
