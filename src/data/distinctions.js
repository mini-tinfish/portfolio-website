/*
 * Competitions and awards (résumé, November 2026, with Ericka's corrections).
 * All competition work took place in practice or simulated environments.
 */
export const distinctions = [
  {
    id: 'gwc-best-ai',
    title: 'Best Use of AI',
    event: 'Girls Who Code Mini Hackathon',
    detail: 'for StudySync AI',
    date: { label: 'November 2026', iso: '2026-11' },
    project: 'studysync-ai',
    photo: 'studysync',
    points: [
      'Built StudySync AI, an AI-assisted study tool that transforms uploaded study materials into interactive learning resources, with Google Gemini as its AI integration.',
    ],
  },
  {
    id: 'vandyhacks',
    title: 'Best Design',
    event: 'VandyHacks XII',
    detail: 'Health Tech Track, for Uvie',
    track: 'Health Tech Track',
    date: { label: 'March 2026', iso: '2026-03' },
    project: 'uvie',
    photo: 'vandyhacks1',
    points: [
      'Developed Uvie during a 24-hour hackathon through collaborative full-stack development, frontend design, and API integration.',
      'The team continued developing the application after the competition.',
    ],
  },
  {
    id: 'picoctf',
    title: 'Top ~7.5%',
    event: 'picoCTF 2026',
    detail: '659 of 8,747 teams',
    date: { label: 'March 2026', iso: '2026-03' },
    points: [
      'Contributed 1,800+ points to team performance.',
      'Focused on binary exploitation and web exploitation challenges.',
    ],
  },
  {
    id: 'ncae',
    title: 'Team MVP & Third Place',
    event: 'NCAE Cyber Games',
    photo: 'ncae-postcomp',
    detail: 'Southeast Region 1 · Augusta University, Team B',
    date: { label: 'February 2026', iso: '2026-02' },
    points: [
      'Defended Linux infrastructure against simulated adversaries in a competition environment.',
      'Contributed to incident containment and service restoration, including SSH and SMB hardening.',
      'Diagnosed service failures and misconfigurations, and implemented defensive controls.',
      'Performed network service analysis and log review.',
    ],
  },
];
