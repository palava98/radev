export const values = [
  {
    name: 'Integrity',
    description:
      'We report what we find, including limitations and uncertainty. We do not exaggerate findings to justify more work.',
  },
  {
    name: 'Confidentiality',
    description:
      'Client information is treated as sensitive by default and shared only with the people who need it.',
  },
  {
    name: 'Professionalism',
    description:
      'Clear scopes, agreed methods and respectful conduct throughout every engagement.',
  },
  {
    name: 'Accountability',
    description:
      'We stand behind the work we deliver and correct errors promptly when they occur.',
  },
  {
    name: 'Client respect',
    description:
      'We work within your constraints and explain technical issues in plain language.',
  },
  {
    name: 'Continuous improvement',
    description:
      'We review our methods and update guidance as threats, technology and business needs change.',
  },
] as const

export const whyRadevsec = [
  {
    title: 'Practical recommendations',
    description:
      'Findings are translated into steps your team can act on, with priority and effort made clear.',
  },
  {
    title: 'Clear reporting',
    description:
      'Technical evidence for IT teams and concise summaries for the people who make decisions.',
  },
  {
    title: 'Structured methods',
    description:
      'Defined scope, written authorisation and consistent assessment steps for every engagement.',
  },
  {
    title: 'Client confidentiality',
    description:
      'Engagement information is handled on a need-to-know basis and protected throughout the work.',
  },
  {
    title: 'Fit to your environment',
    description:
      'Recommendations account for your infrastructure, operational constraints and business context.',
  },
  {
    title: 'Business-focused guidance',
    description:
      'Security decisions are framed around risk to the organisation, not around tool features.',
  },
] as const

export const homeApproach = [
  {
    number: '01',
    title: 'Understand your environment',
    description:
      'We start with your systems, constraints and priorities before proposing any technical work.',
  },
  {
    number: '02',
    title: 'Identify security risks',
    description:
      'We examine the agreed scope for weaknesses, exposure and gaps in current controls.',
  },
  {
    number: '03',
    title: 'Assess and validate findings',
    description:
      'Significant findings are reviewed to reduce noise and confirm what is genuinely relevant.',
  },
  {
    number: '04',
    title: 'Provide actionable recommendations',
    description:
      'Each finding is paired with a practical remediation direction and a clear priority.',
  },
  {
    number: '05',
    title: 'Support continuous improvement',
    description:
      'Where included, we track remediation and revisit the security posture at agreed intervals.',
  },
] as const

export const approachSteps = [
  {
    number: '01',
    title: 'Client consultation and discovery',
    description:
      'We begin with a conversation about your organisation, systems, concerns and constraints. The objective is to understand context before proposing work.',
    output: 'A shared understanding of the problem and initial scope considerations.',
  },
  {
    number: '02',
    title: 'Scope definition and authorisation',
    description:
      'The engagement is defined in writing: systems, time window, access, exclusions and handling requirements. Technical work begins only after written authorisation.',
    output: 'Written authorisation and an agreed scope of work.',
  },
  {
    number: '03',
    title: 'Security assessment and evidence collection',
    description:
      'Work is carried out using the agreed methods, with evidence recorded in a consistent and reviewable form.',
    output: 'Assessment evidence and working notes.',
  },
  {
    number: '04',
    title: 'Finding validation and risk prioritisation',
    description:
      'Potential findings are reviewed to reduce false positives and prioritised by likelihood, impact and business context.',
    output: 'Validated findings with severity and context.',
  },
  {
    number: '05',
    title: 'Reporting and recommendations',
    description:
      'You receive a technical report and a management summary. Findings, evidence, limitations and recommended actions are stated clearly.',
    output: 'Report and prioritised recommendations.',
  },
  {
    number: '06',
    title: 'Remediation tracking where included',
    description:
      'Where the subscription includes tracking, findings are recorded in a register and retested at agreed intervals.',
    output: 'Remediation register and retest results.',
  },
  {
    number: '07',
    title: 'Periodic review and improvement',
    description:
      'We revisit the security posture at agreed intervals, update guidance and adjust priorities as the environment changes.',
    output: 'Review notes and updated priorities.',
  },
] as const

export const engagementPrinciples = [
  'Written authorisation before any technical testing begins.',
  'A defined scope, including systems, timing, access and exclusions.',
  'Confidential handling of client information and findings.',
  'Accurate reporting that states what was tested and what was not.',
  'Professional conduct on client systems and during client meetings.',
  'A clear separation between assessment work and remediation implementation.',
] as const

export const commitments = [
  'Agreeing the scope and rules of engagement in writing before technical work.',
  'Telling you what was tested and what was not.',
  'Reporting findings with evidence and a clear severity rationale.',
  'Handling your information confidentially and limiting access.',
  'Explaining limitations and uncertainty in plain language.',
] as const

export const noGuarantees = [
  'That every vulnerability or weakness will be identified.',
  'That a security incident will not occur.',
  'That a system is compliant or certified without a formal audit.',
  'That remediation will be completed by RADEVSEC unless separately agreed.',
  'Continuous coverage where the engagement does not include it.',
] as const

export const insightCategories = [
  {
    name: 'Cybersecurity Awareness',
    description:
      'Practical guidance for employees and managers on recognising common threats and building safer habits.',
  },
  {
    name: 'Vulnerability Management',
    description:
      'How to prioritise, track and verify remediation without drowning in scanner output.',
  },
  {
    name: 'Business Security',
    description:
      'Security decisions framed around operations, suppliers, continuity and organisational risk.',
  },
  {
    name: 'Cloud Security',
    description:
      'Configuration, identity and shared-responsibility issues in cloud environments.',
  },
  {
    name: 'Threat Intelligence',
    description:
      'What recent vulnerabilities and attack techniques mean for organisations in practice.',
  },
  {
    name: 'Risk and Compliance',
    description:
      'Control frameworks, gap assessments and the difference between readiness and certification.',
  },
] as const

export const editorialStandards = [
  'Each published article will carry a category and a publication date.',
  'Guidance will distinguish general good practice from requirements that depend on a specific framework or legal context.',
  'External references will be cited where they are used.',
  'We will not publish fabricated case studies, client names or performance statistics.',
] as const
