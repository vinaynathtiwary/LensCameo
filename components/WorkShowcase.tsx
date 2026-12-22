'use client';

import { useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  formatFilters,
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
  type PortfolioFormat,
  type PortfolioProject,
} from '@/data/portfolio';
import {
  filterPortfolioProjects,
  getCategoryLabel,
  normalizeCategoryParam,
  normalizeFormatParam,
} from '@/lib/portfolio';
import MediaPlate from './MediaPlate';
import ProjectViewer from './ProjectViewer';

export default function WorkShowcase() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const category = normalizeCategoryParam(searchParams.get('category'));
  const format = normalizeFormatParam(searchParams.get('format'));
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const syncUrl = (
    nextCategory: 'all' | PortfolioCategory,
    nextFormat: 'all' | PortfolioFormat,
  ) => {
    const params = new URLSearchParams();
    if (nextCategory !== 'all') params.set('category', nextCategory);
    if (nextFormat !== 'all') params.set('format', nextFormat);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const handleCategoryChange = (nextCategory: 'all' | PortfolioCategory) => {
    syncUrl(nextCategory, format);
  };

  const handleFormatChange = (nextFormat: 'all' | PortfolioFormat) => {
    syncUrl(category, nextFormat);
  };

  const handleReset = () => {
    syncUrl('all', 'all');
  };

  const filteredProjects = filterPortfolioProjects(portfolioProjects, {
    category,
    format,
  });

  const hasActiveFilters = category !== 'all' || format !== 'all';

  const handleOpenProject = (
    project: PortfolioProject,
    el: HTMLButtonElement | null,
  ) => {
    triggerRef.current = el;
    setActiveProject(project);
  };

  const handleCloseProject = () => {
    setActiveProject(null);
    const el = triggerRef.current;
    if (el) {
      requestAnimationFrame(() => el.focus());
    }
  };

  // Curated editorial spread geometry summing to 12 columns per row on desktop
  const getLayoutConfig = (project: PortfolioProject, index: number) => {
    const isPortrait = project.orientation === 'portrait';
    const isFilm = project.format === 'film';

    if (filteredProjects.length === 1) {
      return {
        spanClass: isPortrait
          ? 'md:col-span-6 lg:col-span-5'
          : 'md:col-span-10 lg:col-span-8',
        aspectClass: isFilm ? 'aspect-[16/9]' : isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]',
      };
    }

    if (filteredProjects.length === 9) {
      // Exact balanced spreads: (8+4), (6+6), (4+8), (4+4+4)
      const spreadMap: Record<number, { span: string; aspect: string }> = {
        0: { span: 'md:col-span-7 lg:col-span-8', aspect: 'aspect-[16/10]' }, // landscape photo
        1: { span: 'md:col-span-5 lg:col-span-4', aspect: 'aspect-[3/4]' }, // portrait photo
        2: { span: 'md:col-span-6 lg:col-span-6', aspect: 'aspect-[16/9]' }, // film
        3: { span: 'md:col-span-6 lg:col-span-6', aspect: 'aspect-[16/9]' }, // film
        4: { span: 'md:col-span-5 lg:col-span-4', aspect: 'aspect-[3/4]' }, // portrait photo
        5: { span: 'md:col-span-7 lg:col-span-8', aspect: 'aspect-[16/10]' }, // landscape photo
        6: { span: 'md:col-span-6 lg:col-span-4', aspect: 'aspect-[4/3]' }, // film
        7: { span: 'md:col-span-6 lg:col-span-4', aspect: 'aspect-[4/3]' }, // portrait photo framed 4:3
        8: { span: 'md:col-span-12 lg:col-span-4', aspect: 'aspect-[4/3]' }, // film
      };
      const slot = spreadMap[index];
      if (slot) {
        return { spanClass: slot.span, aspectClass: slot.aspect };
      }
    }

    return {
      spanClass: 'md:col-span-6 lg:col-span-6',
      aspectClass: isFilm ? 'aspect-[16/9]' : isPortrait ? 'aspect-[4/5]' : 'aspect-[4/3]',
    };
  };

  // Order projects in All Work so portrait/landscape spreads pair into full 12-column rows
  const displayProjects =
    filteredProjects.length === 9
      ? [
          filteredProjects.find((p) => p.id === 'wedding-courtyard-series'),
          filteredProjects.find((p) => p.id === 'automotive-detail-portraits'),
          filteredProjects.find((p) => p.id === 'automotive-showroom-reveal'),
          filteredProjects.find((p) => p.id === 'documentary-workshop-voices'),
          filteredProjects.find((p) => p.id === 'documentary-field-portraits'),
          filteredProjects.find((p) => p.id === 'family-milestone-gathering'),
          filteredProjects.find((p) => p.id === 'wedding-evening-film'),
          filteredProjects.find((p) => p.id === 'brand-atelier-stills'),
          filteredProjects.find((p) => p.id === 'brand-launch-film'),
        ].filter((item): item is PortfolioProject => Boolean(item))
      : filteredProjects;

  return (
    <>
      {/* Filter Controls */}
      <div className="border-y border-[#E8E1D5] py-5 sm:py-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter work by category">
            {portfolioCategories.map((item) => {
              const selected = category === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleCategoryChange(item.slug)}
                  className={`px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors border ${
                    selected
                      ? 'bg-[#E5AD43] border-[#E5AD43] text-[#202124]'
                      : 'bg-transparent border-[#E8E1D5] text-[#202124] hover:border-[#202124]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Format Toggle */}
          <div className="flex items-center gap-4">
            <div className="inline-flex border border-[#E8E1D5] bg-[#F5F0E4]" role="group" aria-label="Filter work by format">
              {formatFilters.map((item) => {
                const selected = format === item.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleFormatChange(item.slug)}
                    className={`px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      selected
                        ? 'bg-[#202124] text-[#FAF6ED]'
                        : 'text-[#57534E] hover:text-[#202124]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
          <p aria-live="polite" className="tabular-nums">
            Showing {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
            {category !== 'all' ? ` in ${getCategoryLabel(category)}` : ''}
            {format !== 'all' ? ` · ${format === 'film' ? 'Films' : 'Photos'}` : ''}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-[#202124] font-medium hover:text-[#57534E] underline underline-offset-4"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Preview Note */}
      {portfolioProjects.every((p) => p.isPreview) && (
        <div className="mt-6 border border-[#DFD6C6] bg-[#FFFDF8] px-5 py-3.5 text-sm text-[#57534E]">
          <strong className="font-medium text-[#202124]">Editorial preview artwork:</strong>{' '}
          These fine-art visuals are temporary placeholders, not commissioned shoots. Replace them in{' '}
          <span className="font-mono text-[0.8rem] text-[#202124]">/data/portfolio.ts</span>.
        </div>
      )}

      {/* Curated Editorial Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="mt-12 border border-[#DFD6C6] bg-[#FFFDF8] px-6 py-16 text-center">
          <span aria-hidden="true" className="marigold-rule mx-auto mb-5" />
          <h2 className="font-serif text-3xl text-[#202124]">
            No projects match this combination yet
          </h2>
          <p className="mt-3 max-w-md mx-auto text-sm leading-relaxed text-[#57534E]">
            Try switching between Photos and Films, or reset your filters to view all work categories.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 bg-[#E5AD43] text-[#202124] text-sm font-semibold hover:bg-[#EEBD5D] transition-colors"
            >
              Reset filters
            </button>
            <Link
              href="/contact"
              className="editorial-link text-sm font-medium text-[#202124]"
            >
              <span>Ask about a shoot</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12 items-start"
          data-testid="work-grid"
        >
          {displayProjects.map((project, index) => {
            const isPortrait = project.orientation === 'portrait';
            const layoutConfig = getLayoutConfig(project, index);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className={layoutConfig.spanClass}
                data-testid="work-item"
              >
                <button
                  type="button"
                  onClick={(event) => handleOpenProject(project, event.currentTarget)}
                  className="group block w-full text-left focus-visible:outline-[#E5AD43]"
                  aria-label={`Open ${project.title} — ${project.format === 'film' ? 'Film' : 'Photography'} gallery`}
                >
                  <MediaPlate
                    src={
                      project.format === 'film'
                        ? project.videoPoster || project.coverImage
                        : project.coverImage
                    }
                    alt={project.coverAlt}
                    aspectClass={layoutConfig.aspectClass}
                    tone={project.format === 'film' ? 'charcoal' : isPortrait ? 'sand' : 'paper'}
                    plateLabel={project.plateNumber}
                    formatLabel={project.format === 'film' ? 'Film' : 'Photos'}
                    ratioLabel={isPortrait ? 'Portrait · 3:4' : project.format === 'film' ? '16:9' : '4:3'}
                    slotNote={
                      project.format === 'film'
                        ? 'Click to open film viewer & preview poster.'
                        : 'Click to open photograph gallery.'
                    }
                    showPlayAffordance={project.format === 'film'}
                    framed
                    priority={index < 2}
                  />

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[0.7rem] tracking-[0.06em] uppercase text-[#57534E] tabular-nums">
                      {project.plateNumber} · {project.location}
                    </span>
                    {project.isPreview && (
                      <span className="text-[0.7rem] text-[#78716C]">
                        Preview artwork
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex items-center gap-3">
                    <span aria-hidden="true" className="marigold-rule-sm" />
                    <h2 className="font-serif text-[1.6rem] sm:text-[1.75rem] font-medium leading-[1.15] text-[#202124] group-hover:text-[#57534E] transition-colors">
                      {project.title}
                    </h2>
                  </div>

                  <p className="mt-1.5 text-xs text-[#57534E]">
                    {getCategoryLabel(project.category)} · {project.format === 'film' ? 'Film' : 'Photography'}
                  </p>

                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#57534E]">
                    {project.caption}
                  </p>
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      )}

      <ProjectViewer project={activeProject} onClose={handleCloseProject} />
    </>
  );
}
