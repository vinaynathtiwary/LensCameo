import Link from 'next/link';
import localFont from 'next/font/local';
import { siteConfig as site } from '@/data/siteConfig';
import { contactConfig } from '@/data/contact';
import { Brand, Contacts, links, WhatsAppIcon } from '@/components/Studio';
import SiteHeader from '@/components/SiteHeader';
import './globals.css';

const serif = localFont({
  src: [
    { path: './regular.woff2', weight: '500' },
    { path: './italic.woff2', weight: '500', style: 'italic' },
  ],
  variable: '--serif',
});
const sans = localFont({ src: './jakarta.woff2', weight: '400 600', variable: '--sans' });
export const metadata = {
  title: {
    default: 'Photography & Film in Delhi NCR | LensCameo',
    template: '%s | LensCameo',
  },
  description: site.defaultDescription,
  icons: {
    icon: [{ url: '/favicon.svg?v=studio', type: 'image/svg+xml', sizes: 'any' }],
    apple: '/apple-touch-icon.png',
  },
  metadataBase: new URL(site.siteUrl),
};
const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': site.siteUrl + '/#studio',
  name: site.fullBrandName,
  logo: site.siteUrl + '/LensCameo-Studio.svg',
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
        <noscript>
          <style>{'@media(max-width:949px){#menu{display:none} .fallback-nav{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;padding:12px;background:#24151f;color:white}} @media(min-width:950px){.fallback-nav{display:none}}'}</style>
          <div className="fallback-nav">{site.navItems.map(item =>
            <Link key={item.href} href={item.href}>{item.label}</Link>
          )}</div>
        </noscript>
        <main id="main">{children}</main>
        <footer>
          <Brand full />
          <div className="footer-links">
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
          <Contacts />
        </footer>
        <a
          className="floating-whatsapp"
          href={links.WhatsApp}
          aria-label="Chat with LensCameo on WhatsApp"
          title="Chat on WhatsApp"
        >
          <WhatsAppIcon size={30} />
        </a>
      </body>
    </html>
  );
}
