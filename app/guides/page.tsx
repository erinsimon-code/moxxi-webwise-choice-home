import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import GuideCard from '@/components/guides/GuideCard';
import { guides } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Guides',
  description: 'Practical guides for trying home and pantry products in trial sizes before you buy the full size.',
};

export default function GuidesPage() {
  return (
    <SiteShell>
      <section className="py-14 px-4 sm:px-6 lg:px-8 text-center" style={{ background: 'var(--wh-paper)', borderBottom: '1px solid var(--wh-border)' }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl" style={{ color: 'var(--wh-ink)' }}>Guides</h1>
          <p className="mt-4 text-base leading-7" style={{ color: 'var(--wh-muted)' }}>
            Short, practical how-tos for trying coffee, pantry items, cleaning, laundry, home fragrance and pet care in small sizes first.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((g) => <GuideCard key={g.slug} guide={g} />)}
        </div>
      </section>
    </SiteShell>
  );
}
