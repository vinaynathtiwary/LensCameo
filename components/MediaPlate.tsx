'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

interface MediaPlateProps {
  src?: string;
  alt: string;
  aspectClass: string;
  tone?: 'paper' | 'charcoal' | 'sand';
  plateLabel?: string;
  formatLabel?: string;
  slotNote?: string;
  ratioLabel?: string;
  showPlayAffordance?: boolean;
  priority?: boolean;
  className?: string;
  objectPositionClass?: string;
  framed?: boolean;
}

export default function MediaPlate({
  src,
  alt,
  aspectClass,
  tone = 'paper',
  plateLabel,
  formatLabel,
  slotNote,
  ratioLabel,
  showPlayAffordance = false,
  priority = false,
  className = '',
  objectPositionClass = 'object-center',
  framed = false,
}: MediaPlateProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const trimmedSrc = src?.trim() ?? '';
  const showImage = Boolean(trimmedSrc) && !imageFailed;

  const toneClasses =
    tone === 'charcoal'
      ? {
          bg: 'bg-[#242529]',
          border: 'border-[#3A3C42]',
          frameBg: 'bg-[#1A1B1E]',
          corner: 'border-[#E5AD43]/70',
          primary: 'text-[#FAF6ED]',
          muted: 'text-[#C9C1B3]',
          divider: 'bg-[#3E4047]',
        }
      : tone === 'sand'
        ? {
            bg: 'bg-[#EDE6D8]',
            border: 'border-[#DDD3C1]',
            frameBg: 'bg-[#FFFDF8]',
            corner: 'border-[#B8892D]/60',
            primary: 'text-[#202124]',
            muted: 'text-[#57534E]',
            divider: 'bg-[#D6CCB9]',
          }
        : {
            bg: 'bg-[#F3EDE0]',
            border: 'border-[#DFD6C6]',
            frameBg: 'bg-[#FFFDF8]',
            corner: 'border-[#B8892D]/60',
            primary: 'text-[#202124]',
            muted: 'text-[#57534E]',
            divider: 'bg-[#DCD2BF]',
          };

  const innerContent = (
    <div
      className={`relative w-full overflow-hidden border ${toneClasses.border} ${toneClasses.bg} ${aspectClass} ${framed ? 'h-full' : className}`}
    >
      {showImage ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={trimmedSrc}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
          />
          {showPlayAffordance && (
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center bg-[#202124]/25 group-hover:bg-[#202124]/38 transition-colors"
            >
              <span className="inline-flex items-center justify-center w-14 h-14 bg-[#E5AD43] text-[#202124] transition-transform duration-300 group-hover:scale-105">
                <Play className="w-5 h-5 ml-0.5 fill-current" strokeWidth={1.5} />
              </span>
            </span>
          )}
          {/* Subtle corner hairlines appearing gently on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#FAF6ED]/0 group-hover:border-[#E5AD43]/85 transition-colors duration-300"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#FAF6ED]/0 group-hover:border-[#E5AD43]/85 transition-colors duration-300"
          />
        </>
      ) : (
        <div className="relative w-full h-full p-5 sm:p-6 flex flex-col justify-between">
          <span aria-hidden="true" className={`pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t border-l ${toneClasses.corner}`} />
          <span aria-hidden="true" className={`pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t border-r ${toneClasses.corner}`} />
          <span aria-hidden="true" className={`pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l ${toneClasses.corner}`} />
          <span aria-hidden="true" className={`pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r ${toneClasses.corner}`} />

          <div className="flex items-center justify-between gap-4 text-[0.68rem] font-mono tabular-nums tracking-[0.06em]">
            <span className={toneClasses.muted}>
              {[plateLabel, formatLabel].filter(Boolean).join(' · ')}
            </span>
            {ratioLabel && (
              <span className={toneClasses.muted}>{ratioLabel}</span>
            )}
          </div>

          <div className="flex flex-col items-center text-center my-auto px-3 py-4">
            {showPlayAffordance && (
              <span
                aria-hidden="true"
                className="mb-4 inline-flex items-center justify-center w-12 h-12 border border-[#E5AD43] text-[#E5AD43]"
              >
                <Play className="w-4 h-4 ml-0.5" strokeWidth={1.75} />
              </span>
            )}
            <span aria-hidden="true" className="marigold-rule-sm mb-3" />
            <p className={`font-serif text-lg sm:text-xl ${toneClasses.primary}`}>
              Preview slot
            </p>
            <p className={`mt-1.5 max-w-[26ch] text-xs leading-relaxed ${toneClasses.muted}`}>
              {slotNote || 'Replace with a commissioned frame.'}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span aria-hidden="true" className={`h-px flex-1 ${toneClasses.divider}`} />
            <span className={`text-[0.65rem] font-mono tracking-[0.1em] uppercase ${toneClasses.muted}`}>
              Unfilled
            </span>
            <span aria-hidden="true" className={`h-px flex-1 ${toneClasses.divider}`} />
          </div>
        </div>
      )}
    </div>
  );

  if (framed) {
    return (
      <div className={`p-2 border ${toneClasses.border} ${toneClasses.frameBg} ${className}`}>
        {innerContent}
      </div>
    );
  }

  return innerContent;
}
