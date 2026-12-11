import { siteConfig } from '@/lib/siteConfig';

// Small "Example texts" preview shown above the opt-in boxes on /signup.
// Shows sample message 1 (account notification) and sample message 4 (promotional), rendered from siteConfig.
export default function TextPreview() {
  const account = siteConfig.sampleMessages[0];
  const promotional = siteConfig.sampleMessages[3];

  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'var(--wh-butter)', border: '1px solid var(--wh-border)', borderLeft: '4px solid var(--wh-amber)' }}
    >
      <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--wh-amber)' }}>Example texts</h3>
      <div className="space-y-3 text-sm leading-6" style={{ color: 'var(--wh-ink)' }}>
        <p>
          <strong>Account notification:</strong> {account}
        </p>
        <p>
          <strong>Promotional (only if you opt in):</strong> {promotional}
        </p>
      </div>
    </div>
  );
}
