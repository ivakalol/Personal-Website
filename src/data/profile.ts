import type { Profile } from './types';
import { resumeDocument } from './resume';

// Update when profile or portfolio content changes. Rebuilding alone does not change this date.
export const profileUpdatedAt = '2026-12-05T15:18:48+02:00';

export const profile: Profile = {
  name: 'Ivaylo Chernev',
  email: 'ivaylo.s.chernev@gmail.com',
  github: 'https://github.com/ivakalol', // Account established by this repository's origin.
  linkedin: 'https://www.linkedin.com/in/ivaylo-chernev-0b8ba51ab/',
  location: 'Sofia, Bulgaria',
  role: 'Software developer',
  study: 'Computer Science & Business Administration at AUBG',
  introduction:
    'Computer Science & Business Administration student at AUBG and junior developer at Datamax. I build web applications and explore where software, design, and creative technology meet.',
  portrait: {
    src: '/images/portrait-1280.webp',
    alt: 'Ivaylo Chernev wearing a dark suit and burgundy tie, with his arms folded.',
    width: 2040,
    height: 2455,
    webpSrcSet:
      '/images/portrait-480.webp 480w, /images/portrait-960.webp 960w, /images/portrait-1280.webp 1280w',
  },
  resume: resumeDocument.url,
};
