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
export const bookingAnswers = [
  [
    'How can I get a quote?',
    'Send your date, locations, hours of coverage and whether you want photographs, a film or both. Ask for an itemised quote before confirming.',
  ],
  [
    'When will my photos or film be ready?',
    'Share any deadline when you enquire. Check the final delivery date and whether a preview is included.',
  ],
  [
    'Is an advance required?',
    'Before paying, confirm the amount, due date and what secures your booking with the studio.',
  ],
  [
    'Can I change or cancel a booking?',
    'Contact us with the original date and any alternatives. Check the cancellation, refund and rescheduling terms for your booking.',
  ],
  [
    'Is travel included?',
    'List every venue, including stops between ceremonies. Ask which journeys are covered by the quote.',
  ],
];
export function Questions({ subject }: { subject?: string }) {
  return (
    <div className="questions">
      {bookingAnswers.map(([q, a], i) => (
        <details key={q}>
          <summary>
            {subject && i === 0
              ? 'How can I get a quote for ' + subject + '?'
              : q}
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
