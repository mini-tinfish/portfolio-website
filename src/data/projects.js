/*
 * Projects. `featured` projects appear on the homepage as mounted plates.
 * Sources: Ericka's résumé (November 2026) and her corrections; other
 * entries from the previous site. Anything null is shown as a visible draft
 * note until supplied. Dates are omitted until confirmed (see drafts/).
 */
export const projects = [
  {
    id: 'grc-dashboard',
    title: 'GRC Reporting Automation Dashboard',
    featured: true,
    kind: 'Professional project',
    dates: { label: 'January – July 2026' },
    materials: ['Microsoft Excel', 'VBA', 'Microsoft PowerPoint'],
    summary:
      'An Excel-to-PowerPoint reporting pipeline for weekly GRC meetings, using spreadsheet formulas and VBA automation to transform ticket data into structured reporting materials.',
    contributions: [
      'Developed advanced Excel spill formulas using LET and FILTER to extract and transform ticket data across multiple worksheets.',
      'Created VBA macros to populate and paginate multi-slide PowerPoint tables, including overflow handling.',
      'Implemented rule-based highlighting and font styling based on workflow status.',
      'Developed closed-ticket filtering and data-cleansing logic.',
    ],
    links: [],
    image: null, // fictional or approved data only: never workplace records
  },
  {
    id: 'studysync-ai',
    title: 'StudySync AI',
    featured: true,
    kind: null,
    materials: [],
    summary: null,
    links: [],
    image: null,
  },
  {
    id: 'uvie',
    title: 'Uvie',
    featured: true,
    kind: 'Full-stack web application',
    dates: null, // proposed March – April 2026, awaiting confirmation
    materials: ['Python', 'JavaScript', 'HTML/CSS', 'Flask', 'SQLAlchemy', 'SQLite', 'Gemini API', 'Progressive Web App'],
    summary:
      'A full-stack web application that translates real-time UV index data into personalized sun protection recommendations. It began at VandyHacks XII, where it won Best Design in the Health Tech Track, and the team continued refining it after the hackathon.',
    contributions: [
      'Full-stack development, frontend design and API integration.',
      'Flask backend services and relational data management.',
      'AI-driven UV protection recommendations.',
      'Data-driven modelling using the Fitzpatrick scale.',
    ],
    links: [],
    image: null,
    distinction: 'vandyhacks',
  },

  // ---- Archive ---------------------------------------------------------------
  { id: 'outfit-darling', title: 'Outfit Darling', summary: null, materials: [], links: [] },
  { id: 'car-rental-db', title: 'Car Rental Database System', summary: null, materials: [], links: [] },
  {
    id: 'file-sorting',
    title: 'File Sorting Automation Script',
    dates: { label: 'January – April 2025' },
    kind: 'Automation',
    summary: 'A Python script that automatically organizes files into folders according to file type, with user confirmation prompts and error handling to prevent accidental data loss.',
    materials: ['Python', 'OS module', 'File I/O'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/file-sorting' }],
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    kind: 'Web',
    summary: null,
    materials: ['React', 'Vite', 'CSS'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/portfolio-website' }],
  },
  {
    id: 'vulnscan',
    title: 'Web Vulnerability Scanner',
    year: 2026,
    kind: 'Security · CLI',
    summary: 'Modular Python scanner for common web vulnerabilities — open redirects, reflected XSS, SSRF, JWT misconfigurations, sensitive file exposure, and missing security headers.',
    materials: ['Python', 'CLI', 'Security'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/vulnscan' }],
  },
  {
    id: 'procmon',
    title: 'Windows Process Monitor',
    year: 2026,
    kind: 'Security · Automation',
    summary: 'Watches running processes and fires desktop alerts for suspicious activity — high CPU hogs, memory gluttons, or unknown processes not on your whitelist.',
    materials: ['Python', 'psutil', 'Windows'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/procmon' }],
  },
  {
    id: 'frogfocus',
    title: 'Pomodoro Focus Timer',
    year: 2026,
    kind: 'Desktop App',
    summary: 'Cozy productivity app with an animated sailor frog mascot. The frog reacts to your session state — focused during work, sipping tea on breaks, cheering on completion.',
    materials: ['C#', '.NET 6', 'WinForms'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/frogfocus' }],
  },
  {
    id: 'monstercafe',
    title: 'Cursed Cup Cafe',
    year: 2026,
    kind: 'Terminal Game · Python',
    summary: 'A cozy monster cafe terminal game. Serve spooky customers, earn gold, unlock menu items, and survive running a cafe for the undead. Zero external dependencies.',
    materials: ['Python', 'CLI', 'Game'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/monstercafe' }],
  },
  {
    id: 'dungeonrs',
    title: 'Dungeon Crawler Roguelike',
    year: 2026,
    kind: 'Terminal Game · Rust',
    summary: 'Classic fantasy roguelike in your terminal. Procedurally generated dungeons, FOV lighting, turn-based combat, 6 enemy types scaling per floor. First Rust project.',
    materials: ['Rust', 'crossterm', 'Game'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/dungeonrs' }],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
