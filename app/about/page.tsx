import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ListChecks, Bell, ShoppingBag, ShieldAlert, FlaskConical } from 'lucide-react';
import SiteShell from '@/components/SiteShell';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Web Wise Choice Home, a guide to trying home and pantry products in trial sizes.',
};

const DOES = [
  { icon: BookOpen, title: 'Guides', body: 'Short, practical how-tos for trying home and pantry products in small sizes.' },
  { icon: ListChecks, title: 'A trial-size catalog', body: 'A browsable list of sample packs, sample-size sets and trial sizes by category.' },
  { icon: Bell, title: 'Profile updates', body: 'Pick your categories and get profile updates and links to matching guides by text if you opt in.' },
];

const DOES_NOT = [
  { icon: ShoppingBag, title: 'We do not sell products', body: 'There is no cart or checkout here. Any purchase is handled by each brand or retailer.' },
  { icon: ShieldAlert, title: 'We do not give advice', body: 'Our guides are general information, not nutrition, cleaning-safety or veterinary advice. Always follow product labels.' },
  { icon: FlaskConical, title: 'We do not run sample programs', body: 'Sample availability is set by each brand or retailer, and we cannot promise that any sample is available.' },
];

type Item = { icon: typeof BookOpen; title: string; body: string };

function Cards({ items }: { items: Item[] }) {
  return (
    <div className="mt-8 grid md:grid-cols-3 gap-6">
      {items.map((i) => {
        const Icon = i.icon;
        return (
          <article key={i.title} className="card p-6">
            <span className="icon-tile w-12 h-12"><Icon className="w-6 h-6" aria-hidden="true" /></span>
            <h3 className="mt-4 text-lg" style={{ color: 'var(--wh-ink)' }}>{i.title}</h3>
            <p className="mt-2 text-sm leading-6" style={{ color: 'var(--wh-muted)' }}>{i.body}</p>
          </article>
        );
      })}
    </div>
  );
}

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="py-14 px-4 sm:px-6 lg:px-8 text-center" style={{ background: 'var(--wh-paper)', borderBottom: '1px solid var(--wh-border)' }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl" style={{ color: 'var(--wh-ink)' }}>About {siteConfig.brandName}</h1>
          <p className="mt-4 text-base leading-7" style={{ color: 'var(--wh-muted)' }}>
            {siteConfig.brandName} is a guide to trying home and pantry products in trial sizes, so you can find what suits your household before you choose a full size.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-3xl" style={{ color: 'var(--wh-ink)' }}>What we do</h2>
        <Cards items={DOES} />
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-14" style={{ background: 'var(--wh-paper)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl" style={{ color: 'var(--wh-ink)' }}>What we don&apos;t do</h2>
          <Cards items={DOES_NOT} />
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="card p-8">
          <h2 className="text-2xl" style={{ color: 'var(--wh-ink)' }}>Company</h2>
          <address className="mt-4 not-italic text-sm leading-7" style={{ color: 'var(--wh-ink)' }}>
            <strong>{siteConfig.legalEntity}</strong><br />
            {siteConfig.addressLine1}<br />
            {siteConfig.addressLine2}<br />
            <a href={`mailto:${siteConfig.supportEmail}`} className="link-ink">{siteConfig.supportEmail}</a><br />
            <a href={siteConfig.supportPhoneTel} className="link-ink">{siteConfig.supportPhone}</a>
          </address>
        </div>
      </section>

      <section className="px-4 py-16 text-center" style={{ background: 'var(--wh-paper)', borderTop: '1px solid var(--wh-border)' }}>
        <h2 className="text-3xl" style={{ color: 'var(--wh-ink)' }}>Ready to find your next favorite?</h2>
        <p className="mt-3 text-base" style={{ color: 'var(--wh-muted)' }}>There is no charge to create a profile.</p>
        <Link href="/signup" className="btn-primary inline-block mt-6 px-8 py-4 rounded-full text-base">Create My Profile</Link>
      </section>
    </SiteShell>
  );
}
