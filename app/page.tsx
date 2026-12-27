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
import Reveal from '@/components/Reveal';
import { published, reviews } from '@/lib/published';
export const metadata = buildPageMetadata(mainPages.home);
export default function Home() {
  const featured = published.filter((p) => p.featured);
  return (
    <>
      <Hero />
      <div className="marquee" aria-hidden="true"><div className="marquee-track">
        {[0,1].map(n=>(
          <span className="marquee-group" key={n}>
            {['Weddings','Pre-Weddings','Engagement','Birthdays','Car Deliveries','Brand Films','Documentaries','Delhi NCR'].map(w=>(
              <span className="marquee-item" key={w}>{w}<i>✦</i></span>))}
          </span>))}
      </div></div>
      <section className="stats wrap-tight" aria-label="LensCameo at a glance">
        {[['13+','Portfolio stories','Films & photo galleries'],['5','Cities','Across Delhi NCR'],['Photo + Film','One creative team','Still & motion, together'],['Jan 2027','Bookings open','Reserve your date']].map(([a,b,c],i)=>(
          <div className="stat-card" key={b}><em>0{i+1}</em><strong>{a}</strong><span>{b}</span><small>{c}</small></div>))}
      </section>
      <Videos projects={featured} />
      {featured.length > 0 && (
        <section className="wrap"><Reveal>
          <p className="eyebrow">Selected portfolio</p><h2>Featured work</h2>
          <WorkShowcase projects={featured} featured /></Reveal>
        </section>
      )}
      <section className="wrap" id="categories">
        <Reveal><p className="eyebrow">Celebrations &amp; brands</p><h2>What we shoot</h2></Reveal>
        <Categories projects={published} />
      </section>
      <section className="wrap steps">
        <Reveal><p className="eyebrow">Simple &amp; guided</p><h2>How booking works</h2></Reveal>
        <div className="timeline">
          {siteConfig.howWeWork.map((s) => (
            <article key={s.title} className="step-card">
              <em>{s.stepNumber}</em>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
      </section>
      {reviews.length > 0 && (
        <section className="wrap">
          <Reveal><p className="eyebrow">Kind words</p><h2>Client reviews</h2></Reveal>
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
      <section className="wrap closing"><Reveal>
        <h2>Have a shoot in mind?</h2>
        <Chat />
        <div className="service-links"><Link href="/contact">Check availability</Link><Link href="/work">Explore work</Link></div></Reveal>
      </section>
    </>
  );
}
