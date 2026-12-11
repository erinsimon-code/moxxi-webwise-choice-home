// Single source of truth for brand, company info, domain and shared legal copy.
const BRAND_NAME = 'Web Wise Choice Home';
const DOMAIN = 'webwisechoicehome.com';
const LEGAL_ENTITY = 'Web Wise Choice LLC';

const sampleMessages: string[] = [
  // 1-3: account notifications
  `${BRAND_NAME}: Thanks for creating your ${BRAND_NAME} profile! Msg frequency varies. Msg & data rates may apply. Reply HELP for help. Reply STOP to opt out.`,
  `${BRAND_NAME}: Your profile is updated. You're following Coffee & Tea and Cleaning. Manage your categories at https://${DOMAIN}/login. Reply STOP to opt out.`,
  `${BRAND_NAME}: A new guide matches your profile: How to Run a Coffee Taste-Test at Home. Read it at https://${DOMAIN}/guides. Reply STOP to opt out.`,
  // 4-5: promotional
  `${BRAND_NAME}: New trial sizes to explore this month in coffee, snacks and cleaning. See the list at https://${DOMAIN}/products. Reply STOP to opt out.`,
  `${BRAND_NAME}: Trying a new laundry scent? Our guide and new sample-size detergents are up at https://${DOMAIN}/guides. Reply STOP to opt out.`,
];

export const siteConfig = {
  brandName: BRAND_NAME,
  domain: DOMAIN,
  websiteUrl: `https://${DOMAIN}`,
  legalEntity: LEGAL_ENTITY,
  address: '128 Sunset Blvd #1007, New Castle, DE 19720',
  addressLine1: '128 Sunset Blvd #1007',
  addressLine2: 'New Castle, DE 19720',
  supportEmail: 'info@webwisechoicehome.com',
  supportPhone: '(302) 208-0229',
  supportPhoneTel: 'tel:+13022080229',
  hours: 'We reply to messages within 2 business days.',
  lastUpdated: 'December 11, 2026',

  // Front-end only Subscriber Login accepted by the sign-up form
  demoSubscriberLogin: '1234',

  siteTitle: 'Web Wise Choice Home | Try home & pantry before you buy',
  siteDescription:
    'Web Wise Choice Home is a guide to trial sizes, sample packs and sample programs for coffee, pantry, cleaning, laundry, home fragrance and pet care, operated by Web Wise Choice LLC.',

  programName: 'Web Wise Choice Home Profile Updates & Home Picks',

  // 1-3 = account notifications, 4-5 = promotional
  sampleMessages,
  accountMessages: sampleMessages.slice(0, 3),
  promotionalMessages: sampleMessages.slice(3),

  noSharingSentence:
    'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.',

  mobileSharingSentence:
    'Mobile numbers and SMS opt-in data are never shared with service providers or third parties for marketing purposes.',

  textsNeverLine:
    'Web Wise Choice Home will never text you asking for your password, payment card number, or other sensitive personal information.',

  disclaimer:
    'Web Wise Choice Home is an independent guide to trial sizes and sample programs for home and pantry products, operated by Web Wise Choice LLC. We do not sell products, are not affiliated with the brands that run sample programs, and do not provide nutrition, cleaning-safety or veterinary advice. Always follow product labels. Sample availability is set by each brand or retailer. Message frequency varies. Msg & data rates may apply. Consent to receive text messages is not a condition of purchase.',

  copyright: `© ${new Date().getFullYear()} Web Wise Choice LLC. Web Wise Choice Home is operated by Web Wise Choice LLC.`,

  // SMS keyword responses (shown word for word on the SMS Policy page)
  keywordResponses: {
    start:
      'Web Wise Choice Home: You have been successfully subscribed to messages. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel',
    help: 'Web Wise Choice Home: info@webwisechoicehome.com for help. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel.',
    stop: 'Web Wise Choice Home: You have successfully been unsubscribed & will not receive any more messages from this number. Reply START to resubscribe',
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/guides', label: 'Guides' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const FOOTER_LINKS = {
  explore: [
    { href: '/products', label: 'Products' },
    { href: '/guides', label: 'Guides' },
    { href: '/#how-it-works', label: 'How It Works' },
    { href: '/signup', label: 'Create Profile' },
    { href: '/login', label: 'Subscriber Login' },
  ],
  company: [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/sms-policy', label: 'SMS Policy' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
};
