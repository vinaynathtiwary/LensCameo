import Link from 'next/link';
import {
  Breadcrumbs,
  Questions,
  ServiceLinks,
} from '@/components/SearchContent';
import { mainPages, areas } from '@/data/pages';
import { buildPageMetadata } from '@/lib/seo';
import { Chat } from '@/components/Studio';
export const metadata = buildPageMetadata(mainPages.faq);
export default function Page() {
  return (
    <section className="wrap reading">
      <Breadcrumbs path="/faq" name="FAQ" />
      <h1>Booking FAQs</h1>
      <h2>Planning a shoot</h2>
      <h3>Where does LensCameo work?</h3>
      <p>
        LensCameo Motion Production provides photography and film services in{' '}
        {areas}.
      </p>
      <h3>How can I see examples?</h3>
      <p>Choose a category in <Link href="/work">Work</Link>. If a collection is empty, ask for samples in your preferred format.</p>
      <h3>How do I check a date?</h3>
      <p>Use the <Link href="/contact">enquiry form</Link> to describe your shoot. You can select both photography and film, or leave coverage undecided.</p>
      <h2>Quotes, delivery and changes</h2>
      <Questions />
      <h2>Privacy</h2>
      <p>Tell us about any limits on sharing your images before the shoot. For removal requests, see <Link href="/privacy">Privacy & enquiries</Link>.</p>
      <Chat />
      <ServiceLinks />
    </section>
  );
}
