/*
 * Identity and introduction.
 * Conventions used across src/data/:
 *   null value   -> not yet supplied; components show a visible draft note
 *   review: '…'  -> existing wording kept from the previous site (legacy.html)
 *                   or decorative wording awaiting Ericka's approval
 */
export const profile = {
  name: 'Ericka Mae Tyndall',
  plaqueName: 'E. M. Tyndall',
  alias: 'mini tinfish',
  field: 'Information Technology & Cybersecurity',
  institution: 'Augusta University',

  // Decorative title-page wording (new; awaiting approval)
  titlePageKicker: 'Being the professional chronicle & curiosities of',

  // Approved (Phase 1)
  intro:
    'An Information Technology student and cybersecurity enthusiast at Augusta University, building systems that are secure, functional, and make sense for real people.',

  // From the previous site's About section
  welcome: [
    'I enjoy working at the intersection of design, functionality, and security. I’m pursuing a B.S. in Information Technology with a minor in Business Administration, and I plan to continue into Augusta University’s MS in Information Security Management.',
  ],
  about: [
    'I’m an Information Technology student at Augusta University interested in cybersecurity and the systems that keep technology reliable and secure. I enjoy working at the intersection of design, functionality, and security — where technical solutions still have to make sense for real people.',
    'I’m pursuing a B.S. in IT with a minor in Business Administration and plan to continue into Augusta University’s MS in Information Security Management.',
  ],

  pronouns: null, // not supplied
  email: null, // a working mailto: link only after Ericka confirms the public address

  portrait: {
    alt: 'Portrait of Ericka Mae Tyndall, smiling, with long dark hair, wearing a black blazer over a striped shirt.',
    note: 'a likeness of the author', // decorative marginal note (awaiting approval)
  },
};
