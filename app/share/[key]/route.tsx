/* eslint-disable @next/next/no-img-element -- ImageResponse renders embedded images outside the browser. */
import sharp from 'sharp';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { pages, imageKey } from '@/data/pages';
export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map((p) => ({ key: imageKey(p.path) }));
}
export async function GET(
  _: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const page = pages.find((p) => imageKey(p.path) === key);
  if (!page) return new Response(null, { status: 404 });
  const [photo, logo] = await Promise.all([
    readFile('public/images/editorial/' + page.image + '.jpg'),
    sharp('public/LensCameo-Studio.svg').resize(152).png().toBuffer(),
  ]);
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: 1200,
        height: 630,
        background: '#24151F',
        color: '#FAF8F5',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: 700,
          padding: 60,
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 36 }}>
          <img
            src={'data:image/png;base64,' + logo.toString('base64')}
            width={76}
            height={76}
            alt=""
            style={{ marginRight: 20, borderRadius: 12 }}
          />
          LensCameo
        </div>
        <div style={{ display: 'flex', fontSize: 65, lineHeight: 1.1 }}>
          {page.title}
        </div>
        <div
          style={{
            display: 'flex',
            color: '#E9A23B',
            fontSize: 24,
            letterSpacing: 4,
          }}
        >
          MOTION PRODUCTION
        </div>
      </div>
      <img
        src={'data:image/jpeg;base64,' + photo.toString('base64')}
        alt=""
        width={500}
        height={630}
        style={{ objectFit: 'cover' }}
      />
    </div>,
    { width: 1200, height: 630 },
  );
}
