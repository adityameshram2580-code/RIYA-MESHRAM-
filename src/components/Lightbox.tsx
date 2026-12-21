import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface LightboxSlide {
  src: string;
  alt: string;
  title: string;
  caption?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  slides,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && slides.length > 1) {
        onNavigate((activeIndex + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft' && slides.length > 1) {
        onNavigate((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, slides.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const slide = slides[activeIndex];
  const hasMultiple = slides.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.title}
      className="fixed inset-0 z-[90] flex flex-col bg-[#080808]/95 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 border-b border-[#303030]/80 px-5 py-4 md:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{slide.title}</p>
          <p className="text-xs text-[#B5B5B5] tabular-nums">
            {activeIndex + 1} / {slides.length}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen viewer"
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#303030] bg-[#141414] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      {/* Main Media Area */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 md:p-10">
        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + slides.length) % slides.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 md:left-6 z-10 flex h-11 w-11 items-center justify-center border border-[#303030] bg-[#141414]/90 text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>
        )}

        <div
          className="flex max-h-full max-w-6xl items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <SafeImage
            src={slide.src}
            alt={slide.alt}
            loading="eager"
            className="max-h-[72vh] w-auto max-w-full object-contain border border-[#303030]/60 bg-[#111111]"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % slides.length);
            }}
            aria-label="Next image"
            className="absolute right-3 md:right-6 z-10 flex h-11 w-11 items-center justify-center border border-[#303030] bg-[#141414]/90 text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        )}
      </div>

      {/* Caption Bar */}
      {slide.caption && (
        <div
          className="border-t border-[#303030]/80 px-5 py-3.5 text-center md:px-8"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="mx-auto max-w-3xl text-xs md:text-sm text-[#B5B5B5] leading-relaxed">
            {slide.caption}
          </p>
        </div>
      )}
    </div>
  );
};
