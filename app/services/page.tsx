import {
  Breadcrumbs,
  ServiceLinks,
  Questions,
} from '@/components/SearchContent';
import { buildPageMetadata } from '@/lib/seo';
import { mainPages } from '@/data/pages';
import Services from '@/components/Services';

export const metadata = buildPageMetadata(mainPages.services);
export default function Page() {
  return (
    <section className="wrap">
      <Breadcrumbs path="/services" name="Services" />
      <h1>Our services</h1>
      <p>
        Explore photography and film across Delhi NCR. Choose a service to see
        examples or send us your date and location for a quote.
      </p>
      <Services />
      <ServiceLinks />
      <section className="grading">
        <h2>Booking questions</h2>
        <Questions />
      </section>
    </section>
  );
}
