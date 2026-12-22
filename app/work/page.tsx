import { Suspense } from 'react';
import { buildPageMetadata } from '@/lib/seo';
import WorkShowcase from '@/components/WorkShowcase';

export const metadata = buildPageMetadata({
  title: 'Work — Photography & Films',
  description:
    'Browse LensCameo Motion Production photography series and films across weddings, family celebrations, car deliveries, documentaries, and brands in Delhi NCR.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
      <div className="pb-10">
        <div className="flex items-center gap-3 mb-5">
          <span aria-hidden="true" className="marigold-rule" />
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534E]">
            Work Showcase
          </p>
        </div>
        <h1 className="font-serif text-[clamp(2.45rem,4.6vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#202124] max-w-3xl">
          Selected stories across{' '}
          <em className="italic font-normal text-[#57534E]">stills and motion.</em>
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#57534E]">
          Filter by category and format to find weddings, family celebrations,
          automotive handovers, documentaries, or brand shoots across Delhi NCR.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="border-y border-[#E8E1D5] py-12 text-sm text-[#57534E]">
            Loading work archive...
          </div>
        }
      >
        <WorkShowcase />
      </Suspense>
    </div>
  );
}
