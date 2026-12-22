import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { serviceSections } from '@/data/services';
import { contactConfig } from '@/data/contact';
import { buildPageMetadata } from '@/lib/seo';
import MediaPlate from '@/components/MediaPlate';

export const metadata = buildPageMetadata({
  title: 'Services — Photography & Film Production',
  description:
    'Explore photography and videography services in Delhi NCR for weddings, family events, car deliveries, documentaries, interviews, portraits, and brands.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
      {/* Page Header + Jump Links */}
      <div className="pb-10 border-b border-[#E2D9C8]">
        <div className="flex items-center gap-3 mb-5">
          <span aria-hidden="true" className="marigold-rule" />
          <p className="text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#57534E]">
            Services
          </p>
        </div>
        <h1 className="font-serif text-[clamp(2.45rem,4.6vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#202124] max-w-3xl">
          Photography and film production built around{' '}
          <em className="italic font-normal text-[#57534E]">real occasions.</em>
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#57534E]">
          {contactConfig.serviceAreaStatement} Every shoot is scoped to the day,
          location, and deliverables you actually want — ask for still
          photographs, film, or both together.
        </p>

        <nav
          aria-label="Service sections"
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#photography"
            className="inline-flex items-center justify-center min-h-[44px] px-5 bg-[#FFFDF8] border border-[#202124] text-sm font-medium text-[#202124] hover:bg-[#202124] hover:text-[#FAF6ED] transition-colors whitespace-nowrap"
          >
            01 · Photography
          </a>
          <a
            href="#films"
            className="inline-flex items-center justify-center min-h-[44px] px-5 bg-[#FFFDF8] border border-[#202124] text-sm font-medium text-[#202124] hover:bg-[#202124] hover:text-[#FAF6ED] transition-colors whitespace-nowrap"
          >
            02 · Videography & Film Production
          </a>
        </nav>
      </div>

      {/* Main Service Sections */}
      <div className="divide-y divide-[#E2D9C8]">
        {serviceSections.map((section, sectionIndex) => (
          <section
            key={section.id}
            id={section.id}
            className="py-16 lg:py-20 scroll-mt-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-3">
                  <span aria-hidden="true" className="marigold-rule" />
                  <span className="font-mono text-xs tracking-[0.12em] text-[#57534E] tabular-nums">
                    0{sectionIndex + 1}
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-medium leading-[1.08] text-[#202124]">
                  {section.title}
                </h2>
                <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#57534E]">
                  {section.intro}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(section.enquiryServiceParam)}`}
                    className="inline-flex items-center justify-center min-h-[46px] px-6 bg-[#E5AD43] text-[#202124] text-sm font-semibold hover:bg-[#EEBD5D] transition-colors whitespace-nowrap"
                  >
                    {section.enquiryCtaLabel}
                  </Link>
                  <Link
                    href={section.workCtaHref}
                    className="editorial-link text-sm font-medium text-[#202124] whitespace-nowrap"
                  >
                    <span>{section.workCtaLabel}</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <MediaPlate
                  src={
                    section.id === 'photography'
                      ? '/images/editorial/wedding-motif.jpg'
                      : '/images/editorial/auto-motion.jpg'
                  }
                  alt={
                    section.id === 'photography'
                      ? 'Editorial still life of marigolds and brass diya on cotton paper representing photography'
                      : 'Abstract marigold and ivory light trails representing videography and film production'
                  }
                  aspectClass="aspect-[16/10]"
                  tone={section.id === 'photography' ? 'sand' : 'charcoal'}
                  framed
                />
              </div>
            </div>

            <div className="divide-y divide-[#E2D9C8] border-y border-[#E2D9C8]">
              {section.items.map((item) => (
                <article
                  key={item.id}
                  className="py-8 px-3 -mx-3 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start hover:bg-[#F4EFE3]/75 transition-colors"
                >
                  <div className="lg:col-span-4 flex items-center gap-3">
                    <span aria-hidden="true" className="marigold-rule-sm" />
                    <h3 className="font-serif text-[1.6rem] font-medium leading-[1.15] text-[#202124]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-5 space-y-2.5">
                    <p className="text-sm sm:text-[0.95rem] leading-relaxed text-[#202124]">
                      {item.moment}
                    </p>
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {item.deliverable}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end gap-x-5 gap-y-2.5">
                    <Link
                      href={`/contact?service=${encodeURIComponent(section.enquiryServiceParam)}&shoot=${encodeURIComponent(item.enquiryShootType)}`}
                      className="editorial-link text-sm font-medium text-[#202124] whitespace-nowrap"
                    >
                      <span>Enquire about this</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                    </Link>
                    <Link
                      href={item.workHref}
                      className="text-xs text-[#57534E] hover:text-[#202124] underline underline-offset-4 whitespace-nowrap"
                    >
                      Related work
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
