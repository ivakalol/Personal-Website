import { profile, profileUpdatedAt } from '../data/profile';
import { projects } from '../data/projects';
import { currentRole, currentLeadership } from '../data/experience';
import { skills } from '../data/skills';

const SITE = 'https://ivaylo.tech/';

/**
 * schema.org JSON-LD for search engines, generated from the same data as the page.
 * Tells crawlers who the site is about, which profiles are the same person (sameAs), and that
 * Instant Paste and Spendime are his applications. Injected into <head> at build time.
 */
export function structuredData() {
  const person = `${SITE}#person`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}#website`,
        url: SITE,
        name: profile.name,
        alternateName: 'ivaylo.tech',
        inLanguage: 'en',
        publisher: { '@id': person },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE}#profile`,
        url: SITE,
        name: `${profile.name} — Software Developer`,
        isPartOf: { '@id': `${SITE}#website` },
        mainEntity: { '@id': person },
        dateModified: profileUpdatedAt,
      },
      {
        '@type': 'Person',
        '@id': person,
        name: profile.name,
        givenName: 'Ivaylo',
        familyName: 'Chernev',
        alternateName: 'Ивайло Чернев',
        url: SITE,
        image: `${SITE}images/portrait-960.webp`,
        email: `mailto:${profile.email}`,
        jobTitle: `${currentRole.title}`,
        description: profile.introduction,
        worksFor: { '@type': 'Organization', name: currentRole.organization },
        affiliation: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'American University in Bulgaria',
            alternateName: 'AUBG',
          },
          { '@type': 'Organization', name: currentLeadership.organization },
        ],
        address: { '@type': 'PostalAddress', addressLocality: 'Sofia', addressCountry: 'BG' },
        knowsLanguage: ['bg', 'en', 'de'],
        knowsAbout: skills.flatMap((category) => category.items.map((item) => item.name)),
        sameAs: [profile.github, profile.linkedin].filter(Boolean),
      },
      ...projects.map((project) => ({
        '@type': 'SoftwareApplication',
        '@id': `${SITE}#project-${project.id}`,
        name: project.name,
        url: project.live,
        description: project.description,
        applicationCategory:
          project.id === 'spendime' ? 'FinanceApplication' : 'UtilitiesApplication',
        operatingSystem: 'Web browser',
        image: project.image ? `${SITE}${project.image.src.replace(/^\//, '')}` : undefined,
        author: { '@id': person },
        creator: { '@id': person },
        ...(project.github ? { sameAs: [project.github] } : {}),
      })),
    ],
  };
}
