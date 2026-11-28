/*
 * Projects. `featured` projects appear on the homepage as catalogue plates.
 * Descriptions marked `review` come from the previous site. Anything null is
 * shown as a visible draft note until Ericka supplies it.
 */
export const projects = [
  {
    id: 'grc-dashboard',
    title: 'GRC Reporting Automation Dashboard',
    featured: true,
    kind: 'Governance, Risk & Compliance', // inferred from the role; confirm
    materials: ['Excel', 'VBA', 'PowerPoint'],
    summary: null,
    links: [],
    image: null, // sanitised screenshot only: no internal GRC data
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
    kind: 'Hackathon project', // inferred from the VandyHacks award; confirm
    materials: [],
    summary: null,
    links: [],
    image: null,
    distinction: 'vandyhacks',
  },

  // ---- Archive ---------------------------------------------------------------
  { id: 'outfit-darling', title: 'Outfit Darling', summary: null, materials: [], links: [] },
  { id: 'car-rental-db', title: 'Car Rental Database System', summary: null, materials: [], links: [] },
  {
    id: 'file-sorting',
    title: 'Python File Sorting Automation',
    year: 2025,
    kind: 'Automation · Python',
    summary: 'Python script that automatically organizes files into folders by type. Includes user confirmation prompts and built-in error handling to prevent accidental data loss.',
    materials: ['Python', 'OS Module', 'Automation'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/file-sorting' }],
    review: 'Kept from the previous site.',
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
    review: 'Kept from the previous site.',
  },
  {
    id: 'procmon',
    title: 'Windows Process Monitor',
    year: 2026,
    kind: 'Security · Automation',
    summary: 'Watches running processes and fires desktop alerts for suspicious activity — high CPU hogs, memory gluttons, or unknown processes not on your whitelist.',
    materials: ['Python', 'psutil', 'Windows'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/procmon' }],
    review: 'Kept from the previous site.',
  },
  {
    id: 'frogfocus',
    title: 'Pomodoro Focus Timer',
    year: 2026,
    kind: 'Desktop App',
    summary: 'Cozy productivity app with an animated sailor frog mascot. The frog reacts to your session state — focused during work, sipping tea on breaks, cheering on completion.',
    materials: ['C#', '.NET 6', 'WinForms'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/frogfocus' }],
    review: 'Kept from the previous site.',
  },
  {
    id: 'monstercafe',
    title: 'Cursed Cup Cafe',
    year: 2026,
    kind: 'Terminal Game · Python',
    summary: 'A cozy monster cafe terminal game. Serve spooky customers, earn gold, unlock menu items, and survive running a cafe for the undead. Zero external dependencies.',
    materials: ['Python', 'CLI', 'Game'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/monstercafe' }],
    review: 'Kept from the previous site.',
  },
  {
    id: 'dungeonrs',
    title: 'Dungeon Crawler Roguelike',
    year: 2026,
    kind: 'Terminal Game · Rust',
    summary: 'Classic fantasy roguelike in your terminal. Procedurally generated dungeons, FOV lighting, turn-based combat, 6 enemy types scaling per floor. First Rust project.',
    materials: ['Rust', 'crossterm', 'Game'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/dungeonrs' }],
    review: 'Kept from the previous site.',
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
