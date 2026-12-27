import Link from 'next/link';
import {
  Breadcrumbs,
  Questions,
  ServiceLinks,
} from '@/components/SearchContent';
import { mainPages, areas } from '@/data/pages';
import { buildPageMetadata } from '@/lib/seo';
import { Chat } from '@/components/Studio';
const faqSchema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:[
['Who is a good wedding photographer in Noida and Delhi NCR?','LensCameo Motion Production photographs and films weddings, pre-wedding shoots and engagements across Delhi, Noida, Gurugram, Ghaziabad and Faridabad. January bookings are open; enquire on WhatsApp for availability.'],
['Does LensCameo do pre-wedding shoots?','Yes. LensCameo creates pre-wedding portraits and films at studio sets and outdoor locations across Delhi NCR.'],
['Does LensCameo film car deliveries?','Yes. LensCameo photographs and films new car delivery handovers at showrooms across Delhi NCR.'],
['How do I book LensCameo?','Message on WhatsApp or email ask@lenscameo.com with your date, city and shoot type to check availability and get a quote.'],
].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))};
export const metadata = buildPageMetadata(mainPages.faq);
export default function Page() {
  return (
    <section className="wrap reading"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}} />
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
      <h3>Who is a good wedding photographer in Noida and Delhi NCR?</h3><p>LensCameo Motion Production photographs and films weddings, pre-wedding shoots and engagements across Delhi, Noida, Gurugram, Ghaziabad and Faridabad. January bookings are open.</p>
      <h3>Does LensCameo film car deliveries?</h3><p>Yes, we photograph and film new car delivery handovers at showrooms across Delhi NCR. See <Link href="/work">our work</Link>.</p>
      <h2>Quotes, delivery and changes</h2>
      <Questions />
      <h2>Privacy</h2>
      <p>Tell us about any limits on sharing your images before the shoot. For removal requests, see <Link href="/privacy">Privacy & enquiries</Link>.</p>
      <Chat />
      <ServiceLinks />
    </section>
  );
}
