import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

// House outline with a small jar inside, ink strokes on a yellow rounded-square tile. Same mark as app/icon.svg.
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="var(--wh-yellow)" />
      <path
        d="M5.5 15.2 16 6l10.5 9.2M8 13.6V26h16V13.6"
        fill="none"
        stroke="var(--wh-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="12.5" y="15" width="7" height="2.4" rx="0.8" fill="var(--wh-ink)" />
      <rect x="12" y="17.4" width="8" height="6.6" rx="1.6" fill="var(--wh-paper)" stroke="var(--wh-ink)" strokeWidth="1.6" />
    </svg>
  );
}

type Props = { size?: 'sm' | 'md'; asLink?: boolean };

// Wordmark comes from the single brand constant: "Web Wise Choice" in ink, the last word ("Home") in amber.
export default function Logo({ size = 'md', asLink = true }: Props) {
  const words = siteConfig.brandName.split(' ');
  const accent = words.pop();
  const lead = words.join(' ');
  const mark = size === 'sm' ? 28 : 34;

  const content = (
    <>
      <LogoMark size={mark} />
      <span
        className={`font-serif-heading font-semibold tracking-tight ${size === 'sm' ? 'text-lg' : 'text-xl'}`}
        style={{ color: 'var(--wh-ink)' }}
      >
        {lead} <span style={{ color: 'var(--wh-amber)' }}>{accent}</span>
      </span>
    </>
  );

  if (!asLink) {
    return <div className="inline-flex items-center gap-2.5">{content}</div>;
  }
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${siteConfig.brandName} home`}>
      {content}
    </Link>
  );
}
