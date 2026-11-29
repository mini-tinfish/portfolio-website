/*
 * Photo albums: captions, alt text and details for each photograph, keyed by
 * its id in scripts/approved-assets.json. Writing an entry here does NOT
 * publish anything: a photograph appears only when the manifest clears it
 * and tools/optimize_images.py has made its web copies (see photos.js).
 *
 *   album     one of `albums` below (the master may sit in a nested folder,
 *             e.g. masters/photos/hackathons/swamphacks/)
 *   title     short title shown with the photograph
 *   date      optional, as Ericka gives it ("Fall 2025")
 *   location  optional
 *   credit    optional photographer credit
 *   caption   optional, in Ericka's words (the previous site's where it existed)
 *   note      optional short handwritten annotation shown with the caption
 *   group     optional: a group within its album (see the album's `groups`)
 *   alt       what the photograph shows, without identifying anyone
 *
 * Together with its entry in scripts/approved-assets.json (status, rights,
 * fingerprints and the private review notes, which never reach the site)
 * this is the photograph's record. Only the public fields live here.
 */

export const albums = [
  { id: 'study-abroad', title: 'Study Abroad — England, Summer 2026' },
  { id: 'professional', title: 'Professional Experiences' },
  { id: 'vandyhacks', title: 'VandyHacks XII', group: 'hackathons', project: 'uvie' },
  { id: 'swamphacks', title: 'SwampHacks XII', group: 'hackathons', project: 'outfit-darling' },
  { id: 'gwc-mini-hackathon', title: 'Girls Who Code Mini Hackathon', group: 'hackathons', project: 'studysync-ai' },
  {
    id: 'ncae',
    title: 'NCAE Cyber Games 2026',
    group: 'hackathons',
    link: { to: '/experience/#competitions', label: 'The NCAE Cyber Games record' },
  },
  {
    id: 'zeta-tau-alpha',
    title: 'Zeta Tau Alpha',
    group: 'campus',
    groups: [
      { id: 'philanthropy', title: 'Philanthropy & Community' },
      { id: 'recruitment', title: 'Recruitment & Sisterhood' },
      { id: 'family', title: 'Big & Twins' },
    ],
  },
  { id: 'university', title: 'University' },
  { id: 'hackathons', title: 'Hackathons & Competitions' },
  { id: 'leadership', title: 'Clubs & Leadership' },
  { id: 'personal', title: 'Personal' },
];

/** An album by id. */
export const albumById = (id) => albums.find((album) => album.id === id);

