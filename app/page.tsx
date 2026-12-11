import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import Faq from '@/components/home/Faq';
import { Hero, TaglineBand, Categories, HowItWorks } from '@/components/home/TopSections';
import ProductCard from '@/components/products/ProductCard';
import GuideCard from '@/components/guides/GuideCard';
import { featuredProductSlugs, getProduct, guides, type Product } from '@/lib/catalog';

export default function HomePage() {
  const featured = featuredProductSlugs.map(getProduct).filter((p): p is Product => Boolean(p));
  const latestGuides = guides.slice(0, 3);

  return (
    <SiteShell>
      <Hero />
      <TaglineBand />
      <Categories />
      <HowItWorks />

      {/* Popular trial sizes */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl text-center" style={{ color: 'var(--wh-ink)' }}>Popular trial sizes</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link href="/products" className="btn-outline inline-block px-8 py-3.5 rounded-full text-base">View all products</Link>
          </div>
        </div>
      </section>

      {/* Latest guides */}
      <section className="px-4 sm:px-6 lg:px-8 py-16" style={{ background: 'var(--wh-paper)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2 className="text-3xl sm:text-4xl" style={{ color: 'var(--wh-ink)' }}>Latest guides</h2>
            <Link href="/guides" className="link-accent text-sm">All guides &rarr;</Link>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {latestGuides.map((g) => <GuideCard key={g.slug} guide={g} />)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl sm:text-4xl text-center mb-10" style={{ color: 'var(--wh-ink)' }}>A few good questions</h2>
        <Faq />
      </section>

      {/* Closing CTA */}
      <section className="px-4 py-20 text-center" style={{ background: 'var(--wh-paper)', borderTop: '1px solid var(--wh-border)' }}>
        <h2 className="text-3xl sm:text-4xl" style={{ color: 'var(--wh-ink)' }}>Ready to find your next favorite?</h2>
        <p className="mt-3 text-lg" style={{ color: 'var(--wh-muted)' }}>A little curiosity. A wiser choice.</p>
        <Link href="/signup" className="btn-primary inline-block mt-8 px-8 py-4 rounded-full text-base">Create My Profile</Link>
      </section>
    </SiteShell>
  );
}
