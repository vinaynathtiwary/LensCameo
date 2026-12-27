'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Share2 } from 'lucide-react';
import { Brand, Contacts } from './Studio';
import { siteConfig } from '@/data/siteConfig';

export default function SiteHeader() {
  const path = usePathname();
  const panel = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const menu = panel.current!;
    const desktop = matchMedia('(min-width:950px)');
    const close = () => menu.close();
    const update = () =>
      header.current?.toggleAttribute('data-scrolled', scrollY > 8);
    update();
    addEventListener('scroll', update, { passive: true });
    desktop.addEventListener('change', close);
    return () => {
      close();
      removeEventListener('scroll', update);
      desktop.removeEventListener('change', close);
    };
  }, [path]);
  function navigation(mobile = false) {
    return (
      <nav aria-label="Main" className={mobile ? 'drawer-links' : 'oval'}>
        {siteConfig.navItems.map(({ href, label }) => (
          <Link
            href={href}
            key={href}
            aria-current={
              path === href
                ? 'page'
                : path.startsWith(href + '/')
                  ? 'location'
                  : undefined
            }
            onClick={() => panel.current?.close()}
          >
            {label}
            {mobile && <ArrowUpRight size={20} />}
          </Link>
        ))}
      </nav>
    );
  }
  return (
    <header ref={header} className={path === '/' ? 'overlay' : ''}>
      <Brand />
      {navigation()}
      <button
        className="social-trigger"
        aria-label="Contact and social links"
        popoverTarget="social-panel"
      >
        <Share2 size={19} />
      </button>
      <div id="social-panel" popover="auto">
        <Contacts />
      </div>
      <Link className="outline" href="/contact">
        Let’s talk <ArrowUpRight size={18} />
      </Link>
      <button
        id="menu"
        ref={trigger}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="navigation-panel"
        aria-expanded="false"
        onClick={(e) => {
          panel.current?.showModal();
          e.currentTarget.setAttribute('aria-expanded', 'true');
        }}
      >
        <Menu />
      </button>
      <dialog
        className="drawer"
        id="navigation-panel"
        aria-label="Navigation"
        ref={panel}
        onClose={() => trigger.current?.setAttribute('aria-expanded', 'false')}
        onClick={(e) => {
          if (e.target === e.currentTarget) panel.current?.close();
        }}
      >
        <div className="drawer-body">
          <div className="drawer-top">
            <span>Menu</span>
            <button
              aria-label="Close menu"
              onClick={() => panel.current?.close()}
            >
              <X />
            </button>
          </div>
          {navigation(true)}
          <Contacts />
        </div>
      </dialog>
    </header>
  );
}
