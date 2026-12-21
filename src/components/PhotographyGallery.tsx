import React from 'react';
import { Expand } from 'lucide-react';
import { PHOTOGRAPHY_GALLERY } from '../data/portfolioData';
import { LightboxSlide } from './Lightbox';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface PhotographyGalleryProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}

export const PhotographyGallery: React.FC<PhotographyGalleryProps> = ({
  onOpenLightbox,
}) => {
  const slides: LightboxSlide[] = PHOTOGRAPHY_GALLERY.map((photo) => ({
    src: photo.src,
    alt: photo.alt,
    title: photo.title,
    caption: `${photo.category} — ${photo.note}`,
  }));

  return (
    <section
      id="photography"
      aria-label="Photography Showcase"
      className="bg-[#080808] py-20 md:py-24 border-b border-[#303030]/60"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
                Editorial Gallery
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white leading-[0.95]">
                Photography Frames
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#B5B5B5] leading-relaxed">
              Fashion portraits, fragrance lighting, commercial beverages, and food styling.
              Select any frame to inspect full screen.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {PHOTOGRAPHY_GALLERY.map((photo, index) => (
            <Reveal
              key={photo.id}
              delayMs={index * 45}
              className={photo.aspectClass.includes('md:col-span-2') ? 'md:col-span-2' : ''}
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(slides, index)}
                aria-label={`View ${photo.title} in full screen`}
                className={`group relative block w-full overflow-hidden border border-[#303030] bg-[#141414] text-left transition-colors hover:border-[#E50914]/80 ${
                  photo.aspectClass.includes('aspect-[4/3]')
                    ? 'aspect-[4/3]'
                    : photo.aspectClass.includes('aspect-[4/4]')
                    ? 'aspect-square md:aspect-[4/5]'
                    : 'aspect-[3/4]'
                }`}
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent opacity-80 md:opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#080808]/75 text-white opacity-90 md:opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-0 md:translate-y-2 md:opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#E50914]">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{photo.title}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
