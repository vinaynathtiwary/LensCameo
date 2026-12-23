'use client';
import { useState, useRef } from 'react';
import Image from 'next/image';
import { X, ArrowLeft, ArrowRight, Play } from 'lucide-react';
import {
  portfolioCategories,
  formatFilters,
  type PortfolioProject,
} from '@/data/portfolio';
import { parseVideoUrl } from '@/lib/portfolio';
export default function WorkShowcase({
  projects,
  featured = false,
}: {
  projects: PortfolioProject[];
  featured?: boolean;
}) {
  const [category, choose] = useState('all'),
    [format, setFormat] = useState('all');
  const [current, select] = useState<PortfolioProject>(),
    [frame, setFrame] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const filtered = projects.filter(
    (p) =>
      (category === 'all' || category === p.category) &&
      (format === 'all' || format === p.format),
  );
  const photos = current?.galleryImages || [],
    video = parseVideoUrl(current?.videoUrl);
  function move(n: number) {
    if (photos.length) setFrame((i) => (i + n + photos.length) % photos.length);
  }
  return (
    <>
      {!featured && (
        <div className="actions">
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => choose(e.target.value)}
          >
            {portfolioCategories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
              </option>
            ))}
          </select>
          {formatFilters.map((f) => (
            <button
              key={f.slug}
              aria-pressed={format === f.slug}
              onClick={() => setFormat(f.slug)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {filtered.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              select(p);
              setFrame(0);
              dialog.current?.showModal();
            }}
          >
            <Image
              src={p.coverImage}
              alt={p.coverAlt}
              width={750}
              height={550}
              sizes="(min-width:800px) 33vw,100vw"
            />
            {p.format === 'film' && <Play />}
            {p.title}
          </button>
        ))}
      </div>
      {!filtered.length && <p>No matches. Try another category or format.</p>}
      <dialog
        ref={dialog}
        aria-label={current?.title || 'Work'}
        onClose={() => select(undefined)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
      >
        <button aria-label="Close" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {current &&
          (current.format === 'photo' ? (
            <Image
              src={photos[frame]?.src || current.coverImage}
              alt={photos[frame]?.alt || current.coverAlt}
              width={1800}
              height={1200}
              sizes="90vw"
            />
          ) : video.kind === 'embed' ? (
            <iframe
              title={current.title}
              src={video.src + '&autoplay=1'}
              allow="autoplay; fullscreen"
            />
          ) : video.kind === 'file' ? (
            <video src={video.src} controls autoPlay playsInline />
          ) : null)}
        {photos.length > 1 && (
          <>
            <button aria-label="Previous" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
