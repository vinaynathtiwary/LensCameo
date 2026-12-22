'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import BrandMark from './BrandMark';

export default function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenForPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#202124] border-b border-[#34353A]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 h-[68px] flex items-center justify-between gap-8">
        <Link
          href="/"
          className="inline-flex items-center shrink-0 focus-visible:outline-[#E5AD43]"
          aria-label="LensCameo Motion Production — Home"
        >
          <BrandMark tone="light" size="header" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {siteConfig.navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#FAF6ED]'
                    : 'text-[#D6CFC2] hover:text-[#FAF6ED]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#E5AD43]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/contact"
            className={`px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              isActive('/contact')
                ? 'bg-[#FAF6ED] text-[#202124]'
                : 'bg-[#E5AD43] text-[#202124] hover:bg-[#EEBD5D]'
            }`}
          >
            Enquire
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF6ED] border border-[#3E4047] hover:border-[#E5AD43] transition-colors shrink-0"
        >
          {menuOpen ? <X className="w-5 h-5" strokeWidth={1.6} /> : <Menu className="w-5 h-5" strokeWidth={1.6} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#202124] border-t border-[#34353A] px-5 pt-4 pb-6"
          >
            <ul className="flex flex-col divide-y divide-[#2E3036]">
              {siteConfig.navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setOpenForPath(null)}
                      className={`flex items-center justify-between min-h-[48px] py-3 text-base font-medium ${
                        active ? 'text-[#E5AD43]' : 'text-[#FAF6ED]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span aria-hidden="true" className="marigold-rule-sm" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5">
              <Link
                href="/contact"
                onClick={() => setOpenForPath(null)}
                className="flex items-center justify-center w-full min-h-[48px] bg-[#E5AD43] text-[#202124] text-sm font-medium hover:bg-[#EEBD5D] transition-colors"
              >
                Enquire
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
