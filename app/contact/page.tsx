import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import SiteShell from '@/components/SiteShell';
import ContactForm from '@/components/contact/ContactForm';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Web Wise Choice Home by email, phone or mail.',
};

export default function ContactPage() {
  const cards = [
    {
      icon: Mail,
      title: 'Email',
      body: <a href={`mailto:${siteConfig.supportEmail}`} className="link-ink">{siteConfig.supportEmail}</a>,
    },
    {
      icon: Phone,
      title: 'Phone',
      body: <a href={siteConfig.supportPhoneTel} className="link-ink">{siteConfig.supportPhone}</a>,
    },
    {
      icon: MapPin,
      title: 'Mailing address',
      body: (
        <address className="not-italic">
          {siteConfig.legalEntity}<br />
          {siteConfig.addressLine1}<br />
          {siteConfig.addressLine2}
        </address>
      ),
    },
    { icon: Clock, title: 'Hours', body: <span>{siteConfig.hours}</span> },
  ];

  return (
    <SiteShell>
      <section className="py-14 px-4 sm:px-6 lg:px-8 text-center" style={{ background: 'var(--wh-paper)', borderBottom: '1px solid var(--wh-border)' }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl" style={{ color: 'var(--wh-ink)' }}>Contact us</h1>
          <p className="mt-4 text-base leading-7" style={{ color: 'var(--wh-muted)' }}>
            Questions about {siteConfig.brandName}? Send us a note and we will get back to you.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 gap-6">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <article key={c.title} className="card p-6 flex gap-4">
                <span className="icon-tile w-12 h-12"><Icon className="w-6 h-6" aria-hidden="true" /></span>
                <div>
                  <h2 className="text-lg" style={{ color: 'var(--wh-ink)', fontFamily: 'var(--font-inter), system-ui, sans-serif', fontWeight: 700 }}>{c.title}</h2>
                  <div className="mt-1 text-sm leading-6" style={{ color: 'var(--wh-ink)' }}>{c.body}</div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="card max-w-2xl mx-auto mt-12 p-6 sm:p-10">
          <h2 className="text-2xl mb-6" style={{ color: 'var(--wh-ink)' }}>Send us a message</h2>
          <ContactForm />
        </div>

        <p className="mt-10 text-xs leading-6 text-center max-w-3xl mx-auto" style={{ color: 'var(--wh-muted)' }}>
          {siteConfig.noSharingSentence}
        </p>
      </section>
    </SiteShell>
  );
}
