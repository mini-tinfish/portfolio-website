/*
 * Cabinet of Curiosities (Beyond the Desk): Ericka's personal content, as she
 * supplied it (November 2026) and from her previous site's notes. Nothing
 * here is invented: lists left empty are simply not shown, and open
 * questions live in drafts/private-content.js.
 */

/* The Cabinet's entries, in order: its contents tag, and the homepage index */
export const cabinetContents = [
  { id: 'travels', label: 'Travels & Adventures' },
  { id: 'reading', label: 'The Literary Corner' },
  { id: 'music', label: 'Musical Notes' },
  { id: 'pursuits', label: 'Creative Pursuits' },
  { id: 'hackathons', label: 'Hackathon & Competition Albums' },
  { id: 'campus', label: 'Life on Campus' },
  { id: 'curiosities', label: 'Little Curiosities' },
];

export const cabinetIntro = [
  'This is the part of my portfolio that isn’t about work. It’s a collection of the things I enjoy outside of class and my job: a summer studying in England, the books I read, music, baking and knitting, life on campus, and a few smaller curiosities.',
];

/* ---- Travels & Adventures ------------------------------------------------ */
export const travels = {
  id: 'england-2026',
  programme: 'USG Goes Global — London',
  dates: { label: 'June 26 – July 13, 2026', start: '2026-06-26', end: '2026-07-13' },
  courses: [
    { code: 'ISA 3710', title: 'History of Computer Security' },
    { code: 'BUSA 3500', title: 'International Business' },
  ],
  summary:
    'My study abroad summer in London combined coursework in the history of computer security and international business with time to explore the city’s history and to travel on my own.',
  growth:
    'It made me much more comfortable finding my way around unfamiliar places, using public transport, and travelling independently.',
  london: [
    'Bletchley Park',
    'Hampton Court Palace',
    'Royal Observatory, Greenwich',
    'National Maritime Museum',
    'Science Museum',
    'Natural History Museum',
    'Wellcome Collection',
    'Museum of Brands',
    'The City of London',
    'Parliament and St James’s Palace',
    'Canary Wharf',
    'The Mousetrap',
  ],
  further: ['Edinburgh', 'The Lake District'],   // additional travel, not part of the programme
};

/* ---- The Literary Corner ------------------------------------------------- */
export const reading = {
  intro: 'Reading is one of my favourite pastimes. I particularly enjoy romance novels and classic literature.',
  genres: ['Romance novels', 'Classic literature'],
  record: { figure: '11', label: 'books read in a single month, one summer' },
  // Shown only once Ericka supplies them:
  favourites: [],          // [{ title, author, note }]
  currentlyReading: null,  // { title, author }
  recommendations: [],     // [{ title, author, note }]
  reflections: [],         // strings, in her words
};

/* ---- Creative Pursuits ---------------------------------------------------- */
export const pursuits = [
  {
    id: 'baking',
    title: 'Baking',
    text: 'One Christmas, I baked around 200 cookies by myself over two days for Christmas cookie package deliveries.',
  },
  {
    id: 'knitting',
    title: 'Knitting',
    text: 'I’m a beginner knitter.',
  },
  {
    id: 'design',
    title: 'Creative design',
    text: 'I care about how things look as well as how they work. That interest goes beyond technical functionality, and it shaped the visual direction of this portfolio.',
  },
];

/* ---- Musical Notes -------------------------------------------------------- */
export const music = {
  intro: 'The flute has been part of my life for a long time.',
  notes: [
    { label: 'Lessons', text: 'Seven years of flute lessons.' },
    { label: 'District Band', text: 'Placed third chair.' },
    { label: 'All-State', text: 'Reached the second audition round three times — still haven’t cracked it yet.' },
    { label: 'Wind Ensemble', text: 'First Principal Chair, Augusta University Wind Ensemble.' },
  ],
  photo: 'wind-ensemble',
};

/* ---- Life on Campus ------------------------------------------------------- */
export const campus = {
  intro: 'A few memories from the clubs, events and competitions around my classes at Augusta University.',
  albums: ['leadership', 'university', 'hackathons'],   // photographs from these albums, as they are cleared
  exclude: ['wind-ensemble'],                            // shown under Musical Notes instead
};

/* ---- Little Curiosities --------------------------------------------------- */
export const littleCuriosities = [
  {
    id: 'animal-crossing',
    title: 'Animal Crossing',
    text: 'Mostly fishing and catching bugs. I have about nine million bells in my ABD, and I completed the entire museum in the same save file.',
  },
  {
    id: 'tinned-fish',
    title: 'Gourmet tinned fish',
    text: 'I enjoy trying and collecting different kinds of gourmet tinned fish.',
  },
  {
    id: 'hiking',
    title: 'Hiking',
    text: 'Something I’m hoping to start doing.',
  },
];
