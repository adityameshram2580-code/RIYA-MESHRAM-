import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

interface NavbarProps {
  onHireClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#opportunities', id: 'opportunities' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onHireClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#303030]/80'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          aria-label="Riya Meshram — Home"
          className="font-display text-3xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 flex items-baseline"
        >
          <span>{SITE_CONFIG.initials}</span>
          <span className="text-[#E50914] ml-0.5">.</span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-wide text-[#B5B5B5]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              data-active={activeId === link.id}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`nav-link-underline whitespace-nowrap shrink-0 py-1 transition-colors ${
                activeId === link.id ? 'text-white' : 'hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onHireClick();
            }}
            className="hidden sm:inline-flex items-center justify-center bg-[#E50914] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#c50812]"
          >
            Hire Me
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#303030] bg-[#141414]/80 text-white lg:hidden transition-colors hover:border-[#E50914]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-x-0 top-[72px] bottom-0 z-50 bg-[#080808] border-t border-[#303030] lg:hidden overflow-y-auto">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col px-6 py-8 gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`border-b border-[#303030]/60 py-4 font-display text-3xl font-bold uppercase tracking-wide transition-colors ${
                  activeId === link.id ? 'text-[#E50914]' : 'text-white hover:text-[#E50914]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onHireClick();
                }}
                className="w-full bg-[#E50914] py-4 text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#c50812]"
              >
                Hire Me
              </button>
            </div>
            <div className="pt-6 text-sm text-[#B5B5B5] space-y-1.5">
              <p>{SITE_CONFIG.location}</p>
              <p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E50914] hover:underline"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
