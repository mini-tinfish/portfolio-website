/*
 * Identity and introduction.
 *
 * src/data/ holds only content that may be published: everything here ends
 * up in the pre-rendered HTML and the JavaScript bundle. Unconfirmed items,
 * private drafts and review notes live in drafts/ (git-ignored, never built).
 * A null value means "not yet supplied" and renders as a visible draft note.
 */
export const profile = {
  name: 'Ericka Mae Tyndall',
  signature: 'Ericka Mae', // handwritten sign-off (Pinyon Script)
  monogram: 'EMT',
  field: 'Information Technology & Cybersecurity',
  institution: 'Augusta University',

  // Homepage welcome (approved)
  intro:
    'An Information Technology student and cybersecurity enthusiast at Augusta University, building systems that are secure, functional, and make sense for real people.',
  welcome: [
    'I enjoy working at the intersection of design, functionality, and security. I’m pursuing a B.S. in Information Technology with a minor in Business Administration, and I plan to continue into Augusta University’s MS in Information Security Management.',
  ],

  // About page introduction. Paragraph 1 is from the previous site; paragraph 2
  // restates the résumé objective; paragraph 3 the degree plan. (Wording for review.)
  about: [
    'I’m an Information Technology student at Augusta University interested in cybersecurity and the systems that keep technology reliable and secure. I enjoy working at the intersection of design, functionality, and security — where technical solutions still have to make sense for real people.',
    'Through my work in governance, risk, and compliance, I’ve gained hands-on experience in cybersecurity and security risk management, and I enjoy using analytical, technical, and communication skills to support security initiatives and reduce organizational risk.',
    'I’m pursuing a B.S. in Information Technology with a minor in Business Administration, and I plan to continue into Augusta University’s MS in Information Security Management.',
  ],

  email: null, // a working mailto: link only after Ericka approves a public address

  portrait: {
    alt: 'Portrait of Ericka Mae Tyndall, smiling, with long dark hair, wearing a sleeveless blue gingham shirt, standing outdoors beside a tree.',
  },
};
