import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'instant-paste',
    name: 'Instant Paste',
    category: 'Clipboard & file sharing',
    description:
      'Copy on one device, paste on another. A self-hosted web app for real-time clipboard syncing and sharing text, images, and files between devices.',
    stack: ['React', 'TypeScript', 'Node.js', 'Socket.IO', 'Linux'],
    live: 'https://paste.ivaylo.tech',
    github: 'https://github.com/ivakalol/instant-paste',
    image: {
      src: '/images/instant-paste-preview.webp',
      alt: 'Instant Paste public landing page with Create a Room and Join controls.',
      width: 1200,
      height: 833,
    },
    highlights: ['Real-time synchronization', 'Self-hosted infrastructure'],
    featured: true,
    cover: 'paste',
    previewCaption: 'Public landing page',
    // Stack/repository: 2026 CV. Preview and current copy: public landing page, 2026-10-15.
  },
  {
    id: 'spendime',
    name: 'Spendime',
    category: 'Personal finance',
    description:
      'A personal finance app for keeping track of accounts, balances, and everyday spending.',
    stack: [],
    live: 'https://spendime.ivaylo.tech',
    image: {
      src: '/images/spendime-landing.webp',
      alt: 'Spendime homepage with a dashboard showing balances, cash flow, and spending charts using sample data.',
      width: 1440,
      height: 861,
    },
    featured: true,
    cover: 'spendime',
    previewCaption: 'Public landing page · dashboard shown with sample data',
  },
];
