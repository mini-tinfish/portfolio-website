/*
 * Projects: the single source for the homepage preview, the Selected Works
 * page (featured plates and the complete catalogue) and the case studies.
 * Sources: Ericka's résumé (November 2026) and her written corrections;
 * the smaller programs keep the previous site's descriptions.
 *
 * Only confirmed, publishable facts belong here (everything is bundled and
 * pre-rendered). Unconfirmed dates, links, contributions and implementation
 * details are left out and listed in drafts/private-content.js. A field that
 * is missing simply isn't shown.
 *
 *   plate          featured projects, in order (I, II, …), each with a case study
 *   home           shown in the homepage preview
 *   brief          one balanced sentence for the homepage and the catalogue
 *   summary        the fuller overview for the plate and the case study
 *   categories     ids from `categories` below (a project may have several)
 *   context        how and where it was made
 *   features       what the application does
 *   contributions  Ericka's own part, where documented
 *   implementation stages of how it works: [{ stage, tools, detail }]
 *   screenshots    [{ file, alt, caption }] from masters/projects/ (see screenshots.js)
 *   notice         a short privacy note shown with the project
 */

export const categories = [
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'grc', label: 'Governance, Risk & Compliance' },
  { id: 'automation', label: 'Automation' },
  { id: 'web', label: 'Web Development' },
  { id: 'full-stack', label: 'Full-Stack Development' },
  { id: 'ai', label: 'Artificial Intelligence' },
  { id: 'database', label: 'Database Development' },
  { id: 'programming', label: 'Programming & Personal Projects' },
];

