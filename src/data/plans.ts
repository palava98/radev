export type ComparisonKey =
  | 'training'
  | 'assets'
  | 'assessments'
  | 'playbook'
  | 'remediation'
  | 'threatIntelligence'
  | 'investigation'
  | 'exercise'
  | 'risk'
  | 'compliance'
  | 'executive'

export type Plan = {
  slug: string
  name: string
  price: number
  purpose: string
  summary: string
  inherits: string | null
  includes: string[]
  excludes: string
  notes?: string[]
  comparison: Record<ComparisonKey, string>
}

export const plans: Plan[] = [
  {
    slug: 'starter',
    name: 'Starter',
    price: 800000,
    purpose: 'Foundational employee cybersecurity awareness.',
    summary:
      'A structured awareness programme for organisations that need to build a consistent baseline among employees.',
    inherits: null,
    includes: [
      'Four live instructor-led training sessions annually.',
      'One session per quarter.',
      'Maximum 25 employees.',
      'Phishing and social engineering awareness.',
      'Password and account security.',
      'Safe email, internet and device practices.',
      'Incident identification and reporting.',
      'Training materials.',
      'Attendance records.',
      'Annual training summary.',
    ],
    excludes:
      'Does not include technical assessments, monitoring, incident investigation or a customised playbook.',
    comparison: {
      training: '4 live sessions / year · up to 25 employees',
      assets: 'Not applicable',
      assessments: 'Not included',
      playbook: 'Not included',
      remediation: 'Not included',
      threatIntelligence: 'Not included',
      investigation: 'Not included',
      exercise: 'Not included',
      risk: 'Not included',
      compliance: 'Not included',
      executive: 'Not included',
    },
  },
  {
    slug: 'basic',
    name: 'Basic',
    price: 1700000,
    purpose: 'Foundational technical security assessment and cybersecurity guidance.',
    summary:
      'Awareness training plus a first structured look at technical exposure, with a playbook to guide the year.',
    inherits: 'Starter',
    includes: [
      'Two vulnerability assessments annually.',
      'Internal and external assessments, subject to authorisation and technical accessibility.',
      'Up to 10 combined IT assets.',
      'Automated scanning and limited manual validation of significant findings.',
      'Prioritised remediation recommendations.',
      'Initial customised cybersecurity playbook.',
      'Annual playbook review.',
      'Two technical assessment reports annually.',
    ],
    excludes:
      'Does not include full penetration testing, continuous monitoring, incident investigation or remediation implementation.',
    notes: ['Web applications are separately scoped.'],
    comparison: {
      training: 'Included (Starter programme)',
      assets: '10 combined assets',
      assessments: '2 vulnerability assessments / year',
      playbook: 'Initial playbook + annual review',
      remediation: 'Prioritised recommendations',
      threatIntelligence: 'Not included',
      investigation: 'Not included',
      exercise: 'Not included',
      risk: 'Not included',
      compliance: 'Not included',
      executive: 'Not included',
    },
  },
  {
    slug: 'standard',
    name: 'Standard',
    price: 3000000,
    purpose: 'Recurring security assessments and structured remediation tracking.',
    summary:
      'A quarterly assessment rhythm with a central register, retesting and regular reporting to both IT and senior management.',
    inherits: 'Basic',
    includes: [
      'Four quarterly vulnerability assessments.',
      'Up to 25 combined IT assets.',
      'Internal and external assessments, subject to authorisation and technical accessibility.',
      'Quarterly security posture reviews.',
      'Centralised vulnerability and remediation register.',
      'One retest cycle per quarter for previously reported findings.',
      'Quarterly playbook reviews.',
      'Four technical assessment reports annually.',
      'Quarterly security posture summaries.',
      'Quarterly meetings involving both IT and senior management.',
    ],
    excludes:
      'Does not include full penetration testing, continuous SOC monitoring or dedicated incident investigation hours.',
    comparison: {
      training: 'Included (Starter programme)',
      assets: '25 combined assets',
      assessments: '4 quarterly vulnerability assessments',
      playbook: 'Quarterly playbook reviews',
      remediation: 'Register + 1 retest cycle per quarter',
      threatIntelligence: 'Not included',
      investigation: 'Not included',
      exercise: 'Not included',
      risk: 'Not included',
      compliance: 'Not included',
      executive: 'Quarterly posture summaries; IT and senior-management meetings',
    },
  },
  {
    slug: 'pro',
    name: 'Pro',
    price: 5000000,
    purpose: 'Advanced cybersecurity oversight, threat intelligence and incident preparedness.',
    summary:
      'Quarterly assessments plus threat briefs, an incident allowance and an annual tabletop exercise.',
    inherits: 'Standard',
    includes: [
      'Up to 50 combined IT assets.',
      'Four general cybersecurity threat intelligence briefs annually.',
      'One incident investigation annually.',
      'Maximum eight investigation hours for that incident.',
      'One annual incident-response tabletop exercise.',
      'Exercise may be delivered remotely or on-site by prior agreement.',
      'Quarterly playbook maintenance.',
      'Four quarterly technical assessment reports.',
      'Investigation report when applicable.',
      'Annual exercise report.',
    ],
    excludes:
      'Does not include 24/7 monitoring, unlimited investigations, extensive forensic acquisition, full system recovery or guaranteed emergency response.',
    notes: [
      'The investigation allowance is eight hours for one incident, not eight hours for every incident.',
    ],
    comparison: {
      training: 'Included (Starter programme)',
      assets: '50 combined assets',
      assessments: '4 quarterly vulnerability assessments',
      playbook: 'Quarterly playbook maintenance',
      remediation: 'Inherited from Standard',
      threatIntelligence: '4 briefs / year',
      investigation: '1 incident · up to 8 hours',
      exercise: '1 tabletop exercise / year',
      risk: 'Not included',
      compliance: 'Not included',
      executive: 'Quarterly technical reports; annual exercise report',
    },
  },
  {
    slug: 'enterprise',
    name: 'Enterprise',
    price: 7000000,
    purpose:
      'Comprehensive cybersecurity governance, risk visibility and executive oversight.',
    summary:
      'The full assessment and awareness programme, extended with risk assessment, compliance gap analysis and executive reporting.',
    inherits: 'Pro',
    includes: [
      'Up to 50 combined IT assets.',
      'One comprehensive cybersecurity risk assessment annually.',
      'Quarterly risk reviews.',
      'One annual compliance gap assessment covering ISO/IEC 27001, the NIST Cybersecurity Framework 2.0 and the CIS Critical Security Controls.',
      'Identification of implemented, partially implemented and missing controls.',
      'Evidence-based compliance gap reporting.',
      'Prioritised corrective actions.',
      'Quarterly management reviews.',
      'Quarterly executive cybersecurity reports.',
      'One executive improvement roadmap.',
      '24 incident investigation hours shared across all incidents annually.',
      'One annual incident-response tabletop exercise.',
    ],
    excludes:
      'Does not include formal certification, regulatory audit attestation, legal opinions, unlimited investigations, 24/7 SOC or full infrastructure recovery.',
    notes: [
      'The compliance assessment is a gap assessment, not formal certification or audit attestation.',
      'The 24 investigation hours are shared across all incidents during the subscription year.',
    ],
    comparison: {
      training: 'Included (Starter programme)',
      assets: '50 combined assets',
      assessments: '4 quarterly vulnerability assessments',
      playbook: 'Quarterly playbook maintenance',
      remediation: 'Inherited from Standard',
      threatIntelligence: '4 briefs / year (via Pro)',
      investigation: '24 hours shared across incidents',
      exercise: '1 tabletop exercise / year',
      risk: '1 comprehensive assessment + quarterly reviews',
      compliance: '1 gap assessment / year · ISO/IEC 27001, NIST CSF 2.0, CIS Controls',
      executive: 'Quarterly executive reports; management reviews; improvement roadmap',
    },
  },
]

