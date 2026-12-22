'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Shield from '@/components/Shield';
import ThemeToggle from '@/components/ThemeToggle';
import { CONTACT_HREF, NAV_LINKS, SITE_NAME } from '@/lib/site';

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const isActive = (href: string) => pathname.startsWith(href.replace(/\/$/, ''));

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="page flex h-16 items-center gap-1 md:gap-2">
        <Link href="/" onClick={close} className="mr-auto flex min-h-11 items-center gap-2.5 font-bold text-ink">
          <Shield className="h-7 w-6 text-accent" />
          {SITE_NAME}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 pr-3 md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className="border-b-2 border-transparent py-2 text-ink-soft transition-colors hover:text-ink aria-[current]:border-accent aria-[current]:text-ink"
            >
              {label}
            </Link>
          ))}
        </nav>

        <ThemeToggle />
        <Link href={CONTACT_HREF} onClick={close} className="button ml-1 px-4">
          Contact
        </Link>
        <button
          type="button"
          className="-mr-2.5 flex h-11 w-11 items-center justify-center text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="border-t border-rule md:hidden">
        <div className="page pb-3">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={isActive(href) ? 'page' : undefined}
              className="block border-b border-rule py-3.5 text-lg text-ink last:border-0 aria-[current]:font-semibold aria-[current]:text-accent"
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
