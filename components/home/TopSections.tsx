import Link from 'next/link';
import HeroArt from '@/components/home/HeroArt';
import { categories } from '@/lib/catalog';

const STEPS = [
  { title: 'Create your profile', body: "Add your first name, email and, if you'd like texts, your mobile number." },
  { title: 'Pick your categories', body: 'Tell us what you want to try, from coffee to cleaning.' },
  { title: 'Get account notifications', body: 'Profile updates and links to guides that match your categories, by text if you opt in.' },
];

export function Hero() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-14 lg:py-20" style={{ background: 'var(--wh-white)' }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow">Home &amp; pantry, in trial sizes</p>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl leading-tight" style={{ color: 'var(--wh-ink)' }}>
            Try it at home <span style={{ color: 'var(--wh-amber)' }}>before you buy</span>.
          </h1>
          <p className="mt-6 text-lg leading-8 max-w-xl" style={{ color: 'var(--wh-muted)' }}>
            Web Wise Choice Home guides you through trial sizes, sample packs and sample programs for coffee, pantry staples, cleaning, laundry, home fragrance and pet care. Build a profile, pick your categories, and find the right size to try first.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/signup" className="btn-primary inline-block text-center px-8 py-4 rounded-full text-base">Create My Profile</Link>
            <Link href="/guides" className="btn-outline inline-block text-center px-8 py-4 rounded-full text-base">Browse the guides</Link>
          </div>
        </div>
        <div className="max-w-xl w-full mx-auto"><HeroArt /></div>
      </div>
    </section>
  );
}

export function TaglineBand() {
  return (
    <section className="px-4 py-14 text-center" style={{ background: 'var(--wh-paper)', borderTop: '1px solid var(--wh-border)', borderBottom: '1px solid var(--wh-border)' }}>
      <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--wh-muted)' }}>Your home, thoughtfully tested.</p>
      <p className="mt-3 font-serif-heading text-4xl sm:text-5xl" style={{ color: 'var(--wh-ink)' }}>Good things come in small packages.</p>
      <p className="mt-4 text-base" style={{ color: 'var(--wh-muted)' }}>Coffee. Pantry. Cleaning. Home. A little of what you love.</p>
    </section>
  );
}

export function Categories() {
  return (
    <section id="categories" className="px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl text-center" style={{ color: 'var(--wh-ink)' }}>Sample-worthy categories</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <article key={c.slug} className="card p-6 flex flex-col">
                <span className="icon-tile w-12 h-12"><Icon className="w-6 h-6" aria-hidden="true" /></span>
                <h3 className="mt-4 text-lg" style={{ color: 'var(--wh-ink)' }}>{c.name}</h3>
                <p className="mt-2 text-sm leading-6 flex-1" style={{ color: 'var(--wh-muted)' }}>{c.blurb}</p>
                <Link href={`/products?category=${c.slug}`} className="link-accent mt-4 text-sm inline-block">
                  See products<span className="sr-only"> in {c.name}</span> &rarr;
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20" style={{ background: 'var(--wh-paper)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl text-center" style={{ color: 'var(--wh-ink)' }}>A thoughtful way to try</h2>
        <ol className="mt-10 grid md:grid-cols-3 gap-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card p-6">
              <span className="step-number w-10 h-10" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-4 text-lg" style={{ color: 'var(--wh-ink)' }}>{s.title}</h3>
              <p className="mt-2 text-sm leading-6" style={{ color: 'var(--wh-muted)' }}>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
