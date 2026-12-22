'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import type { PortfolioProject } from '@/data/portfolio';
import { getCategoryLabel, parseVideoUrl } from '@/lib/portfolio';
import MediaPlate from './MediaPlate';

interface ProjectViewerProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export default function ProjectViewer({ project, onClose }: ProjectViewerProps) {
  const [viewerState, setViewerState] = useState<{
    projectId: string | null;
    frameIndex: number;
    isPlaying: boolean;
  }>({
    projectId: project?.id ?? null,
    frameIndex: 0,
    isPlaying: false,
  });

  const frameIndex =
    viewerState.projectId === (project?.id ?? null) ? viewerState.frameIndex : 0;
  const isPlaying =
    viewerState.projectId === (project?.id ?? null) ? viewerState.isPlaying : false;

  const setFrameIndex = (updater: (current: number) => number) => {
    const id = project?.id ?? null;
    setViewerState((prev) => {
      const current = prev.projectId === id ? prev.frameIndex : 0;
      return {
        projectId: id,
        frameIndex: updater(current),
        isPlaying: prev.projectId === id ? prev.isPlaying : false,
      };
    });
  };

  const setIsPlaying = (nextPlaying: boolean) => {
    const id = project?.id ?? null;
    setViewerState((prev) => ({
      projectId: id,
      frameIndex: prev.projectId === id ? prev.frameIndex : 0,
      isPlaying: nextPlaying,
    }));
  };

  const gallerySlides =
    project && project.format === 'photo'
      ? project.galleryImages.length > 0
        ? project.galleryImages
        : [
            {
              src: project.coverImage,
              alt: project.coverAlt,
              caption: project.caption,
            },
          ]
      : [];

  const totalSlides = gallerySlides.length;

  const projectId = project?.id ?? null;
  const isPhotoFormat = project?.format === 'photo';

