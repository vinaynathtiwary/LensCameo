import { Breadcrumbs } from '@/components/SearchContent';
import { buildPageMetadata } from '@/lib/seo';
import { mainPages } from '@/data/pages';
import Image from 'next/image';
import { Chat } from '@/components/Studio';

export const metadata = buildPageMetadata(mainPages.about);
export default function About() {
  return (
    <section className="wrap split">
      <div>
        <Breadcrumbs path="/about" name="About" />
        <div className="eyebrow">Motion Production</div>
        <h1>About LensCameo</h1>
        <p>
          We’re a photography and film studio working across Delhi, Gurugram,
          Noida, Ghaziabad and Faridabad.
        </p>
        <p>
          Before we plan a shoot, we ask what you want to remember. At a
          wedding, it might be a parent’s reaction during the ceremony. For a
          brand, it might be the hands behind a finished product.
        </p>
        <p>
          That conversation guides where we place the camera, when we step back
          and how we put the final story together.
        </p>
        <Chat />
      </div>
      <Image
        src="/images/editorial/about-studio.webp"
        width={900}
        height={960}
        sizes="(min-width:800px) 45vw,100vw"
        alt="Open album, notebook and gold ribbon on a studio table"
      />
    </section>
  );
}
