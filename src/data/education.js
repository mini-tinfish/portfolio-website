export const education = [
  {
    id: 'bs-it',
    degree: 'B.S. Information Technology',
    minor: 'Business Administration',
    institution: 'Augusta University',
    status: 'in-progress',
    expected: 'May 2027',
    // From the previous site (awaiting review)
    honours: ['Fall 2025 President’s List (4.0 GPA)', 'Fall 2023 & Summer 2025 Dean’s List'],
    honoursConfirmed: false, // kept from the previous site; awaiting Ericka's confirmation
    review: 'Honours kept from the previous site.',
  },
  {
    id: 'ms-ism',
    degree: 'MS in Information Security Management',
    institution: 'Augusta University',
    status: 'intended', // a future plan, never current enrolment
  },
];

/* Coursework at Augusta University, as listed on the previous site (awaiting review).
   "inProgress" comes from the previous site and may be out of date: statusConfirmed
   stays false until Ericka confirms it, and the page marks it as unconfirmed. */
export const coursework = [
  { code: 'CYBR 2600', title: 'Networking & Cyber Security', area: 'Security', summary: 'Core networking concepts applied to cybersecurity — protocols, vulnerabilities, defense strategies, and hands-on security fundamentals.' },
  { code: 'CSCI 4950', title: 'Security+ Bootcamp', area: 'Security', inProgress: true, statusConfirmed: false, summary: 'Intensive prep course covering CompTIA Security+ exam domains including threats, cryptography, identity management, and risk management.' },
  { code: 'AIST 2120', title: 'Scripting & Automation', area: 'Development', summary: 'Writing scripts to automate system tasks, manage files, and streamline workflows. Focus on practical scripting for real IT environments.' },
  { code: 'CSCI 1301 / 1302', title: 'Principles of Computer Programming I & II', area: 'Development', summary: 'Foundational and intermediate programming — data structures, algorithms, OOP, and problem-solving applied across languages.' },
  { code: 'CSCI 3600', title: 'Internet Programming', area: 'Web', summary: 'Building dynamic web applications — server-side logic, APIs, and full-stack web development concepts.' },
  { code: 'AIST 2220', title: 'Intro to Web Development', area: 'Web', summary: 'Semantic HTML, CSS layouts, responsive design, and JavaScript fundamentals for building accessible, well-structured websites.' },
  { code: 'MINF 2650', title: 'Principles of Data Management & Analysis', area: 'Data', summary: 'Database design, SQL querying, data modeling, and analysis techniques for managing information systems.' },
  { code: 'AIST 3610', title: 'System Analysis and Design', area: 'Systems', inProgress: true, statusConfirmed: false, summary: 'Methodologies for analyzing, designing, and implementing IT systems — requirements gathering, modeling, and documentation.' },
  { code: 'MINF 3625', title: 'IT Project Management', area: 'Business', summary: 'Project lifecycle, Agile and waterfall methodologies, stakeholder communication, and risk management in IT contexts.' },
  { code: 'CSCI 2700', title: 'Ethics in Computer Science', area: 'Policy', summary: 'Ethical frameworks for technology — privacy, intellectual property, professional responsibility, and the social impact of computing.' },
  { code: 'MINF 3650', title: 'Information Systems', area: 'Systems', inProgress: true, statusConfirmed: false, summary: 'Overview of how organizations design, manage, and use information systems to support business and operational goals.' },
  { code: 'QUAN 3600', title: 'Fundamentals of Analytics for Business', area: 'Data', summary: 'Applied analytics using data to support business decision-making — statistical methods, visualization, and interpretation.' },
];

/* Order in which coursework areas are listed */
export const courseAreas = ['Security', 'Systems', 'Development', 'Web', 'Data', 'Business', 'Policy'];

/*
 * Skills and interests. Every tool comes from the previous site's "tech stack",
 * except Excel, VBA and PowerPoint, which come from the approved description of
 * the GRC role (reporting automation). The grouping is editorial only.
 */
export const skills = {
  interests: ['Governance, Risk & Compliance', 'Network Security', 'Threat Analysis', 'Security Operations', 'Automation', 'Web Development', 'CTF Challenges'],
  groups: [
    { id: 'programming', label: 'Programming and the web', items: ['Python', 'C#', 'Rust', 'JavaScript', 'HTML/CSS'] },
    { id: 'scripting', label: 'Scripting and shells', items: ['Bash', 'PowerShell'] },
    { id: 'systems', label: 'Operating systems', items: ['Kali Linux', 'Ubuntu'] },
    { id: 'security', label: 'Security and monitoring', items: ['Wireshark', 'Nmap', 'Splunk'] },
    { id: 'reporting', label: 'Reporting and automation', items: ['Excel', 'VBA', 'PowerPoint'] },
    { id: 'tools', label: 'Development tools', items: ['Git', 'VS Code'] },
  ],
};
