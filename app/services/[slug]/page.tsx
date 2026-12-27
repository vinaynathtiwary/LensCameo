import { published } from '@/lib/published';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicePages } from '@/data/pages';
import { contactConfig } from '@/data/contact';
import { absolute, buildPageMetadata } from '@/lib/seo';
import { Breadcrumbs, Questions, Schema } from '@/components/SearchContent';
import { links } from '@/components/Studio';
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}
async function service({ params }: Props) {
  const { slug } = await params;
  return servicePages.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return buildPageMetadata(await service(props));
}
export default async function Page(props: Props) {
  const s = await service(props);
  const car =
    s.slug === 'car-delivery-shoot' &&
    published.find((p) => p.id === 'moment-of-arrival-film');
  return (
    <section className={car ? 'wrap reading with-preview' : 'wrap reading'}>
      <Breadcrumbs name={s.name} path={s.path} parent="Services" />
      <Schema
        value={{
          '@type': 'Service',
          name: s.name,
          serviceType: s.name,
          description: s.intro + ' ' + s.brief,
          url: absolute(s.path),
          provider: { '@id': absolute('/#studio') },
          areaServed: contactConfig.serviceAreas,
        }}
      />
      <div className="brief">
        <div>
          <h1>{s.title}</h1>
          <p>
            {s.intro} {s.brief}
          </p>
          <p>
            <Link href={s.portfolio}>View portfolio →</Link>
          </p>
          <a
            className="cta"
            href={
              links.WhatsApp +
              '?text=' +
              encodeURIComponent(
                'Hello LensCameo, I’d like to check availability for ' +
                  s.name.toLowerCase() +
                  '.',
              )
            }
          >
            Enquire on WhatsApp
          </a>
        </div>
        {car && (
          <Link className="car-preview" href={'/work/' + car.id}>
            <Image
              width={360}
              height={600}
              src={car.coverImage}
              alt={car.coverAlt}
            />
            <span>▶ Watch the handover</span>
          </Link>
        )}
      </div>
      <h2>{s.heading}</h2>
      <p>{s.body}</p>
      <h2>Booking questions</h2>
      <Questions subject={s.name.toLowerCase()} />
      {s.slug === 'brand-documentary-films' && (
        <>
          {' '}
          · <Link href="/work/documentaries/film">Documentary films →</Link>
        </>
      )}{' '}
      · <Link href={'/contact#' + s.portfolio}>Check your date →</Link>
    </section>
  );
}
