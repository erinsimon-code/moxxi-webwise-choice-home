import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

export default function ThankYou({ firstName }: { firstName: string }) {
  return (
    <div className="text-center py-4" role="status">
      <h2 className="text-2xl mb-3" style={{ color: 'var(--wh-ink)' }}>Request received</h2>
      <p className="text-sm leading-6 mb-6" style={{ color: 'var(--wh-muted)' }}>
        Thanks, {firstName.trim()}. Your {siteConfig.brandName} profile request has been received.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/guides" className="btn-primary inline-block px-8 py-3.5 rounded-full text-base">Browse the guides</Link>
        <Link href="/products" className="btn-outline inline-block px-8 py-3.5 rounded-full text-base">See trial sizes</Link>
      </div>
    </div>
  );
}
