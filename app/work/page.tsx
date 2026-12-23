import { published } from '@/lib/published';
import Categories from '@/components/Categories';
import WorkShowcase from '@/components/WorkShowcase';
export const metadata = {
  title: 'Work',
  description:
    'Explore photography and film by LensCameo and request work samples for your next shoot in Delhi NCR.',
};
export default function Work() {
  return (
    <section className="wrap">
      <div className="eyebrow">Photography & Film</div>
      <h1>Our work</h1>
      {published.length ? (
        <WorkShowcase projects={published} />
      ) : (
        <>
          <p>Choose a category to request work samples on WhatsApp.</p>
          <Categories samples />
        </>
      )}
    </section>
  );
}
