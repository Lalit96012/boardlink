'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { isActive } from '../../lib/nav.mjs';

export default function Header({ name, links }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-brand">{name}</Link>
        <button
          type="button"
          className="rounded-md border border-ink/30 px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" aria-label="Main" className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b border-ink/10 bg-white md:static md:block md:border-0`}>
          <ul className="flex flex-col md:flex-row md:gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, l.href) ? 'page' : undefined}
                  className={`block px-4 py-3 md:px-0 md:py-1 ${isActive(pathname, l.href) ? 'font-semibold text-brand' : ''}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
