import { Breadcrumbs, Videos } from '@/components/SearchContent';
import { buildPageMetadata } from '@/lib/seo';
import { mainPages } from '@/data/pages';
import { published } from '@/lib/published';
import WorkShowcase from '@/components/WorkShowcase';

export const metadata = buildPageMetadata(mainPages.work);
export default function Work() {
  return (
    <section className="wrap">
      <Breadcrumbs path="/work" name="Work" />
      <div className="eyebrow">Photography & Film</div>
      <h1>Our work</h1>
      <Videos projects={published} />
      <WorkShowcase projects={published} format={published.length && published.every(p => p.format === 'film') ? 'film' : 'photo'} />
    </section>
  );
}