export const photoDetails = {
  'wind-ensemble': {
    album: 'university',
    title: 'Wind Ensemble',
    date: 'Fall 2025',
    caption: 'After a performance with Augusta University’s Wind Ensemble.',
    alt: 'Three musicians in concert dress on stage after a performance, one holding a piccolo and one a trombone.',
  },
  'gwc-board': {
    album: 'leadership',
    title: 'Girls Who Code — Executive Board',
    date: 'Fall 2025',
    caption: 'The Fall 2025 exec board for Girls Who Code at Augusta University.',
    alt: 'Five members of the Girls Who Code executive board posing in front of a fountain on campus.',
  },
  'gwc-clubfest': {
    album: 'leadership',
    title: 'Girls Who Code — Club Fest',
    date: 'Fall 2025',
    caption: 'Recruiting at Club Fest with the exec board to get people excited about our first meeting of the semester.',
    alt: 'Girls Who Code members at the club’s table at an outdoor club fair, talking with a student.',
  },
  jagathon: {
    album: 'university',
    title: 'Jagathon — GWC x WiCyS',
    date: '2026',
    caption: 'Girls Who Code and Women in CyberSecurity teamed up for Jagathon, a fundraiser for the children’s hospital in Georgia hosted by Jaguar Miracle. We raised $306.',
    alt: 'Four students in matching “Glow for the Kids” dance marathon T-shirts at Jagathon.',
  },
  'sccs-breakfast': {
    album: 'university',
    title: 'SCCS Employer Breakfast',
    date: '2026',
    caption: 'Augusta University’s SCCS first-ever employer breakfast. Gained hands-on experience delivering elevator pitches to industry professionals.',
    alt: 'Students in business dress with an employer representative around a conference table, in front of a presentation slide.',
  },
  // ---- Study abroad: England, summer 2026 (USG Goes Global) -----------------
  abroad2: {
    album: 'study-abroad',
    title: 'Hampton Court Palace',
    date: 'Summer 2026',
    caption: 'Visiting Hampton Court Palace with the USG Goes Global London programme.',
    alt: 'A large group of students standing in front of the red-brick Tudor gatehouse of Hampton Court Palace under a cloudy sky.'
  },
  abroad1: {
    album: 'study-abroad',
    title: 'Travelling by Rail',
    date: 'Summer 2026',
    caption: 'Exploring England by train with friends during my summer abroad.',
    alt: 'Four students smiling from their seats on a train at a station, another train visible on the platform outside.'
  },
  abroad3: {
    album: 'study-abroad',
    title: 'The Prime Meridian',
    date: 'Summer 2026',
    caption: 'Standing along the Prime Meridian at the Royal Observatory in Greenwich.',
    alt: 'A selfie of students lined up one behind another along the metal meridian line in the pavement, London visible beyond a railing.'
  },
  abroad4: {
    album: 'study-abroad',
    title: 'The London Skyline',
    date: 'Summer 2026',
    caption: 'Learning how urban planning and protected sightlines influence the development of London’s skyline during our City of London tour.',
    alt: 'Students gathered around a large white architectural model of central London, with the River Thames picked out in blue.'
  },
  abroad5: {
    album: 'study-abroad',
    title: 'Summer in London',
    date: 'Summer 2026',
    caption: 'Exploring London with my study abroad classmates.',
    alt: 'About twenty students and a faculty member at a railing on a sunny day, with the London skyline behind them.'
  },
  abroad6: {
    album: 'study-abroad',
    title: 'Museum of Brands',
    date: 'Summer 2026',
    caption: 'Exploring the history of advertising, branding, packaging, and consumer culture at the Museum of Brands.',
    alt: 'A group of students posing in front of a large, brightly painted mural of vintage product advertisements.'
  },
  abroad7: {
    album: 'study-abroad',
    title: 'Science Museum',
    date: 'Summer 2026',
    caption: 'Exploring the history of science, technology, and innovation at London’s Science Museum.',
    alt: 'A group of students standing together in a dimly lit gallery beside a display case and a sign reading “Exchange”.'
  },

  // ---- Professional experiences: cybersecurity awareness outreach ------------
  grcsoc1: {
    album: 'professional',
    title: 'Cybersecurity awareness posters',
    caption: 'Sharing cybersecurity awareness posters at Augusta University.',
    alt: 'Two students in a building lobby holding cybersecurity awareness posters, one titled “What is data leakage?” and one warning that cybercriminals are infiltrating while you celebrate.',
  },
  grcsoc2: {
    album: 'professional',
    title: 'Putting up a poster',
    caption: 'Pinning an awareness poster to a campus bulletin board.',
    alt: 'Two students pinning a dark cybersecurity awareness poster about not clicking on links to a bulletin board of university flyers.',
  },

  grcsoc3: {
    album: 'professional',
    title: 'Simulation technology at the Dental College of Georgia',
    caption: 'Hands-on exposure to simulation technology at the Dental College of Georgia.',
    alt: 'A student seated at a white simulation training unit with her hands on its controls, a second unit beside it.',
  },

  // ---- Hackathons ---------------------------------------------------------------
  vandyhacks1: {
    album: 'vandyhacks',
    title: 'The Uvie team',
    caption: 'The Uvie development team at VandyHacks XII. From left to right: Carolina Perestrelo De Sousa, Jade Huynh, Ericka Mae Tyndall, and Reagan Crockett.',
    alt: 'Four students standing arm in arm in front of a chalkboard with a doodle of Garfield.'
  },
  vandyhacks2: {
    album: 'vandyhacks',
    title: 'Demonstrating Uvie',
    caption: 'Showing Uvie at VandyHacks XII.',
    alt: 'Team members showing Uvie on a laptop and a tablet to a visitor across a table.',
  },
  vandyhacks3: {
    album: 'vandyhacks',
    title: 'Working on Uvie',
    caption: 'An informal moment while working on the project.',
    alt: 'A selfie of four students around a table of laptops and water bottles, smiling and making peace signs; the laptop screens are covered.',
  },
  vandyhacks4: {
    album: 'vandyhacks',
    title: 'VandyHacks XII',
    caption: 'A larger group at VandyHacks XII.',
    alt: 'Eleven students posing together in a lounge decorated with purple balloons and streamers.',
  },
  swamphacks1: {
    album: 'swamphacks',
    title: 'The Outfit Darling team',
    date: 'October 2026',
    caption: 'Our team with Outfit Darling on our laptops at SwampHacks XII.',
    alt: 'Three students standing behind a table with two laptops showing Outfit Darling, wearing event lanyards with the badges covered.',
  },
  swamphacks2: {
    album: 'swamphacks',
    title: 'Demonstrating Outfit Darling',
    date: 'October 2026',
    caption: 'Demonstrating Outfit Darling during the event.',
    alt: 'Three team members at a table with laptops showing Outfit Darling’s Style Me and My Week screens, talking with a visitor holding a clipboard.',
  },
  swamphacks3: {
    album: 'swamphacks',
    title: 'Outdoors at SwampHacks XII',
    date: 'October 2026',
    alt: 'Three students smiling outdoors under trees hung with Spanish moss, each holding up a small silver packet, other participants behind them.',
  },
  swamphacks4: {
    album: 'swamphacks',
    title: 'SwampHacks XII',
    date: 'October 2026',
    location: 'University of Florida',
    alt: 'A group of about ten students with lanyards gathered by a University of Florida building sign, around a small project on a stand.',
  },
  studysync: {
    album: 'gwc-mini-hackathon',
    title: 'Best Use of AI',
    date: 'November 2026',
    caption: 'Receiving Best Use of AI for StudySync AI at the Girls Who Code Mini Hackathon, November 2026.',
    alt: 'Two students holding small boxed prizes in front of the projected title slide of StudySync AI.'
  },

  // ---- NCAE Cyber Games (a simulated competition environment; reviewed 29 Nov 2026) ----
  // Captions in Ericka's words from the previous site.
  'ncae-precomp': {
    album: 'ncae',
    title: 'Before the competition',
    date: 'February 2026',
    caption: 'My first time competing at NCAE.',
    alt: 'Students at rows of computer workstations in a classroom lab, smiling and giving a thumbs up to the camera.'
  },
  'ncae-postcomp': {
    album: 'ncae',
    title: 'After placing third',
    date: 'February 2026',
    caption: 'Our team placed 3rd in Southeast Region 1, and I was voted MVP by my teammates.',
    alt: 'Nine students standing in front of a whiteboard and a projected screen showing the NCAE Cyber Games congratulations slide.'
  },

  // ---- Zeta Tau Alpha: confirmed descriptions (no event dates) -----------------
  zta1: {
    album: 'zeta-tau-alpha',
    group: 'philanthropy',
    title: 'Hoops for Hope',
    caption: 'Our chapter hosted a basketball tournament where campus organizations formed teams and competed against one another. Through admission fees, we raised $10,697 for the Zeta Tau Alpha Foundation in support of breast cancer education and awareness.',
    alt: 'Three students in pink T-shirts sitting on a gym floor in front of large white Zeta Tau Alpha letters decorated with pink roses.',
  },
  zta6: {
    album: 'zeta-tau-alpha',
    group: 'philanthropy',
    title: 'Recruitment Logistics Team — Philanthropy Round',
    caption: 'Working alongside the recruitment logistics team during philanthropy round, when we shared the importance of breast cancer education and awareness with potential new members.',
    note: 'Until one in eight is none in eight.',
    alt: 'Five students in matching white Think Pink T-shirts with a pink ribbon, in front of a rose-covered backdrop.',
  },
  zta2: {
    album: 'zeta-tau-alpha',
    group: 'recruitment',
    title: 'Panhellenic Recruitment',
    caption: 'Connecting with prospective members, answering questions about recruitment, and helping women explore opportunities to find their home in Greek life.',
    alt: 'Three students smiling together at an indoor event, one in a Zeta Tau Alpha T-shirt.',
  },
  zta4: {
    album: 'zeta-tau-alpha',
    group: 'recruitment',
    title: 'Preference Round',
    caption: 'Sharing the history, values, and meaning of our sisterhood with potential new members while celebrating the bonds within our chapter.',
    alt: 'Seven students in white dresses in front of sheer curtains, string lights and a banner.',
  },
  zta5: {
    album: 'zeta-tau-alpha',
    group: 'recruitment',
    title: 'Sisterhood Round',
    caption: 'Our chapter’s recruitment team coming together to share our sisterhood and prepare to welcome new members into Zeta Tau Alpha.',
    alt: 'A large group of students in navy and blue dresses gathered in a doorway and on a staircase, two standing in front on either side.',
  },
  zta3: {
    album: 'zeta-tau-alpha',
    group: 'family',
    title: 'My Sorority Family',
    caption: 'Spending quality time with my big and my twins, building friendships and making memories together.',
    alt: 'Four students in light blue dresses making a hand sign together by a lake at sunset.',
  },
};
