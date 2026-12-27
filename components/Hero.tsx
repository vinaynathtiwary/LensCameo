'use client';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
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
  const [index, show] = useState(0);
  const firstImage = useRef(true);
  const player = useRef<HTMLVideoElement>(null);
  const [failed, fail] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, mute] = useState(true);
  const reel = heroReel && !failed;
  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function update() {
      if (motion.matches) video?.pause();
      else video?.play().catch(() => setPlaying(false));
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
            muted={muted}
            loop
            playsInline
            preload="metadata"
            poster="/images/editorial/wedding-motif.webp" autoPlay aria-hidden="true" tabIndex={-1}
            onError={() => fail(true)}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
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
        <div className="controls">
          {reel ? (
            <>
              <button
                aria-label={playing ? 'Pause reel' : 'Play reel'}
                onClick={() => {
                  if (playing) player.current?.pause();
                  else player.current?.play().catch(() => fail(true));
                }}
              >
                {playing ? <Pause /> : <Play />}
              </button>
              <button
                aria-label={muted ? 'Turn sound on' : 'Mute reel'}
                onClick={() => mute(!muted)}
              >
                {muted ? <VolumeX /> : <Volume2 />}
              </button>
            </>
          ) : (
            <>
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
              <button
                aria-label="Next image"
                onClick={() => show((index + 1) % 3)}
              >
                <ArrowRight />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
