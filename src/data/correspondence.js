/*
 * Correspondence (Contact): the letter and the contact directory.
 *
 * Contact details come only from links.js and profile.js. Nothing is taken
 * from the private résumé. The email address and the résumé appear here only
 * once Ericka approves them:
 *   - email: set profile.email (a working mailto: link is then shown);
 *   - résumé: set resume.publicSafe to true once the public-safe PDF is in
 *     public/ (the current file contains a phone number).
 */
import { links } from './links.js';

export const letter = {
  greeting: 'Dear visitor,',
  paragraphs: [
    'Thank you for taking the time to explore my portfolio and learn a little more about me.',
    'I’m always happy to connect with others who share an interest in technology, cybersecurity, and creative problem-solving. Whether it’s a professional opportunity, a collaborative project, or simply a conversation about something we have in common, I would love to hear from you.',
  ],
  closing: 'Best regards,',
};

/* What each professional channel is for (shown in the directory). */
const purpose = {
  linkedin: 'My professional profile and experience. The best place to reach me.',
  github: 'Code and projects, including the source of this portfolio.',
};

export const directory = links
  .filter((link) => link.professional)
  .map((link) => ({ ...link, purpose: purpose[link.id] ?? null }))
  .sort((a, b) => (b.id === 'linkedin') - (a.id === 'linkedin'));   // LinkedIn first

/* Personal accounts, kept apart from the professional channels. */
export const elsewhere = links.filter((link) => !link.professional);

/* Interests to talk about; not an availability notice. */
export const openTo = [
  'Cybersecurity',
  'Governance, risk and compliance',
  'Technology and software development',
  'Creative collaborations',
  'Professional networking',
];
