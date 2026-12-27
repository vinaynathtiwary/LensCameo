'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { portfolioPath } from '@/data/collections';
import { services } from '@/data/pages';
import { serviceSections } from '@/data/services';
import { links } from './Studio';
import { ArrowUpRight } from 'lucide-react';
export default function Services() {
  const [tab, set] = useState(0);
  const [focus, mark] = useState('');
  useEffect(() => {
    const hash = location.hash.slice(1);
    const index = serviceSections.findIndex((section) =>
      section.items.some((i) => i.category === hash),
    );
    if (index >= 0)
      requestAnimationFrame(() => {
        set(index);
        mark(hash);
      });
  }, []);
  return (
    <>
      <div className="actions">
        {['Photo', 'Film'].map((name, i) => (
          <button
            key={name}
            aria-pressed={tab === i}
            onClick={() => {
              set(i);
              mark('');
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {serviceSections.map((section, index) => (
        <div key={section.id} className="grid cards" hidden={tab !== index}>
          {section.items.map((item) => (
            <article
              key={item.id}
              className={item.category === focus ? 'chosen' : ''}
            >
              <h3>{item.title}</h3>
              <p>{item.moment}</p>
              <div className="service-actions">
                <Link
                  className="portfolio-link"
                  aria-label={item.title + ' portfolio'}
                  href={portfolioPath(item.category, index ? 'film' : 'photo')}
                >
                  View portfolio <ArrowUpRight size={16} />
                </Link>
                {services
                  .filter(
                    (s) =>
                      s.portfolio ===
                        portfolioPath(
                          item.category,
                          index ? 'film' : 'photo',
                        ) ||
                      (item.category === 'documentaries' &&
                        s.slug === 'brand-documentary-films') ||
                      (item.category === 'automotive' &&
                        s.slug === 'car-delivery-shoot'),
                  )
                  .map((s) => (
                    <Link
                      key={s.slug}
                      className="direct"
                      href={'/services/' + s.slug}
                    >
                      {s.name} details
                    </Link>
                  ))}
                <a
                  className="direct"
                  href={
                    links.WhatsApp +
                    '?text=' +
                    encodeURIComponent(
                      'Hello LensCameo, I’m interested in ' + item.title + '.',
                    )
                  }
                >
                  Enquire <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      ))}
      <noscript>
        <style>{'.grid.cards[hidden] { display: grid !important }'}</style>
      </noscript>
    </>
  );
}
