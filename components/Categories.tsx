import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { collections, portfolioPath } from '@/data/collections';
import type { PortfolioProject } from '@/data/portfolio';
import Link from 'next/link';
export default function Categories({ format, projects = [] }: { format?: 'photo' | 'film'; projects?: PortfolioProject[] }) {
  return (
    <div className="tiles">
      {collections
        .filter((c) => c.tile)
        .map(({ slug, title, image }) => {
          const preferred = format ?? (slug === 'documentaries' ? 'film' : 'photo');
          const cover = projects.find(p => p.category === slug && p.format === preferred)
            ?? projects.find(p => p.category === slug);
          return (
            <Link
              key={slug}
              href={portfolioPath(
                slug,
                cover?.format ?? preferred,
              )}
            >
              <Image
                src={cover?.coverImage.replace('.webp','-small.webp') ?? image}
                loading={format ? "eager" : "lazy"}
                fill
                sizes="(min-width:900px) 18vw, 50vw"
                alt=""
              />
              <span>
                {title}
                <ArrowUpRight size={21} />
              </span>
            </Link>
          );
        })}
    </div>
  );
}