export const comparisonRows: { key: ComparisonKey; label: string }[] = [
  { key: 'training', label: 'Employee training' },
  { key: 'assets', label: 'Asset allowance' },
  { key: 'assessments', label: 'Vulnerability assessment frequency' },
  { key: 'playbook', label: 'Cybersecurity playbook' },
  { key: 'remediation', label: 'Remediation tracking' },
  { key: 'threatIntelligence', label: 'Threat intelligence' },
  { key: 'investigation', label: 'Incident investigation' },
  { key: 'exercise', label: 'Incident-response exercise' },
  { key: 'risk', label: 'Risk assessment' },
  { key: 'compliance', label: 'Compliance gap assessment' },
  { key: 'executive', label: 'Executive reporting' },
]

export const commercialNotes = [
  'All prices are annual subscription prices in Central African CFA francs (XAF).',
  'Where monthly instalments are offered, they are payment arrangements against an annual contract. The annual contract value remains the price shown, and instalment terms are confirmed in writing before the engagement begins.',
  'Asset allowances are combined across all asset categories, not allocated per category.',
  'Web applications are separately scoped and quoted.',
  'Additional assets and work outside the package scope require a separate quotation.',
  'All technical assessments require written authorisation and an agreed scope.',
  'Full penetration testing is not included in any subscription. It is scoped and quoted separately.',
  'No subscription includes 24/7 monitoring, a security operations centre, guaranteed emergency response or formal certification.',
  'Prices are published for information and do not constitute a binding offer.',
]

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US').format(price)
}
