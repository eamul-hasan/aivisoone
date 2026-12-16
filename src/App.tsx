import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { AUDIENCES, STUDIO_EMAIL, STUDIO_INSTAGRAM_URL } from './data/studioData';

const HERO_IMAGE = '/src/assets/images/hero_studio_production_1797418121544.jpg';

export default function App() {
  const [heroImgError, setHeroImgError] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [brandName, setBrandName] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'sent' | 'needs_activation'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const fullNameInputRef = useRef<HTMLInputElement>(null);

  const scrollToContact = (prefillNote?: string) => {
    if (prefillNote && !message.trim()) {
      setMessage(prefillNote);
    }
    setSubmissionStatus('idle');
    setFormError(null);

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    window.setTimeout(() => {
      fullNameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked; mailto link remains directly clickable
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedBrand = brandName.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your full name.');
      fullNameInputRef.current?.focus();
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (!trimmedBrand) {
      setFormError('Please enter your business or brand name.');
      return;
    }

    if (!trimmedMessage) {
      setFormError('Please share a brief message about your brand.');
      return;
    }

    if (honeypot) {
      setSubmissionStatus('sent');
      return;
    }

    setFormError(null);
    setSubmitting(true);

    try {
      const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `Free Brand Growth Concept — ${trimmedBrand}`,
            from_name: trimmedName,
            email: trimmedEmail,
            brand: trimmedBrand,
            message: trimmedMessage,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Unable to send request.');
        }
        setSubmissionStatus('sent');
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${STUDIO_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            'Business/Brand Name': trimmedBrand,
            message: trimmedMessage,
            _subject: `Free Brand Growth Concept — ${trimmedBrand}`,
            _template: 'table',
            _captcha: 'false',
            _honey: '',
          }),
        });

        const data = await res.json();
        const isSuccess = data?.success === true || data?.success === 'true';
        const rawMsg = typeof data?.message === 'string' ? data.message.toLowerCase() : '';

        if (isSuccess) {
          setSubmissionStatus('sent');
        } else if (rawMsg.includes('activat')) {
          setSubmissionStatus('needs_activation');
        } else {
          throw new Error(data?.message || 'Unable to deliver your request right now.');
        }
      }
    } catch {
      setFormError(
        `Could not send automatically right now. Please try again or email ${STUDIO_EMAIL} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    `Free Brand Growth Concept — ${brandName.trim() || fullName.trim()}`
  )}&body=${encodeURIComponent(
    `Full Name: ${fullName.trim()}\nEmail Address: ${email.trim()}\nBusiness/Brand Name: ${brandName.trim()}\n\nMessage:\n${message.trim()}`
  )}`;

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F4] text-[#161513] flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/92 backdrop-blur-md border-b border-[#E5DFD2]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 h-16 sm:h-20 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-sm sm:text-base font-semibold tracking-[0.2em] text-[#161513] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E7242]"
          >
            AIVISO STUDIO
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm text-[#4C4943]"
          >
            <a
              href="#who-we-work-with"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#161513] hover:border-[#B99B67] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E7242]"
            >
              Who We Work With
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#161513] hover:border-[#B99B67] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E7242]"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToContact()}
              className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[44px] px-5 sm:px-6 py-2 text-xs sm:text-sm font-medium tracking-wide text-[#FAF8F4] bg-[#161513] hover:bg-[#8E7242] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7242]"
            >
              Get Free Concept
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(185,155,103,0.14),transparent_60%)]">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="animate-reveal text-sm font-medium tracking-[0.08em] text-[#8E7242] mb-5">
                  AI-Powered Creative Agency
                </p>

                <h1
                  className="animate-reveal-delay-1 font-display font-medium text-[#161513] tracking-[-0.02em] leading-[1.04] text-balance"
                  style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5rem)' }}
                >
                  Grow Your Brand in 90 Days.
                </h1>

                <p className="animate-reveal-delay-2 mt-7 text-lg sm:text-xl text-[#4C4943] leading-[1.65] max-w-xl">
                  Get a FREE brand growth concept and creative strategy powered by AI content to help your business attract attention, build trust, and grow.
                </p>

                <div className="animate-reveal-delay-3 mt-10">
                  <button
                    type="button"
                    onClick={() => scrollToContact()}
                    className="group inline-flex items-center gap-3 min-h-[50px] px-8 py-3.5 text-sm sm:text-base font-medium text-[#FAF8F4] bg-[#161513] hover:bg-[#8E7242] rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7242]"
                  >
                    <span>Get Your Free Concept</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#D8C5A0] group-hover:text-[#FAF8F4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 animate-reveal-delay-2">
                <div className="relative h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] w-full overflow-hidden rounded-sm border border-[#E5DFD2] bg-gradient-to-br from-[#F3EFE6] to-[#EAE3D4]">
                  {!heroImgError ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Luxury creative studio production setup with a cinema camera filming a product bottle alongside a laptop on a stone desk"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#F5F1E8] via-[#EDE5D4] to-[#E3D6BC] text-center">
                      <div className="w-24 h-36 border border-[#8E7242]/40 bg-[#FAF8F4]/70 rounded-sm mb-4" />
                      <span className="font-display text-lg text-[#161513]">AIVISO STUDIO</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Work With Section */}
        <section
          id="who-we-work-with"
          className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-24 border-t border-[#E5DFD2]"
        >
          <div className="mb-12 sm:mb-14">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E7242] mb-3">
              Who We Work With
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.015em] text-[#161513] leading-[1.12] text-balance">
              Built for Ambitious Voices
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l-0 md:border-l border-[#E5DFD2]">
            {AUDIENCES.map((audience) => (
              <button
                key={audience.number}
                type="button"
                onClick={() =>
                  scrollToContact(`Interested in a 90-day brand growth concept for: ${audience.title}.`)
                }
                className="group text-left p-7 sm:p-9 border-b md:border-r border-[#E5DFD2] bg-transparent hover:bg-[#F3EFE6]/80 transition-colors duration-200 flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7242]"
              >
                <div>
                  <span className="block text-xs font-medium tabular-nums text-[#8E7242] mb-4">
                    {audience.number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium text-[#161513] group-hover:text-[#7A6035] transition-colors duration-200">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4C4943] leading-relaxed">
                    {audience.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E7242] group-hover:text-[#161513] transition-colors duration-200">
                  <span>Get Free Concept</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-[#E5DFD2] bg-gradient-to-b from-[#F3EFE6] to-[#FAF8F4]"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.14em] text-[#8E7242] mb-3">
                  Contact
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-medium tracking-[-0.015em] text-[#161513] leading-[1.1] text-balance">
                  Let&apos;s Grow Your Brand Together.
                </h2>
                <p className="mt-5 text-base sm:text-lg text-[#4C4943] leading-relaxed max-w-md">
                  Tell us about your business and get your free creative concept.
                </p>

                <div className="mt-10 pt-8 border-t border-[#E2DBCD]">
                  <span className="block text-xs font-medium text-[#6B665D] mb-2">
                    Email
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="text-base font-medium text-[#161513] hover:text-[#7A6035] underline underline-offset-4 decoration-[#B99B67] hover:decoration-[#7A6035] transition-colors duration-200"
                    >
                      {STUDIO_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 text-xs font-medium text-[#7A6035] hover:text-[#161513] border border-[#DDD5C5] hover:border-[#8E7242] rounded-sm bg-[#FAF8F4] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7242]"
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
              </div>

              {/* Right Column — Contact Form */}
              <div className="lg:col-span-7">
                <div className="bg-[#FAF8F4] border border-[#E2DBCD] rounded-sm p-6 sm:p-10">
                  {submissionStatus !== 'idle' ? (
                    <div className="py-4 space-y-6">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#7A6035]">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {submissionStatus === 'sent'
                            ? 'Concept Request Sent'
                            : 'One-Time Inbox Activation Sent'}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#161513]">
                        Thank you, {fullName.trim()}.
                      </h3>

                      {submissionStatus === 'sent' ? (
                        <p className="text-sm sm:text-base text-[#4C4943] leading-relaxed max-w-lg">
                          Your free brand growth concept request for{' '}
                          <span className="font-medium text-[#161513]">{brandName.trim()}</span>{' '}
                          has been delivered to our studio. We will review your message and reply to{' '}
                          <span className="font-medium text-[#161513]">{email.trim()}</span>{' '}
                          shortly.
                        </p>
                      ) : (
                        <p className="text-sm sm:text-base text-[#4C4943] leading-relaxed max-w-lg">
                          FormSubmit has sent a one-time activation email to{' '}
                          <span className="font-medium text-[#161513]">{STUDIO_EMAIL}</span>.
                          Open that email and click <strong>Activate Form</strong> so all future submissions arrive automatically—or send this inquiry directly right now below.
                        </p>
                      )}

                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        {submissionStatus === 'needs_activation' && (
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 text-sm font-medium text-[#FAF8F4] bg-[#161513] hover:bg-[#8E7242] rounded-sm transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7242]"
                          >
                            <span>Send Directly via Email</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            setFullName('');
                            setEmail('');
                            setBrandName('');
                            setMessage('');
                            setSubmissionStatus('idle');
                          }}
                          className="inline-flex items-center min-h-[48px] px-5 py-3 text-sm font-medium text-[#4C4943] hover:text-[#161513] border border-[#DDD5C5] hover:border-[#161513] rounded-sm transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7242]"
                        >
                          Submit Another Request
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                      <input
                        type="text"
                        name="_honey"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="hidden"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="full-name"
                            className="block text-xs font-medium text-[#3D3A35] mb-2"
                          >
                            Full Name
                          </label>
                          <input
                            ref={fullNameInputRef}
                            id="full-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Jordan Taylor"
                            required
                            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#DED7C8] focus:border-[#8E7242] rounded-sm text-[#161513] placeholder:text-[#969084] outline-none transition-colors duration-200"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email-address"
                            className="block text-xs font-medium text-[#3D3A35] mb-2"
                          >
                            Email Address
                          </label>
                          <input
                            id="email-address"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            required
                            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#DED7C8] focus:border-[#8E7242] rounded-sm text-[#161513] placeholder:text-[#969084] outline-none transition-colors duration-200"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="brand-name"
                          className="block text-xs font-medium text-[#3D3A35] mb-2"
                        >
                          Business/Brand Name
                        </label>
                        <input
                          id="brand-name"
                          type="text"
                          value={brandName}
                          onChange={(e) => setBrandName(e.target.value)}
                          placeholder="Your business or creator brand"
                          required
                          className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#DED7C8] focus:border-[#8E7242] rounded-sm text-[#161513] placeholder:text-[#969084] outline-none transition-colors duration-200"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-medium text-[#3D3A35] mb-2"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your business and 90-day growth goals."
                          required
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DED7C8] focus:border-[#8E7242] rounded-sm text-[#161513] placeholder:text-[#969084] outline-none transition-colors duration-200 resize-y"
                        />
                      </div>

                      {formError && (
                        <div role="alert" className="space-y-2">
                          <p className="text-xs font-medium text-[#8C2D19]">{formError}</p>
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#8E7242] hover:text-[#161513] underline underline-offset-4"
                          >
                            <span>Open in your email app instead</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      )}

                      <div className="pt-1">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[50px] px-8 py-3.5 text-sm font-medium text-[#FAF8F4] bg-[#161513] hover:bg-[#8E7242] disabled:opacity-60 disabled:cursor-not-allowed rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7242]"
                        >
                          <span>{submitting ? 'Sending Request...' : 'Get My Free Concept'}</span>
                          <ArrowUpRight
                            className="w-4 h-4 text-[#D8C5A0] group-hover:text-[#FAF8F4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
      <footer className="border-t border-[#E5DFD2] bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm font-medium tracking-[0.14em] text-[#161513]">
            AIVISO STUDIO
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#4C4943]">
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="hover:text-[#8E7242] transition-colors duration-200"
            >
              {STUDIO_EMAIL}
            </a>
            <span aria-hidden="true" className="text-[#B99B67]">
              ·
            </span>
            <a
              href={STUDIO_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#8E7242] transition-colors duration-200"
            >
              <span>Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
