'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { portfolioPath } from '@/data/collections';
import { serviceSections } from '@/data/services';
import { links } from './Studio';
import { ArrowUpRight } from 'lucide-react';
export default function Services() {
  const [tab, set] = useState(0);
  const [focus, mark] = useState(-1);
  useEffect(() => {
    const hash = location.hash.slice(1);
    const index = [
      'weddings-pre-weddings',
      'birthdays-family',
      'automotive',
      'documentaries',
      'brands',
    ].indexOf(hash);
    if (index >= 0)
      requestAnimationFrame(() => {
        set(index === 3 ? 1 : 0);
        mark(index);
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
              mark(-1);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid cards">
        {serviceSections[tab].items.map((item, i) => (
          <article key={item.id} className={i === focus ? 'chosen' : ''}>
            <h3>{item.title}</h3>
            <p>{item.moment}</p>
            <Link
              className="portfolio-link"
              aria-label={item.title + ' portfolio'}
              href={portfolioPath(item.category, tab ? 'film' : 'photo')}
            >
              View portfolio <ArrowUpRight size={16} />
            </Link>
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
          </article>
        ))}
      </div>
    </>
  );
}
