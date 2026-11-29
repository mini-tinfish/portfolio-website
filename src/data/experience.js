/*
 * Experience, leadership and involvement.
 * Source of truth: Ericka's résumé (last edited 10 November 2026) and her
 * written corrections (November 2026). Publishable content only; the
 * provisional 2027 internship and open questions live in drafts/.
 */

/* Experience page introduction (new wording, for review) */
export const chronicleIntro =
  'A record of my work in governance, risk, and compliance at Augusta University, a technical and creative internship, leadership in student organizations, and cybersecurity competitions.';

/* Technical and cybersecurity positions */
export const positions = [
  {
    id: 'grc',
    title: 'GRC Cyber Defense Student Assistant',
    rank: 'Student Lead',
    organisation: 'Augusta University',
    location: 'Augusta, Georgia',
    kind: 'Student employment',
    start: { label: 'January 2026', iso: '2026-01' },
    end: null, // present
    featured: true,
    summary:
      'Supporting cybersecurity awareness, security policy, risk management, and compliance activities, and developing GRC reporting automation using Excel, VBA, and PowerPoint.',
    // The résumé's duties, word for word, grouped by function for scanning.
    overview:
      'Support Governance, Risk, and Compliance operations across risk management, security reviews, cybersecurity awareness and training, audits, compliance, and information security policy.',
    dutyGroups: [
      {
        title: 'Security risk management',
        duties: [
          'Conducted 80+ Security Risk Reviews of software, hardware, and services to identify security, compliance, and enterprise risk concerns prior to implementation.',
          'Drafted and reviewed 20+ Standard Device Configuration Exception to Policy memos, alongside Multi-Factor Authentication and Data Storage exceptions.',
        ],
      },
      {
        title: 'Policy and compliance',
        duties: ['Assist with information security policy reviews and compliance activities involving requirements such as HIPAA, FERPA, GLBA, and PCI DSS.'],
      },
      {
        title: 'Security awareness',
        duties: ['Support KnowBe4 phishing campaigns and cybersecurity awareness initiatives, including organization-wide and role-based security training.'],
      },
      {
        title: 'Risk register documentation and reporting',
        duties: ['Maintain and update the ServiceNow risk register, documenting identified risks, affected assets, remediation status, supporting evidence, and stakeholder follow-up.'],
      },
      {
        title: 'Operational exposure and outreach',
        duties: ['Delivered 15+ Security Operations Center tours, explaining cybersecurity risk management, compliance, security reviews, policies, and awareness initiatives.'],
      },
    ],
    tallies: [
      { figure: 80, label: 'Security Risk Reviews conducted' },
      { figure: 20, label: 'Standard Device Configuration Exception to Policy memos drafted and reviewed' },
      { figure: 15, label: 'Security Operations Center tours delivered' },
    ],
    // Supporting notes with photographs (albums.js; cleared in approved-assets.json)
    supplements: [
      {
        id: 'outreach',
        title: 'Awareness outreach',
        text: ['Part of the cybersecurity awareness initiatives across Augusta University: sharing and putting up awareness posters around campus.'],
        photos: ['grcsoc1', 'grcsoc2'],
      },
      {
        id: 'operations',
        title: 'Learning the Operational Impact Behind SRRs',
        text: [
          'Hands-on exposure to simulation technologies and enterprise systems at the Dental College of Georgia (DCG) helped deepen my understanding of the operational environments impacted by cybersecurity governance, software risk reviews, and policy exception workflows.',
          'Understanding the operational context behind security risk reviews helps connect cybersecurity governance decisions with the environments, technologies, and users affected by them.',
        ],
        photos: ['grcsoc3'],
      },
    ],
  },
  {
    id: 'creative-recovery-la',
    title: 'Web & Graphic Design Intern',
    organisation: 'Creative Recovery LA',
    location: 'West Hollywood, California (remote)',
    kind: 'Internship',
    start: { label: 'October 2025', iso: '2025-10' },
    end: { label: 'December 2025', iso: '2025-12' },
    summary: 'A technical and creative internship supporting the clinic’s marketing and digital presence.',
    duties: [
      'Edited promotional videos supporting marketing campaigns and brand visibility.',
      'Contributed to the redesign of business cards and informational pamphlets to align with updated branding.',
      'Developed website wireframes proposing a refreshed website layout and visual identity for presentation to the clinic’s CEO.',
    ],
  },
];

