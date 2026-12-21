import React from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reels', href: '#reels' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Opportunities', href: '#opportunities' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] py-12">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-[#303030]/70 pb-8">
          <div>
            <a
              href="#home"
              className="font-display text-3xl font-extrabold tracking-tight text-white"
            >
              {SITE_CONFIG.initials}
              <span className="text-[#E50914]">.</span>
            </a>
            <p className="mt-2 font-signature text-2xl text-[#E5E5E5] leading-none">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-1.5 text-xs text-[#8A8A8A]">
              {SITE_CONFIG.tagline} · {SITE_CONFIG.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#B5B5B5]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center border border-[#303030] bg-[#141414] text-[#B5B5B5] hover:border-[#E50914] hover:text-white transition-colors"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center border border-[#303030] bg-[#141414] text-[#B5B5B5] hover:border-[#E50914] hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label="Phone"
              className="flex h-9 w-9 items-center justify-center border border-[#303030] bg-[#141414] text-[#B5B5B5] hover:border-[#E50914] hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#737373]">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>{SITE_CONFIG.altTagline}</p>
        </div>
      </div>
    </footer>
  );
};
