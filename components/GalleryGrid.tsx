'use client';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getCategoryLabel } from '@/lib/portfolio';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { PortfolioProject } from '@/data/portfolio';
import FilmTile from './FilmTile';

export default function GalleryGrid({
  projects,
  filterKey,
  open,
}: {
  projects: PortfolioProject[];
  filterKey: string;
  open: (project: PortfolioProject) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <div className="grid works">
      <AnimatePresence initial={false} mode="popLayout">
        {projects.map((p) => (
          <motion.article
            key={p.id}
            layout={reduced ? false : 'position'}
            layoutDependency={filterKey}
            initial={reduced ? false : { opacity: 0.65 }}
            animate={{ opacity: 1, pointerEvents: 'auto' }}
            exit={{ opacity: 0, pointerEvents: 'none' }}
            transition={{
              duration: reduced ? 0 : 0.16,
              layout: { duration: reduced ? 0 : 0.28, ease: 'easeOut' },
            }}
          >
            {p.format === 'film' ? (
              <FilmTile project={p} open={() => open(p)} />
            ) : (
              <button className="thumbnail photo" onClick={() => open(p)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.coverImage.replace('.webp','-small.webp')} alt={p.coverAlt} loading="lazy" />
                <span>{p.title}</span>
              </button>
            )}
            <p>{[getCategoryLabel(p.category), p.format, p.location].filter(Boolean).join(" · ")}</p>
              <Link href={'/work/' + p.id}>
                View project <ArrowRight size={16} />
              </Link>
          </motion.article>
        ))}
      </AnimatePresence>
    </div>
  );
}
