import Link from 'next/link';
import { Videos } from '@/components/SearchContent';
import { buildPageMetadata } from '@/lib/seo';
import { mainPages } from '@/data/pages';
import Image from 'next/image';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import { Chat } from '@/components/Studio';
import { siteConfig } from '@/data/siteConfig';
import WorkShowcase from '@/components/WorkShowcase';
import { published, reviews } from '@/lib/published';
export const metadata = buildPageMetadata(mainPages.home);
export default function Home() {
  const featured = published.filter((p) => p.featured);
  return (
    <>
      <Hero />
      <Videos projects={featured} />
      {featured.length > 0 && (
        <section className="wrap">
          <h2>Featured work</h2>
          <WorkShowcase projects={featured} featured />
        </section>
      )}
      <section className="wrap" id="categories">
        <h2>What we shoot</h2>
        <Categories projects={published} />
      </section>
      <section className="wrap steps">
        <h2>How booking works</h2>
        <div className="timeline">
          {siteConfig.howWeWork.map((s) => (
            <article key={s.title}>
              <em>{s.stepNumber}</em>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
      </section>
      {reviews.length > 0 && (
        <section className="wrap">
          <h2>Client reviews</h2>
          <div className="reviews">
            {reviews.map((r) => (
              <figure key={r.photo.src}>
                <Image
                  src={r.photo.src}
                  alt={r.photo.alt}
                  width={480}
                  height={540}
                  sizes="(min-width:800px) 22vw,40vw"
                />
                <figcaption>
                  <blockquote>“{r.quote}”</blockquote>
                  {r.client}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <section className="wrap closing">
        <h2>Have a shoot in mind?</h2>
        <Chat />
        <div className="service-links"><Link href="/contact">Check availability</Link><Link href="/work">Explore work</Link></div>
      </section>
    </>
  );
}
