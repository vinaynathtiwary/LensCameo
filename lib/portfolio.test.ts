import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolioProjects } from '../data/portfolio';
import {
  filterPortfolioProjects,
  getFeaturedStories,
  normalizeCategoryParam,
  normalizeFormatParam,
  parseVideoUrl,
} from './portfolio';

test('filterPortfolioProjects returns all items when filters are all', () => {
  const result = filterPortfolioProjects(portfolioProjects, {
    category: 'all',
    format: 'all',
  });
  assert.equal(result.length, portfolioProjects.length);
});

test('filterPortfolioProjects combines category and format filters accurately', () => {
  const autoFilms = filterPortfolioProjects(portfolioProjects, {
    category: 'automotive',
    format: 'film',
  });
  assert.ok(autoFilms.length >= 1);
  assert.ok(
    autoFilms.every((p) => p.category === 'automotive' && p.format === 'film'),
  );

  const familyFilms = filterPortfolioProjects(portfolioProjects, {
    category: 'birthdays-family',
    format: 'film',
  });
  assert.equal(familyFilms.length, 0);
});

test('getFeaturedStories returns 3 items in distinct categories', () => {
  const featured = getFeaturedStories(portfolioProjects, 3);
  assert.equal(featured.length, 3);
  const categories = new Set(featured.map((item) => item.category));
  assert.equal(categories.size, 3);
});

test('normalizeCategoryParam and normalizeFormatParam reject unknown inputs safely', () => {
  assert.equal(normalizeCategoryParam('automotive'), 'automotive');
  assert.equal(normalizeCategoryParam('unknown-slug'), 'all');
  assert.equal(normalizeFormatParam('photos'), 'photo');
  assert.equal(normalizeFormatParam('film'), 'film');
  assert.equal(normalizeFormatParam('audio'), 'all');
});

test('parseVideoUrl parses YouTube, Vimeo, local MP4, and rejects unsafe schemes', () => {
  const yt = parseVideoUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.deepEqual(yt, {
    kind: 'embed',
    src: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1',
  });

  const vimeo = parseVideoUrl('https://vimeo.com/123456789');
  assert.deepEqual(vimeo, {
    kind: 'embed',
    src: 'https://player.vimeo.com/video/123456789?dnt=1',
  });

  const mp4 = parseVideoUrl('/videos/reveal.mp4');
  assert.deepEqual(mp4, { kind: 'file', src: '/videos/reveal.mp4' });

  assert.deepEqual(parseVideoUrl('javascript:alert(1)'), { kind: 'none' });
  assert.deepEqual(parseVideoUrl(''), { kind: 'none' });
});
