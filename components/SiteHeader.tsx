'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Share2 } from 'lucide-react';
import { Brand, Contacts } from './Studio';
import { siteConfig } from '@/data/siteConfig';
export default function SiteHeader() {
  const path = usePathname();
  const [open, toggle] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (path !== '/') return;
    const update = () => {
      header.current?.toggleAttribute('data-scrolled', window.scrollY > 8);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 950px)');
    const close = () => toggle(false);
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);
  return (
    <header
      ref={header}
      className={path === '/' ? 'overlay' : ''}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          toggle(false);
          trigger.current?.focus();
        }
      }}
    >
      <div onClick={() => toggle(false)}>
        <Brand />
      </div>
      <button
        id="menu"
        ref={trigger}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-controls="site-navigation"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <span aria-hidden="true" />
      </button>
      <nav
        id="site-navigation"
        aria-label="Main"
        className={open ? 'open' : ''}
      >
        {siteConfig.navItems.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'location' : undefined}
            onClick={() => toggle(false)}
          >
            {label}
          </Link>
        ))}
        <div className="mobile-social">
          <Contacts />
        </div>
      </nav>
      <button
        className="social-trigger"
        aria-label="Contact and social links"
        popoverTarget="social-panel"
      >
        <Share2 size={18} />
      </button>
      <div id="social-panel" popover="auto">
        <Contacts />
      </div>
      <Link href="/contact" className="outline" onClick={() => toggle(false)}>
        Let’s talk <ArrowUpRight size={18} />
      </Link>
    </header>
  );
}
