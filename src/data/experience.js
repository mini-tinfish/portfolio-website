/*
 * Experience. Approved facts (November 2026) take precedence. Where the
 * previous site said something different, the old wording is kept under
 * `legacy` for Ericka to review rather than being lost.
 */
export const positions = [
  {
    id: 'grc',
    title: 'GRC Cyber Defense Student Assistant',
    rank: 'Student Lead',
    organisation: 'Augusta University',
    start: { label: 'January 2026', iso: '2026-01' },
    end: null, // present
    featured: true,
    summary:
      'Supporting cybersecurity awareness, security policy, risk management, and compliance activities, and developing GRC reporting automation using Excel, VBA, and PowerPoint.',
    tallies: [
      { figure: 80, label: 'Security Risk Reviews conducted' },
      { figure: 20, label: 'Standard Device Configuration Exception to Policy memos drafted and reviewed' },
      { figure: 15, label: 'Security Operations Center tours delivered' },
    ],
    legacy: {
      title: 'GRC Analyst Intern',
      organisation: 'Augusta University Information Technology',
      dates: 'Jan 2026 – Present',
      description:
        'Working as part of the Governance, Risk, and Compliance team supporting the university’s cybersecurity and risk management efforts. Conduct security risk reviews evaluating device, system, and process compliance with institutional policies. Assist in deploying phishing simulations and awareness campaigns, and collaborate with IT and departmental stakeholders to document risks and recommend mitigations.',
    },
  },
  {
    id: 'masters-fleece',
    title: 'Fleece Sales Attendant',
    organisation: 'Masters Tournament Foundation Inc., Augusta GA',
    start: { label: 'April 2026', iso: '2026-04' },
    end: { label: 'April 2026', iso: '2026-04' },
    summary: 'Returning to the Masters Tournament — this time working fleece sales during one of the most prestigious golf events in the world.',
    review: 'Kept from the previous site.',
  },
  {
    id: 'creative-recovery-la',
    title: 'Web & Graphic Design Intern',
    organisation: 'Creative Recovery LA',
    start: { label: 'October 2025', iso: '2025-10' },
    end: { label: 'December 2025', iso: '2025-12' },
    summary: null,
    legacy: {
      title: 'Front-End Web Development Intern',
      dates: 'Oct 2025 – Present',
      description:
        'Contributed to the organization’s digital presence by designing and editing visuals for websites, social media, and marketing materials. Collaborated with senior staff on creative concepts and managed design assets.',
    },
  },
  {
    id: 'seoul-korean-kitchen',
    title: 'Food Server',
    organisation: 'Seoul Korean Kitchen, Evans GA',
    start: { label: 'June 2022', iso: '2022-06' },
    end: null,
    summary: 'Providing prompt, friendly service in a fast-paced environment while collaborating closely with kitchen staff to ensure timely and accurate orders.',
    review: 'Kept from the previous site; confirm the role is current.',
  },
  {
    id: 'masters-cashier',
    title: 'Assistant Cashier',
    organisation: 'Masters Tournament Foundation Inc., Augusta GA',
    start: { label: 'April 2022', iso: '2022-04' },
    end: { label: 'April 2022', iso: '2022-04' },
    summary: 'Supported front-end operations in a high-volume retail environment during the Masters Tournament. Bagged purchases accurately and delivered customer service under pressure.',
    review: 'Kept from the previous site.',
  },
];

export const leadership = [
  {
    id: 'girls-who-code',
    title: 'Vice President',
    organisation: 'Girls Who Code',
    detail: 'Augusta University',
    start: { label: 'May 2025', iso: '2025-05' },
    summary:
      'Leading technical workshops, coordinating collaborative TryHackMe sessions, and creating opportunities for women in tech. Partnered with the exec board to plan meetings and oversee project execution.',
    review: 'Description and start date kept from the previous site.',
  },
  {
    id: 'jaghacks',
    title: 'Executive of Marketing',
    organisation: 'AU JagHacks',
    summary: null,
  },
];

export const memberships = [
  { name: 'Women in CyberSecurity (WiCyS)' },
  { name: 'ACM Cybersecurity Branch' },
  {
    name: 'Zeta Tau Alpha',
    since: 'September 2025',
    summary: 'Engaged in philanthropic, academic, and social initiatives promoting leadership and service. Supporting chapter events benefiting breast cancer education and awareness.',
  },
];
