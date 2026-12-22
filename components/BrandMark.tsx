import { siteConfig } from '@/data/siteConfig';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  size?: 'header' | 'footer';
}

export default function BrandMark({
  tone = 'light',
  size = 'header',
}: BrandMarkProps) {
  const hasLogo = Boolean(siteConfig.logo.src.trim());

  if (hasLogo) {
    return (
      <span className="inline-flex items-center shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.logo.src}
          alt={siteConfig.logo.alt || siteConfig.fullBrandName}
          width={siteConfig.logo.width}
          height={siteConfig.logo.height}
          className={
            size === 'header'
              ? 'h-9 w-auto max-w-[160px] object-contain'
              : 'h-10 w-auto max-w-[180px] object-contain'
          }
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  const primaryColor = tone === 'light' ? 'text-[#FAF6ED]' : 'text-[#202124]';
  const subColor = tone === 'light' ? 'text-[#D6CFC2]' : 'text-[#57534E]';

  return (
    <span className="inline-flex flex-col leading-none shrink-0 whitespace-nowrap">
      <span
        className={`font-serif font-semibold tracking-[0.01em] ${
          size === 'header' ? 'text-[1.6rem]' : 'text-[1.85rem]'
        } ${primaryColor}`}
      >
        {siteConfig.brandName}
      </span>
      <span
        className={`mt-1 text-[0.55rem] font-sans font-medium tracking-[0.26em] ${subColor}`}
      >
        {siteConfig.brandSubline}
      </span>
    </span>
  );
}
