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
  { id: 'zeta-tau-alpha', title: 'Zeta Tau Alpha', group: 'campus' },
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
    caption: 'Our study abroad group at Hampton Court Palace.',
    alt: 'A large group of students standing in front of the red-brick Tudor gatehouse of Hampton Court Palace under a cloudy sky.',
  },
  abroad1: {
    album: 'study-abroad',
    title: 'On the train',
    date: 'Summer 2026',
    caption: 'A train journey with friends.',
    alt: 'Four students smiling from their seats on a train at a station, another train visible on the platform outside.',
  },
  abroad3: {
    album: 'study-abroad',
    title: 'In a line',
    date: 'Summer 2026',
    caption: 'A group photograph along a line set into the pavement.',
    alt: 'A selfie of a line of students standing one behind another along a metal strip in the pavement, trees and a city skyline behind a railing.',
  },
  abroad4: {
    album: 'study-abroad',
    title: 'A model of London',
    date: 'Summer 2026',
    caption: 'Classmates examining an architectural model of London.',
    alt: 'Students gathered around a large white architectural model of central London, with the River Thames picked out in blue.',
  },
  abroad5: {
    album: 'study-abroad',
    title: 'The London skyline',
    date: 'Summer 2026',
    caption: 'Our study abroad group with the London skyline behind us.',
    alt: 'About twenty students and a faculty member at a railing on a sunny day, with the London skyline behind them.',
  },
  abroad6: {
    album: 'study-abroad',
    title: 'A colourful mural',
    date: 'Summer 2026',
    caption: 'A group photograph against a colourful advertising mural.',
    alt: 'A group of students posing in front of a large, brightly painted mural of vintage product advertisements.',
  },
  abroad7: {
    album: 'study-abroad',
    title: 'A museum visit',
    date: 'Summer 2026',
    caption: 'Classmates during a museum visit.',
    alt: 'A group of students standing together in a dimly lit museum gallery beside a display case and a sign reading “Exchange”.',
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

  // ---- Hackathons ---------------------------------------------------------------
  vandyhacks1: {
    album: 'vandyhacks',
    title: 'The Uvie team',
    caption: 'Our four-person team at VandyHacks XII.',
    alt: 'Four students standing arm in arm in front of a chalkboard with a doodle of Garfield.',
  },
  vandyhacks2: {
    album: 'vandyhacks',
    title: 'Demonstrating Uvie',
    caption: 'Showing Uvie at VandyHacks XII.',
    alt: 'Team members showing Uvie on a laptop and a tablet to a visitor across a table.',
  },
  vandyhacks3: {
    album: 'vandyhacks',
    title: 'At work',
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
    title: 'Outside',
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
    title: 'StudySync AI',
    date: 'November 2026',
    caption: 'StudySync AI — Girls Who Code Mini Hackathon, November 2026.',
    alt: 'Two students holding small boxed prizes in front of the projected title slide of StudySync AI.',
  },

  // ---- Zeta Tau Alpha (membership; not the recruitment logistics role) -------
  zta6: {
    album: 'zeta-tau-alpha',
    title: 'Think Pink',
    caption: 'Think Pink, for Zeta Tau Alpha’s breast cancer awareness.',
    alt: 'Five students in matching white Think Pink T-shirts with a pink ribbon, in front of a rose-covered backdrop.',
  },
  zta3: {
    album: 'zeta-tau-alpha',
    title: 'With my sisters',
    caption: 'Outdoors with ZTA sisters.',
    alt: 'Four students in light blue dresses making a hand sign together by a lake at sunset.',
  },
  zta1: {
    album: 'zeta-tau-alpha',
    title: 'Think Pink',
    caption: 'With the floral ZTA letters.',
    alt: 'Three students in pink Think Pink T-shirts sitting on the floor in front of large white Zeta Tau Alpha letters decorated with pink roses.',
  },
  zta2: {
    album: 'zeta-tau-alpha',
    title: 'Zeta Tau Alpha',
    caption: 'At a ZTA event.',
    alt: 'Three students smiling together at an indoor event, one in a Zeta Tau Alpha T-shirt.',
  },
  zta4: {
    album: 'zeta-tau-alpha',
    title: 'In white',
    caption: 'A group photograph in white.',
    alt: 'Seven students in white dresses in front of sheer curtains, string lights and a banner.',
  },
  zta5: {
    album: 'zeta-tau-alpha',
    title: 'The chapter',
    caption: 'A larger chapter group photograph in coordinated blue.',
    alt: 'A large group of students in navy and blue dresses gathered in a doorway and on a staircase, two standing in front on either side.',
  },
};
