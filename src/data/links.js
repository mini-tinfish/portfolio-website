/* External profiles (kept from the previous site; account names unchanged) and the résumé.
   Only the labels are shown on the site. */
export const links = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/mini-tinfish', professional: true },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ericka-mae-tyndall/', professional: true },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mini_tinfish/' },
  { id: 'tech-instagram', label: 'Tech Instagram', href: 'https://www.instagram.com/tiinphiish.io/' },
];

export const resume = {
  file: 'resume_ericka.pdf', // in public/, so its URL stays the same as before
  label: 'Résumé',
  // false until the public-safe résumé replaces the current file (which contains a phone
  // number). The Contact page lists the résumé only when this is true.
  publicSafe: false,
};

