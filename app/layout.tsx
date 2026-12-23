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
    default: 'LensCameo Motion Production | Photography & Film in Delhi NCR',
    template: '%s | LensCameo Motion Production',
  },
  description: site.defaultDescription,
  metadataBase: new URL(site.siteUrl),
};
const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.fullBrandName,
  logo: site.siteUrl + '/lenscameo.png',
  url: site.siteUrl,
  description: site.defaultDescription,
  areaServed: contactConfig.serviceAreas,
  email: contactConfig.email,
  telephone: contactConfig.phone,
  sameAs: Object.values(links).slice(2),
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={serif.variable + ' ' + sans.variable}>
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
          <Contacts />
        </footer>
      </body>
    </html>
  );
}
