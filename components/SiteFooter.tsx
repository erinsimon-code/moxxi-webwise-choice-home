import Link from 'next/link';
import Logo from '@/components/Logo';
import { siteConfig, FOOTER_LINKS } from '@/lib/siteConfig';

// White footer with a top border. Shown on every page except /verify.
export default function SiteFooter() {
  return (
    <footer className="py-12" style={{ background: 'var(--wh-white)', borderTop: '1px solid var(--wh-border)', color: 'var(--wh-muted)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-3"><Logo size="sm" /></div>
            <p className="text-sm leading-6">A guide to trying home &amp; pantry before you buy.</p>
            <address className="mt-4 text-sm leading-6 not-italic">
              <span className="block">{siteConfig.addressLine1}</span>
              <span className="block">{siteConfig.addressLine2}</span>
              <a href={`mailto:${siteConfig.supportEmail}`} className="link-muted block mt-2">{siteConfig.supportEmail}</a>
              <a href={siteConfig.supportPhoneTel} className="link-muted block">{siteConfig.supportPhone}</a>
            </address>
          </div>

          <div>
            <h2 className="font-sans text-sm font-bold mb-3" style={{ color: 'var(--wh-ink)', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>Explore</h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.explore.map((l) => (
                <li key={l.label}><Link href={l.href} className="link-muted">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-bold mb-3" style={{ color: 'var(--wh-ink)', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>Company</h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.company.map((l) => (
                <li key={l.label}><Link href={l.href} className="link-muted">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:text-right">
            <p className="font-serif-heading text-xl" style={{ color: 'var(--wh-ink)' }}>
              Try it first. <span style={{ color: 'var(--wh-amber)' }}>Choose wisely.</span>
            </p>
          </div>
        </div>

        <p className="pt-6 text-xs leading-6" style={{ borderTop: '1px solid var(--wh-border)' }}>{siteConfig.disclaimer}</p>
        <p className="mt-3 text-xs">{siteConfig.copyright}</p>
      </div>
    </footer>
  );
}
