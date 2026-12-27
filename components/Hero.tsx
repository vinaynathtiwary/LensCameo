'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { heroReel } from '@/data/siteConfig';
import { useState, useRef, useEffect } from 'react';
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
  const index = 0;
  const firstImage = useRef(true);
  const player = useRef<HTMLVideoElement>(null);
  const [failed, fail] = useState(false);
  const reel = heroReel && !failed;
  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function update() {
      if (motion.matches) video?.pause();
      else video?.play().catch(() => {});
    }
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);
  return (
    <section className="hero">
      <div className="scene">
        {reel ? (
          <video
            ref={player}
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/editorial/wedding-motif.webp" autoPlay aria-hidden="true" tabIndex={-1}
            onError={() => fail(true)}
            onTimeUpdate={(e) => {
              if (e.currentTarget.currentTime >= 15)
                e.currentTarget.currentTime = 0;
            }}
            src={heroReel}
          />
        ) : (
          <Image
            key={index}
            onLoad={(event) => {
              if (!firstImage.current) return;
              firstImage.current = false;
              if (index === 0) event.currentTarget.classList.add('focus-in');
            }}
            src={'/images/editorial/' + slides[index][0] + '.webp'}
            alt={slides[index][1]}
            fill
            sizes="100vw"
            preload={index === 0}
            fetchPriority={index === 0 ? 'high' : undefined}
            loading={index ? 'eager' : undefined}
          />
        )}
      </div>
      <div className="intro hero-copy">
        <div className="eyebrow">Photography &amp; Film Studio</div>
        <h1>
          Stories told
          <br />
          <em>in light.</em>
        </h1>
        <p>Weddings, pre-weddings, car deliveries &amp; brand films — Delhi, Gurugram, Noida, Ghaziabad &amp; Faridabad · January bookings open</p>
        <ul className="hero-badges" aria-label="Studio highlights">
          <li>Photo + Film</li><li>Delhi NCR</li><li>January bookings open</li>
        </ul>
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
      </div>
    </section>
  );
}
