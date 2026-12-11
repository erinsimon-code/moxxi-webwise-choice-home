import type { Metadata } from 'next';
import { LegalLayout, H2, P, UL, A } from '@/components/legal/LegalUI';
import SampleMessages from '@/components/SampleMessages';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <P>
        This Privacy Policy explains how {siteConfig.legalEntity}, which operates {siteConfig.brandName}, handles your information.
      </P>

      <H2>Information We Collect</H2>
      <UL>
        <li>Your first name, last name and email address.</li>
        <li>Your mobile number, only if you choose to receive text messages.</li>
        <li>The home and pantry categories you choose.</li>
        <li>The Subscriber Login you enter when you create a profile.</li>
        <li>Basic technical data, such as browser type and pages visited.</li>
      </UL>

      <H2>How We Use It</H2>
      <UL>
        <li>To create and manage your profile and match you with guides in the categories you pick.</li>
        <li>To send the optional text messages you choose to receive.</li>
        <li>To answer your questions and keep the site secure.</li>
      </UL>

      <H2>Sharing</H2>
      <P>
        We share information with service providers that help us run the site, such as hosting and messaging providers, and when required by law. {siteConfig.mobileSharingSentence}
      </P>
      <P>{siteConfig.noSharingSentence}</P>

      <H2>Text Messaging</H2>
      <P>
        If you opt in, we send text messages about your profile and, if you separately choose it, new trial sizes and home picks. Reply STOP to any message to opt out. Reply HELP for help.
      </P>
      <SampleMessages level="h3" />
      <P>{siteConfig.textsNeverLine}</P>

      <H2>Cookies</H2>
      <P>
        We use only essential cookies and similar technologies that keep the site working. We do not use advertising or tracking cookies. You can control cookies in your browser settings.
      </P>

      <H2>Data Security</H2>
      <P>We use reasonable safeguards to protect your information. No method of transmission or storage is completely secure.</P>

      <H2>Your choices</H2>
      <UL>
        <li>Reply STOP to any text message to opt out. Reply HELP for help.</li>
        <li>Contact us to access, correct or delete your profile information.</li>
      </UL>

      <H2>Children</H2>
      <P>{siteConfig.brandName} is not directed to children under 13, and we do not knowingly collect information from them.</P>

      <H2>Changes</H2>
      <P>
        We may update this policy from time to time. The date at the top of this page shows when it was last changed.
      </P>

      <H2>Contact</H2>
      <P>
        {siteConfig.legalEntity}, {siteConfig.address}. Email <A href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</A>. Phone <A href={siteConfig.supportPhoneTel}>{siteConfig.supportPhone}</A>.
      </P>
    </LegalLayout>
  );
}
