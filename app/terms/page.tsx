import type { Metadata } from 'next';
import { LegalLayout, H2, P, UL, A } from '@/components/legal/LegalUI';
import SmsDetails from '@/components/legal/SmsDetails';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service">
      <H2>Acceptance</H2>
      <P>
        These Terms of Service govern your use of the {siteConfig.brandName} website, operated by {siteConfig.legalEntity} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). By using the site or creating a profile you agree to these terms. If you do not agree, please do not use the site.
      </P>

      <H2>About the Site</H2>
      <P>
        {siteConfig.brandName} is a guide to trial sizes, sample packs and sample programs for home and pantry products. We do not sell products and we do not take payments on this site.
      </P>
      <UL>
        <li>Our guides and catalog are for general information only and are not nutrition, cleaning-safety or veterinary advice. Always follow product labels.</li>
        <li>Sample availability is set by each brand or retailer, and we cannot promise that any sample or trial size will be available.</li>
        <li>We are not affiliated with the brands that run sample programs.</li>
      </UL>

      <H2>Profiles and Subscriber Login</H2>
      <UL>
        <li>Provide accurate information and keep your Subscriber Login and any sign-in details private.</li>
        <li>You are responsible for activity on your profile.</li>
        <li>There is no charge to create a {siteConfig.brandName} profile.</li>
      </UL>

      <H2>Text Messaging</H2>
      <SmsDetails level="h3" />

      <H2>Acceptable Use</H2>
      <UL>
        <li>Do not misuse the site or try to interfere with its operation or security.</li>
        <li>Do not submit information that belongs to someone else or that you are not allowed to share.</li>
        <li>Do not copy or republish our guides in a way that suggests they come from someone else.</li>
      </UL>

      <H2>Third-Party Links</H2>
      <P>
        The site may link to websites run by other companies. We do not control those sites and are not responsible for their content or practices.
      </P>

      <H2>Disclaimers</H2>
      <P>
        The site and its content are provided &quot;as is&quot; and &quot;as available.&quot; We make no promise that any product, size or sample program mentioned on the site is available, suitable for you or unchanged. Always read product labels and follow the directions from the maker.
      </P>

      <H2>Limitation of Liability</H2>
      <P>
        To the fullest extent allowed by law, {siteConfig.legalEntity} is not liable for indirect, incidental or consequential damages arising from your use of the site.
      </P>

      <H2>Governing Law</H2>
      <P>
        These terms are governed by the laws of the State of Delaware.
      </P>

      <H2>Changes</H2>
      <P>
        We may update these terms from time to time. The date at the top of this page shows when they were last changed. Continued use of the site means you accept the updated terms.
      </P>

      <H2>Contact</H2>
      <P>
        {siteConfig.legalEntity}, {siteConfig.address}. Email <A href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</A>. Phone <A href={siteConfig.supportPhoneTel}>{siteConfig.supportPhone}</A>. See also our <A href="/privacy">Privacy Policy</A> and <A href="/sms-policy">SMS Policy</A>.
      </P>
    </LegalLayout>
  );
}
