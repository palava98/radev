export type ServiceIcon =
  | 'scan'
  | 'network'
  | 'training'
  | 'cloud'
  | 'incident'
  | 'intelligence'
  | 'compliance'
  | 'custom'

export type Service = {
  id: string
  number: string
  title: string
  shortTitle: string
  icon: ServiceIcon
  summary: string
  whatItIs: string
  whyItMatters: string
  deliverables: string[]
  outcomes: string[]
  scopeNote: string
}

export const services: Service[] = [
  {
    id: 'vulnerability-assessment-penetration-testing',
    number: '01',
    title: 'Vulnerability Assessment and Penetration Testing',
    shortTitle: 'Vulnerability assessment & penetration testing',
    icon: 'scan',
    summary:
      'Structured testing of authorised systems, with findings validated, rated and explained.',
    whatItIs:
      'Vulnerability assessment and penetration testing both examine authorised systems for weaknesses, but they answer different questions. A vulnerability assessment identifies and validates known weaknesses across an agreed estate. Penetration testing goes further by attempting to exploit specific weaknesses, in a controlled way, to show what an attacker could achieve.',
    whyItMatters:
      'Unpatched software, weak authentication, exposed services and configuration errors rarely announce themselves. Regular assessment gives management and technical teams an evidence-based view of exposure before it is used against the organisation.',
    deliverables: [
      'Scope definition and written authorisation before any testing begins.',
      'Internal and external vulnerability assessments, subject to network access and technical accessibility.',
      'Automated scanning followed by limited manual validation of significant findings.',
      'Findings rated by severity, with evidence and prioritised remediation guidance.',
      'A technical report for IT teams and a management summary for decision-makers.',
      'Retesting of previously reported findings where included in the engagement.',
    ],
    outcomes: [
      'A documented view of vulnerabilities across the agreed scope.',
      'Remediation priorities linked to business and technical impact.',
      'A repeatable baseline for tracking improvement over time.',
    ],
    scopeNote:
      'Vulnerability assessments are included in the Basic, Standard, Pro and Enterprise subscriptions. Full penetration testing is not included in any subscription and is scoped and quoted separately. No assessment can guarantee that every weakness will be found.',
  },
  {
    id: 'endpoint-network-security-monitoring',
    number: '02',
    title: 'Endpoint and Network Security Monitoring',
    shortTitle: 'Endpoint & network security monitoring',
    icon: 'network',
    summary:
      'Better visibility into endpoint and network activity, and practical review routines.',
    whatItIs:
      'Endpoint and network security monitoring is the practice of collecting and reviewing security-relevant information from devices, servers and network infrastructure so that suspicious activity can be identified and investigated. It depends on sensible logging, alerting and review routines, not simply on installing another tool.',
    whyItMatters:
      'Many organisations have logs but no routine for reviewing them. Without visibility across endpoints and network traffic, unusual access, malware activity or exposed services can go unnoticed until they affect operations.',
    deliverables: [
      'Review of current logging, endpoint telemetry and network visibility.',
      'Identification of gaps in coverage, retention and alert routing.',
      'Practical recommendations for log sources, detection priorities and review routines.',
      'Guidance on escalation and evidence preservation for suspected incidents.',
      'A findings report with a prioritised improvement plan.',
    ],
    outcomes: [
      'A clearer understanding of what is and is not visible.',
      'Defined review and escalation routines that fit the organisation.',
      'A practical roadmap for improving detection coverage.',
    ],
    scopeNote:
      'RADEVSEC does not provide guaranteed 24/7 monitoring or a security operations centre as part of this service or any subscription. Monitoring support is delivered within an agreed scope; continuous monitoring would require a separately designed and resourced service.',
  },
  {
    id: 'employee-security-awareness-training',
    number: '03',
    title: 'Employee Security Awareness Training',
    shortTitle: 'Employee security awareness training',
    icon: 'training',
    summary:
      'Live, practical sessions that help employees recognise and report common threats.',
    whatItIs:
      'Live, instructor-led sessions that help employees recognise common cybersecurity threats and respond appropriately. The programme covers phishing and social engineering, password and account security, safe email, internet and device practices, and how to report a suspected incident.',
    whyItMatters:
      'Attackers often begin with a convincing message rather than a technical exploit. Staff who understand common tactics and know how to report concerns give an organisation an important layer of defence.',
    deliverables: [
      'Four live instructor-led sessions per year, one per quarter, for up to 25 employees under the Starter subscription.',
      'Content adapted to the organisation’s operating context and common risks.',
      'Practical examples, discussion and clear reporting guidance.',
      'Training materials and attendance records.',
      'An annual training summary.',
    ],
    outcomes: [
      'A shared baseline of cybersecurity awareness across participants.',
      'Clearer reporting habits for suspicious messages and incidents.',
      'A record of attendance and topics covered for internal use.',
    ],
    scopeNote:
      'Training is included in all five subscriptions. It is awareness training, not a technical qualification, and cannot guarantee that staff will never make a mistake or that incidents will not occur.',
  },
  {
    id: 'cloud-security-migration',
    number: '04',
    title: 'Cloud Security and Migration Services',
    shortTitle: 'Cloud security & migration',
    icon: 'cloud',
    summary:
      'Security review of cloud configurations and requirements for safer migration.',
    whatItIs:
      'Cloud security and migration services help organisations review how cloud services are configured, who can access them and how data is protected. For migrations, we help identify security requirements before systems move, rather than correcting avoidable exposure afterwards.',
    whyItMatters:
      'Cloud platforms are powerful and easy to misconfigure. Weak identity controls, public storage, excessive permissions and unclear responsibility boundaries can create exposure that traditional perimeter controls do not address.',
    deliverables: [
      'Review of identity and access management, storage, network exposure, logging and backup settings.',
      'Assessment of security requirements for planned or in-progress migrations.',
      'Findings with evidence, business impact and practical remediation steps.',
      'Guidance on shared-responsibility boundaries and configuration standards.',
      'A report suitable for technical teams and management.',
    ],
    outcomes: [
      'Reduced risk from common cloud misconfigurations.',
      'Clearer security requirements for migration projects.',
      'A prioritised set of configuration improvements.',
    ],
    scopeNote:
      'Assessments are performed on cloud environments to which RADEVSEC has been granted authorised access. The service does not include formal certification of the environment or a guarantee of compliance with any framework.',
  },
  {
    id: 'digital-forensics-incident-response',
    number: '05',
    title: 'Digital Forensics and Incident Response',
    shortTitle: 'Digital forensics & incident response',
    icon: 'incident',
    summary: 'Triage, investigation and evidence review within an agreed scope.',
    whatItIs:
      'Digital forensics and incident response support organisations before, during and after a security incident. Work may include triage, investigation, evidence review, impact assessment and remediation recommendations, within an agreed engagement scope.',
    whyItMatters:
      'An incident creates pressure to act quickly. Without a structured approach, important evidence can be lost and the root cause may remain unclear, increasing the risk of recurrence.',
    deliverables: [
      'Initial triage and scoping discussion.',
      'Investigation of the agreed systems and time period.',
      'Guidance on evidence preservation and chain-of-custody considerations.',
      'A factual account of findings, affected systems and likely impact.',
      'Remediation recommendations and containment guidance within scope.',
      'A written investigation report where applicable.',
    ],
    outcomes: [
      'A clearer understanding of what happened and what was affected.',
      'Documented findings to support internal decisions and remediation.',
      'Practical next steps for reducing recurrence risk.',
    ],
    scopeNote:
      'Pro includes one incident investigation per year of up to eight hours for that incident. Enterprise includes 24 investigation hours shared across all incidents in the subscription year. Neither package provides guaranteed emergency response, 24/7 coverage, extensive forensic acquisition or full system recovery. Work beyond the allowance is quoted separately.',
  },
  {
    id: 'threat-intelligence',
    number: '06',
    title: 'Threat Intelligence',
    shortTitle: 'Threat intelligence',
    icon: 'intelligence',
    summary: 'Relevant threat information translated into practical priorities.',
    whatItIs:
      'Threat intelligence translates relevant cybersecurity information — emerging attack techniques, vulnerability advisories and observed threats — into practical guidance for the organisation. The aim is to help teams focus attention where it matters, not to add to the volume of alerts.',
    whyItMatters:
      'Security teams receive more information than they can act on. Relevant, concise intelligence helps organisations prioritise patching, awareness and controls around threats that are likely to affect their environment.',
    deliverables: [
      'Four general cybersecurity threat intelligence briefs per year under the Pro and Enterprise subscriptions.',
      'Summaries of relevant vulnerabilities and emerging attack techniques.',
      'Practical recommendations for technical and management audiences.',
      'Context on relevance to the client’s environment where information is available.',
    ],
    outcomes: [
      'A regular, readable view of relevant threats.',
      'Better prioritisation of patching and security awareness.',
      'Documented recommendations for management discussion.',
    ],
    scopeNote:
      'Briefs are general cybersecurity intelligence products. RADEVSEC does not claim access to a proprietary global threat feed, guaranteed early warning or 24/7 monitoring. Intelligence cannot prevent every attack.',
  },
  {
    id: 'compliance-risk-assessments',
    number: '07',
    title: 'Compliance and Risk Assessments',
    shortTitle: 'Compliance & risk assessments',
    icon: 'compliance',
    summary:
      'Control and risk assessments against recognised frameworks, with clear gap reporting.',
    whatItIs:
      'Compliance and risk assessments examine security controls against recognised frameworks and the organisation’s own risk context. The output distinguishes controls that are implemented, partially implemented and missing, with prioritised corrective actions.',
    whyItMatters:
      'Organisations are often asked to demonstrate security maturity to clients, auditors, insurers or regulators. A structured gap assessment provides an honest baseline before committing budget or making public claims.',
    deliverables: [
      'Scoping against the agreed framework and business context.',
      'Review of policies, technical controls and supporting evidence.',
      'A gap assessment covering implemented, partial and missing controls.',
      'Evidence-based findings and prioritised corrective actions.',
      'A management report and improvement roadmap where included.',
    ],
    outcomes: [
      'A documented picture of control coverage and gaps.',
      'Prioritised actions linked to risk rather than checklist volume.',
      'A basis for internal planning and future audit preparation.',
    ],
    scopeNote:
      'The Enterprise subscription includes one annual gap assessment covering ISO/IEC 27001, the NIST Cybersecurity Framework 2.0 and the CIS Critical Security Controls. This is a gap assessment, not formal certification, audit attestation or a legal opinion. Certification requires an accredited certification body.',
  },
  {
    id: 'custom-security-solutions',
    number: '08',
    title: 'Custom Security Solutions',
    shortTitle: 'Custom security solutions',
    icon: 'custom',
    summary: 'Tailored tools, workflows and security solutions built to requirement.',
    whatItIs:
      'Custom security solutions are tailored tools, workflows and technical arrangements built around a specific requirement. Examples may include internal security workflows, assessment scripts, reporting templates or integrations between existing systems.',
    whyItMatters:
      'Standard products do not always fit the way an organisation works. A focused custom solution can close a specific gap without imposing an unnecessary platform or process.',
    deliverables: [
      'Requirements discovery and written scope.',
      'Design and implementation of the agreed solution.',
      'Testing and documentation appropriate to the deliverable.',
      'Handover guidance for the client’s team.',
      'Support terms agreed in writing where required.',
    ],
    outcomes: [
      'A solution aligned with the organisation’s actual workflow.',
      'Documentation that supports internal ownership.',
      'A clear basis for maintenance and future changes.',
    ],
    scopeNote:
      'Custom work is scoped and quoted separately. Delivery depends on access, requirements and dependencies agreed before work begins. RADEVSEC does not claim that a custom tool will eliminate all related risk.',
  },
]