  useEffect(() => {
    if (!projectId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (isPhotoFormat && totalSlides > 1) {
        if (event.key === 'ArrowRight') {
          setViewerState((prev) => {
            const current = prev.projectId === projectId ? prev.frameIndex : 0;
            return {
              projectId,
              frameIndex: (current + 1) % totalSlides,
              isPlaying: false,
            };
          });
        } else if (event.key === 'ArrowLeft') {
          setViewerState((prev) => {
            const current = prev.projectId === projectId ? prev.frameIndex : 0;
            return {
              projectId,
              frameIndex: (current - 1 + totalSlides) % totalSlides,
              isPlaying: false,
            };
          });
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [projectId, isPhotoFormat, totalSlides, onClose]);

  const parsedVideo = project ? parseVideoUrl(project.videoUrl) : { kind: 'none' as const };
  const activeSlide = gallerySlides[frameIndex];

  const enquiryShootType =
    project?.category === 'weddings-pre-weddings'
      ? project.format === 'film'
        ? 'Wedding or Pre-Wedding (Film)'
        : 'Wedding or Pre-Wedding (Photography)'
      : project?.category === 'automotive'
        ? project.format === 'film'
          ? 'Car-Delivery Reveal (Film)'
          : 'Car Delivery or Automotive (Photography)'
        : project?.category === 'documentaries'
          ? project.format === 'film'
            ? 'Documentary or Interview (Film)'
            : 'Portrait Session (Photography)'
          : project?.category === 'birthdays-family'
            ? 'Birthday or Family Event (Photography)'
            : project?.format === 'film'
              ? 'Brand Film'
              : 'Brand or Product Shoot (Photography)';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-viewer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-[#202124]/96 text-[#FAF6ED] flex flex-col overflow-y-auto"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          {/* Top toolbar */}
          <div className="sticky top-0 z-10 bg-[#202124] border-b border-[#34353A] px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="marigold-rule-sm" />
                <h2
                  id="project-viewer-title"
                  className="font-serif text-lg sm:text-xl text-[#FAF6ED] truncate"
                >
                  {project.title}
                </h2>
              </div>
              <p className="mt-0.5 text-xs text-[#C9C1B3] tabular-nums">
                {getCategoryLabel(project.category)} · {project.format === 'film' ? 'Film' : 'Photography'} · {project.location}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close viewer"
              className="inline-flex items-center gap-2 min-h-[42px] px-3.5 border border-[#4A4C54] text-sm text-[#FAF6ED] hover:border-[#E5AD43] hover:text-[#E5AD43] transition-colors shrink-0 whitespace-nowrap"
            >
              <span>Close</span>
              <X className="w-4 h-4" strokeWidth={1.7} />
            </button>
          </div>

          {/* Content stage */}
          <div className="flex-1 mx-auto w-full max-w-[1080px] px-5 sm:px-8 lg:px-12 py-8 sm:py-10 flex flex-col justify-center">
            {project.format === 'photo' ? (
              <div>
                <div className="mx-auto max-w-[820px]">
                  <MediaPlate
                    src={activeSlide?.src}
                    alt={activeSlide?.alt || project.coverAlt}
                    aspectClass={
                      project.orientation === 'portrait'
                        ? 'aspect-[3/4] max-h-[68vh] mx-auto w-auto'
                        : 'aspect-[4/3]'
                    }
                    tone="charcoal"
                    plateLabel={`${project.plateNumber} · Frame ${frameIndex + 1} of ${totalSlides}`}
                    formatLabel="Photograph"
                    ratioLabel={project.orientation === 'portrait' ? 'Portrait · 3:4' : 'Landscape · 4:3'}
                    slotNote="Add gallery image path in /data/portfolio.ts."
                    priority
                  />
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 border-t border-[#34353A] pt-5">
                  <div className="max-w-xl">
                    <p className="text-sm sm:text-base text-[#FAF6ED] leading-relaxed">
                      {activeSlide?.caption || project.caption}
                    </p>
                    <p className="mt-2 text-xs text-[#C9C1B3] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {totalSlides > 1 && (
                      <>
                        <span className="text-xs text-[#C9C1B3] tabular-nums mr-1">
                          {frameIndex + 1} / {totalSlides}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setFrameIndex((current) => (current - 1 + totalSlides) % totalSlides)
                          }
                          aria-label="Previous photograph"
                          className="inline-flex items-center justify-center w-11 h-11 border border-[#4A4C54] text-[#FAF6ED] hover:border-[#E5AD43] hover:text-[#E5AD43] transition-colors"
                        >
                          <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFrameIndex((current) => (current + 1) % totalSlides)
                          }
                          aria-label="Next photograph"
                          className="inline-flex items-center justify-center w-11 h-11 border border-[#4A4C54] text-[#FAF6ED] hover:border-[#E5AD43] hover:text-[#E5AD43] transition-colors"
                        >
                          <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="mx-auto max-w-[920px]">
                  {isPlaying && parsedVideo.kind === 'embed' ? (
                    <div className="relative w-full aspect-[16/9] bg-black border border-[#34353A]">
                      <iframe
                        src={parsedVideo.src}
                        title={project.title}
                        allow="encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    </div>
                  ) : isPlaying && parsedVideo.kind === 'file' ? (
                    <div className="relative w-full aspect-[16/9] bg-black border border-[#34353A]">
                      <video
                        src={parsedVideo.src}
                        poster={project.videoPoster || project.coverImage || undefined}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="relative">
                      <MediaPlate
                        src={project.videoPoster || project.coverImage}
                        alt={project.coverAlt}
                        aspectClass="aspect-[16/9]"
                        tone="charcoal"
                        plateLabel={project.plateNumber}
                        formatLabel="Film"
                        ratioLabel="16:9"
                        slotNote={
                          parsedVideo.kind === 'none'
                            ? 'Add a YouTube, Vimeo, or MP4 videoUrl and poster in /data/portfolio.ts.'
                            : 'Click play below to start the film.'
                        }
                        showPlayAffordance={false}
                        priority
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#202124]/35">
                        {parsedVideo.kind !== 'none' ? (
                          <button
                            type="button"
                            onClick={() => setIsPlaying(true)}
                            className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#E5AD43] text-[#202124] text-sm font-medium hover:bg-[#EEBD5D] transition-colors"
                          >
                            <Play className="w-4 h-4 fill-current" strokeWidth={1.5} />
                            <span>Play film</span>
                          </button>
                        ) : (
                          <div className="bg-[#202124]/95 border border-[#4A4C54] px-5 py-3 text-center max-w-sm mx-4">
                            <p className="text-sm text-[#FAF6ED]">
                              Film link not added yet
                            </p>
                            <p className="mt-1 text-xs text-[#C9C1B3]">
                              Playback activates automatically once a video URL is placed in <span className="font-mono">/data/portfolio.ts</span>.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 border-t border-[#34353A] pt-5">
                  <div className="max-w-xl">
                    <p className="text-sm sm:text-base text-[#FAF6ED] leading-relaxed">
                      {project.caption}
                    </p>
                    <p className="mt-2 text-xs text-[#C9C1B3] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <Link
                    href={`/contact?shoot=${encodeURIComponent(enquiryShootType)}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-[#E5AD43] text-[#202124] text-sm font-medium hover:bg-[#EEBD5D] transition-colors shrink-0 whitespace-nowrap"
                  >
                    Enquire about a similar shoot
                  </Link>
                </div>
              </div>
            )}

            {project.format === 'photo' && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#C9C1B3]">
                  {totalSlides > 1
                    ? 'Use left and right arrow keys to move between frames, or Escape to close.'
                    : 'Press Escape to close this view.'}
                </p>
                <Link
                  href={`/contact?shoot=${encodeURIComponent(enquiryShootType)}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-5 py-2.5 bg-[#E5AD43] text-[#202124] text-sm font-medium hover:bg-[#EEBD5D] transition-colors whitespace-nowrap"
                >
                  Enquire about a similar shoot
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
