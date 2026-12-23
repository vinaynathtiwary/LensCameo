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
      <h3>Where does LensCameo work?</h3>
      <p>
        LensCameo Motion Production provides photography and film services in{' '}
        {areas}.
      </p>
      <Questions />
      <Chat />
      <ServiceLinks />
    </section>
  );
}
