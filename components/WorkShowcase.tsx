'use client';
import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { X, ArrowLeft, ArrowRight, Camera, Clapperboard } from 'lucide-react';
import { portfolioCategories, type PortfolioProject } from '@/data/portfolio';
import { parseVideoUrl } from '@/lib/portfolio';
import Categories from './Categories';
import Comparison from './Comparison';
import { links } from './Studio';

const GalleryGrid = dynamic(() => import('./GalleryGrid'));
export default function WorkShowcase({
  projects,
  featured = false,
  collection = false,
}: {
  projects: PortfolioProject[];
  featured?: boolean;
  collection?: boolean;
}) {
  const [category, choose] = useState('all');
  const [format, setFormat] = useState<'photo' | 'film'>(
    projects.some((p) => p.format === 'photo') || !projects.length
      ? 'photo'
      : 'film',
  );
  const [current, select] = useState<PortfolioProject>();
  const [frame, setFrame] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const available = projects.filter((p) => featured || format === p.format);
  const filtered = available.filter(
    (p) => category === 'all' || category === p.category,
  );
  const pair =
    !featured &&
    filtered.find((p) => p.comparison?.original.src && p.comparison.edited.src)
      ?.comparison;
  const photos = current?.format === 'photo' ? current.galleryImages : [],
    video = parseVideoUrl(current?.videoUrl);
  function move(delta: number) {
    if (photos.length)
      setFrame((i) => (i + delta + photos.length) % photos.length);
  }
  function open(p: PortfolioProject) {
    select(p);
    setFrame(0);
    dialog.current?.showModal();
  }
  return (
    <>
      {!featured && !collection && (
        <div className="filters">
          <div role="group" aria-label="Gallery format" className="switch">
            {(['photo', 'film'] as const).map((f) => (
              <button
                key={f}
                aria-pressed={format === f}
                onClick={() => {
                  setFormat(f);
                  choose('all');
                }}
              >
                {f === 'photo' ? (
                  <>
                    <Camera size={18} />
                    Photo
                  </>
                ) : (
                  <>
                    <Clapperboard size={18} />
                    Film
                  </>
                )}
              </button>
            ))}
          </div>
          {available.length > 0 && (
            <select
              aria-label="Category"
              value={category}
              onChange={(e) => choose(e.target.value)}
            >
              {portfolioCategories
                .filter(
                  (c) =>
                    c.slug === 'all' ||
                    available.some((p) => p.category === c.slug),
                )
                .map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
            </select>
          )}
        </div>
      )}
      {!collection && !available.length && (
        <>
          <p aria-live="polite">
            Choose a category to explore the {format} portfolio.
          </p>
          <Categories format={format} />
        </>
      )}
      {filtered.length > 0 && (
        <GalleryGrid
          projects={filtered}
          filterKey={format + category}
          open={open}
        />
      )}
      {pair && (
        <section className="grading">
          <h2>Colour grading</h2>
          <Comparison {...pair} />
        </section>
      )}
      <dialog
        ref={dialog}
        aria-label={current?.title || 'Work'}
        onClose={() => select(undefined)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
      >
        <div className="viewer-title">
          {current?.title}
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        {current &&
          (current.format === 'photo' ? (
            <div
              className="frames"
              onTouchStart={(e) => {
                const t = e.touches[0];
                start.current =
                  e.touches.length === 1
                    ? { x: t.clientX, y: t.clientY }
                    : null;
              }}
              onTouchEnd={(e) => {
                const t = e.changedTouches[0],
                  origin = start.current;
                start.current = null;
                if (!origin) return;
                const dx = t.clientX - origin.x;
                if (Math.abs(dx) > Math.max(45, Math.abs(t.clientY - origin.y)))
                  move(dx < 0 ? 1 : -1);
              }}
            >
              <Image
                src={photos[frame]?.src || current.coverImage}
                alt={photos[frame]?.alt || current.coverAlt}
                fill
                sizes="100vw"
              />
            </div>
          ) : video.kind === 'embed' ? (
            <iframe
              title={current.title}
              src={video.src + '&autoplay=1'}
              allow="autoplay; fullscreen"
            />
          ) : video.kind === 'file' ? (
            <video src={video.src} controls autoPlay playsInline />
          ) : null)}
        <div className="viewer-bar">
          {photos.length > 1 && (
            <div>
              <button aria-label="Previous" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <span aria-live="polite">
                {frame + 1} / {photos.length}
              </span>
              <button aria-label="Next" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          )}
          {current && (
            <a
              className="cta"
              href={
                links.WhatsApp +
                '?text=' +
                encodeURIComponent(
                  'Hello LensCameo, I’m interested in the style of ' +
                    current.title +
                    (photos.length ? ' (photo ' + (frame + 1) + ')' : '') +
                    '.',
                )
              }
            >
              Enquire about this style
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}
