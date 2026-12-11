import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is Web Wise Choice Home?',
    a: 'A guide to trying home and pantry products before you buy. We explain how brands and retailers offer trial sizes, sample packs and sample-size sets, and which sizes are worth trying first.',
  },
  {
    q: 'Where do samples come from?',
    a: 'In-store sampling, mail-in sample programs run by brands, product testing panels, and trial or sample-size products sold at retail.',
  },
  {
    q: 'Do you sell products?',
    a: 'No. Web Wise Choice Home is a guide. Availability and any purchase are handled by each brand or retailer.',
  },
  {
    q: 'Does a profile cost anything?',
    a: 'There is no charge to create a Web Wise Choice Home profile. Message and data rates may apply to text messages.',
  },
  {
    q: 'Can I stop texts?',
    a: `Yes. Reply STOP to any message at any time. Reply HELP for help, or email ${siteConfig.supportEmail}.`,
  },
];

// Accordion built on native <details> elements (no JavaScript needed).
export default function Faq() {
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {FAQS.map((f) => (
        <details key={f.q} className="card group px-6 py-4">
          <summary
            className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden"
            style={{ color: 'var(--wh-ink)' }}
          >
            {f.q}
            <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" style={{ color: 'var(--wh-amber)' }} aria-hidden="true" />
          </summary>
          <p className="mt-3 text-sm leading-6" style={{ color: 'var(--wh-muted)' }}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
