import type { Metadata } from 'next';
import { Suspense } from 'react';
import SiteShell from '@/components/SiteShell';
import ProductBrowser from '@/components/products/ProductBrowser';

export const metadata: Metadata = {
  title: 'Products',
  description: 'A catalog of trial sizes, sample packs and sample-size sets for coffee, pantry, cleaning, laundry, dish care, home fragrance, kitchen basics and pet care.',
};

export default function ProductsPage() {
  return (
    <SiteShell>
      <section className="py-14 px-4 sm:px-6 lg:px-8 text-center" style={{ background: 'var(--wh-paper)', borderBottom: '1px solid var(--wh-border)' }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl" style={{ color: 'var(--wh-ink)' }}>Trial sizes worth trying</h1>
          <p className="mt-4 text-base leading-7" style={{ color: 'var(--wh-muted)' }}>
            A catalog of the trial sizes, sample packs and sample-size sets we like to try first. We do not sell products. Availability is set by each brand or retailer.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Suspense fallback={<p className="text-center text-sm" style={{ color: 'var(--wh-muted)' }}>Loading trial sizes...</p>}>
          <ProductBrowser />
        </Suspense>
      </section>
    </SiteShell>
  );
}
