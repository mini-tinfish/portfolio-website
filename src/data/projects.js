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
 *   event, team    hackathon and track; team members (shown in the case study's record)
 *   motivation     inspiration (a string or several paragraphs)
 *   contributions  Ericka's own part, where documented
 *   features       what the application does (featuresIntro says whose work it is)
 *   implementation stages of how it works: [{ stage, tools, detail }]
 *   lessons        challenges and lessons; next: planned work
 *   screenshots    [{ file, title?, alt, caption?, materials? }] cleared in
 *                  scripts/approved-assets.json (see media.js); several make a carousel
 *   video          { file, title, silent?, caption, description: [...] } a cleared
 *                  demonstration video; shown instead of screenshots
 *   teamSection    { title, intro?, photos: [photo ids], album } team photographs
 *                  for the case study; the whole album lives in the Cabinet
 *   links          verified links only: [{ label, href }]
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
    materials: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Google Gemini'],
    brief:
      'An AI-assisted study application that turns uploaded materials and notes into study guides, flashcards, practice quizzes and a conversational study assistant.',
    summary:
      'An AI-assisted study tool that transforms uploaded study materials into interactive learning resources: study guides, flashcards and practice quizzes, with a conversational study assistant and a rich-text editor for notes. Google Gemini provides its AI integration.',
    context: 'Developed during the Girls Who Code mini hackathon in November 2026.',
    distinction: 'gwc-best-ai',
    // The teammate's full name and individual contributions: awaiting confirmation.
    teamSection: { title: 'Team & Recognition', photos: ['studysync'], album: 'gwc-mini-hackathon' },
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
    team: ['Carolina Perestrelo De Sousa', 'Jade Huynh', 'Ericka Mae Tyndall', 'Reagan Crockett'],
    categories: ['full-stack', 'web', 'ai'],
    materials: ['Python', 'Flask', 'JavaScript', 'HTML/CSS', 'SQLAlchemy', 'SQLite', 'Gemini 2.5 Flash', 'Open-Meteo', 'Progressive Web App', 'Web Notifications API'],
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
    // Features and plans as shown in the team's demonstration video.
    featuresIntro: 'Our team’s application, as shown in the demonstration:',
    features: [
      'Account sign-up and log-in.',
      'A short onboarding: skin type on the Fitzpatrick scale, time spent outdoors, a note on how SPF works, and a wake-up time for a morning UV briefing.',
      'Location and notification permissions for real-time UV data and reminders.',
      'A dashboard with the current UV index, a high-UV warning, an hourly UV forecast, the next time to reapply, an estimated burn time and a count of the day’s reapplications.',
      'A weekly UV exposure log.',
      'A chat with Uvie that turns plans for the day, such as an afternoon jog, into personalized sun protection advice.',
      'Sunscreen picks filtered by skin tone, sensitivity and budget.',
      'A profile for location, wake-up time, reminders and skin type.',
    ],
    teamSection: {
      title: 'Team & Development',
      intro: 'Uvie was built by a team of four at VandyHacks XII.',
      photos: ['vandyhacks1', 'vandyhacks2'],
      album: 'vandyhacks',
    },
    nextIntro: 'Planned next, from our team’s presentation:',
    next: ['Apple Watch integration.', 'Apple Health sync.', 'An SPF ingredient scanner.', 'Web Notifications API.'],
    distinction: 'vandyhacks',
    video: {
      file: 'uvie-demo',
      title: 'Uvie in use',
      silent: true,
      caption: 'A walkthrough on an iPhone, framed by our presentation slide: sign-up, onboarding, the UV dashboard, the chat, sunscreen picks and the profile.',
      description: [
        'The frame is a presentation slide. On the left, “Demo: See It In Action” and “Our Stack”: Python, JavaScript, HTML/CSS, Flask, SQLAlchemy, Gemini 2.5 Flash, Open-Meteo, SQLite, PWA and the Web Notifications API. On the right, a pixel-art sun in sunglasses and “What’s Next for Uvie”: Apple Watch integration, Apple Health sync, an SPF ingredient scanner and the Web Notifications API. In the middle, a screen recording on an iPhone.',
        'The video opens on Uvie’s “Welcome back” screen. A new account is created with the username “sunny” and then used to log in.',
        'Onboarding: “Hey, I’m Uvie!”; skin type on the Fitzpatrick scale (Fair is chosen); time spent outdoors; “About your SPF”, which compares SPF 30 and SPF 50 and advises reapplying every two hours; a wake-up time for the morning UV briefing (6:30 AM); and permission for location and notifications.',
        'The dashboard shows a current UV index of 6 (High) with the warning “High UV — burns in 15 min. Apply SPF 50+ now”, an hourly forecast, the next time to reapply, a burn time of 15 minutes and a reapply interval of 90 minutes. Tapping “I reapplied” raises the day’s count from 1 to 2. A weekly UV exposure log sits below.',
        'In the chat, the message “i am jogging in the afternoon” brings back advice for fair skin at a high UV index: a broad-spectrum SPF 50+ sunscreen before the jog, light long-sleeved clothing, and reapplying every two hours.',
        'The Sunscreen tab lists picks such as Anthelios Ultra-Light SPF 60 and Sport Mineral SPF 50, with prices and tags, filtered by skin tone, sensitivity and budget. An ingredient scanner is marked “Coming soon”.',
        'The profile shows the location (Nashville), the wake-up time, switches for the morning briefing and reapply reminders, Apple Watch and Apple Health integrations, and the skin type. The settings are saved.',
      ],
    },
    links: [{ label: 'View on Devpost', href: 'https://devpost.com/software/uvie' }],
  },
  {
    id: 'outfit-darling',
    title: 'Outfit Darling',
    plate: 4,
    kind: 'Wardrobe-planning web application',
    dates: { label: 'October 2026' },
    event: 'SwampHacks XII · Entertainment & Creative Tech',
    team: ['Ericka Mae Tyndall', 'Jade Huynh', 'Elisa Owens'],
    categories: ['web', 'full-stack', 'ai'],
    materials: ['React 19', 'Vite', 'JavaScript', 'CSS', 'Node.js', 'Express 5', 'IndexedDB', 'Google Gemini', 'remove.bg API', 'Open-Meteo', 'Progressive Web App', 'Railway'],
    brief:
      'A nostalgic digital wardrobe for planning outfits from the clothes you already own: a closet, a retro dressing room with AI styling suggestions, a weekly planner and a lookbook.',
    summary:
      'A digital wardrobe and outfit planner with a nostalgic, scrapbook-inspired design: a personal closet, a retro dressing room with AI-assisted styling suggestions drawn from the clothes you already own, a weekly outfit planner and a lookbook of favourite outfits.',
    context: 'Developed by our team of three at SwampHacks XII in October 2026, in the Entertainment & Creative Tech track.',
    motivation: [
      'Outfit Darling drew on Cher’s virtual closet in Clueless, 1990s fashion magazines, scrapbooks and traditional dress-up games.',
      'We wanted a digital wardrobe that feels nostalgic but is genuinely practical, and that encourages people to make better use of the clothes they already own.',
    ],
    teamSection: {
      title: 'Team & Development',
      intro: 'Built by our team of three at SwampHacks XII.',
      photos: ['swamphacks1', 'swamphacks2'],
      album: 'swamphacks',
    },
    featuresIntro: 'Built together by our team:',
    features: [
      'My Closet: a personal digital wardrobe for adding, organizing, searching and browsing clothing.',
      'Style Me: an interactive, retro-inspired dressing room for putting outfits together.',
      'AI-powered outfit suggestions drawn only from clothing already in the closet.',
      'Weather-informed styling based on the forecast.',
      'Background removal for photographs of clothing.',
      'My Week: a weekly planner for deciding outfits ahead of time.',
      'Lookbook: a scrapbook-inspired collection of saved favourite outfits.',
      'The wardrobe and outfits saved locally on the device.',
      'Installable as a Progressive Web App.',
    ],
    implementation: [
      { stage: 'The interface', tools: 'React 19 · Vite · JavaScript · CSS', detail: 'My Closet, Style Me, My Week and Lookbook form one React application built with Vite, installable as a Progressive Web App.' },
      { stage: 'Saved on the device', tools: 'IndexedDB', detail: 'The wardrobe, planned outfits and saved looks are kept in the browser’s IndexedDB storage: a wardrobe database that belongs to its user.' },
      { stage: 'Server and outside services', tools: 'Node.js · Express 5 · Google Gemini · remove.bg · Open-Meteo', detail: 'A Node.js and Express back end works with the outside services: Google Gemini for styling suggestions, remove.bg to take the background out of clothing photographs, and Open-Meteo forecasts for weather-informed styling. The core features keep working when one of them is unavailable.' },
      { stage: 'Hosting', tools: 'Railway', detail: 'The application was deployed on Railway.' },
    ],
    lessonsIntro: 'What we worked through:',
    lessons: [
      'Integrating several external APIs (Google Gemini, remove.bg and Open-Meteo) in one application.',
      'Connecting the React front end with the Express back end.',
      'Keeping AI styling recommendations to clothing the user already owns.',
      'Bringing weather conditions into outfit recommendations.',
      'Keeping the core features working when an external API is unavailable.',
      'Balancing technical functionality with intentional visual design.',
    ],
    mediaLabel: 'presentation slides',
    // The four judging slides, in this order (approved-assets.json: outfit-darling-*).
    screenshots: [
      {
        file: 'outfit-darling-closet',
        title: 'My Closet',
        alt: 'Presentation slide titled “My Closet: the user-owned wardrobe database”. A desktop browser window and a phone show Outfit Darling’s pink and pale green striped interface: a wardrobe panel with a search box, category filters (All, Tops, Bottoms, Dresses, Shoes), an Add Clothing button, and cards for Puma flats, slacks and a Melville blouse.',
        caption: 'A personal digital wardrobe for adding, organizing, searching and browsing clothing.',
        materials: ['React 19', 'IndexedDB', 'remove.bg API', 'Express 5'],
      },
      {
        file: 'outfit-darling-style',
        title: 'Style Me',
        alt: 'Presentation slide titled “Style Me: an interactive retro dressing room”. On the desktop, a blouse, slacks and flats are stacked with round buttons to flip through each piece, beside an “Ask Darling” panel for describing the occasion, choosing a date and using the forecast. On the phone, buttons to style the outfit, save the look or plan it.',
        caption: 'An interactive, retro-inspired dressing room for assembling outfits and asking for AI-assisted styling suggestions.',
        materials: ['React 19', 'Node.js', 'Express', 'Google Gemini'],
      },
      {
        file: 'outfit-darling-week',
        title: 'My Week',
        alt: 'Presentation slide titled “My Week: a way to plan outfits ahead of time”. A seven-day strip from Saturday 17 to Friday 23 October, with an outfit pinned for Sunday’s brunch on the desktop and one for a picnic in the park on the phone; the other days read “Nothing planned yet”.',
        caption: 'A weekly outfit planner for organizing what to wear ahead of time.',
        materials: ['React 19', 'JavaScript', 'IndexedDB'],
      },
      {
        file: 'outfit-darling-lookbook',
        title: 'Lookbook',
        alt: 'Presentation slide titled “Lookbook: save your favorite outfits”. Saved outfits appear as taped instant photographs in an open scrapbook, among them “Tuesday Brunch”, “Date Outfit” and “First Day of School Fit”.',
        caption: 'A scrapbook-inspired collection for saving and revisiting favourite outfits.',
        materials: ['React 19', 'IndexedDB', 'JavaScript', 'CSS'],
      },
    ],
    links: [{ label: 'View on Devpost', href: 'https://devpost.com/software/fitting-room-q0sbrl' }],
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
