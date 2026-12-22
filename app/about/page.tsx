import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { contactConfig } from '@/data/contact';
import { buildPageMetadata } from '@/lib/seo';
import MediaPlate from '@/components/MediaPlate';
import EditorialMotif from '@/components/EditorialMotif';

export const metadata = buildPageMetadata({
  title: 'About',
  description:
    'Meet LensCameo Motion Production — a Delhi NCR photography and filmmaking house working with couples, families, car buyers, and brands across the region.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
      {/* Intro Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-16 border-b border-[#E2D9C8]">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-5">
            <span aria-hidden="true" className="marigold-rule" />
            <p className="text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#57534E]">
              About LensCameo
            </p>
          </div>
          <h1 className="font-serif text-[clamp(2.45rem,4.6vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#202124]">
            Thoughtful photography and film,{' '}
            <em className="italic font-normal text-[#57534E]">
              grounded in Delhi NCR.
            </em>
          </h1>
          <div className="mt-7 space-y-4 max-w-[60ch] text-base leading-relaxed text-[#57534E]">
            <p>
              LensCameo Motion Production works with couples, families, first-time
              and enthusiast car buyers, documentary subjects, and brands across{' '}
              {contactConfig.serviceAreas.join(', ')}.
            </p>
            <p>
              Different occasions ask for different rhythms. A family courtyard at
              haldi feels nothing like a showroom handover in Gurugram or a quiet
              sit-down interview in Noida. We start every project by listening to
              the brief, learning how the space behaves, and deciding what deserves
              attention.
            </p>
            <p>
              Before shoot day, we walk through light, movement, and timing with
              you so nobody feels rushed or staged. Afterwards, we shape the final
              gallery or cut with natural colour, clean sound, and enough breathing
              room for each moment to sit properly.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MediaPlate
            src={siteConfig.aboutBtsImage.src}
            alt={siteConfig.aboutBtsImage.alt}
            aspectClass={siteConfig.aboutBtsImage.aspectClass}
            tone="sand"
            plateLabel="Behind the scenes"
            formatLabel="Editable slot"
            ratioLabel="4:3"
            framed
            priority
          />
          <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
            {siteConfig.aboutBtsImage.caption}
          </p>
        </div>
      </div>

      {/* How we work */}
      <section className="py-16 lg:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="marigold-rule" />
              <h2 className="font-serif text-[clamp(2.1rem,3.4vw,2.85rem)] font-medium leading-[1.08] text-[#202124]">
                How we <em className="italic font-normal">work</em>
              </h2>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm sm:text-base text-[#57534E] leading-relaxed">
              Four straightforward steps from the first call to the finished
              gallery or edit.
            </p>
          </div>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {siteConfig.howWeWork.map((step) => (
            <li
              key={step.stepNumber}
              className="bg-[#FFFDF8] border border-[#DFD6C6] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <span className="font-serif italic text-[2.75rem] leading-none text-[#D1A242] tabular-nums">
                  {step.stepNumber}
                </span>
                <div className="mt-4 flex items-center gap-2.5">
                  <span aria-hidden="true" className="marigold-rule-sm" />
                  <h3 className="font-serif text-[1.55rem] font-medium text-[#202124]">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <EditorialMotif variant="divider" tone="light" className="mb-14" />

      {/* Bottom CTA */}
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-6">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="marigold-rule" />
            <h2 className="font-serif text-[clamp(1.9rem,3vw,2.55rem)] font-medium text-[#202124]">
              Tell us about your <em className="italic font-normal">shoot</em>
            </h2>
          </div>
          <p className="mt-3 text-base text-[#57534E] leading-relaxed">
            Whether your date is locked in or still being planned, share a few
            lines about what you have in mind across Delhi NCR.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center min-h-[48px] px-7 bg-[#E5AD43] text-[#202124] text-sm font-semibold hover:bg-[#EEBD5D] transition-colors whitespace-nowrap"
          >
            Tell Us About Your Shoot
          </Link>
          <Link
            href="/work"
            className="editorial-link text-sm font-medium text-[#202124] whitespace-nowrap"
          >
            <span>View work</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>
      </section>
    </div>
  );
}
