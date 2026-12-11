import type { ReactNode } from 'react';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import { siteConfig } from '@/lib/siteConfig';

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <SiteShell>
      <section className="py-12 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--wh-paper)', borderBottom: '1px solid var(--wh-border)' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl mb-2" style={{ color: 'var(--wh-ink)' }}>{title}</h1>
          <p className="text-sm" style={{ color: 'var(--wh-muted)' }}>Last updated: {siteConfig.lastUpdated}</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="leading-7" style={{ color: 'var(--wh-ink)' }}>{children}</div>
      </section>
    </SiteShell>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl mt-10 mb-3 first:mt-0" style={{ color: 'var(--wh-ink)' }}>{children}</h2>;
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="text-lg font-bold mt-6 mb-2" style={{ color: 'var(--wh-ink)' }}>{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mb-4">{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>;
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith('/')) {
    return <Link href={href} className="link-ink font-medium">{children}</Link>;
  }
  return <a href={href} className="link-ink font-medium">{children}</a>;
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl p-5 mb-6 text-sm" style={{ background: 'var(--wh-paper)', border: '1px solid var(--wh-border)', borderLeft: '4px solid var(--wh-amber)', color: 'var(--wh-ink)' }}>
      {children}
    </div>
  );
}
