import Link from 'next/link';
import { Videos } from '@/components/SearchContent';
import { buildPageMetadata } from '@/lib/seo';
import { mainPages } from '@/data/pages';
import Image from 'next/image';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import { Chat } from '@/components/Studio';
import Booking from '@/components/Booking';
import WorkShowcase from '@/components/WorkShowcase';
import Reveal from '@/components/Reveal';
import { published, reviews } from '@/lib/published';
export const metadata = buildPageMetadata(mainPages.home);
export default function Home() {
  const featured = published.filter((p) => p.featured);
  return (
    <>
      <Hero
        poster={
          published
            .find((p) => p.id === 'wedding-portfolio')
            ?.galleryImages[7]?.src.replace('.webp', '-small.webp') ??
          '/images/editorial/hero-optical.webp'
        }
      />
      <Videos projects={featured} />
      {featured.length > 0 && (
        <section id="featured" className="wrap">
          <Reveal>
            <p className="eyebrow">Selected portfolio</p>
            <h2>Featured work</h2>
            <WorkShowcase projects={featured} featured />
          </Reveal>
        </section>
      )}
      <section className="wrap" id="categories">
        <Reveal>
          <p className="eyebrow">Celebrations &amp; brands</p>
          <h2>What we shoot</h2>
        </Reveal>
        <Categories projects={published} />
      </section>
      <Booking />
      {reviews.length > 0 && (
        <section className="wrap">
          <Reveal>
            <p className="eyebrow">Kind words</p>
            <h2>Client reviews</h2>
          </Reveal>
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
        <Reveal>
          <h2>Have a shoot in mind?</h2>
          <Chat />
          <div className="service-links">
            <Link href="/contact">Check availability</Link>
            <Link href="/work">Explore work</Link>
            <Link href="/faq">Booking FAQs</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
