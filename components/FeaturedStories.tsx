'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PortfolioProject } from '@/data/portfolio';
import { getCategoryLabel } from '@/lib/portfolio';
import MediaPlate from './MediaPlate';
import ProjectViewer from './ProjectViewer';

interface FeaturedStoriesProps {
  stories: PortfolioProject[];
}

export default function FeaturedStories({ stories }: FeaturedStoriesProps) {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = (project: PortfolioProject, el: HTMLButtonElement | null) => {
    triggerRef.current = el;
    setActiveProject(project);
  };

  const handleClose = () => {
    setActiveProject(null);
    const el = triggerRef.current;
    if (el) {
      requestAnimationFrame(() => el.focus());
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
        {stories.map((story, index) => (
          <motion.article
            key={story.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.38,
              delay: index * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col"
          >
            <button
              type="button"
              onClick={(event) => handleOpen(story, event.currentTarget)}
              className="group text-left w-full focus-visible:outline-[#E5AD43]"
              aria-label={`Open ${story.title} (${story.format === 'film' ? 'Film' : 'Photography'})`}
            >
              <MediaPlate
                src={
                  story.format === 'film'
                    ? story.videoPoster || story.coverImage
                    : story.coverImage
                }
                alt={story.coverAlt}
                aspectClass="aspect-[4/3]"
                tone={story.format === 'film' ? 'charcoal' : index === 0 ? 'paper' : 'sand'}
                plateLabel={story.plateNumber}
                formatLabel={story.format === 'film' ? 'Film' : 'Photos'}
                ratioLabel={story.location}
                showPlayAffordance={story.format === 'film'}
                framed
              />

              <div className="mt-5 flex items-baseline justify-between gap-3">
                <span className="font-mono text-[0.7rem] tracking-[0.06em] uppercase text-[#57534E] tabular-nums">
                  {story.plateNumber} · {story.location}
                </span>
                {story.isPreview && (
                  <span className="text-[0.7rem] text-[#78716C]">
                    Preview artwork
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center gap-3">
                <span aria-hidden="true" className="marigold-rule-sm" />
                <h3 className="font-serif text-[1.6rem] font-medium leading-[1.16] text-[#202124] group-hover:text-[#57534E] transition-colors">
                  {story.title}
                </h3>
              </div>

              <p className="mt-2 text-xs text-[#57534E] tracking-[0.02em]">
                {getCategoryLabel(story.category)} · {story.format === 'film' ? 'Film' : 'Photography'}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                {story.caption}
              </p>
            </button>

            <div className="mt-4 pt-3 border-t border-[#E2D9C8]">
              <Link
                href={`/work?category=${story.category}`}
                className="editorial-link text-sm font-medium text-[#202124] hover:text-[#57534E]"
              >
                <span>See {getCategoryLabel(story.category)}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectViewer project={activeProject} onClose={handleClose} />
    </>
  );
}
