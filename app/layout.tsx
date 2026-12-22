import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { MotionConfig } from 'motion/react';
import { siteConfig } from '@/data/siteConfig';
import { contactConfig } from '@/data/contact';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const configuredBase = siteConfig.siteUrl.trim().replace(/\/+$/, '');
const hasRealDomain = /^https?:\/\/[^/\s]+/i.test(configuredBase);

export const metadata: Metadata = {
  ...(hasRealDomain ? { metadataBase: new URL(configuredBase) } : {}),
  title: {
    default: 'LensCameo Motion Production | Photography & Cinematography in Delhi NCR',
    template: '%s | LensCameo Motion Production',
  },
  description: siteConfig.defaultDescription,
  openGraph: {
    title: 'LensCameo Motion Production | Photography & Cinematography in Delhi NCR',
    description: siteConfig.defaultDescription,
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.fullBrandName,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LensCameo Motion Production | Photography & Cinematography in Delhi NCR',
    description: siteConfig.defaultDescription,
  },
};

function buildJsonLd() {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.fullBrandName,
    description: siteConfig.defaultDescription,
    areaServed: contactConfig.serviceAreas.map((city) => ({
      '@type': 'City',
      name: city,
    })),
  };

  if (hasRealDomain) {
    schema.url = configuredBase;
  }
  if (contactConfig.phone.trim()) {
    schema.telephone = contactConfig.phone.trim();
  }
  if (contactConfig.email.trim()) {
    schema.email = contactConfig.email.trim();
  }
  if (contactConfig.instagramUrl.trim()) {
    schema.sameAs = [contactConfig.instagramUrl.trim()];
  }
  if (contactConfig.studioAddress.trim()) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: contactConfig.studioAddress.trim(),
      addressCountry: 'IN',
    };
  }

  return schema;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = buildJsonLd();

  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="min-h-screen bg-[#FAF6ED] text-[#202124] font-sans flex flex-col selection:bg-[#E5AD43]/40 selection:text-[#202124]"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#E5AD43] focus:text-[#202124] focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionConfig reducedMotion="user">
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionConfig>
      </body>
    </html>
  );
}
