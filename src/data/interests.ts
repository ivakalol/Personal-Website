import type { Interest } from './types';

// Interests stated by Ivaylo. Add real photos/videos through the typed `media` field only.
export const interests: Interest[] = [
  {
    id: 'making',
    title: 'From pixels to physical.',
    subtitle: '3D printing & prototyping',
    description:
      'Taking ideas off the screen and into the physical world through 3D printing and prototyping.',
  },
  {
    id: 'movement',
    title: 'A different kind of momentum.',
    subtitle: 'Running & fitness',
    description: 'Time away from the desk, with running and fitness as a regular part of it.',
  },
  {
    id: 'design',
    title: 'Always another angle.',
    subtitle: 'Creative design',
    description:
      'Posters, event graphics, and interface design, including the visual work for The Hub AUBG.',
  },
  {
    id: 'experiments',
    title: 'Small tools, real use.',
    subtitle: 'Technology experiments',
    description:
      'Self-hosting on an old Android phone, small utility scripts, and personal apps built to learn something new.',
  },
];
