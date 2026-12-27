import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, Videos } from '@/components/SearchContent';
import WorkShowcase from '@/components/WorkShowcase';
import { portfolioPath } from '@/data/collections';
import { getCategoryLabel, parseVideoUrl } from '@/lib/portfolio';
import { published } from '@/lib/published';
import { absolute, buildPageMetadata } from '@/lib/seo';
import { links } from '@/components/Studio';

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return ['photo', 'film', ...published.map(p => p.id)].map(id => ({ id }));
}
function find(id: string) {
  return published.find(p => p.id === id) ?? notFound();
}
export async function generateMetadata({params}: Props) {
  const {id} = await params;
  const path = '/work/' + id;
  if (id === 'photo' || id === 'film') {
    return {
      ...buildPageMetadata({path, title: id === 'film' ? 'Film collections' : 'Photography collections',
        description: 'Browse LensCameo ' + id + ' categories and request relevant samples.',
        image: '/images/editorial/hero-optical.webp'}),
      robots: {index:false, follow:true},
    };
  }
  const p = find(id);
  return buildPageMetadata({path, title:p.title, description:p.summary, image:p.coverImage});
}
export default async function Story({params}: Props) {
  const {id} = await params;
  const path = '/work/' + id;
  if (id === 'photo' || id === 'film') {
    const name = id === 'film' ? 'Films' : 'Photography';
    return <section className="wrap">
      <Breadcrumbs name={name} parent="Work" path={path} />
      <h1>{name}</h1>
      <WorkShowcase projects={published.filter(p => p.format === id)} format={id} />
    </section>;
  }
  const p = find(id);
  const category = getCategoryLabel(p.category);
  const parsed = parseVideoUrl(p.videoUrl);
  const request = 'Hello LensCameo, could you share availability and pricing for a similar shoot?\n' +
    [category, p.format, p.title, absolute(path)].join(' · ');
  return (
    <article className="wrap story">
      <Breadcrumbs name={p.title} parent="Work" path={path} />
      <Link href={portfolioPath(p.category,p.format)}>{category} · {p.format}</Link>
      <h1>{p.title}</h1>
      {p.location && <p>{p.location}</p>}
      <p>{p.summary}</p>
      <Videos projects={[p]} />
      {p.format === 'film' ? (parsed.kind === 'embed' ? (
        <iframe src={parsed.kind === 'embed' ? parsed.src : ''} title={p.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{width:'100%',aspectRatio:'9/16',maxHeight:'80vh',border:0}} />
      ) : (
        <video controls playsInline preload="none" poster={p.videoPoster} src={p.videoUrl}>
          {p.captions && <track kind="captions" src={p.captions} label="Captions" default />}
        </video>
      )) : <WorkShowcase projects={[p]} collection sequence />}
      {p.format === 'film' && <p><a href={p.videoUrl}>Open film directly</a></p>}
      <a className="cta" href={links.WhatsApp + '?text=' + encodeURIComponent(request)}>Enquire about this style</a>
    </article>
  );
}
