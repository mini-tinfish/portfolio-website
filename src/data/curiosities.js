/* Personal content for Beyond the Desk and the homepage margins. */

/* Hobbies, from the previous site's About section. */
export const curiosities = [
  { id: 'books', label: 'Bookworm', note: 'Read 11 books in a single month one summer.' },
  {
    id: 'flute',
    label: 'Flute player',
    note: '7 years of lessons. Placed 3rd chair in District Band. Reached the second audition round for All-State three times — still haven’t cracked it yet 💔',
  },
  {
    id: 'animal-crossing',
    label: 'Animal Crossing fisher and bug catcher',
    note: '9 million bells in my ABD. Completed the entire museum in the same save file.',
  },
  { id: 'baking', label: 'Baker', note: 'Made ~200 cookies by myself over 2 days for Christmas cookie package deliveries.' },
  { id: 'tinned-fish', label: 'Tinned-fish collector', note: 'Trying and collecting different kinds of gourmet tinned fish.' },
];

/* The origin of "mini tinfish", verbatim from the previous site. */
export const nameOrigin = {
  title: 'Why “mini tinfish”?',
  subhead: 'A small story behind the name I use across my projects, posts, and creative work.',
  // Short paraphrase for the homepage margin (new wording; awaiting approval)
  summary:
    'The “tin” honours my dad’s old gamer tag, Tinrail, and a fondness for gourmet tinned fish; the “mini” began as a nickname from a dear friend.',
  paragraphs: [
    'The name mini tinfish comes from a few small things in my life that ended up meaning a lot to me.',
    'The “tin” comes partly from my dad’s old gamer tag, Tinrail, which itself comes from the beginning of our last name, Tyndall. Growing up around that made the name feel special to me, and I liked the idea of carrying a piece of that forward. It also happens to fit another small interest of mine — I have a bit of a fixation on trying and collecting different kinds of gourmet tinned fish, which makes the name feel even more personal.',
    'The “mini” comes from a nickname given to me by a close friend who is about ten years older than I am. She is someone I have always looked up to and who has been like a big sister to me. At one point she jokingly said my Korean name would be Minji, and over time that turned into “mini.” The nickname stuck, and it felt right to keep it.',
    'Because of that, both parts of the name quietly honor people who have shaped my life. Mini tinfish is the name I use for the space where I document my journey through technology, learning, creativity, and the things I enjoy along the way.',
  ],
};

/* "Currently" margin notes. Not yet supplied. */
export const presently = [
  { id: 'reading', label: 'Reading', value: null },
  { id: 'learning', label: 'Learning', value: null },
  { id: 'making', label: 'Making', value: null },
];

/* Dated notices of changes to the site. Real dates only. */
export const notices = [
  {
    id: 'folio-edition',
    date: { label: 'November 2026', iso: '2026-11' },
    text: 'The study is being refurnished: a new folio edition of this site is in preparation.',
    draft: true, // proposed first entry; confirm or replace
  },
];

/* Photographs from the previous site's gallery (originals in public/images/,
   to be optimised in the Beyond the Desk phase). */
export const gallery = [
  { id: 'ncae-pre', image: 'images/ncae2026_preComp.jpg', alt: 'NCAE 2026 before competition', date: '2026', title: 'NCAE Cyber Competition — 3rd Place, MVP', caption: 'First time competing at NCAE. Our team placed 3rd in Southeast Region 1, and I was voted MVP by my teammates.' },
  // Do not use as it stands: the whiteboard behind the team shows passwords. Needs a cropped or replacement photo.
  { id: 'ncae-post', image: 'images/ncae2026_postComp.jpg', alt: 'NCAE 2026 after placing 3rd', date: '2026', title: 'NCAE Cyber Competition — 3rd Place, MVP', caption: null, doNotUse: 'Whiteboard shows credentials' },
  { id: 'gwc-board', image: 'images/gwc2025_execBoard.jpg', alt: 'Girls Who Code executive board Fall 2025', date: 'Fall 2025', title: 'Girls Who Code — Executive Board', caption: 'The Fall 2025 exec board for Girls Who Code at Augusta University.' },
  { id: 'gwc-clubfest', image: 'images/gwc2025_clubFest.png', alt: 'Girls Who Code Club Fest Fall 2025', date: 'Fall 2025', title: 'Girls Who Code — Club Fest', caption: 'Recruiting at Club Fest with the exec board to get people excited about our first meeting of the semester.' },
  { id: 'jagathon', image: 'images/gwc2026_jagathon.jpg', alt: 'Jagathon 2026 GWC x WiCyS team', date: '2026', title: 'Jagathon — GWC x WiCyS', caption: 'Girls Who Code and Women in CyberSecurity teamed up for Jagathon, a fundraiser for the children’s hospital in Georgia hosted by Jaguar Miracle. We raised $306.' },
  { id: 'sccs-breakfast', image: 'images/sccs2026_employerBreakfast.PNG', alt: 'SCCS Employer Breakfast 2026', date: '2026', title: 'SCCS Employer Breakfast', caption: 'Augusta University’s SCCS first-ever employer breakfast. Gained hands-on experience delivering elevator pitches to industry professionals.' },
  { id: 'wind-ensemble', image: 'images/band2025_performance.jpg', alt: 'Wind Ensemble performance Fall 2025', date: 'Fall 2025', title: 'Wind Ensemble Performance', caption: 'Performed with Augusta University’s Wind Ensemble — continuing my passion for flute and piccolo after 7 years of lessons.' },
];
