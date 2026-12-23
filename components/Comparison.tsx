'use client';
import Image from 'next/image';
import { useState } from 'react';
import type { GalleryImage } from '@/data/portfolio';
export default function Comparison({
  original,
  edited,
}: {
  original: GalleryImage;
  edited: GalleryImage;
}) {
  const [position, set] = useState(50);
  return (
    <figure className="compare">
      <Image
        src={edited.src}
        alt={edited.alt}
        width={1500}
        height={1000}
        onLoad={(e) => {
          const img = e.currentTarget;
          img.style.aspectRatio = img.naturalWidth + '/' + img.naturalHeight;
        }}
        sizes="88vw"
      />
      <Image
        src={original.src}
        alt={original.alt}
        fill
        sizes="88vw"
        style={{ clipPath: 'inset(0 ' + (100 - position) + '% 0 0)' }}
      />
      <span>Before</span>
      <span>After</span>
      <i style={{ left: position + '%' }} aria-hidden="true">
        ↔
      </i>
      <input
        type="range"
        aria-label="Show original photo"
        aria-valuetext={position + '% original'}
        value={position}
        onChange={(e) => set(Number(e.target.value))}
      />
    </figure>
  );
}
