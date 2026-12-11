import Link from 'next/link';
import SiteShell from '@/components/SiteShell';

export default function NotFound() {
  return (
    <SiteShell>
      <section className="px-4 py-24 text-center">
        <p className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--wh-amber)' }}>404</p>
        <h1 className="mt-3 text-4xl sm:text-5xl" style={{ color: 'var(--wh-ink)' }}>Page not found</h1>
        <p className="mt-4 text-base" style={{ color: 'var(--wh-muted)' }}>
          We couldn&apos;t find the page you were looking for. Try the guides or the trial-size catalog instead.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary inline-block px-8 py-3.5 rounded-full text-base">Back to home</Link>
          <Link href="/guides" className="btn-outline inline-block px-8 py-3.5 rounded-full text-base">Browse the guides</Link>
        </div>
      </section>
    </SiteShell>
  );
}
