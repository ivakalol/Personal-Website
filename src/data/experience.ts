import type { TimelineEntry } from './types';

// Sources: the supplied 2026 CV (primary), the 2025 CV for Ilan responsibilities, and facts the
// user confirmed directly in December 2026 (Datamax role; Head of Design at The Hub since June 2026).
export const experience: TimelineEntry[] = [
  {
    id: 'datamax',
    kind: 'Experience',
    organization: 'Datamax AD',
    title: 'Junior Developer',
    team: 'Data Warehouse department',
    startDate: '2026-10',
    current: true,
    responsibilities: [],
    // User-confirmed in Dec 2026: "junior developer, data warehouse department, as of October 2026".
    // Not in any supplied CV yet. Responsibilities, employment type and tools are tracked privately
    // in CONTENT_TO_FILL.md and are only added here once Ivaylo confirms them.
  },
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
    // Latest CV gives Oct 2022; older CVs mention other dates. No continuous range is inferred.
  },
  {
    id: 'the-hub',
    kind: 'Community',
    organization: 'The Hub AUBG',
    title: 'Head of Design',
    employmentType: 'Student organization',
    startDate: '2026-06',
    current: true,
    description:
      'Leads design for the AUBG IT club, after contributing to its design and frontend work since 2024.',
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
    previousRoles: [{ title: 'Design & Development', startDate: '2024-10', endDate: '2026-06' }],
    // Head of Design since June 2026: confirmed by the user. The earlier title's end month is
    // assumed to coincide with that change. The CV's "View" is not interpreted as Vue.
  },
];

export const professionalExperience = experience.filter((entry) => entry.kind === 'Experience');
export const leadershipExperience = experience.filter((entry) => entry.kind === 'Community');
export const currentRole = experience.find((entry) => entry.id === 'datamax')!;
export const currentLeadership = experience.find((entry) => entry.id === 'the-hub')!;
