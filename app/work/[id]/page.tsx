import { Breadcrumbs } from '@/components/SearchContent';
import { buildPageMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import Image from 'next/image';

import { stories } from '@/lib/published';
import { links } from '@/components/Studio';
type Props = { params: Promise<{ id: string }> };
async function findStory({ params }: Props) {
  const { id } = await params;
  return stories.find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await findStory(props);
  return buildPageMetadata({
    path: '/work/' + p.id,
    title: p.title,
    description: p.summary || p.title,
    image: p.coverImage,
  });
}
export default async function Story(props: Props) {
  const p = await findStory(props);
  return (
    <article className="wrap story">
      <Breadcrumbs name={p.title} parent="Work" path={'/work/' + p.id} />
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
      {p.story?.map((frame, i) => (
        <figure key={i}>
          <Image
            src={frame.src}
            alt={frame.alt}
            width={1600}
            height={1050}
            sizes="88vw"
            loading={i ? 'lazy' : 'eager'}
          />
          <figcaption>{frame.caption}</figcaption>
        </figure>
      ))}
      <a
        className="cta"
        href={
          links.WhatsApp +
          '?text=' +
          encodeURIComponent(
            'Hello LensCameo, I’m interested in the style of ' + p.title + '.',
          )
        }
      >
        Enquire about this style
      </a>
    </article>
  );
}
