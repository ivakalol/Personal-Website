import type { ReactNode } from 'react';
import { ArrowUpRight, FileClock } from 'lucide-react';
import { profile } from '../../data/profile';
import { professionalSummary, resumeDocument, spokenLanguages } from '../../data/resume';
import { professionalExperience, leadershipExperience } from '../../data/experience';
import { education } from '../../data/education';
import { skills } from '../../data/skills';
import { achievements } from '../../data/achievements';
import { CareerEntry } from '../ui/CareerEntry';
import { ResumeDownload } from '../ui/ResumeDownload';
import { SectionHeader } from '../ui/SectionHeader';

const contents = [
  ['summary', 'Summary'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['skills', 'Technical skills'],
  ['leadership', 'Leadership & achievements'],
] as const;

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={`resume-${id}`}
      className="resume-part"
      aria-labelledby={`resume-${id}-title`}
      tabIndex={-1}
    >
      <h3 id={`resume-${id}-title`}>{title}</h3>
      <div className="resume-part-body">{children}</div>
    </section>
  );
}

export function Resume() {
  return (
    <section id="resume" className="section resume" aria-labelledby="resume-title" tabIndex={-1}>
      <div className="container">
        <SectionHeader
          index="05"
          label="Resume"
          note="Experience · Education · Skills"
          aside={
            resumeDocument.url ? (
              <div className="resume-actions">
                <ResumeDownload variant="filled" />
                <a
                  className="text-link"
                  href={resumeDocument.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View PDF <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            ) : undefined
          }
        >
          <h2 id="resume-title">
            Resume. <span className="soft">Everything in one place.</span>
          </h2>
        </SectionHeader>

        <div className="resume-layout">
          <aside className="resume-sidebar">
            <p className="label">On this résumé</p>
            <nav aria-label="Resume contents">
              {contents.map(([id, label], index) => (
                <a href={`#resume-${id}`} key={id}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {label}
                </a>
              ))}
            </nav>
            {!resumeDocument.url && (
              <p className="resume-unavailable">
                <FileClock size={18} aria-hidden="true" />
                <span>
                  {resumeDocument.status === 'needs-update'
                    ? 'A PDF version is being updated. This page is the current résumé.'
                    : 'A PDF version will follow. This page is the complete résumé.'}
                </span>
              </p>
            )}
          </aside>

          <div className="resume-sheet">
            <div className="resume-sheet-header">
              <p className="resume-name">{profile.name}</p>
              <p>
                {profile.role} · {profile.location}
              </p>
              <p className="resume-contact">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                {profile.github && (
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    github.com/ivakalol<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </p>
            </div>

            <Part id="summary" title="Professional summary">
              <p className="resume-summary">{professionalSummary}</p>
            </Part>
            <Part id="experience" title="Professional experience">
              {professionalExperience.map((entry) => (
                <CareerEntry entry={entry} compact key={entry.id} />
              ))}
            </Part>
            <Part id="education" title="Education">
              {education.map((entry) => (
                <CareerEntry entry={entry} compact key={entry.id} />
              ))}
            </Part>
            <Part id="skills" title="Technical skills">
              <dl className="resume-skill-list">
                {skills.map((category) => (
                  <div key={category.id}>
                    <dt>{category.title}</dt>
                    <dd>
                      {category.items
                        .map(
                          (item) => `${item.name}${item.qualifier ? ` (${item.qualifier})` : ''}`,
                        )
                        .join(' · ')}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>Languages</dt>
                  <dd>{spokenLanguages.join(' · ')}</dd>
                </div>
              </dl>
            </Part>
            <Part id="leadership" title="Leadership & achievements">
              {leadershipExperience.map((entry) => (
                <CareerEntry entry={entry} compact key={entry.id} />
              ))}
              <ul className="achievement-list">
                {achievements.map((achievement) => (
                  <li key={achievement.id}>
                    <span className="achievement-year">{achievement.date.slice(0, 4)}</span>
                    <div>
                      <h4>{achievement.title}</h4>
                      <p>{achievement.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Part>
          </div>
        </div>
      </div>
    </section>
  );
}
