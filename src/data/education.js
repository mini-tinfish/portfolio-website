/*
 * Education, coursework and skills (résumé, November 2026, with Ericka's
 * corrections). Course completion statuses are not published until Ericka
 * confirms them; they are tracked in drafts/.
 */
export const education = [
  {
    id: 'bs-it',
    degree: 'B.S. Information Technology',
    minor: 'Business Administration',
    institution: 'Augusta University',
    status: 'in-progress',
    gpa: '3.31',
    expected: 'May 2027',
    honours: [
      { term: 'Fall 2023', title: 'Dean’s List' },
      { term: 'Summer 2025', title: 'Dean’s List' },
      { term: 'Fall 2025', title: 'President’s List' },
      { term: 'Spring 2026', title: 'President’s List' },
    ],
  },
  {
    id: 'ms-ism',
    degree: 'MS in Information Security Management',
    institution: 'Augusta University',
    status: 'intended', // a future plan after the bachelor's degree: not admission or enrolment
  },
];

/* Order in which coursework areas are listed */
export const courseAreas = ['Security', 'Systems', 'Development', 'Web', 'Data', 'Business', 'Policy'];

/* Coursework at Augusta University (from the previous site) */
export const coursework = [
  { code: 'CYBR 2600', title: 'Networking & Cyber Security', area: 'Security' },
  { code: 'CSCI 4950', title: 'Security+ Bootcamp', area: 'Security' },
  { code: 'AIST 2120', title: 'Scripting & Automation', area: 'Development' },
  { code: 'CSCI 1301 / 1302', title: 'Principles of Computer Programming I & II', area: 'Development' },
  { code: 'CSCI 3600', title: 'Internet Programming', area: 'Web' },
  { code: 'AIST 2220', title: 'Intro to Web Development', area: 'Web' },
  { code: 'MINF 2650', title: 'Principles of Data Management & Analysis', area: 'Data' },
  { code: 'AIST 3610', title: 'System Analysis and Design', area: 'Systems' },
  { code: 'MINF 3625', title: 'IT Project Management', area: 'Business' },
  { code: 'CSCI 2700', title: 'Ethics in Computer Science', area: 'Policy' },
  { code: 'MINF 3650', title: 'Information Systems', area: 'Systems' },
  { code: 'QUAN 3600', title: 'Fundamentals of Analytics for Business', area: 'Data' },
];

/*
 * Technical skills, grouped as Ericka specified (résumé, November 2026).
 * `practice` lists areas evidenced by competition experience. Earlier
 * entries whose current inclusion is uncertain (Rust, Wireshark, Nmap, Git,
 * Splunk, Kali Linux) are held for review in drafts/, not published.
 */
export const skills = {
  interests: ['Governance, Risk & Compliance', 'Network Security', 'Threat Analysis', 'Security Operations', 'Automation', 'Web Development', 'CTF Challenges'],
  groups: [
    { id: 'programming', label: 'Programming and scripting', items: ['Python', 'C#', 'JavaScript', 'HTML/CSS', 'VBA', 'Bash', 'PowerShell'] },
    { id: 'grc', label: 'Governance, risk and compliance platforms', items: ['ServiceNow', 'KnowBe4'] },
    { id: 'development', label: 'Development and databases', items: ['Flask', 'SQLAlchemy', 'SQLite', 'Visual Studio Code'] },
    { id: 'systems', label: 'Operating systems', items: ['Windows', 'Ubuntu/Linux'] },
    { id: 'reporting', label: 'Reporting and productivity', items: ['Microsoft Excel', 'Microsoft PowerPoint', 'Google Sheets'] },
  ],
  practice: {
    label: 'From competition experience',
    items: ['Linux system administration', 'SSH', 'SMB', 'Network service analysis', 'Log review'],
  },
};
