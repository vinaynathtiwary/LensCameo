import Link from 'next/link';
import {
  Breadcrumbs,
  Questions,
  bookingAnswers,
  ServiceLinks,
  Schema,
} from '@/components/SearchContent';
import { mainPages, areas } from '@/data/pages';
import { buildPageMetadata } from '@/lib/seo';
import { Chat } from '@/components/Studio';

export const metadata = buildPageMetadata(mainPages.faq);
const planning = [
  [
    'Where do you work?',
    'We photograph and film on location across ' + areas + '.',
  ],
  [
    'Do you cover weddings and pre-wedding shoots?',
    'Yes. You can browse wedding, engagement and pre-wedding photographs and films in our wedding portfolio.',
  ],
  [
    'Can you film a car delivery?',
    'Yes. Tell us the showroom location and expected handover time so we can discuss coverage.',
  ],
  [
    'How do I check a date?',
    'Share your shoot type, date and location by WhatsApp or email. You can request photography, film or both, or leave coverage undecided.',
  ],
];
const destinations = [
  '/services',
  '/work/weddings/photo',
  '/work/automotive/film',
  '/contact',
];
const labels = [
  'Our services',
  'See weddings',
  'Watch car deliveries',
  'Check a date',
];
export default function Page() {
  return (
    <section className="wrap reading">
      <Schema
        value={{
          '@type': 'FAQPage',
          mainEntity: [...planning, ...bookingAnswers].map(([name, text]) => ({
            '@type': 'Question',
            name,
            acceptedAnswer: { '@type': 'Answer', text },
          })),
        }}
      />
      <Breadcrumbs path="/faq" name="FAQ" />
      <h1>Booking FAQs</h1>
      <h2>Planning a shoot</h2>
      <div className="questions">
        {planning.map(([q, a], i) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>
              {a} <Link href={destinations[i]}>{labels[i]} →</Link>
            </p>
          </details>
        ))}
      </div>
      <h2>Quotes, delivery and changes</h2>
      <Questions />
      <h2>Privacy</h2>
      <p>
        Tell us about any limits on sharing your images before the shoot. For
        removal requests, see <Link href="/privacy">Privacy & enquiries</Link>.
      </p>
      <Chat />
      <ServiceLinks />
    </section>
  );
}
