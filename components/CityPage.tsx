import { notFound } from 'next/navigation';
import Image from 'next/image';
import { cityPages } from '@/data/pages';
import { buildPageMetadata } from '@/lib/seo';
import { Breadcrumbs, ServiceLinks } from '@/components/SearchContent';
import { Chat } from '@/components/Studio';
type Props = { params: Promise<{ city: string }> };
async function location({ params }: Props) {
  const { city } = await params;
  return cityPages.find((p) => p.path === '/locations/' + city) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return buildPageMetadata(await location(props));
}
export default async function Page(props: Props) {
  const page = await location(props);
  return (
    <section className="wrap reading">
      <Breadcrumbs path={page.path} name={page.city} />
      <h1>{page.title}</h1>
      {page.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {page.photos.map((photo) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={1200}
          height={800}
          sizes="(max-width:950px) 88vw,800px"
        />
      ))}
      {page.questions.map(([q, a]) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
      <Chat />
      <ServiceLinks />
    </section>
  );
}

export const dynamicParams = false;
export function generateStaticParams() {
  return cityPages.map(p => ({ city: p.city.toLowerCase() }));
}
