'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Play, Pause, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { heroReel } from '@/data/siteConfig';
import { Chat } from './Studio';

export default function Hero({ poster }: { poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [state, set] = useState<
    'idle' | 'loading' | 'playing' | 'paused' | 'failed'
  >('idle');
  const active = state !== 'idle' && state !== 'failed';
  useEffect(() => {
    if (!active) return;
    const el = video.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const pause = () => el.pause();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    observer.observe(el);
    document.addEventListener('visibilitychange', pause);
    motion.addEventListener('change', pause);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', pause);
      document.removeEventListener('visibilitychange', pause);
    };
  }, [active]);
  useEffect(() => {
    if (state !== 'loading') return;
    const timer = setTimeout(() => set('failed'), 35000);
    return () => clearTimeout(timer);
  }, [state]);
  function control() {
    if (state === 'loading') set('idle');
    else if (state === 'playing') video.current?.pause();
    else if (state === 'paused')
      video.current?.play().catch(() => set('failed'));
    else set('loading');
  }
  return (
    <section className="hero">
      <div className="scene">
        <Image src={poster} alt="" fill preload fetchPriority="high" />
        {active && (
          <video
            ref={video}
            src={heroReel}
            muted
            playsInline
            autoPlay
            loop
            poster={poster}
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => set('playing')}
            onPause={() => set('paused')}
            onWaiting={() => set('loading')}
            onError={() => set('failed')}
            onTimeUpdate={(e) => {
              if (e.currentTarget.currentTime >= 15)
                e.currentTarget.currentTime = 0;
            }}
          />
        )}
      </div>
      <div className="intro">
        <div className="eyebrow">Photography &amp; Film Studio</div>
        <h1>
          Stories told
          <br />
          <em>in light.</em>
        </h1>
        <p>
          Weddings, celebrations and brand stories across Delhi, Gurugram,
          Noida, Ghaziabad and Faridabad.
        </p>
        <div className="actions">
          <Chat />
          <Link className="more" href="/work">
            View work <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <div className="base">
        <a href="#categories" aria-label="Explore shoot categories">
          <ArrowDown size={18} />
          Explore
        </a>
        {heroReel && (
          <button
            className="playback"
            title="Decorative background video from Pexels"
            onClick={control}
          >
            {state === 'playing' ? (
              <Pause size={16} />
            ) : state === 'loading' ? (
              <X size={16} />
            ) : (
              <Play size={16} />
            )}
            {state === 'playing'
              ? 'Pause video'
              : state === 'loading'
                ? 'Loading · Cancel'
                : state === 'failed'
                  ? 'Retry video'
                  : state === 'paused'
                    ? 'Resume video'
                    : 'Play background video'}
          </button>
        )}
      </div>
    </section>
  );
}
