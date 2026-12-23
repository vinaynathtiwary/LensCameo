import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { collections, portfolioPath } from '@/data/collections';
import Link from 'next/link';
export default function Categories({ format }: { format?: 'photo' | 'film' }) {
  return (
    <div className="tiles">
      {collections
        .filter((c) => c.tile)
        .map(({ slug, title, image }) => {
          return (
            <Link
              key={slug}
              href={portfolioPath(
                slug,
                format ?? (slug === 'documentaries' ? 'film' : 'photo'),
              )}
            >
              <Image
                src={image}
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