/* Additional employment (condensed) */
export const additionalEmployment = [
  {
    id: 'seoul-korean-kitchen',
    title: 'Food Server',
    organisation: 'Seoul Korean Kitchen',
    location: 'Evans, Georgia',
    start: { label: 'June 2022', iso: '2022-06' },
    end: null,
    summary:
      'Developed customer service, communication, prioritization, teamwork, and problem-solving skills in a fast-paced environment. Use POS and order-entry systems while maintaining accurate transactions and supporting reliable restaurant operations.',
  },
  {
    id: 'masters-fleece',
    title: 'Fleece Sales Attendant',
    organisation: 'Masters Tournament Foundation Inc.',
    location: 'Augusta, Georgia',
    start: { label: 'April 2026', iso: '2026-04' },
    end: { label: 'April 2026', iso: '2026-04' },
    summary:
      'Supported inventory management, merchandise restocking, inventory tracking, customer assistance, and retail operations during a high-demand event.',
  },
  {
    id: 'masters-cashier',
    title: 'Assistant Cashier',
    organisation: 'Masters Tournament Foundation Inc.',
    location: 'Augusta, Georgia',
    start: { label: 'April 2022', iso: '2022-04' },
    end: { label: 'April 2022', iso: '2022-04' },
    summary:
      'Processed high-volume transactions, assisted customers with purchase-related issues, and collaborated with staff to maintain efficient retail operations.',
  },
];

/*
 * Leadership and operational roles. `start: null` means dates are not yet
 * confirmed and are simply not shown.
 */
export const leadership = [
  {
    id: 'girls-who-code',
    title: 'Vice President',
    organisation: 'Girls Who Code',
    detail: 'Augusta University Chapter',
    start: { label: 'May 2025', iso: '2025-05' },
    end: null,
    featured: true,
    photo: 'gwc-clubfest',   // recruiting at Club Fest with the exec board
    summary:
      'Help lead initiatives supporting women pursuing careers in technology. Organize chapter meetings, technical workshops, and outreach events while promoting technical skill development, professional growth, and industry readiness.',
  },
  {
    id: 'zta-logistics',
    title: 'Logistics Team Member',
    organisation: 'Zeta Tau Alpha',
    detail: 'Eta Mu Chapter',
    start: { label: 'August 2026', iso: '2026-08' },
    end: { label: 'September 2026', iso: '2026-09' },
    summary:
      'Managed a centralized Google Sheets workbook during sorority recruitment, developing spreadsheet formulas to streamline the matching of active chapter members with prospective new members across recruitment rounds. Supported recruitment logistics through accurate data organization, formula-based matching, and time-sensitive updates in a fast-paced environment.',
    strengths: ['Spreadsheet formula development', 'Data organization', 'Process optimization', 'Operational coordination', 'Time-sensitive problem-solving'],
    photo: 'zta6',   // the logistics team during philanthropy round
  },
  {
    id: 'jaghacks',
    title: 'Executive of Marketing',
    organisation: 'AU JagHacks',
    detail: null,
    start: null, // dates to be confirmed
    end: null,
    summary: 'Support hackathon planning, marketing, event branding, and promotional outreach.',
  },
];

/* General memberships (kept concise) */
export const memberships = [
  { id: 'zta', name: 'Zeta Tau Alpha', detail: 'Eta Mu Chapter', role: 'Member', photo: 'zta1',
    // A collective chapter result, not an individual total or an award.
    philanthropy: { event: 'Hoops for Hope', figure: '$10,697', text: 'raised by our chapter for the Zeta Tau Alpha Foundation, supporting breast cancer education and awareness.' }, start: { label: 'September 2025', iso: '2025-09' },
    summary: 'Participate in chapter activities, philanthropic initiatives, and community service while developing leadership, teamwork, and professional skills.' },
  { id: 'acm', name: 'Association for Computing Machinery', detail: 'Augusta University Chapter', role: 'Member', start: { label: 'October 2025', iso: '2025-10' },
    summary: 'Participate in technical workshops, speaker events, professional networking, and collaborative learning opportunities within the computing community.' },
  { id: 'wicys', name: 'Women in Cybersecurity (WiCyS)', detail: null, role: 'Member', start: { label: 'August 2024', iso: '2024-08' },
    summary: 'Participate in professional development, networking opportunities, and initiatives supporting the advancement of women in cybersecurity.' },
  { id: 'wind-ensemble', name: 'Wind Ensemble', detail: 'Augusta University', role: 'First Principal Chair', start: null, summary: null },
];
