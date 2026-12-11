import Link from 'next/link';
import { getCategory, getGuide, type Product } from '@/lib/catalog';

// Trial-size product card: no prices, no buy / cart buttons.
export default function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.categorySlug);
  const guide = getGuide(product.guideSlug);
  const Icon = category?.icon;

  return (
    <article className="card p-6 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3">
        <span className="icon-tile w-12 h-12">{Icon ? <Icon className="w-6 h-6" aria-hidden="true" /> : null}</span>
        <span className="badge-butter">How to try: {product.howToTry}</span>
      </div>
      <h3 className="mt-4 text-lg" style={{ color: 'var(--wh-ink)' }}>{product.name}</h3>
      <p className="mt-1 text-sm" style={{ color: 'var(--wh-muted)' }}>
        {product.size} &middot; {category?.name}
      </p>
      <p className="mt-3 text-sm leading-6 flex-1" style={{ color: 'var(--wh-ink)' }}>{product.note}</p>
      {guide && (
        <Link href={`/guides/${guide.slug}`} className="link-accent mt-4 text-sm inline-block">
          Read the guide<span className="sr-only">: {guide.title}</span> &rarr;
        </Link>
      )}
    </article>
  );
}
