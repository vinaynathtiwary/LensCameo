'use client';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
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
                <Image
                  src={p.coverImage}
                  alt={p.coverAlt}
                  fill
                  sizes="(min-width:800px) 33vw,100vw"
                />
                <span>{p.title}</span>
              </button>
            )}
            {p.story && p.story.length > 1 && (
              <Link href={'/work/' + p.id}>
                View story <ArrowRight size={16} />
              </Link>
            )}
          </motion.article>
        ))}
      </AnimatePresence>
    </div>
  );
}
