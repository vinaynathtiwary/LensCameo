import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import { Chat } from '@/components/Studio';
import { siteConfig } from '@/data/siteConfig';
import WorkShowcase from '@/components/WorkShowcase';
import { published } from '@/lib/published';
export default function Home() {
  const featured = published.filter((p) => p.featured);
  return (
    <>
      <Hero />
      <section className="wrap" id="categories">
        <h2>What we shoot</h2>
        <Categories />
      </section>
      {featured.length > 0 && (
        <section className="wrap">
          <h2>Featured work</h2>
          <WorkShowcase projects={featured} featured />
        </section>
      )}
      <section className="wrap steps">
        <h2>How booking works</h2>
        <div className="grid">
          {siteConfig.howWeWork.map((s) => (
            <article key={s.title}>
              <em>{s.stepNumber}</em>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap closing">
        <h2>Have a shoot in mind?</h2>
        <Chat />
      </section>
    </>
  );
}
