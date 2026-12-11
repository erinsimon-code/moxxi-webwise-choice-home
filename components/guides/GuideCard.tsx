import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import type { Guide } from '@/lib/catalog';

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className="card p-6 flex flex-col h-full">
      <span className="icon-tile w-12 h-12"><BookOpen className="w-6 h-6" aria-hidden="true" /></span>
      <p className="mt-4 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--wh-muted)' }}>
        {guide.category} &middot; {guide.readTime}
      </p>
      <h3 className="mt-2 text-lg" style={{ color: 'var(--wh-ink)' }}>{guide.title}</h3>
      <p className="mt-2 text-sm leading-6 flex-1" style={{ color: 'var(--wh-muted)' }}>{guide.blurb}</p>
      <Link href={`/guides/${guide.slug}`} className="link-accent mt-4 text-sm inline-block">
        Read the guide<span className="sr-only">: {guide.title}</span> &rarr;
      </Link>
    </article>
  );
}
