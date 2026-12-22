import type {
  PortfolioCategory,
  PortfolioFormat,
  PortfolioProject,
} from '../data/portfolio';
import { portfolioCategories } from '../data/portfolio';

export interface PortfolioFilterState {
  category: 'all' | PortfolioCategory;
  format: 'all' | PortfolioFormat;
}

export function normalizeCategoryParam(
  value: string | null | undefined,
): 'all' | PortfolioCategory {
  if (!value) return 'all';
  const normalized = value.trim().toLowerCase();
  const valid = portfolioCategories.find((item) => item.slug === normalized);
  return valid ? valid.slug : 'all';
}

export function normalizeFormatParam(
  value: string | null | undefined,
): 'all' | PortfolioFormat {
  if (!value) return 'all';
  const normalized = value.trim().toLowerCase();
  if (normalized === 'photo' || normalized === 'photos') return 'photo';
  if (normalized === 'film' || normalized === 'films') return 'film';
  return 'all';
}

export function filterPortfolioProjects(
  projects: readonly PortfolioProject[],
  filters: PortfolioFilterState,
): PortfolioProject[] {
  return projects.filter((project) => {
    const categoryMatches =
      filters.category === 'all' || project.category === filters.category;
    const formatMatches =
      filters.format === 'all' || project.format === filters.format;
    return categoryMatches && formatMatches;
  });
}

export function getFeaturedStories(
  projects: readonly PortfolioProject[],
  limit = 3,
): PortfolioProject[] {
  const chosen: PortfolioProject[] = [];
  const usedCategories = new Set<PortfolioCategory>();

  for (const project of projects) {
    if (project.featured && !usedCategories.has(project.category)) {
      chosen.push(project);
      usedCategories.add(project.category);
      if (chosen.length === limit) return chosen;
    }
  }

  for (const project of projects) {
    if (!usedCategories.has(project.category)) {
      chosen.push(project);
      usedCategories.add(project.category);
      if (chosen.length === limit) return chosen;
    }
  }

  return chosen;
}

export function getCategoryLabel(category: PortfolioCategory): string {
  return (
    portfolioCategories.find((item) => item.slug === category)?.label ?? category
  );
}

export type ParsedVideoSource =
  | { kind: 'embed'; src: string }
  | { kind: 'file'; src: string }
  | { kind: 'none' };

/**
 * Safely parse YouTube, Vimeo, or direct MP4/WebM URLs for click-to-play playback.
 * Never autoplays with sound enabled and rejects unsafe URL schemes.
 */
export function parseVideoUrl(rawUrl: string | undefined | null): ParsedVideoSource {
  if (!rawUrl) return { kind: 'none' };
  const trimmed = rawUrl.trim();
  if (!trimmed) return { kind: 'none' };

  // Allow relative local video files in /public/
  if (/^\/(?!\/).+\.(mp4|webm|mov)(\?.*)?$/i.test(trimmed)) {
    return { kind: 'file', src: trimmed };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { kind: 'none' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { kind: 'none' };
  }

  const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();

  // Direct video file URL
  if (/\.(mp4|webm|mov)$/i.test(parsed.pathname)) {
    return { kind: 'file', src: parsed.toString() };
  }

  // YouTube
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    if (parsed.pathname === '/watch') {
      const id = parsed.searchParams.get('v');
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return {
          kind: 'embed',
          src: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`,
        };
      }
    }
    const pathMatch = parsed.pathname.match(/^\/(embed|shorts)\/([a-zA-Z0-9_-]{6,20})/);
    if (pathMatch) {
      return {
        kind: 'embed',
        src: `https://www.youtube-nocookie.com/embed/${pathMatch[2]}?rel=0&modestbranding=1`,
      };
    }
  }

  if (host === 'youtu.be') {
    const id = parsed.pathname.replace(/^\//, '').split('/')[0];
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        kind: 'embed',
        src: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`,
      };
    }
  }

  // Vimeo
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const vimeoMatch = parsed.pathname.match(/\/(?:video\/)?(\d{5,15})/);
    if (vimeoMatch) {
      return {
        kind: 'embed',
        src: `https://player.vimeo.com/video/${vimeoMatch[1]}?dnt=1`,
      };
    }
  }

  return { kind: 'none' };
}
