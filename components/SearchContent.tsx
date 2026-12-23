import Link from 'next/link';
import { absolute } from '@/lib/seo';
import { parseVideoUrl } from '@/lib/portfolio';
import type { PortfolioProject } from '@/data/portfolio';
import { services, cityPages } from '@/data/pages';
export function Schema({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          ...value,
        }).replace(/</g, '\\u003c'),
      }}
    />
  );
}
export function Breadcrumbs({
  name,
  path,
  parent,
}: {
  name: string;
  path: string;
  parent?: 'Services' | 'Work';
}) {
  const trail = [
    ['Home', '/'],
    ...(parent ? [[parent, '/' + parent.toLowerCase()]] : []),
    [name, path],
  ];
  return (
    <>
      <Schema
        value={{
          '@type': 'BreadcrumbList',
          itemListElement: trail.map(([name, path], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name,
            item: absolute(path),
          })),
        }}
      />
      <div role="navigation" aria-label="Breadcrumb" className="crumbs">
        {trail.map(([label, url]) =>
          url === path ? (
            <span key={url} aria-current="page">
              {label}
            </span>
          ) : (
            <Link href={url} key={url}>
              {label}
            </Link>
          ),
        )}
      </div>
    </>
  );
}
export function Videos({ projects }: { projects: PortfolioProject[] }) {
  return projects.map((p) => {
    const video = parseVideoUrl(p.videoUrl);
    if (
      p.isPreview ||
      p.format !== 'film' ||
      video.kind === 'none' ||
      !p.uploadDate ||
      !p.summary
    )
      return null;
    return (
      <Schema
        key={p.id}
        value={{
          '@type': 'VideoObject',
          name: p.title,
          description: p.summary,
          uploadDate: p.uploadDate,
          thumbnailUrl: absolute(p.videoPoster || p.coverImage),
          [video.kind === 'file' ? 'contentUrl' : 'embedUrl']: absolute(
            video.src,
          ),
        }}
      />
    );
  });
}
export function ServiceLinks() {
  return (
    <div className="service-links">
      {services.map((s) => (
        <Link href={'/services/' + s.slug} key={s.slug}>
          {s.name}
        </Link>
      ))}
      {cityPages.map((p) => (
        <Link key={p.path} href={p.path}>
          {p.title}
        </Link>
      ))}
    </div>
  );
}
export function Questions({ subject = 'a shoot' }: { subject?: string }) {
  return (
    <div className="questions">
      <h3>What is the price for {subject}?</h3>
      <p>
        For a quote, send the date, location, hours of coverage and whether you
        want photos, film or both. Ask what the quote includes before
        confirming.
      </p>
      <h3>When will I receive the finished work?</h3>
      <p>
        Ask for separate preview and final delivery dates when you enquire. If
        you need the finished work for an event or launch, include that deadline
        in your message.
      </p>
      <h3>Do I need to pay an advance?</h3>
      <p>
        Check with LensCameo before making a payment. Ask whether an advance is
        required, how much is due and when your date is confirmed.
      </p>
      <h3>Can I cancel or change my date?</h3>
      <p>
        Request the cancellation, refund and rescheduling terms before booking.
        To change an existing booking, contact the studio with your original
        date and any alternative dates.
      </p>
      <h3>Are travel charges included?</h3>
      <p>
        Share each venue and any travel between locations. Ask whether the quote
        covers those journeys or lists travel separately.
      </p>
    </div>
  );
}
