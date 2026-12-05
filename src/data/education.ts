import type { TimelineEntry } from './types';

export const education: TimelineEntry[] = [
  {
    id: 'aubg',
    kind: 'Education',
    organization: 'American University in Bulgaria',
    title: 'Computer Science & Business Administration',
    employmentType: 'Double major',
    startDate: '2024-09',
    endDate: '2028',
    expectedEnd: true,
    current: true,
    description:
      'Studying software engineering alongside business, with a foundation in mathematics and analytics.',
    responsibilities: [],
    coursework: [
      'Website Development',
      'Data Structures',
      'Discrete Structures',
      'C++ & Java',
      'Computer Architecture',
      'Database Systems',
      'Feature Engineering for Machine Learning',
    ],
  },
  {
    id: 'softuni',
    kind: 'Education',
    organization: 'SoftUni',
    title: 'Programming & cybersecurity courses',
    startDate: '2022',
    endDate: '2023',
    description:
      'Additional study in C#, C++, and the basics of cybersecurity and ethical hacking.',
    responsibilities: [],
    coursework: [
      'Programming Fundamentals in C#',
      'Programming Basics in C#',
      'Programming Basics in C++',
      'Cybersecurity and Ethical Hacking (basics)',
    ],
    // Latest CV groups courses under 2022–2023. Exact per-course dates appear in older PDFs.
  },
];
