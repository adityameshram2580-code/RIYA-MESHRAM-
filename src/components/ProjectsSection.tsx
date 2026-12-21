import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  FILTER_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative bg-[#0d0d0d] py-20 md:py-28 border-b border-[#303030]/60"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 md:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
                Featured Portfolio
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] text-balance">
                Selected Works
              </h2>
              <p className="mt-3 text-[15px] text-[#B5B5B5] leading-relaxed max-w-xl">
                A collection of creative projects, visual campaigns and design explorations.
              </p>
            </div>
            <p className="text-xs font-medium text-[#B5B5B5] tabular-nums">
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </p>
          </div>
        </Reveal>

        {/* Interactive Filter Tabs */}
        <Reveal delayMs={60}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#303030]/80 pb-5"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors border ${
                    isActive
                      ? 'border-[#E50914] bg-[#E50914] text-white'
                      : 'border-[#303030] bg-[#141414] text-[#B5B5B5] hover:border-white/50 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {filteredProjects.map((project, idx) => {
            // Alternate visual spans when showing All so the layout has editorial rhythm
            const isWideCard =
              activeCategory === 'All' &&
              (idx === 0 || idx === 4 || idx === 6);
            const spanClass = isWideCard
              ? 'lg:col-span-7'
              : activeCategory === 'All'
              ? 'lg:col-span-5'
              : 'lg:col-span-6';
            const aspectClass = isWideCard
              ? 'aspect-[16/10]'
              : 'aspect-[4/3]';

            return (
              <Reveal key={project.id} delayMs={Math.min(idx * 50, 220)} className={spanClass}>
                <article
                  onClick={() => onOpenProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open case study for ${project.title}`}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden border border-[#303030] bg-[#141414] transition-colors duration-300 hover:border-[#E50914]/80"
                >
                  {/* Thumbnail Container */}
                  <div className={`relative w-full overflow-hidden bg-[#0a0a0a] ${aspectClass}`}>
                    <SafeImage
                      src={project.coverImage}
                      alt={project.coverAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    />
                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center border border-white/25 bg-[#080808]/75 text-white transition-all duration-200 group-hover:border-[#E50914] group-hover:bg-[#E50914]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  {/* Card Details — unboxed metadata */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#B5B5B5]">
                        <span className="font-semibold text-[#E50914] tabular-nums">
                          {project.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.typeNote}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl sm:text-[28px] font-bold uppercase tracking-wide text-white leading-tight transition-colors group-hover:text-[#E50914]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#B5B5B5] line-clamp-2">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#303030]/70 pt-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors group-hover:text-[#E50914]">
                        View Project
                      </span>
                      <span className="text-xs text-[#8A8A8A] tabular-nums">
                        {project.assets.length} visual{project.assets.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {(activeCategory === 'Video Editing' || activeCategory === 'Motion Graphics') && (
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#303030] bg-[#141414] px-6 py-4">
            <p className="text-sm text-[#B5B5B5]">
              Looking for vertical edits and motion showcases? Explore the dedicated Reels &amp;
              Video section below.
            </p>
            <button
              type="button"
              onClick={() => {
                document.getElementById('reels')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E50914] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Go to Reels &amp; Films</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
