import type { TimelineEntry } from './types';

// Roles and dates follow the supplied 2026 CV; Ilan responsibilities also use the 2025 CV.
export const experience: TimelineEntry[] = [
  {
    id: 'cerillion',
    kind: 'Experience',
    organization: 'Cerillion Technologies',
    title: 'Consultant B2B',
    employmentType: 'Internship',
    startDate: '2025-06',
    endDate: '2025-08',
    description:
      'Worked with enterprise Linux infrastructure, database verification, and CRM team workflows.',
    responsibilities: [
      'Used Linux and Bash to explore server directories, analyze logs, and understand file permissions.',
      'Ran SQL queries to verify data consistency and support CRM troubleshooting.',
      'Reviewed user stories and used Perforce for version control and Sisense for data visualization.',
    ],
    technologies: ['Linux', 'Bash', 'SQL', 'Perforce', 'Sisense'],
  },
  {
    id: 'ilan',
    kind: 'Experience',
    organization: 'Ilan Transport LTD',
    title: 'Front-End Developer',
    employmentType: 'Freelance',
    startDate: '2022-10',
    description:
      'Created responsive website pages, a landing page, and layout components for a transport company.',
    responsibilities: [
      'Built responsive pages with HTML, CSS, and JavaScript.',
      'Developed an interactive 404 page and reusable layout components.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    // Latest CV gives Oct 2022; older CVs mention additional work in 2022–2023.
  },
  {
    id: 'the-hub',
    kind: 'Community',
    organization: 'The Hub AUBG',
    title: 'Design & Development',
    employmentType: 'Student organization',
    startDate: '2024-10',
    current: true,
    description:
      'Design and frontend development for the AUBG IT club, alongside event-related creative work.',
    responsibilities: [
      'Designed event stickers, banners, posters, social media assets, and website components.',
      'Contributed to the frontend of the Monolith project and collaborated across club teams.',
    ],
    technologies: [
      'Figma',
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Canva',
      'React',
      'TypeScript',
      'Docker',
      'shadcn/ui',
    ],
    // The PDF says "View"; do not assume this means Vue until confirmed.
  },
];

export const professionalExperience = experience.filter((entry) => entry.kind === 'Experience');
export const leadershipExperience = experience.filter((entry) => entry.kind === 'Community');
export const pendingExperience = [
  {
    organization: 'Datamax AD',
    missing: 'Role, dates, responsibilities, and technologies are awaiting confirmation.',
  },
];
