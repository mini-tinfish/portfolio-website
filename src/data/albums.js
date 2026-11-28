/*
 * Photo albums: captions, alt text and details for each photograph, keyed by
 * its id in scripts/approved-assets.json. Writing an entry here does NOT
 * publish anything: a photograph appears only when the manifest clears it
 * and tools/optimize_images.py has made its web copies (see photos.js).
 *
 *   album     one of `albums` below (masters/photos/<album>/)
 *   title     short title shown with the photograph
 *   date      optional, as Ericka gives it ("Fall 2025")
 *   location  optional
 *   credit    optional photographer credit
 *   caption   optional, in Ericka's words (the previous site's where it existed)
 *   alt       what the photograph shows, without identifying anyone
 */

export const albums = [
  { id: 'study-abroad', title: 'England, Summer 2026' },
  { id: 'university', title: 'University' },
  { id: 'hackathons', title: 'Hackathons & Competitions' },
  { id: 'leadership', title: 'Clubs & Leadership' },
  { id: 'personal', title: 'Personal' },
];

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
};
