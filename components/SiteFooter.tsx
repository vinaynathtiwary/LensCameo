import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { contactConfig } from '@/data/contact';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsappQuickHref,
} from '@/lib/enquiry';
import BrandMark from './BrandMark';

export default function SiteFooter() {
  const telHref = buildTelHref(contactConfig.phone);
  const waHref = buildWhatsappQuickHref(contactConfig.whatsapp);
  const mailHref = buildMailtoHref(
    contactConfig.email,
    'Shoot enquiry — LensCameo Motion Production',
    'Hello LensCameo Motion Production,\n\nI would like to enquire about a shoot in Delhi NCR.\n',
  );
  const hasInstagram = Boolean(contactConfig.instagramUrl.trim());
  const hasAddress = Boolean(contactConfig.studioAddress.trim());
  const hasDirectLinks = Boolean(
    telHref || waHref || mailHref || hasInstagram || hasAddress,
  );

  return (
    <footer className="bg-[#202124] text-[#FAF6ED] border-t border-[#34353A]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#34353A]">
          <div className="md:col-span-5">
            <Link href="/" aria-label="LensCameo Motion Production — Home">
              <BrandMark tone="light" size="footer" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#D6CFC2]">
              Photography, videography, and cinematography for weddings, family
              celebrations, car deliveries, documentaries, and brands.
            </p>
            <p className="mt-4 text-sm text-[#FAF6ED]">
              {contactConfig.serviceAreaStatement}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="marigold-rule-sm" />
              <h2 className="font-sans text-xs font-medium tracking-[0.14em] uppercase text-[#D6CFC2]">
                Pages
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[#FAF6ED] hover:text-[#E5AD43] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-[#FAF6ED] hover:text-[#E5AD43] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#FAF6ED] hover:text-[#E5AD43] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#FAF6ED] hover:text-[#E5AD43] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#FAF6ED] hover:text-[#E5AD43] transition-colors">
                  Enquire
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="marigold-rule-sm" />
              <h2 className="font-sans text-xs font-medium tracking-[0.14em] uppercase text-[#D6CFC2]">
                Enquiries
              </h2>
            </div>
            {hasDirectLinks ? (
              <ul className="space-y-2.5 text-sm text-[#FAF6ED]">
                {telHref && (
                  <li>
                    <a href={telHref} className="hover:text-[#E5AD43] transition-colors">
                      Phone: {contactConfig.phone}
                    </a>
                  </li>
                )}
                {waHref && (
                  <li>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#E5AD43] transition-colors"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </a>
                  </li>
                )}
                {mailHref && (
                  <li>
                    <a href={mailHref} className="hover:text-[#E5AD43] transition-colors">
                      {contactConfig.email}
                    </a>
                  </li>
                )}
                {hasInstagram && (
                  <li>
                    <a
                      href={contactConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#E5AD43] transition-colors"
                    >
                      <span>
                        Instagram
                        {contactConfig.instagramHandle
                          ? ` (@${contactConfig.instagramHandle.replace(/^@/, '')})`
                          : ''}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </a>
                  </li>
                )}
                {hasAddress && (
                  <li className="text-[#D6CFC2] leading-relaxed pt-1">
                    {contactConfig.studioAddress}
                  </li>
                )}
              </ul>
            ) : (
              <p className="text-sm leading-relaxed text-[#D6CFC2]">
                Share your shoot type, preferred date, and location in Delhi NCR
                through the enquiry page.
              </p>
            )}
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#E5AD43] text-[#202124] text-sm font-medium hover:bg-[#EEBD5D] transition-colors"
              >
                Enquire About a Shoot
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#C9C1B3]">
          <p>© {new Date().getFullYear()} {siteConfig.fullBrandName}. All rights reserved.</p>
          <p>{contactConfig.serviceAreas.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
