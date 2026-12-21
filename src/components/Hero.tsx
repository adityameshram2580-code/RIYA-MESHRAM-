import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Download, Instagram, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExploreWork: () => void;
  onHireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onHireClick }) => {
  const [resumeHint, setResumeHint] = useState(false);

  const hasResume = Boolean(SITE_CONFIG.resumeUrl);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#080808] pt-[72px] flex flex-col justify-between"
    >
      {/* Subtle dark crimson ambient radial glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 65% at 72% 58%, rgba(229, 9, 20, 0.28) 0%, rgba(130, 8, 14, 0.14) 36%, rgba(8, 8, 8, 0) 70%)',
        }}
      />

      {/* Seamlessly Blended Full-Bleed Right-Side Portrait Layer (Desktop) */}
      <div
        className="pointer-events-none hidden lg:block absolute top-[12%] right-0 bottom-0 w-[62%] z-[2] overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 16%, rgba(0,0,0,1) 36%, rgba(0,0,0,1) 86%, transparent 100%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 14%, rgba(0,0,0,1) 82%, transparent 100%)',
          WebkitMaskComposite: 'source-in',
          maskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 16%, rgba(0,0,0,1) 36%, rgba(0,0,0,1) 86%, transparent 100%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 14%, rgba(0,0,0,1) 82%, transparent 100%)',
          maskComposite: 'intersect',
        }}
      >
        <SafeImage
          src={SITE_CONFIG.portraits.hero}
          alt={SITE_CONFIG.portraits.heroAlt}
          loading="eager"
          className="h-full w-full object-cover object-[52%_78%] brightness-[0.88] contrast-[1.14] saturate-[0.72]"
        />
        {/* Deep crimson studio color-grade & mix overlay so bright softbox wall melts into dark red/black */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 38% 58%, rgba(229, 9, 20, 0.24) 0%, rgba(16, 10, 12, 0.52) 62%, rgba(8, 8, 8, 0.88) 100%)',
            mixBlendMode: 'multiply',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #080808 0%, rgba(8,8,8,0.65) 18%, rgba(8,8,8,0.08) 48%, rgba(8,8,8,0.65) 100%), linear-gradient(180deg, #080808 0%, rgba(8,8,8,0.25) 14%, transparent 32%, transparent 72%, #080808 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 30% 62%, rgba(229, 9, 20, 0.42) 0%, transparent 48%)',
            mixBlendMode: 'screen',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12 pt-2 pb-6 lg:pt-4 lg:pb-8">
        {/* Bold, Clearly Visible "PORTFOLIO" Headline Band Sitting Above Subject */}
        <div className="relative z-20 flex flex-col items-center lg:items-start pt-1 lg:pt-2 select-none">
          <span
            aria-hidden="true"
            className="animate-hero-reveal font-display font-extrabold uppercase leading-[0.82] tracking-[0.06em] text-[20vw] sm:text-[17vw] lg:text-[clamp(6.8rem,12.8vw,11.6rem)] whitespace-nowrap"
            style={{
              background:
                'linear-gradient(180deg, #E50914 0%, #9E0B12 58%, rgba(91, 8, 13, 0.55) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animationDelay: '20ms',
            }}
          >
            PORTFOLIO
          </span>
        </div>

        {/* Hero Split Grid */}
        <div className="relative z-20 mt-4 lg:-mt-8 grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-8 flex-1">
          {/* Mobile / Tablet Blended Portrait (Hidden on lg where full-bleed right layer shows) */}
          <div className="lg:hidden relative mx-auto w-full max-w-[440px] aspect-[4/4.6] overflow-hidden">
            <div
              className="relative h-full w-full"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 88% 82% at 50% 56%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.4) 80%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 88% 82% at 50% 56%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.4) 80%, transparent 100%)',
              }}
            >
              <SafeImage
                src={SITE_CONFIG.portraits.hero}
                alt={SITE_CONFIG.portraits.heroAlt}
                loading="eager"
                className="h-full w-full object-cover object-[50%_78%] brightness-[0.9] contrast-[1.12] saturate-[0.74]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,8,8,0.55) 0%, rgba(229,9,20,0.14) 48%, #080808 100%), linear-gradient(90deg, rgba(8,8,8,0.65) 0%, transparent 25%, transparent 75%, rgba(8,8,8,0.65) 100%)',
                }}
              />
            </div>
            <div className="absolute bottom-2 inset-x-0 flex items-end justify-between gap-3 px-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E50914]">
                  Nagpur, India
                </p>
                <p className="text-xs font-medium text-white">{SITE_CONFIG.tagline}</p>
              </div>
              <span className="text-xs text-[#B5B5B5] whitespace-nowrap">
                {SITE_CONFIG.instagramHandle}
              </span>
            </div>
          </div>

          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p
              className="animate-hero-reveal mb-3 text-xs font-medium tracking-[0.14em] uppercase text-[#B5B5B5]"
              style={{ animationDelay: '60ms' }}
            >
              Available for Freelance &amp; Job Opportunities
            </p>

            <p
              className="animate-hero-reveal font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.22em] text-[#E50914] mb-1"
              style={{ animationDelay: '100ms' }}
            >
              Hello, I&apos;m
            </p>

            <h1
              className="animate-hero-reveal font-display font-extrabold uppercase text-white tracking-[0.01em] leading-[0.92] text-balance"
              style={{
                fontSize: 'clamp(3.2rem, 6.4vw, 5.6rem)',
                animationDelay: '160ms',
              }}
            >
              Riya Meshram
            </h1>

            <p
              className="animate-hero-reveal mt-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-[#E5E5E5] leading-tight"
              style={{ animationDelay: '220ms' }}
            >
              {SITE_CONFIG.heroRoleLine1}
              <br />
              <span className="text-[#E50914]">{SITE_CONFIG.heroRoleLine2}</span>
            </p>

            <p
              className="animate-hero-reveal mt-4 max-w-[50ch] text-[15px] leading-[1.7] text-[#C4C4C4]"
              style={{ animationDelay: '280ms' }}
            >
              I create impactful visual experiences through graphic design, video editing,
              photography and creative storytelling. My work combines creativity, strategy and
              attention to detail to help brands communicate their identity.
            </p>

            {/* CTA Buttons */}
            <div
              className="animate-hero-reveal mt-7 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '340ms' }}
            >
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#E50914] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c50812] whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onHireClick}
                className="inline-flex min-h-[46px] items-center justify-center border border-[#FFFFFF]/35 bg-[#080808]/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#E50914] hover:bg-[#141414] whitespace-nowrap shrink-0"
              >
                Hire Me
              </button>

              {hasResume ? (
                <a
                  href={SITE_CONFIG.resumeUrl!}
                  download
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#303030] bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors hover:border-[#E50914] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-describedby="hero-resume-note"
                  title="Resume PDF not attached yet"
                  onMouseEnter={() => setResumeHint(true)}
                  onMouseLeave={() => setResumeHint(false)}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#303030] bg-[#141414]/40 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#7A7A7A] cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </button>
              )}
            </div>

            {!hasResume && (
              <p
                id="hero-resume-note"
                className={`mt-2 text-xs text-[#8A8A8A] transition-opacity duration-200 ${
                  resumeHint ? 'opacity-100' : 'opacity-75'
                }`}
              >
                Resume download activates once a PDF file is supplied. Request it directly via email.
              </p>
            )}

            {/* Social Links & Signature */}
            <div
              className="animate-hero-reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#303030]/70 pt-5"
              style={{ animationDelay: '400ms' }}
            >
              <div className="flex items-center gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @ar_production203"
                  className="flex h-10 w-10 items-center justify-center border border-[#303030] bg-[#080808]/75 text-[#B5B5B5] transition-colors hover:border-[#E50914] hover:text-white"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.75} />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label={`Email ${SITE_CONFIG.email}`}
                  className="flex h-10 w-10 items-center justify-center border border-[#303030] bg-[#080808]/75 text-[#B5B5B5] transition-colors hover:border-[#E50914] hover:text-white"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  aria-label={`Call ${SITE_CONFIG.phone}`}
                  className="flex h-10 w-10 items-center justify-center border border-[#303030] bg-[#080808]/75 text-[#B5B5B5] transition-colors hover:border-[#E50914] hover:text-white"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
              <div className="hidden sm:block h-5 w-px bg-[#303030]" aria-hidden="true" />
              <p className="font-signature text-2xl sm:text-[28px] text-[#E5E5E5] leading-none">
                {SITE_CONFIG.name}
              </p>
              <div className="hidden sm:block text-xs text-[#B5B5B5]">
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Right Caption Anchor on Desktop (over empty feathered bottom-right space) */}
          <div className="hidden lg:flex lg:col-span-6 h-full min-h-[420px] items-end justify-end pb-4">
            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                {SITE_CONFIG.instagramHandle}
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                {SITE_CONFIG.tagline}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Down Indicator */}
      <div className="relative z-20 flex justify-center pb-5 pt-1">
        <button
          type="button"
          onClick={() => {
            const el = document.getElementById('about');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label="Scroll to About section"
          className="inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#B5B5B5] transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#E50914] animate-scroll-cue" />
        </button>
      </div>
    </section>
  );
};
