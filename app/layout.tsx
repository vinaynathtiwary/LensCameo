import Link from 'next/link';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { siteConfig as site } from '@/data/siteConfig';
import { contactConfig } from '@/data/contact';
import { Brand, Contacts, links } from '@/components/Studio';
import SiteHeader from '@/components/SiteHeader';
import './globals.css';

// Film-production pairing: Cormorant Garamond (cinematic editorial serif for
// headlines) + Manrope (clean modern sans for body/UI).
const serif = Cormorant_Garamond({
  subsets: ['latin'], weight: ['500', '600'], style: ['normal', 'italic'],
  variable: '--serif', display: 'swap',
});
const sans = Manrope({
  subsets: ['latin'], weight: ['400', '500', '600', '700'],
  variable: '--sans', display: 'swap',
});
export const metadata = {
  title: {
    default: 'Wedding Photographer & Pre-Wedding Shoot in Delhi NCR | LensCameo',
    template: '%s | LensCameo',
  },
  description: site.defaultDescription,
  keywords: ['wedding photographer Delhi NCR','wedding photographer Noida','pre-wedding shoot Delhi NCR','pre-wedding photographer Noida','engagement photography Delhi','birthday photographer Noida','car delivery film Delhi NCR','brand film production Delhi','LensCameo Motion Production'],
  robots: { index: true, follow: true },
  alternates: { canonical: site.siteUrl },
  openGraph: { title: 'Wedding Photographer & Pre-Wedding Shoot in Delhi NCR | LensCameo', description: site.defaultDescription, url: site.siteUrl, siteName: site.fullBrandName, locale: site.locale, type: 'website' },
  twitter: { card: 'summary_large_image', title: 'LensCameo Motion Production — Delhi NCR', description: site.defaultDescription },
  icons: {
    icon: [{ url: '/favicon.svg?v=studio', type: 'image/svg+xml', sizes: 'any' }],
    apple: '/apple-touch-icon.png',
  },
  metadataBase: new URL(site.siteUrl),
};
const schema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness','ProfessionalService'],
  '@id': site.siteUrl + '/#studio',
  name: site.fullBrandName,
  logo: site.siteUrl + '/LensCameo-Studio.svg',
  url: site.siteUrl,
  description: site.defaultDescription,
  keywords: ['wedding photographer Delhi NCR','wedding photographer Noida','pre-wedding shoot Delhi NCR','pre-wedding photographer Noida','engagement photography Delhi','birthday photographer Noida','car delivery film Delhi NCR','brand film production Delhi','LensCameo Motion Production'],
  robots: { index: true, follow: true },
  alternates: { canonical: site.siteUrl },
  openGraph: { title: 'Wedding Photographer & Pre-Wedding Shoot in Delhi NCR | LensCameo', description: site.defaultDescription, url: site.siteUrl, siteName: site.fullBrandName, locale: site.locale, type: 'website' },
  twitter: { card: 'summary_large_image', title: 'LensCameo Motion Production — Delhi NCR', description: site.defaultDescription },
  areaServed: contactConfig.serviceAreas,
  email: contactConfig.email,
  telephone: contactConfig.phone,
  sameAs: [links.Instagram, links.Facebook, links.LinkedIn, links.YouTube],
  priceRange: '₹₹',
  openingHours: 'Mo-Su 09:00-21:00',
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
      <head>
        <link rel="preconnect" href="https://www.youtube-nocookie.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {process.env.NEXT_PUBLIC_GA_ID && (<><script async src={'https://www.googletagmanager.com/gtag/js?id='+process.env.NEXT_PUBLIC_GA_ID} /><script dangerouslySetInnerHTML={{__html:`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}')`}} /></>)}
        {process.env.NEXT_PUBLIC_FB_PIXEL_ID && (<script dangerouslySetInnerHTML={{__html:`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${process.env.NEXT_PUBLIC_FB_PIXEL_ID}');fbq('track','PageView')`}} />)}
        <SiteHeader />
        <noscript>
          <style>{'@media(max-width:949px){#menu{display:none} .fallback-nav{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;padding:12px;background:#24151f;color:white}} @media(min-width:950px){.fallback-nav{display:none}}'}</style>
          <div className="fallback-nav">{site.navItems.map(item =>
            <Link key={item.href} href={item.href}>{item.label}</Link>
          )}</div>
        </noscript>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="footer-grid">
            <div className="footer-brand">
              <Brand full />
              <p>Stories told in light — wedding, pre-wedding, car delivery &amp; brand films across Delhi NCR.</p>
              <Contacts />
            </div>
            <nav className="footer-col" aria-label="Footer">
              <h2>Explore</h2>
              <div className="footer-links">
                <Link href="/work">Work</Link>
                <Link href="/services">Services</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/faq">FAQ</Link>
                <Link href="/privacy">Privacy</Link>
              </div>
            </nav>
            <div className="footer-col">
              <h2>Get in touch</h2>
              <div className="footer-links">
                <a href={links.WhatsApp}>Enquire on WhatsApp</a>
                <a href={links.Email}>{contactConfig.email}</a>
                <a href={links.Instagram}>Instagram</a>
                <a href={links.YouTube}>YouTube</a>
              </div>
            </div>
          </div>
          <div className="footer-base">
            <span>© {new Date().getFullYear()} {site.fullBrandName}</span>
            <span>Delhi · Gurugram · Noida · Ghaziabad · Faridabad</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
