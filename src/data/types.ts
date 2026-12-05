export interface Profile {
  name: string;
  email: string;
  github?: string;
  linkedin?: string;
  portrait?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    webpSrcSet?: string;
  };
  resume?: string;
  location: string;
  role: string;
  study: string;
  introduction: string;
}

export interface TimelineEntry {
  id: string;
  organization?: string;
  title: string;
  kind: 'Education' | 'Experience' | 'Community';
  startDate?: string;
  endDate?: string;
  current?: boolean;
  expectedEnd?: boolean;
  employmentType?: string;
  /** Department or team within the organization. */
  team?: string;
  location?: string;
  /** Optional one-line summary; omit rather than restating the title. */
  description?: string;
  responsibilities: string[];
  accomplishments?: string[];
  technologies?: string[];
  coursework?: string[];
  logo?: { src: string; alt: string };
  /** Earlier titles held within the same organization, newest first. */
  previousRoles?: { title: string; startDate: string; endDate?: string }[];
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number };
  github?: string;
  live?: string;
  featured: boolean;
  cover: 'paste' | 'spendime';
  highlights?: string[];
  /** Honest description of what the screenshot shows. */
  previewCaption?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: { name: string; qualifier?: string }[];
}

export interface Achievement {
  id: string;
  title: string;
  date: string;
  description: string;
}

export interface Interest {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  media?: InterestMedia;
}

interface MediaBase {
  src: string;
  width: number;
  height: number;
  caption?: string;
}

export type InterestMedia =
  | (MediaBase & {
      kind: 'image';
      alt: string;
      srcSet?: string;
      sizes?: string;
      objectPosition?: string;
    })
  | (MediaBase & {
      kind: 'video';
      title: string;
      poster?: string;
      captions?: { src: string; language: string; label: string }[];
      transcript?: string;
    });
