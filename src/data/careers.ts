export const careerRoles = [
  {
    slug: 'business-development-associate',
    title: 'Business Development Associate',
    purpose:
      'Help RadevSec identify potential customers, develop commercial opportunities, and establish business relationships.',
    responsibilities: [
      'Research potential customers and industries.',
      'Identify organisations that may need cybersecurity services.',
      'Build and maintain a prospect database.',
      'Conduct professional outreach.',
      'Arrange meetings and support presentations.',
      'Assist with proposals and follow-ups.',
      'Identify partnership opportunities.',
      'Maintain pipeline and activity reports.',
    ],
    capabilities: [
      'Strong communication and interpersonal skills.',
      'Prospecting and relationship-building.',
      'Negotiation and presentation skills.',
      'Interest in technology and cybersecurity.',
      'Organisation and accountability.',
    ],
  },
  {
    slug: 'cybersecurity-engineer-penetration-tester',
    title: 'Cybersecurity Engineer / Penetration Tester',
    purpose:
      'Deliver authorised security assessments and help customers identify, understand, and address security weaknesses.',
    responsibilities: [
      'Conduct authorised infrastructure and network assessments.',
      'Perform vulnerability assessments and penetration tests.',
      'Assess web applications within agreed scopes.',
      'Validate findings and minimise false positives.',
      'Prepare professional technical reports.',
      'Recommend practical remediation measures.',
      'Support security consulting and incident-related activities.',
    ],
    capabilities: [
      'Networking and TCP/IP.',
      'Linux and Windows environments.',
      'Web application security.',
      'Vulnerability assessment and penetration-testing methodology.',
      'Familiarity with Burp Suite, Nmap, Nessus, OWASP ZAP, Wireshark, and Wazuh.',
      'Strong technical documentation.',
    ],
  },
  {
    slug: 'software-backend-engineer',
    title: 'Software / Backend Engineer',
    purpose:
      "Develop and maintain the software products and technology that support RadevSec's services and long-term product strategy.",
    responsibilities: [
      'Develop backend applications and APIs.',
      'Design and maintain databases.',
      'Implement authentication and access control.',
      'Integrate internal and external services.',
      'Apply secure coding practices.',
      'Test, deploy, and maintain applications.',
      'Document technical architecture and development work.',
    ],
    capabilities: [
      'Python, FastAPI, Django, Java, or comparable backend technologies.',
      'JavaScript or TypeScript.',
      'React familiarity where relevant.',
      'PostgreSQL or MySQL.',
      'Git, Docker, testing, and CI/CD.',
      'API design and secure software development.',
    ],
  },
] as const

export const roleOptions = [...careerRoles.map((role) => role.title), 'General Application'] as const

export const careerValues = [
  {
    title: 'Build from the beginning',
    description: 'Contribute to the foundations of an emerging cybersecurity company.',
  },
  {
    title: 'Meaningful responsibility',
    description: 'Take ownership of work and contribute to real business objectives.',
  },
  {
    title: 'Practical development',
    description: 'Strengthen technical, commercial, and professional capabilities.',
  },
  {
    title: 'Collaborative environment',
    description:
      'Work with people who value accountability, integrity, and continuous learning.',
  },
] as const

export const recruitmentStages = [
  'Application submission',
  'Application review',
  'Competency assessment, where applicable',
  'Interview',
  'Engagement and expectations discussion',
  'Final decision and written agreement',
] as const

export const careerFaqs = [
  {
    question: 'Is RadevSec currently recruiting?',
    answer: 'Yes. Applications are being considered for the listed opportunities.',
  },
  {
    question: 'Are degrees compulsory?',
    answer: 'No. Practical competence and demonstrated ability are important.',
  },
  {
    question: 'Are certifications compulsory?',
    answer: 'No. Relevant certifications are an advantage but are not mandatory.',
  },
  {
    question: 'Is a salary advertised?',
    answer:
      'No. Compensation expectations and engagement arrangements are discussed during the selection process.',
  },
  {
    question: 'Does joining the founding team include equity?',
    answer: 'No.',
  },
  {
    question: 'Can recent graduates apply?',
    answer:
      'Yes, provided they can demonstrate relevant knowledge, practical ability, and commitment.',
  },
  {
    question: 'How will I know if my application is successful?',
    answer:
      'Shortlisted applicants will be contacted using the contact information they provide.',
  },
] as const
