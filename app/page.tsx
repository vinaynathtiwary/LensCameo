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
      <section className="wrap">
        <h2>Wedding photographer &amp; pre-wedding shoot in Delhi NCR</h2>
        <p>LensCameo Motion Production is a photography and film studio serving Delhi, Noida, Gurugram, Ghaziabad and Faridabad. We shoot weddings, pre-wedding and engagement sessions, birthdays, car delivery films, brand films and documentaries. January bookings are open — see our <Link href="/work">portfolio</Link>, explore <Link href="/services">services</Link> or read <Link href="/faq">booking FAQs</Link>.</p>
        <p>Follow our latest reels on <a href="https://www.instagram.com/lenscameo">Instagram</a> and <a href="https://www.youtube.com/@LensCameo">YouTube</a>.</p>
      </section>
      <section className="wrap closing">
        <h2>Have a shoot in mind?</h2>
        <Chat />
        <div className="service-links"><Link href="/contact">Check availability</Link><Link href="/work">Explore work</Link></div>
      </section>
    </>
  );
}
