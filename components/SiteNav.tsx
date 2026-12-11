'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';
import { NAV_LINKS } from '@/lib/siteConfig';

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Hash links (How It Works) are never marked active.
  const isActive = (href: string) => {
    if (href.includes('#')) return false;
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };
  const linkStyle = (href: string) => (isActive(href) ? { color: 'var(--wh-amber)' } : undefined);

  return (
    <header className="sticky top-0 z-50" style={{ background: 'var(--wh-white)', borderBottom: '1px solid var(--wh-border)' }}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main">
        <div className="flex justify-between items-center h-16">
          <Logo />

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="link-nav text-sm font-medium"
                style={linkStyle(l.href)}
                aria-current={isActive(l.href) ? 'page' : undefined}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-5">
            <Link href="/login" className="link-nav text-sm font-medium">Subscriber Login</Link>
            <Link href="/signup" className="btn-primary px-5 py-2.5 rounded-full text-sm">Create Profile</Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg"
            style={{ color: 'var(--wh-ink)' }}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div id="mobile-menu" className="lg:hidden pb-5 flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="link-nav px-2 py-2 text-sm font-medium"
                style={linkStyle(l.href)}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)} className="link-nav px-2 py-2 text-sm font-medium">Subscriber Login</Link>
            <Link href="/signup" onClick={() => setOpen(false)} className="btn-primary px-5 py-3 rounded-full text-sm text-center">Create Profile</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
