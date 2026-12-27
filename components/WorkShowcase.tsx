'use client';
import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { X, ArrowLeft, ArrowRight, Camera, Clapperboard } from 'lucide-react';
import { type PortfolioProject } from '@/data/portfolio';
import Categories from './Categories';
import Link from 'next/link';
import { portfolios } from '@/data/collections';
import { siteConfig } from '@/data/siteConfig';
import { getCategoryLabel, parseVideoUrl } from '@/lib/portfolio';
import Comparison from './Comparison';
import { links } from './Studio';

const GalleryGrid = dynamic(() => import('./GalleryGrid'));
export default function WorkShowcase({
  projects,
  format = 'photo',
  featured = false,
  collection = false,
  sequence = false,
}: {
  projects: PortfolioProject[];
  format?: 'photo' | 'film';
  featured?: boolean;
  collection?: boolean;
  sequence?: boolean;
}) {
  const [failed, fail] = useState(false);
  const [current, select] = useState<PortfolioProject>();
  const [frame, setFrame] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const filtered = projects.filter(
    (p) => featured || collection || format === p.format,
  );
  const pair =
    !featured &&
    filtered.find((p) => p.comparison?.original.src && p.comparison.edited.src)
      ?.comparison;
  const photos = current?.format === 'photo' ? current.galleryImages : [],
    video = parseVideoUrl(current?.videoUrl);
  function move(delta: number) {
    fail(false);
    if (photos.length)
      setFrame((i) => (i + delta + photos.length) % photos.length);
  }
  function open(p: PortfolioProject, index = 0) {
    fail(false);
    select(p);
    setFrame(index);
    dialog.current?.showModal();
  }
  return (
    <>
      {!featured && !collection && (
        <div className="filters">
          <div role="group" aria-label="Gallery format" className="switch">
            {(['photo', 'film'] as const).map((f) => (
              <Link
                key={f}
                href={'/work/' + f}
                aria-current={format === f ? 'page' : undefined}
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
              </Link>
            ))}
          </div>
          <div className="service-links" aria-label="Categories">
            {portfolios
              .filter(
                (c) => c.format === format && (filtered.length || !c.tile),
              )
              .map((c) => (
                <Link key={c.path} href={c.path}>
                  {c.title}
                </Link>
              ))}
          </div>
        </div>
      )}
      {!collection && !featured && !filtered.length && (
        <>
          <p>
            Choose a category to request {format} samples, or{' '}
            <Link href="/contact">contact the studio</Link> to discuss your
            shoot.
          </p>
          <Categories format={format} />
        </>
      )}
      {sequence && (
        <div className="sequence">
          {filtered[0]?.galleryImages.map((frame, i) => (
            <figure key={frame.src}>
              <button
                type="button"
                onClick={() => open(filtered[0], i)}
                aria-label={'Enlarge photo ' + (i + 1) + ' — ' + frame.alt}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={frame.src}
                  alt={frame.alt}
                  width={frame.width}
                  height={frame.height}
                  srcSet={frame.srcSet}
                  sizes="(min-width: 950px) 29vw, (min-width: 520px) 44vw, 90vw"
                  loading={i ? 'lazy' : 'eager'}
                />
              </button>
              <figcaption>{frame.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {!sequence && filtered.length > 0 && (
        <GalleryGrid projects={filtered} filterKey={format} open={open} />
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
              {failed ? (
                <p role="alert">
                  Photo unavailable.{' '}
                  <button onClick={() => fail(false)}>Retry</button>
                </p>
              ) : (
                <Image
                  key={frame}
                  onError={() => fail(true)}
                  src={photos[frame]?.src || current.coverImage}
                  alt={photos[frame]?.alt || current.coverAlt}
                  fill
                  sizes="100vw"
                />
              )}
            </div>
          ) : video.kind === 'embed' ? (
            <div className="film-stage">
              <iframe
                title={current.title}
                src={video.src + '&autoplay=1&playsinline=1'}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : video.kind === 'file' ? (
            failed ? (
              <p>
                Film unavailable.{' '}
                <button onClick={() => fail(false)}>Retry</button>
              </p>
            ) : (
              <video
                src={video.src}
                poster={current.videoPoster}
                controls
                playsInline
                autoPlay
                onError={() => fail(true)}
              >
                {current.captions && (
                  <track
                    kind="captions"
                    src={current.captions}
                    label="Captions"
                    default
                  />
                )}
              </video>
            )
          ) : null)}
        <div className="viewer-bar">
          {photos[frame]?.caption && (
            <span aria-live="polite">{photos[frame].caption}</span>
          )}
          {current && !sequence && (
            <a href={'/work/' + current.id}>View project</a>
          )}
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
                    ' · ' +
                    getCategoryLabel(current.category) +
                    ' · ' +
                    current.format +
                    '\n' +
                    siteConfig.siteUrl +
                    '/work/' +
                    current.id +
                    '\nCould you share availability and pricing?',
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
