import type { Metadata } from 'next';
import { LegalLayout, Callout, A, H2, P } from '@/components/legal/LegalUI';
import SmsDetails from '@/components/legal/SmsDetails';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'SMS Policy' };

export default function SmsPolicyPage() {
  return (
    <LegalLayout title="SMS Policy">
      <SmsDetails level="h2" />

      <H2>Keyword Responses</H2>
      <P>These are the automatic replies we send when you text one of our keywords:</P>
      <div className="rounded-xl p-6 mb-6 space-y-4" style={{ background: 'var(--wh-white)', border: '1px solid var(--wh-border)' }}>
        <div>
          <h3 className="font-bold mb-1" style={{ color: 'var(--wh-ink)' }}>START</h3>
          <p>{siteConfig.keywordResponses.start}</p>
        </div>
        <div>
          <h3 className="font-bold mb-1" style={{ color: 'var(--wh-ink)' }}>HELP</h3>
          <p>{siteConfig.keywordResponses.help}</p>
        </div>
        <div>
          <h3 className="font-bold mb-1" style={{ color: 'var(--wh-ink)' }}>STOP</h3>
          <p>{siteConfig.keywordResponses.stop}</p>
        </div>
      </div>

      <H2>Contact</H2>
      <P>
        {siteConfig.legalEntity}, {siteConfig.address}. Email <A href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</A>. Phone <A href={siteConfig.supportPhoneTel}>{siteConfig.supportPhone}</A>.
      </P>

      <Callout>{siteConfig.disclaimer}</Callout>
      <p className="text-sm">
        See also our <A href="/terms">Terms of Service</A> and <A href="/privacy">Privacy Policy</A>.
      </p>
    </LegalLayout>
  );
}
