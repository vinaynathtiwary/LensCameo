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
        LensCameo Motion Production provides photography and film for weddings,
        birthdays, car deliveries and brands in Delhi, Gurugram, Noida,
        Ghaziabad and Faridabad. Send your date and location on WhatsApp to
        check availability and book.
      </p>
      <ServiceLinks />
      <Services />
      <section className="grading">
        <h2>Booking questions</h2>
        <Questions />
      </section>
    </section>
  );
}
