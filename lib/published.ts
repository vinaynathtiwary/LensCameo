import { portfolioProjects } from '@/data/portfolio';
import { parseVideoUrl } from './portfolio';
const approved = portfolioProjects.filter(
  (p) =>
    !p.isPreview &&
    p.coverImage &&
    (p.format === 'photo' || parseVideoUrl(p.videoUrl).kind !== 'none'),
);

export const published = approved.map((project) => {
  const item = { ...project };
  delete item.review;
  if (
    !item.story ||
    item.story.length < 2 ||
    !item.story.every((frame) => frame.src && frame.alt)
  )
    delete item.story;
  return item;
});
export const stories = published.filter((p) => p.story);

export const reviews = approved.flatMap(({ review: r }) =>
  r?.permissionGranted === true && r.quote.trim() && r.photo?.src && r.photo.alt
    ? [r]
    : [],
);
