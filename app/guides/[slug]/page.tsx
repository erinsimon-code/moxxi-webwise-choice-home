import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import ProductCard from '@/components/products/ProductCard';
import { getGuide, getProduct, guides, type Product } from '@/lib/catalog';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return { title: guide.title, description: guide.blurb };
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guide.relatedProductSlugs.map(getProduct).filter((p): p is Product => Boolean(p));

  return (
    <SiteShell>
      <section className="py-14 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--wh-paper)', borderBottom: '1px solid var(--wh-border)' }}>
        <div className="max-w-3xl mx-auto">
          <Link href="/guides" className="link-accent text-sm">&larr; All guides</Link>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--wh-muted)' }}>
            {guide.category} &middot; {guide.readTime}
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl leading-tight" style={{ color: 'var(--wh-ink)' }}>{guide.title}</h1>
          <p className="mt-4 text-base leading-7" style={{ color: 'var(--wh-muted)' }}>{guide.blurb}</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {guide.sections.map((s) => (
          <section key={s.heading} className="mb-8">
            <h2 className="text-2xl mb-3" style={{ color: 'var(--wh-ink)' }}>{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mb-4 leading-7" style={{ color: 'var(--wh-ink)' }}>{p}</p>
            ))}
          </section>
        ))}
        <p className="text-sm" style={{ color: 'var(--wh-muted)' }}>
          This guide is general information only and is not nutrition, cleaning-safety or veterinary advice. Always follow product labels.
        </p>
      </article>

      <section className="px-4 sm:px-6 lg:px-8 py-12" style={{ background: 'var(--wh-paper)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl text-center" style={{ color: 'var(--wh-ink)' }}>Related trial sizes</h2>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="card max-w-3xl mx-auto p-8 sm:p-10 text-center">
          <h2 className="text-2xl sm:text-3xl" style={{ color: 'var(--wh-ink)' }}>Ready to find your next favorite?</h2>
          <p className="mt-3 text-base" style={{ color: 'var(--wh-muted)' }}>
            Create a profile, pick your categories and get links to guides that match.
          </p>
          <Link href="/signup" className="btn-primary inline-block mt-6 px-8 py-4 rounded-full text-base">Create My Profile</Link>
        </div>
      </section>
    </SiteShell>
  );
}
