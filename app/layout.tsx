import Link from 'next/link';
import { Phone, MessageCircle, CalendarDays } from 'lucide-react';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { siteConfig as site } from '@/data/siteConfig';
import { contactConfig } from '@/data/contact';
import { Brand, Contacts, links } from '@/components/Studio';
import SiteHeader from '@/components/SiteHeader';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: '500',
  style: ['normal', 'italic'],
  variable: '--serif',
});
const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--sans',
});
export const metadata = {
  title: {
    default: 'Photography & Film in Delhi NCR | LensCameo',
    template: '%s | LensCameo',
  },
  description: site.defaultDescription,
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' }],
    apple: '/apple-touch-icon.png',
  },
  metadataBase: new URL(site.siteUrl),
};
const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': site.siteUrl + '/#studio',
  name: site.fullBrandName,
  logo: site.siteUrl + '/lenscameo.png',
  url: site.siteUrl,
  description: site.defaultDescription,
  areaServed: contactConfig.serviceAreas,
  email: contactConfig.email,
  telephone: contactConfig.phone,
  sameAs: [links.Instagram, links.Facebook, links.LinkedIn],
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Browser extensions may add attributes to the document root before React loads.
    <html
      lang="en-IN"
      className={serif.variable + ' ' + sans.variable}
      suppressHydrationWarning
    >
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <SiteHeader />
        <main id="main">{children}</main>
        <footer>
          <Brand full />
          <div className="footer-links">
            <Link href="/services">Services</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
          <Contacts />
        </footer>
        <aside className="quick" aria-label="Quick enquiry">
          <a href={'tel:' + contactConfig.phone}>
            <Phone />
            Call
          </a>
          <a href={links.WhatsApp}>
            <MessageCircle />
            WhatsApp
          </a>
          <Link href="/contact#enquiry">
            <CalendarDays />
            Check date
          </Link>
        </aside>
      </body>
    </html>
  );
}
