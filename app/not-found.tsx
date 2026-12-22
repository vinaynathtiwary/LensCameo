import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
      <div className="max-w-xl">
        <div className="flex items-center gap-3 mb-5">
          <span aria-hidden="true" className="marigold-rule" />
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57534E]">
            Page not found
          </p>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#202124]">
          This page is not here.
        </h1>
        <p className="mt-4 text-base text-[#57534E] leading-relaxed">
          The link you followed may have moved. Head back to the homepage or
          explore the work showcase across Delhi NCR.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[46px] px-6 bg-[#E5AD43] text-[#202124] text-sm font-medium hover:bg-[#EEBD5D] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/work"
            className="editorial-link text-sm font-medium text-[#202124]"
          >
            <span>Explore Our Work</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </div>
  );
}
