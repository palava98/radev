export const siteConfig = {
  name: 'RADEVSEC',
  url: 'https://www.radev.online',
  domain: 'www.radev.online',
  tagline: 'Protecting Your Business, Securing Your Future.',
  supportingPhrase: 'Cybersecurity. Clarity. Confidence.',
  description:
    'RADEVSEC provides practical cybersecurity services that help organisations identify vulnerabilities, manage digital risks and improve their security posture.',
  market: 'Cameroon',
  serviceArea: 'Cameroon and international markets',
  contact: {
    website: 'https://www.radev.online',
    location: 'Cameroon',
    telephone: null as string | null,
    email: null as string | null,
  },
  /**
   * The legal pages are drafted as a starting point and must be reviewed by a
   * qualified legal adviser before the site is published. Set this to false only
   * after that review has been completed.
   */
  legalReviewPending: true,
} as const

export const serviceCategories = [
  'Vulnerability assessment',
  'Penetration testing',
  'Awareness training',
  'Cloud security',
  'Incident response',
  'Threat intelligence',
  'Risk and compliance',
  'Custom solutions',
] as const
