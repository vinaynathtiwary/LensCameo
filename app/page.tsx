import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { portfolioCategories, portfolioProjects } from '@/data/portfolio';
import { siteConfig } from '@/data/siteConfig';
import { contactConfig } from '@/data/contact';
import { getFeaturedStories } from '@/lib/portfolio';
import { buildPageMetadata } from '@/lib/seo';
import MediaPlate from '@/components/MediaPlate';
import FeaturedStories from '@/components/FeaturedStories';
import EditorialMotif from '@/components/EditorialMotif';

export const metadata = buildPageMetadata({
  title: 'LensCameo Motion Production | Photography & Cinematography in Delhi NCR',
  description:
    'Photography and cinematography for weddings, family celebrations, car deliveries, documentaries, and brands across Delhi, Gurugram, Noida, Ghaziabad, and Faridabad.',
  path: '/',
  useAbsoluteTitle: true,
});

export default function HomePage() {
  const featuredStories = getFeaturedStories(portfolioProjects, 3);
  const useWideHero =
    siteConfig.heroStyle === 'wide' && Boolean(siteConfig.heroMedia.src.trim());
  const disciplineLinks = portfolioCategories.filter((c) => c.slug !== 'all');

  return (
    <div>
      {/* Hero Section */}
      {useWideHero ? (
        <section className="relative w-full bg-[#202124] overflow-hidden">
          <div className="relative w-full min-h-[540px] lg:min-h-[640px] flex items-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.heroMedia.src}
              alt={siteConfig.heroMedia.alt}
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-[50%_22%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#202124]/88 via-[#202124]/42 to-[#202124]/10"
            />
            <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 pb-14 pt-28 sm:pb-16 lg:pb-20">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-5">
                  <span aria-hidden="true" className="marigold-rule" />
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#FAF6ED]">
                    Delhi NCR · Photography & Films
                  </p>
                </div>
                <h1 className="font-serif text-[clamp(2.75rem,5.8vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#FAF6ED]">
                  From the first look{' '}
                  <em className="italic font-normal text-[#F2D59B]">
                    to the first drive.
                  </em>
                </h1>
                <p className="mt-5 max-w-[52ch] text-base sm:text-[1.05rem] leading-relaxed text-[#E8E1D5]">
                  Photography and films for weddings, family celebrations, car
                  deliveries, documentaries, and brands across Delhi NCR.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-4">
                  <Link
                    href="/work"
                    className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-7 bg-[#E5AD43] text-[#202124] text-sm font-semibold hover:bg-[#EEBD5D] transition-colors whitespace-nowrap"
                  >
                    Explore Our Work
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-7 border border-[#FAF6ED]/80 text-[#FAF6ED] text-sm font-medium hover:bg-[#FAF6ED] hover:text-[#202124] transition-colors whitespace-nowrap"
                  >
                    Enquire About a Shoot
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative border-b border-[#E2D9C8] overflow-hidden">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-5">
                  <span aria-hidden="true" className="marigold-rule" />
                  <p className="text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#57534E]">
                    Delhi NCR · Photography & Films
                  </p>
                </div>
                <h1 className="font-serif text-[clamp(2.85rem,5.2vw,4.55rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#202124]">
                  From the first look{' '}
                  <em className="italic font-normal text-[#57534E]">
                    to the first drive.
                  </em>
                </h1>
                <p className="mt-5 max-w-[48ch] text-base sm:text-[1.04rem] leading-relaxed text-[#57534E]">
                  Photography and films for weddings, family celebrations, car
                  deliveries, documentaries, and brands across Delhi NCR.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-4">
                  <Link
                    href="/work"
                    className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-7 bg-[#E5AD43] text-[#202124] text-sm font-semibold hover:bg-[#EEBD5D] transition-colors whitespace-nowrap"
                  >
                    Explore Our Work
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-7 border border-[#202124] bg-[#FFFDF8] text-[#202124] text-sm font-medium hover:bg-[#202124] hover:text-[#FAF6ED] transition-colors whitespace-nowrap"
                  >
                    Enquire About a Shoot
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="relative group">
                  <MediaPlate
                    src={siteConfig.heroMedia.src}
                    alt={siteConfig.heroMedia.alt}
                    aspectClass="aspect-[16/10] lg:aspect-[16/11]"
                    tone="charcoal"
                    plateLabel="Opening plate"
                    formatLabel="Studio art"
                    ratioLabel="16:9"
                    framed
                    priority
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-4 text-[0.7rem] text-[#57534E]">
                    <span className="font-mono tracking-[0.06em] uppercase tabular-nums">
                      Optical study · Plate 00
                    </span>
                    <span className="text-right">
                      Replaceable in /data/siteConfig.ts
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Discipline Quick Index Strip (zero pills, 1-click access to every category) */}
      <div className="border-b border-[#E2D9C8] bg-[#F5F0E4]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
          <span className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-[#57534E]">
            Categories
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[#202124]">
            {disciplineLinks.map((item, idx) => (
              <span key={item.slug} className="inline-flex items-center gap-4">
                <Link
                  href={`/work?category=${item.slug}`}
                  className="hover:text-[#8B5E00] transition-colors whitespace-nowrap font-medium"
                >
                  {item.label}
                </Link>
                {idx < disciplineLinks.length - 1 && (
                  <span aria-hidden="true" className="text-[#C4B8A3]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Three Featured Visual Stories */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-8 border-b border-[#E2D9C8]">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="marigold-rule" />
              <h2 className="font-serif text-[clamp(2.1rem,3.4vw,2.85rem)] font-medium leading-[1.08] text-[#202124]">
                Featured <em className="italic font-normal">work</em>
              </h2>
            </div>
            <p className="mt-3 max-w-[58ch] text-sm sm:text-base text-[#57534E] leading-relaxed">
              Three distinct commissions: a wedding story, a car-delivery reveal,
              and an interview-led documentary.
            </p>
          </div>
          <Link
            href="/work"
            className="editorial-link text-sm font-medium text-[#202124] hover:text-[#57534E] shrink-0 whitespace-nowrap"
          >
            <span>View all work</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="mt-10">
          <FeaturedStories stories={featuredStories} />
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <EditorialMotif variant="divider" tone="light" />
      </div>

      {/* Short Introduction to Photography & Films */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-xl mb-12">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="marigold-rule" />
            <h2 className="font-serif text-[clamp(2.1rem,3.4vw,2.85rem)] font-medium leading-[1.08] text-[#202124]">
              Photography <em className="italic font-normal">&</em> films
            </h2>
          </div>
          <p className="mt-3 text-base text-[#57534E] leading-relaxed">
            Whether you need still photographs, a film, or both together, each
            shoot is planned around the people in the room and the pace of the
            day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          <Link
            href="/services#photography"
            className="group flex flex-col justify-between bg-[#FFFDF8] border border-[#DFD6C6] p-6 sm:p-8 hover:border-[#202124] transition-colors"
          >
            <div>
              <MediaPlate
                src="/images/editorial/wedding-motif.jpg"
                alt="Editorial still life representing photography craft with marigolds and brass diya on handmade paper"
                aspectClass="aspect-[16/9]"
                tone="sand"
              />
              <div className="mt-6 flex items-baseline justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="marigold-rule-sm" />
                  <h3 className="font-serif text-[1.9rem] font-medium text-[#202124]">
                    Photography
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#78716C] tabular-nums">
                  01
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-[#57534E] max-w-[50ch]">
                Pre-weddings and weddings, milestone birthdays, car-delivery
                days, portraits, and brand or product stills — photographed in
                honest light and sequenced like a book you want to return to.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E8E1D5] flex items-center justify-between text-sm font-medium text-[#202124]">
              <span>Explore photography services</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </div>
          </Link>

          <Link
            href="/services#films"
            className="group flex flex-col justify-between bg-[#202124] text-[#FAF6ED] border border-[#34353A] p-6 sm:p-8 hover:border-[#E5AD43] transition-colors"
          >
            <div>
              <MediaPlate
                src="/images/editorial/doc-study.jpg"
                alt="Editorial still life of illuminated 35mm film negative strips representing film production"
                aspectClass="aspect-[16/9]"
                tone="charcoal"
              />
              <div className="mt-6 flex items-baseline justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="marigold-rule-sm" />
                  <h3 className="font-serif text-[1.9rem] font-medium text-[#FAF6ED]">
                    Videography & Films
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#C9C1B3] tabular-nums">
                  02
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-[#D6CFC2] max-w-[50ch]">
                Wedding films, event highlights, showroom car-delivery reveals,
                documentaries and interviews, brand films, and short-form social
                cuts shaped around natural voices and steady framing.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#3A3C42] flex items-center justify-between text-sm font-medium text-[#FAF6ED]">
              <span>Explore film production</span>
              <ArrowRight
                className="w-4 h-4 text-[#E5AD43] transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </div>
          </Link>
        </div>
      </section>

      {/* Compact Enquiry Section with Optical Arc Linework Graphic */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pb-20">
        <div className="relative overflow-hidden bg-[#202124] text-[#FAF6ED] px-7 py-12 sm:px-12 sm:py-16 border border-[#34353A]">
          <EditorialMotif
            variant="arc"
            tone="dark"
            className="hidden md:block absolute -right-16 -top-12 w-[380px] h-[380px] opacity-65"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="marigold-rule" />
                <h2 className="font-serif text-[clamp(1.9rem,3.2vw,2.65rem)] font-medium leading-[1.1] text-[#FAF6ED]">
                  Planning a wedding, car delivery,{' '}
                  <em className="italic font-normal text-[#F2D59B]">or film?</em>
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D6CFC2]">
                {contactConfig.serviceAreaStatement} Share your shoot type and a
                brief note to start the conversation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[48px] px-7 bg-[#E5AD43] text-[#202124] text-sm font-semibold hover:bg-[#EEBD5D] transition-colors whitespace-nowrap"
              >
                Enquire About a Shoot
              </Link>
              <Link
                href="/about"
                className="editorial-link text-sm font-medium text-[#FAF6ED] hover:text-[#E5AD43] whitespace-nowrap"
              >
                <span>About LensCameo</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