export const projects = [
  {
    id: 'grc-dashboard',
    title: 'GRC Reporting Automation Dashboard',
    plate: 1,
    home: true,
    kind: 'Professional reporting automation',
    dates: { label: 'January – July 2026' },
    categories: ['grc', 'automation'],
    materials: ['Microsoft Excel', 'VBA', 'Microsoft PowerPoint'],
    brief:
      'An Excel-to-PowerPoint reporting pipeline for weekly GRC meetings, turning ticket data into formatted, paginated slides with spreadsheet formulas and VBA.',
    summary:
      'An Excel-to-PowerPoint reporting pipeline for weekly Governance, Risk and Compliance meetings, using spreadsheet formulas and VBA automation to transform ticket data into structured reporting materials.',
    context:
      'Developed in my role as GRC Cyber Defense Student Assistant at Augusta University, to prepare the reporting materials for weekly Governance, Risk and Compliance meetings.',
    contributions: [
      'Developed advanced Excel spill formulas using LET and FILTER to extract and transform ticket data across multiple worksheets.',
      'Created VBA macros to populate and paginate multi-slide PowerPoint tables, including overflow handling.',
      'Implemented rule-based highlighting and font styling based on workflow status.',
      'Developed closed-ticket filtering and data-cleansing logic.',
    ],
    implementation: [
      { stage: 'Extract and clean', tools: 'Excel', detail: 'Spill formulas built with LET and FILTER gather ticket data from several worksheets; closed tickets are filtered out and data-cleansing logic prepares the records for reporting.' },
      { stage: 'Populate the slides', tools: 'VBA · PowerPoint', detail: 'Macros fill multi-slide PowerPoint tables from the prepared data, paginating them and handling overflow.' },
      { stage: 'Format by status', tools: 'VBA', detail: 'Rule-based highlighting and font styling reflect each item’s workflow status.' },
    ],
    notice:
      'No workplace data appears here: no ticket records, risk information, employee details or internal documents. Any demonstration will use fictional data.',
    screenshots: [{ file: 'grc-dashboard', alt: null, caption: null }], // fictional data only
    links: [],
  },
  {
    id: 'studysync-ai',
    title: 'StudySync AI',
    plate: 2,
    home: true,
    kind: 'AI-assisted web application',
    dates: { label: 'November 2026' },
    categories: ['ai', 'web', 'full-stack'],
    materials: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express'],
    brief:
      'An AI-assisted study application that turns uploaded materials and notes into study guides, flashcards, practice quizzes and a conversational study assistant.',
    summary:
      'An AI-assisted study application that transforms uploaded study materials into interactive learning resources: study guides, flashcards and practice quizzes, with a conversational study assistant and a rich-text editor for notes.',
    context: 'Developed during the Girls Who Code mini hackathon in November 2026.',
    features: [
      'Upload study materials or paste notes.',
      'AI-generated study guides.',
      'Flashcards.',
      'Practice quizzes.',
      'A conversational study assistant.',
      'Rich-text note editing.',
    ],
    screenshots: [{ file: 'studysync-ai', alt: null, caption: null }],
    links: [],
  },
  {
    id: 'uvie',
    title: 'Uvie',
    plate: 3,
    home: true,
    kind: 'Full-stack web application',
    dates: null, // proposed March – April 2026, awaiting confirmation
    categories: ['full-stack', 'web', 'ai'],
    materials: ['Python', 'Flask', 'JavaScript', 'HTML/CSS', 'SQLAlchemy', 'SQLite', 'Gemini API', 'Progressive Web App'],
    brief:
      'A full-stack UV health companion that turns real-time UV index data into personalized sun protection recommendations, begun at VandyHacks XII and developed since.',
    summary:
      'A full-stack UV health companion that translates real-time UV index data into personalized sun protection recommendations.',
    context:
      'Uvie began at VandyHacks XII, a 24-hour hackathon, where it won Best Design in the Health Tech Track. Our team continued developing the application after the hackathon.',
    contributions: [
      'Full-stack development, frontend design and API integration.',
      'Flask backend services and relational data management.',
      'AI-driven UV protection recommendations.',
      'Data-driven modelling using the Fitzpatrick scale.',
    ],
    distinction: 'vandyhacks',
    screenshots: [{ file: 'uvie', alt: null, caption: null }],
    links: [],
  },
  {
    id: 'outfit-darling',
    title: 'Outfit Darling',
    plate: 4,
    kind: 'Wardrobe-planning web application',
    dates: { label: 'October 2026' },
    categories: ['web', 'full-stack'],
    materials: ['React', 'Vite', 'Express', 'IndexedDB', 'Progressive Web App'],
    brief:
      'A wardrobe and outfit-planning web application with a digital closet, outfit styling, weekly planning and a personal lookbook.',
    summary:
      'A wardrobe and outfit-planning web application: a digital closet for managing clothing, tools for styling and planning outfits, a weekly outfit plan, and a personal lookbook.',
    context: 'Developed during SwampHacks XII in October 2026.',
    features: [
      'Digital closet management.',
      'Outfit styling and planning.',
      'Weekly outfit organization.',
      'A personal lookbook.',
    ],
    screenshots: [{ file: 'outfit-darling', alt: null, caption: null }],
    links: [],
  },

  // ---- The rest of the catalogue --------------------------------------------
  {
    id: 'car-rental-db',
    title: 'Car Rental Database System',
    categories: ['database'],
    screenshots: [{ file: 'car-rental-dbms', alt: null, caption: null }],
    links: [],
  },
  {
    id: 'portfolio',
    title: 'This Portfolio Website',
    kind: 'Website',
    categories: ['web'],
    summary:
      'The site you are reading: built with React and Vite, statically pre-rendered so every page works without JavaScript, and designed as an antique scrapbook around curated historical artwork.',
    materials: ['React', 'React Router', 'Vite', 'CSS'],
    screenshots: [{ file: 'portfolio-website', alt: null, caption: null }],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/portfolio-website' }],
  },
  {
    id: 'file-sorting',
    title: 'File Sorting Automation Script',
    dates: { label: 'January – April 2025' },
    kind: 'Automation script',
    categories: ['automation', 'programming'],
    summary: 'A Python script that automatically organizes files into folders according to file type, with user confirmation prompts and error handling to prevent accidental data loss.',
    materials: ['Python', 'OS module', 'File I/O'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/file-sorting' }],
  },
  {
    id: 'vulnscan',
    title: 'Web Vulnerability Scanner',
    dates: { label: '2026' },
    kind: 'Security · CLI',
    categories: ['cybersecurity', 'programming'],
    summary: 'Modular Python scanner for common web vulnerabilities — open redirects, reflected XSS, SSRF, JWT misconfigurations, sensitive file exposure, and missing security headers.',
    materials: ['Python', 'CLI'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/vulnscan' }],
  },
  {
    id: 'procmon',
    title: 'Windows Process Monitor',
    dates: { label: '2026' },
    kind: 'Security · Automation',
    categories: ['cybersecurity', 'automation', 'programming'],
    summary: 'Watches running processes and fires desktop alerts for suspicious activity — high CPU hogs, memory gluttons, or unknown processes not on your whitelist.',
    materials: ['Python', 'psutil', 'Windows'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/procmon' }],
  },
  {
    id: 'frogfocus',
    title: 'Pomodoro Focus Timer',
    dates: { label: '2026' },
    kind: 'Desktop app',
    categories: ['programming'],
    summary: 'Cozy productivity app with an animated sailor frog mascot. The frog reacts to your session state — focused during work, sipping tea on breaks, cheering on completion.',
    materials: ['C#', '.NET 6', 'WinForms'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/frogfocus' }],
  },
  {
    id: 'monstercafe',
    title: 'Cursed Cup Cafe',
    dates: { label: '2026' },
    kind: 'Terminal game · Python',
    categories: ['programming'],
    summary: 'A cozy monster cafe terminal game. Serve spooky customers, earn gold, unlock menu items, and survive running a cafe for the undead. Zero external dependencies.',
    materials: ['Python', 'CLI'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/monstercafe' }],
  },
  {
    id: 'dungeonrs',
    title: 'Dungeon Crawler Roguelike',
    dates: { label: '2026' },
    kind: 'Terminal game · Rust',
    categories: ['programming'],
    summary: 'Classic fantasy roguelike in your terminal. Procedurally generated dungeons, FOV lighting, turn-based combat, 6 enemy types scaling per floor. First Rust project.',
    materials: ['Rust', 'crossterm'],
    links: [{ label: 'GitHub', href: 'https://github.com/mini-tinfish/dungeonrs' }],
  },
];

/** Featured projects (the numbered plates), in order; each has a case study. */
export const featuredProjects = projects.filter((project) => project.plate).sort((a, b) => a.plate - b.plate);

/** The three shown on the homepage. */
export const homeProjects = featuredProjects.filter((project) => project.home);

export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export const plateNumeral = (project) => ROMAN[project.plate - 1] ?? String(project.plate);
export const caseStudyPath = (project) => `/projects/${project.id}/`;
