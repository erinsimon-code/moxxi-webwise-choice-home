'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { categories, products } from '@/lib/catalog';
import ProductCard from '@/components/products/ProductCard';

// Client part of /products: reads ?category= from the URL and filters the catalog.
export default function ProductBrowser() {
  const searchParams = useSearchParams();
  const requested = searchParams.get('category');
  const active = categories.some((c) => c.slug === requested) ? requested : null;
  const visible = active ? products.filter((p) => p.categorySlug === active) : products;

  return (
    <>
      <nav aria-label="Filter by category" className="flex flex-wrap gap-2 justify-center">
        <Link
          href="/products"
          className={`chip ${!active ? 'chip-active' : ''}`}
          aria-current={!active ? 'true' : undefined}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/products?category=${c.slug}`}
            className={`chip ${active === c.slug ? 'chip-active' : ''}`}
            aria-current={active === c.slug ? 'true' : undefined}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </>
  );
}
