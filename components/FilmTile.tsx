'use client';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { parseVideoUrl } from '@/lib/portfolio';
import type { PortfolioProject } from '@/data/portfolio';
export default function FilmTile({
  project: p,
  open,
}: {
  project: PortfolioProject;
  open: () => void;
}) {
  const [preview, set] = useState(false);
  useEffect(() => {
    if (!preview) return;
    const id = setTimeout(() => set(false), 6000);
    return () => clearTimeout(id);
  }, [preview]);
  const touch = useRef(false);
  const source = parseVideoUrl(p.previewClip || p.videoUrl);
  return (
    <button
      className="thumbnail"
      onPointerEnter={(e) => {
        if (
          e.pointerType === 'mouse' &&
          !matchMedia('(prefers-reduced-motion: reduce)').matches
        )
          set(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') set(false);
      }}
      onPointerDown={(e) => {
        touch.current = e.pointerType === 'touch';
      }}
      onBlur={() => set(false)}
      onClick={(e) => {
        if (
          touch.current &&
          e.detail &&
          !preview &&
          !e.currentTarget.dataset.previewed
        ) {
          e.currentTarget.dataset.previewed = 'true';
          set(true);
          return;
        }
        delete e.currentTarget.dataset.previewed;
        set(false);
        open();
      }}
    >
      <Image
        src={p.videoPoster || p.coverImage}
        alt={p.coverAlt}
        fill
        sizes="(min-width:800px) 33vw,100vw"
      />
      {preview && source.kind === 'file' && (
        <video
          src={source.src}
          muted
          autoPlay
          playsInline
          onEnded={() => set(false)}
          onTimeUpdate={(e) => {
            if (e.currentTarget.currentTime >= 6) set(false);
          }}
        />
      )}
      {preview && source.kind === 'embed' && (
        <iframe
          tabIndex={-1}
          title={p.title + ' preview'}
          allow="autoplay"
          src={
            source.src +
            (source.src.includes('vimeo.com')
              ? '&autoplay=1&muted=1&controls=0'
              : '&autoplay=1&mute=1&controls=0&end=6')
          }
        />
      )}
      <span>
        <Play size={17} />
        {preview ? 'Play full film' : p.title}
      </span>
    </button>
  );
}
