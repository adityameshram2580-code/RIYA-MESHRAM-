import React from 'react';
import {
  ArrowUpRight,
  Camera,
  Film,
  Layers,
  Megaphone,
  Package,
  PenTool,
  Share2,
  Sparkles,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onDiscussProject: (serviceTitle: string) => void;
}

const ICON_MAP = {
  Layers,
  Share2,
  Film,
  Sparkles,
  PenTool,
  Camera,
  Package,
  Megaphone,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onDiscussProject,
}) => {
  return (
    <section
      id="services"
      className="bg-[#080808] py-20 md:py-28 border-b border-[#303030]/60"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
                What I Offer
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] text-balance">
                Creative Services
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#B5B5B5] leading-relaxed">
              Practical design, motion, and photography solutions tailored for brands,
              creators, agencies, and businesses.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const indexLabel = String(index + 1).padStart(2, '0');
            return (
              <Reveal key={service.id} delayMs={Math.min(index * 45, 220)}>
                <div className="group flex h-full flex-col justify-between border border-[#303030] bg-[#141414] p-6 transition-colors duration-200 hover:border-[#E50914]/80">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-11 w-11 items-center justify-center border border-[#303030] bg-[#080808] text-[#E50914] transition-colors group-hover:border-[#E50914]">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                      <span className="text-xs font-medium text-[#737373] tabular-nums">
                        {indexLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B5B5B5]">
                      {service.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDiscussProject(service.title)}
                    className="mt-7 inline-flex items-center justify-between border-t border-[#303030]/70 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors group-hover:text-[#E50914]"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
