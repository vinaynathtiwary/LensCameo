import { Suspense } from 'react';
import { buildPageMetadata } from '@/lib/seo';
import ContactWorkspace from '@/components/ContactWorkspace';

export const metadata = buildPageMetadata({
  title: 'Contact & Shoot Enquiries',
  description:
    'Enquire with LensCameo Motion Production about wedding, family event, car-delivery, documentary, or brand photography and film shoots in Delhi NCR.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
      <div className="pb-10 mb-10 border-b border-[#E8E1D5]">
        <div className="flex items-center gap-3 mb-5">
          <span aria-hidden="true" className="marigold-rule" />
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534E]">
            Enquire
          </p>
        </div>
        <h1 className="font-serif text-[clamp(2.45rem,4.6vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#202124]">
          Tell us about your <em className="italic font-normal text-[#57534E]">shoot.</em>
        </h1>
        <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#57534E]">
          Share your name, shoot type, and one way to reach you. Dates and
          locations can stay open if you are still finalising plans.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-sm text-[#57534E]">
            Loading enquiry form...
          </div>
        }
      >
        <ContactWorkspace />
      </Suspense>
    </div>
  );
}
