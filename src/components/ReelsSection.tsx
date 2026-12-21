import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Instagram,
  Play,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  INITIAL_REEL_SLOTS,
  REEL_CATEGORIES,
  ReelSlot,
  SITE_CONFIG,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export const ReelsSection: React.FC = () => {
  const [slots, setSlots] = useState<ReelSlot[]>(INITIAL_REEL_SLOTS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeVideo, setActiveVideo] = useState<ReelSlot | null>(null);
  const [targetUploadId, setTargetUploadId] = useState<string | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const createdUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      createdUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeVideo]);

  const filteredSlots = useMemo(() => {
    if (activeCategory === 'All') return slots;
    return slots.filter((slot) => slot.category === activeCategory);
  }, [slots, activeCategory]);

  const triggerUploadForSlot = (id: string) => {
    setTargetUploadId(id);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !targetUploadId) return;

    if (!file.type.startsWith('video/')) {
      setUploadNotice('Please select a valid video file (MP4, WebM, or MOV).');
      e.target.value = '';
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    createdUrlsRef.current.push(objectUrl);

    const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === targetUploadId
          ? {
              ...slot,
              title: cleanName || slot.title,
              videoUrl: objectUrl,
              description: 'Local video loaded for preview in this session.',
            }
          : slot
      )
    );
    setUploadNotice(`Loaded "${cleanName}" for in-browser preview.`);
    setTargetUploadId(null);
    e.target.value = '';
  };

  const clearUploadedVideo = (id: string) => {
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === id
          ? {
              ...slot,
              videoUrl: undefined,
              description:
                INITIAL_REEL_SLOTS.find((s) => s.id === id)?.description ||
                'Upload a vertical 9:16 video to preview here.',
            }
          : slot
      )
    );
  };

  return (
    <section
      id="reels"
      className="relative bg-[#0d0d0d] py-20 md:py-28 border-b border-[#303030]/60"
    >
      {/* Hidden shared video input for editable local preview */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
                Instagram &amp; Video Showcase
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] text-balance">
                Reels, Films &amp; Visual Stories
              </h2>
              <p className="mt-3 text-[15px] text-[#B5B5B5] leading-relaxed">
                Vertical 9:16 reel showcase connected to{' '}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-[#E50914] underline-offset-4 hover:text-[#E50914] transition-colors"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
                . Direct Instagram videos require manual upload or embed—use the buttons below to
                preview your real reels right inside each frame.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#E50914] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c50812] whitespace-nowrap"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.75} />
                <span>Follow on Instagram</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#303030] bg-[#141414] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#E50914] whitespace-nowrap"
              >
                <span>Explore More Reels</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delayMs={40}>
          <div
            role="tablist"
            aria-label="Filter video reels by category"
            className="mb-8 flex flex-wrap items-center gap-2 pb-4 border-b border-[#303030]/80"
          >
            {REEL_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap border transition-colors ${
                    active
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

        {uploadNotice && (
          <div className="mb-6 flex items-center justify-between gap-4 border border-[#303030] bg-[#141414] px-4 py-3 text-xs text-[#E5E5E5]">
            <span>{uploadNotice}</span>
            <button
              type="button"
              onClick={() => setUploadNotice(null)}
              aria-label="Dismiss message"
              className="text-[#B5B5B5] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* 9:16 Vertical Reel Grid */}
        {filteredSlots.length === 0 ? (
          <div className="border border-[#303030] bg-[#141414] px-6 py-12 text-center">
            <p className="text-sm text-[#B5B5B5]">
              No editable reel slots assigned to <span className="text-white">{activeCategory}</span> yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 inline-flex items-center gap-2 border border-[#E50914] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#E50914] transition-colors"
            >
              Show All Slots
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredSlots.map((slot, idx) => (
              <Reveal key={slot.id} delayMs={idx * 60}>
                <div className="group flex h-full flex-col overflow-hidden border border-[#303030] bg-[#141414] transition-colors hover:border-[#E50914]/70">
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#080808]">
                    {slot.videoUrl ? (
                      <video
                        src={slot.videoUrl}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <SafeImage
                        src={slot.posterImage}
                        alt={`${slot.title} — editable reel preview frame`}
                        className="h-full w-full object-cover object-center opacity-70 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-85"
                      />
                    )}

                    {/* Measured contrast scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-[#080808]/45"
                    />

                    {/* Top metadata line */}
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                        {slot.videoUrl ? 'Preview Ready' : 'Editable Slot'}
                      </span>
                      {slot.videoUrl && (
                        <button
                          type="button"
                          onClick={() => clearUploadedVideo(slot.id)}
                          aria-label={`Remove uploaded video from ${slot.title}`}
                          className="flex h-8 w-8 items-center justify-center border border-white/25 bg-[#080808]/75 text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Center Play / Upload trigger */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                      {slot.videoUrl ? (
                        <button
                          type="button"
                          onClick={() => setActiveVideo(slot)}
                          aria-label={`Play ${slot.title}`}
                          className="flex h-14 w-14 items-center justify-center bg-[#E50914] text-white transition-transform duration-200 hover:scale-105"
                        >
                          <Play className="h-6 w-6 ml-0.5 fill-white" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => triggerUploadForSlot(slot.id)}
                          className="inline-flex min-h-[44px] items-center gap-2 border border-white/40 bg-[#080808]/80 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload Video</span>
                        </button>
                      )}
                    </div>

                    {/* Bottom copy */}
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#E50914]">
                        {slot.category}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-white leading-tight">
                        {slot.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#B5B5B5]">
                        {slot.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3">
                        {slot.videoUrl ? (
                          <button
                            type="button"
                            onClick={() => setActiveVideo(slot)}
                            className="text-xs font-semibold uppercase tracking-[0.12em] text-white hover:text-[#E50914] transition-colors"
                          >
                            Watch Video
                          </button>
                        ) : (
                          <a
                            href={SITE_CONFIG.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold uppercase tracking-[0.12em] text-white hover:text-[#E50914] transition-colors"
                          >
                            View on Instagram
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => triggerUploadForSlot(slot.id)}
                          aria-label={`Replace video in ${slot.title}`}
                          className="text-[11px] text-[#B5B5B5] hover:text-white inline-flex items-center gap-1"
                        >
                          <Plus className="h-3 w-3" />
                          <span>{slot.videoUrl ? 'Replace' : 'Add file'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && activeVideo.videoUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#080808]/95 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[440px] flex-col overflow-hidden border border-[#303030] bg-[#141414]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#303030] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{activeVideo.title}</p>
                <p className="text-[11px] text-[#E50914]">{activeVideo.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="flex h-9 w-9 items-center justify-center border border-[#303030] text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <video
              src={activeVideo.videoUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[78vh] w-full bg-black object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
