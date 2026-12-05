import type { SkillCategory } from './types';

// Source: supplied CVs. Keep explicit basics qualifiers; no proficiency scores.
export const skills: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming languages',
    description: 'Languages listed in my CV and project work.',
    items: [
      { name: 'C++' },
      { name: 'C#' },
      { name: 'Java' },
      { name: 'JavaScript' },
      { name: 'TypeScript', qualifier: 'basics' },
      { name: 'Python', qualifier: 'basics' },
      { name: 'Bash', qualifier: 'basics' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Web interfaces and component-based development.',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'React', qualifier: 'basics' },
      { name: 'Razor Pages', qualifier: 'basics' },
      { name: 'shadcn/ui' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & systems',
    description: 'Application services, networking, and desktop projects.',
    items: [
      { name: 'Node.js', qualifier: 'basics' },
      { name: 'ASP.NET', qualifier: 'basics' },
      { name: 'WebSockets / Socket.IO' },
      { name: 'Windows Forms' },
      { name: 'OOP' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'SQL verification work and university coursework.',
    items: [
      { name: 'SQL' },
      { name: 'Data consistency checks' },
      { name: 'Database Systems', qualifier: 'coursework' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer tools',
    description: 'Tools used in internships, club work, and personal projects.',
    items: [
      { name: 'Linux' },
      { name: 'SSH' },
      { name: 'Perforce' },
      { name: 'Docker' },
      { name: 'Cloudflare Tunnels' },
      { name: 'Termux' },
      { name: 'Sisense' },
    ],
  },
  {
    id: 'design',
    title: 'Design tools',
    description: 'Event identities, digital graphics, and interface design.',
    items: [
      { name: 'Figma' },
      { name: 'Adobe Photoshop' },
      { name: 'Adobe Illustrator' },
      { name: 'Canva' },
      { name: 'Adobe Premiere Pro' },
    ],
  },
];

export const portfolioStack = [
  'React',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Three.js',
  'React Three Fiber',
  'Drei',
  'GSAP',
];
