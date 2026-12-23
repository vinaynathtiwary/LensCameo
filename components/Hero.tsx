'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowDown } from 'lucide-react';
import { useState } from 'react';
import { Chat } from './Studio';
const slides = [
  [
    'hero-optical',
    'A vintage camera lens and prism catching the afternoon sun',
  ],
  ['wedding-motif', 'Marigolds and a brass lamp in warm window light'],
  ['doc-study', 'A magnifier beside illuminated strips of film'],
];
export default function Hero() {
  const [index, show] = useState(0);
  return (
    <section className="hero">
      <div className="scene">
        <Image
          key={index}
          src={'/images/editorial/' + slides[index][0] + '.jpg'}
          alt={slides[index][1]}
          fill
          sizes="100vw"
          preload={index === 0}
          loading={index ? 'eager' : undefined}
        />
      </div>
      <div className="intro">
        <div className="eyebrow">Photography &amp; Film Studio</div>
        <h1>
          Stories told
          <br />
          <em>in light.</em>
        </h1>
        <p>Delhi, Gurugram, Noida, Ghaziabad &amp; Faridabad</p>
        <div className="actions">
          <Chat />
          <Link className="more" href="/work">
            View work <ArrowRight size={19} />
          </Link>
        </div>
      </div>
      <div className="base">
        <a href="#categories">
          <ArrowDown size={19} /> Scroll to explore
        </a>
        <div className="controls">
          <span aria-live="polite">0{index + 1}</span>
          <i
            style={
              {
                '--progress': ((index + 1) * 100) / slides.length + '%',
              } as React.CSSProperties
            }
          />
          03
          <button
            aria-label="Previous image"
            onClick={() => show((index + 2) % 3)}
          >
            <ArrowLeft />
          </button>
          <button aria-label="Next image" onClick={() => show((index + 1) % 3)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
