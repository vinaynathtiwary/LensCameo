import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Camera, Clapperboard, ArrowRight } from 'lucide-react';
import { portfolios } from '@/data/collections';
import { services } from '@/data/pages';
import { serviceSections } from '@/data/services';
import { published } from '@/lib/published';
import { buildPageMetadata } from '@/lib/seo';
import { Breadcrumbs, Videos } from '@/components/SearchContent';
import WorkShowcase from '@/components/WorkShowcase';
import { links } from '@/components/Studio';

type Props = { params: Promise<{ id: string; format: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return portfolios.map((p) => ({
    id: p.path.split('/')[2],
    format: p.format,
  }));
}
async function getCollection({ params }: Props) {
  const { id, format } = await params;
  const page =
    portfolios.find((p) => p.path === '/work/' + id + '/' + format) ??
    notFound();
  const projects = published.filter(
    (p) => p.category === page.slug && p.format === page.format,
  );
  const title =
    page.title + ' · ' + (format === 'photo' ? 'Photo' : 'Film') + ' portfolio';
  return { page, projects, title };
}
export async function generateMetadata(props: Props) {
  const { page, projects, title } = await getCollection(props);
  return {
    ...buildPageMetadata({
      title,
      path: page.path,
      image: projects[0]?.coverImage || page.image,
      description:
        'Explore the ' +
        page.title +
        ' ' +
        page.format +
        ' portfolio from LensCameo Motion Production in Delhi NCR and request samples on WhatsApp.',
    }),
    robots: { index: projects.length > 0, follow: true },
  };
}
export default async function Portfolio(props: Props) {
  const { page, projects } = await getCollection(props);
  const options = portfolios.filter((p) => p.slug === page.slug);
  const service = serviceSections[page.format === 'photo' ? 0 : 1].items.find(
    (item) => item.category === page.slug,
  );
  const request =
    links.WhatsApp +
    '?text=' +
    encodeURIComponent(
      'Hello LensCameo, could you share ' +
        page.format +
        ' samples from your ' +
        page.title +
        ' portfolio?',
    );
  return (
    <section className="wrap collection">
      <Breadcrumbs name={page.title} parent="Work" path={page.path} />
      <div className="eyebrow">{page.format} portfolio</div>
      <h1>{page.title}</h1>
      {options.length > 1 && (
        <div className="switch" role="group" aria-label="Portfolio format">
          {options.map((p) => (
            <Link
              key={p.path}
              href={p.path}
              aria-current={p.path === page.path ? 'page' : undefined}
            >
              {p.format === 'photo' ? (
                <>
                  <Camera size={18} />
                  Photo
                </>
              ) : (
                <>
                  <Clapperboard size={18} />
                  Film
                </>
              )}
            </Link>
          ))}
        </div>
      )}
      {projects.length > 0 ? (
        <>
          <Videos projects={projects} />
          <WorkShowcase projects={projects} collection />
        </>
      ) : (
        <div className="collection-sample">
          <Image
            src={page.image}
            width={800}
            height={520}
            alt=""
            sizes="(min-width:800px) 44vw,88vw"
            loading="eager"
          />
          <div>
            <h2>Request {page.format} samples</h2>
            <p>
              No public projects in this collection yet. Ask which examples are
              available to view.
            </p>
            {service && <p>{service.moment}</p>}
            <a className="cta" href={request}>
              Ask on WhatsApp <ArrowRight size={18} />
            </a>
          </div>
        </div>
      )}
      <div className="service-links">
        <Link href={'/work/' + page.format}>
          All {page.format === 'photo' ? 'photos' : 'films'}
        </Link>
        {services
          .filter(
            (s) =>
              s.portfolio === page.path ||
              (page.slug === 'documentaries' &&
                s.slug === 'brand-documentary-films') ||
              (page.slug === 'automotive' && s.slug === 'car-delivery-shoot'),
          )
          .map((s) => (
            <Link key={s.slug} href={'/services/' + s.slug}>
              {s.name}
            </Link>
          ))}
        <Link href="/services">Our services</Link>
        <Link href={'/contact#' + page.path}>Check your date</Link>
      </div>
    </section>
  );
}
