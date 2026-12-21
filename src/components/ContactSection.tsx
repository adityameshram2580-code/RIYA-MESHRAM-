import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { INQUIRY_PROJECT_TYPES, SITE_CONFIG } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  selectedProjectType: string;
  onProjectTypeChange: (value: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  companyName: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedProjectType,
  onProjectTypeChange,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    companyName: '',
    projectType: selectedProjectType || INQUIRY_PROJECT_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [draftReady, setDraftReady] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (selectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: selectedProjectType }));
    }
  }, [selectedProjectType]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard API may be blocked in restricted iframes; silently ignore
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a short message (at least 10 characters).';
    }
    return next;
  };

  const buildEmailBody = () => {
    return [
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Company / Brand: ${form.companyName.trim() || 'Not specified'}`,
      `Project Type: ${form.projectType}`,
      '',
      'Message:',
      form.message.trim(),
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setDraftReady(null);
      return;
    }

    const subject = `Portfolio Inquiry: ${form.projectType} — ${form.fullName.trim()}`;
    const body = buildEmailBody();
    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setDraftReady(body);
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="relative bg-[#080808] py-20 md:py-28 border-b border-[#303030]/60"
    >
      {/* Subtle crimson ambient horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(229, 9, 20, 0.14) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-3xl mb-12 md:mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
              Get In Touch
            </p>
            <h2
              className="mt-2 font-display font-extrabold uppercase tracking-tight text-white leading-[0.92] text-balance"
              style={{ fontSize: 'clamp(2.6rem, 5.8vw, 5rem)' }}
            >
              Let&apos;s Create Something Amazing.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#B5B5B5]">
              Have a project, collaboration or creative opportunity in mind? Let&apos;s
              connect and bring your ideas to life.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Info & Direct Actions */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="border border-[#303030] bg-[#141414] p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#8A8A8A]">Name</p>
                <p className="mt-1 text-lg font-semibold text-white">{SITE_CONFIG.name}</p>
              </div>

              <div className="flex items-start justify-between gap-4 border-t border-[#303030]/70 pt-5">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8A8A8A]">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-1 block truncate text-sm sm:text-base font-medium text-white hover:text-[#E50914] transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONFIG.email, 'email')}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#303030] bg-[#080808] text-[#B5B5B5] hover:border-[#E50914] hover:text-white transition-colors"
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-4 w-4 text-[#E50914]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-start justify-between gap-4 border-t border-[#303030]/70 pt-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8A8A8A]">Phone</p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-1 block text-sm sm:text-base font-medium text-white tabular-nums hover:text-[#E50914] transition-colors"
                  >
                    +91 {SITE_CONFIG.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONFIG.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#303030] bg-[#080808] text-[#B5B5B5] hover:border-[#E50914] hover:text-white transition-colors"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="h-4 w-4 text-[#E50914]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="border-t border-[#303030]/70 pt-5 flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#E50914] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8A8A8A]">Location</p>
                  <p className="mt-1 text-sm font-medium text-white">{SITE_CONFIG.location}</p>
                </div>
              </div>

              <div className="border-t border-[#303030]/70 pt-5 flex items-start gap-3">
                <Instagram className="h-4 w-4 text-[#E50914] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8A8A8A]">Instagram</p>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-medium text-white hover:text-[#E50914] transition-colors"
                  >
                    {SITE_CONFIG.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Functional Action Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#E50914] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#c50812] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email Me</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#303030] bg-[#141414] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#E50914] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Me</span>
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#303030] bg-[#141414] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#E50914] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#303030] bg-[#141414] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#E50914] transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onProjectTypeChange('Full-Time / Job Opportunity');
                  document.getElementById('contact-full-name')?.focus();
                }}
                className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/30 bg-[#141414] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors"
              >
                <span>Hire Me</span>
              </button>
            </div>
          </Reveal>

          {/* Inquiry Form (Honest Email-Based Flow) */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#303030] bg-[#141414] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B5B5B5] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Your full name"
                    className="w-full border border-[#303030] bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#666666] focus:border-[#E50914] focus:outline-none transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#FF5A5F]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B5B5B5] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="w-full border border-[#303030] bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#666666] focus:border-[#E50914] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#FF5A5F]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B5B5B5] mb-2"
                  >
                    Company / Brand
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.companyName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, companyName: e.target.value }))
                    }
                    placeholder="Optional"
                    className="w-full border border-[#303030] bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#666666] focus:border-[#E50914] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B5B5B5] mb-2"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    value={form.projectType}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, projectType: e.target.value }));
                      onProjectTypeChange(e.target.value);
                    }}
                    className="w-full border border-[#303030] bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#E50914] focus:outline-none transition-colors"
                  >
                    {INQUIRY_PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#141414] text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#B5B5B5] mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about your project, timeline, or opportunity..."
                  className="w-full resize-y border border-[#303030] bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#666666] focus:border-[#E50914] focus:outline-none transition-colors"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#FF5A5F]">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#8A8A8A] leading-relaxed max-w-sm">
                  Opens your default email app with a pre-filled draft to{' '}
                  <span className="text-[#B5B5B5]">{SITE_CONFIG.email}</span>.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#E50914] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c50812] whitespace-nowrap shrink-0"
                >
                  <span>Send Inquiry</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>

              {draftReady && (
                <div
                  role="status"
                  className="mt-4 border border-[#E50914]/50 bg-[#080808] p-4 text-xs leading-relaxed text-[#E5E5E5]"
                >
                  <p className="font-semibold text-white">
                    Email draft prepared for your mail app.
                  </p>
                  <p className="mt-1 text-[#B5B5B5]">
                    If your email app did not open automatically, copy your formatted message
                    below and email it to{' '}
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-[#E50914] underline"
                    >
                      {SITE_CONFIG.email}
                    </a>{' '}
                    or send it via WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(draftReady, 'draft')}
                    className="mt-3 inline-flex items-center gap-2 border border-[#303030] bg-[#141414] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-white hover:border-[#E50914] transition-colors"
                  >
                    {copiedKey === 'draft' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E50914]" />
                        <span>Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
