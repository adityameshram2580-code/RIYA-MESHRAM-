import React from 'react';
import {
  BookOpen,
  Clock,
  Eye,
  Film,
  Lightbulb,
  MessageSquare,
} from 'lucide-react';
import { ABOUT_QUALITIES, SITE_CONFIG } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const QUALITY_ICONS = [
  Lightbulb,
  Film,
  Eye,
  Clock,
  MessageSquare,
  BookOpen,
];

const RIBBON_ITEMS = [
  'Graphic Design',
  'Social Media Content',
  'Video Editing',
  'Motion Graphics',
  'Photography',
  'Brand Identity',
  'Packaging Design',
  'Visual Storytelling',
];

export const AboutSection: React.FC = () => {
  return (
    <>
      {/* Minimal Cinematic Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="marquee-paused w-full overflow-hidden border-y border-[#303030]/80 bg-[#0d0d0d] py-3.5"
      >
        <div className="flex w-max animate-marquee items-center gap-8">
          {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map(
            (item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-8 text-xs font-medium uppercase tracking-[0.22em] text-[#B5B5B5] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-[#E50914]">·</span>
              </div>
            )
          )}
        </div>
      </div>

      <section
        id="about"
        className="relative bg-[#080808] py-20 md:py-28 border-b border-[#303030]/60"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-12 md:mb-16 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
                About Me
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] text-balance">
                Creative Mind. Visual Storyteller.
              </h2>
            </div>
          </Reveal>

          {/* 2-Column Split with equal vertical balance */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Portrait Column */}
            <Reveal className="lg:col-span-5">
              <div className="relative h-full min-h-[380px] overflow-hidden border border-[#303030] bg-[#141414]">
                <SafeImage
                  src={SITE_CONFIG.portraits.about}
                  alt={SITE_CONFIG.portraits.aboutAlt}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-signature text-3xl text-white leading-none">
                      {SITE_CONFIG.name}
                    </p>
                    <p className="mt-1 text-xs text-[#B5B5B5]">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Copy Column */}
            <Reveal delayMs={100} className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#B5B5B5] max-w-[66ch]">
                <p className="text-white text-lg leading-relaxed font-medium">
                  Hello, I&apos;m Riya Meshram, a creative visual designer passionate about
                  transforming ideas into meaningful visual experiences.
                </p>
                <p>
                  I specialize in graphic design, social media content, video editing,
                  photography and brand storytelling.
                </p>
                <p>
                  I enjoy creating engaging designs that connect with audiences, communicate
                  brand messages and make a lasting impression.
                </p>
                <p>
                  My creative approach combines visual aesthetics, attention to detail and
                  thoughtful storytelling. I am always learning new techniques and exploring
                  innovative ways to create impactful content.
                </p>
                <p>
                  Whether it is designing a brand identity, editing a cinematic video, creating
                  social media campaigns or capturing product photography, I focus on delivering
                  polished and purposeful work.
                </p>
              </div>

              {/* 6 Qualities Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                {ABOUT_QUALITIES.map((quality, index) => {
                  const Icon = QUALITY_ICONS[index];
                  return (
                    <div
                      key={quality.title}
                      className="group border border-[#303030] bg-[#141414] p-5 transition-colors duration-200 hover:border-[#E50914]/70"
                    >
                      <Icon
                        className="h-5 w-5 text-[#E50914] mb-3"
                        strokeWidth={1.6}
                      />
                      <h3 className="text-sm font-semibold text-white">
                        {quality.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#B5B5B5]">
                        {quality.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};
