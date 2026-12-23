import { portfolioProjects } from '@/data/portfolio';
import { parseVideoUrl } from './portfolio';
export const published = portfolioProjects.filter(
  (p) =>
    !p.isPreview &&
    p.coverImage &&
    (p.format === 'photo' || parseVideoUrl(p.videoUrl).kind !== 'none'),
);
