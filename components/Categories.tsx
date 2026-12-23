import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { portfolioCategories } from '@/data/portfolio';
import { links } from './Studio';
import Link from 'next/link';
const pictures = [
  'wedding-motif',
  'portrait-light',
  'auto-motion',
  'doc-study',
  'about-studio',
];
export default function Categories({ samples = false }) {
  return (
    <div className="tiles">
      {portfolioCategories.slice(1).map(({ slug, label }, i) => {
        const title = i ? label : 'Weddings';
        return (
          <Link
            key={slug}
            href={
              samples
                ? links.WhatsApp +
                  '?text=' +
                  encodeURIComponent(
                    'Hello LensCameo, could you share samples of your work in ' +
                      title +
                      '?',
                  )
                : '/services#' + slug
            }
          >
            <Image
              src={'/images/editorial/' + pictures[i] + '.jpg'}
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
