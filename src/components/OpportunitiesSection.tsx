import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { ROLES_OF_INTEREST, SITE_CONFIG } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface OpportunitiesSectionProps {
  onHireClick: () => void;
  onJobContactClick: () => void;
  onViewPortfolio: () => void;
}

export const OpportunitiesSection: React.FC<OpportunitiesSectionProps> = ({
  onHireClick,
  onJobContactClick,
  onViewPortfolio,
}) => {
  const hasResume = Boolean(SITE_CONFIG.resumeUrl);

  return (
    <section
      id="opportunities"
      className="relative bg-[#0d0d0d] py-20 md:py-28 border-b border-[#303030]/60"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Copy */}
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
              For Recruiters &amp; Creative Teams
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] text-balance">
              Open to Creative Opportunities
            </h2>
            <p className="mt-5 max-w-[58ch] text-[15px] sm:text-base leading-[1.75] text-[#B5B5B5]">
              I am interested in opportunities where I can contribute my creative skills,
              visual storytelling abilities and design knowledge while growing with a
              professional team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onHireClick}
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#E50914] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c50812] whitespace-nowrap"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onJobContactClick}
                className="inline-flex min-h-[46px] items-center justify-center border border-[#FFFFFF]/30 bg-[#141414] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#E50914] whitespace-nowrap"
              >
                Contact for Job Opportunities
              </button>
              <button
                type="button"
                onClick={onViewPortfolio}
                className="inline-flex min-h-[46px] items-center justify-center border border-[#303030] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#B5B5B5] transition-colors hover:border-white/50 hover:text-white whitespace-nowrap"
              >
                View Portfolio
              </button>
              {hasResume ? (
                <a
                  href={SITE_CONFIG.resumeUrl!}
                  download
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#303030] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#E50914] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Resume PDF not attached yet"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#303030] bg-[#141414]/40 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#7A7A7A] cursor-not-allowed whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume Pending</span>
                </button>
              )}
            </div>
          </Reveal>

          {/* Right Roles Matrix */}
          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="border border-[#303030] bg-[#141414] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E50914] mb-5">
                Roles of Interest
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {ROLES_OF_INTEREST.map((role, idx) => (
                  <div
                    key={role}
                    className="flex items-center gap-3 border-b border-[#303030]/70 py-3.5 text-sm font-medium text-white"
                  >
                    <span className="text-xs font-semibold text-[#E50914] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{role}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B5B5B5]">
                <span>Based in {SITE_CONFIG.location}</span>
                <span>Open to on-site, hybrid &amp; freelance collaboration</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
