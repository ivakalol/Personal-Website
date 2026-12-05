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
      src: '/images/spendime-preview.webp',
      alt: 'Spendime public sign-in page introducing its accounts, balances, and spending overview.',
    },
    featured: true,
    cover: 'spendime',
    previewCaption: 'Public sign-in page',
    // Description/preview: actual public sign-in page, 2026-10-15. Stack and repository still needed.
  },
];
