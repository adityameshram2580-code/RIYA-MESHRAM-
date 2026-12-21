import React, { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Expand, X } from 'lucide-react';
import { ProjectItem, PROJECTS } from '../data/portfolioData';
import { LightboxSlide } from './Lightbox';
import { SafeImage } from './SafeImage';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
  onContactForSimilar: (projectType: string) => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
  onSelectProject,
  onOpenLightbox,
  onContactForSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const slides: LightboxSlide[] = project.assets.map((asset) => ({
    src: asset.src,
    alt: asset.alt,
    title: asset.title,
    caption: asset.caption,
  }));

  const relatedProjects = project.relatedIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-[70] overflow-y-auto bg-[#080808]/95 backdrop-blur-md"
    >
      {/* Sticky Case Study Header */}
      <div className="sticky top-0 z-20 border-b border-[#303030] bg-[#080808]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="min-w-0 flex items-center gap-3 text-xs text-[#B5B5B5]">
            <span className="font-semibold text-[#E50914] tabular-nums">
              {project.number}
            </span>
            <span aria-hidden="true">/</span>
            <span className="truncate text-white font-medium">{project.title}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 items-center gap-2 border border-[#303030] bg-[#141414] px-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] shrink-0"
          >
            <span className="hidden sm:inline">Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Case Study Content */}
      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 md:py-14">
        {/* Title & Metadata */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#B5B5B5]">
            <span className="text-[#E50914] font-semibold uppercase tracking-[0.14em]">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.typeNote}</span>
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] text-balance">
            {project.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B5B5B5]">
            {project.overview}
          </p>
        </div>

        {/* Hero Frame */}
        <button
          type="button"
          onClick={() => onOpenLightbox(slides, 0)}
          className="group relative mt-8 block w-full overflow-hidden border border-[#303030] bg-[#141414] text-left"
        >
          <SafeImage
            src={project.heroImage}
            alt={project.coverAlt}
            loading="eager"
            className="max-h-[70vh] w-full object-contain bg-[#0e0e0e]"
          />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 border border-white/25 bg-[#080808]/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors group-hover:border-[#E50914] group-hover:bg-[#E50914]">
            <Expand className="h-3.5 w-3.5" />
            <span>Expand Image</span>
          </span>
        </button>

        {/* Objective / Approach / Tools Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-[#303030] py-8">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914]">
              Creative Objective
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B5B5]">
              {project.objective}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914]">
              Design Approach
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B5B5]">
              {project.approach}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914]">
              Tools &amp; Craft
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-white">
              {project.tools.map((tool) => (
                <li key={tool} className="flex items-center gap-2">
                  <span className="text-[#E50914]" aria-hidden="true">·</span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
            {project.typography && (
              <div className="mt-4 pt-4 border-t border-[#303030]/70">
                <p className="text-xs uppercase tracking-[0.14em] text-[#8A8A8A]">Typography</p>
                <p className="mt-1 text-sm text-white">{project.typography.join(', ')}</p>
              </div>
            )}
          </div>
        </div>

        {/* Color Palette Swatches (if present) */}
        {project.palette && project.palette.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914] mb-4">
              Color Palette
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {project.palette.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="border border-[#303030] bg-[#141414] overflow-hidden"
                >
                  <div
                    className="h-20 w-full border-b border-[#303030]/60"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="p-3">
                    <p className="text-sm font-medium text-white">{swatch.name}</p>
                    <p className="text-xs text-[#B5B5B5] uppercase tabular-nums">{swatch.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Included Highlights */}
        <div className="mt-10">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914] mb-4">
            Included Deliverables
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 border border-[#303030] bg-[#141414] px-4 py-3 text-sm text-[#E5E5E5]"
              >
                <span className="mt-0.5 text-[#E50914]" aria-hidden="true">—</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Assets Gallery */}
        <div className="mt-12">
          <div className="flex items-end justify-between gap-4 mb-5">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
              Visual Assets
            </h3>
            <p className="text-xs text-[#B5B5B5]">Click any visual for full-screen view</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {project.assets.map((asset, index) => (
              <button
                key={`${asset.src}-${index}`}
                type="button"
                onClick={() => onOpenLightbox(slides, index)}
                className="group flex flex-col overflow-hidden border border-[#303030] bg-[#141414] text-left transition-colors hover:border-[#E50914]/80"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0e0e0e]">
                  <SafeImage
                    src={asset.src}
                    alt={asset.alt}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-[#080808]/80 text-white opacity-90 sm:opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-white">{asset.title}</p>
                  {asset.caption && (
                    <p className="mt-1 text-xs leading-relaxed text-[#B5B5B5]">
                      {asset.caption}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Contact CTA Banner */}
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-[#303030] bg-[#141414] p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914]">
              Interested in Similar Work?
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold uppercase text-white">
              Let&apos;s build something tailored to your brand.
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onContactForSimilar(project.inquiryType);
            }}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#E50914] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c50812] whitespace-nowrap shrink-0"
          >
            <span>Contact for Similar Work</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="mt-14 border-t border-[#303030] pt-10">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-6">
              Related Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProjects.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProject(rel)}
                  className="group flex items-center gap-4 border border-[#303030] bg-[#141414] p-4 text-left transition-colors hover:border-[#E50914]"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden bg-[#0a0a0a] border border-[#303030]/60">
                    <SafeImage
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#E50914]">
                      {rel.number} · {rel.categoryLabel}
                    </p>
                    <p className="mt-1 truncate font-display text-xl font-bold uppercase text-white group-hover:text-[#E50914] transition-colors">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B5B5B5] group-hover:text-[#E50914]" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
