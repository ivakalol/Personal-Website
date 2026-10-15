import { ArrowUpRight, BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { professionalSummary, resumeDocument, spokenLanguages } from '../../data/resume';
import {
  professionalExperience,
  leadershipExperience,
  pendingExperience,
} from '../../data/experience';
import { education } from '../../data/education';
import { skills } from '../../data/skills';
import { achievements } from '../../data/achievements';
import { CareerEntry } from '../ui/CareerEntry';
import { ResumeDownload } from '../ui/ResumeDownload';
import { SectionLabel } from '../ui/SectionLabel';

const contents = [
  ['summary', 'Summary'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['skills', 'Technical skills'],
  ['leadership', 'Leadership & achievements'],
];

export function Resume() {
  return (
    <section id="resume" className="section resume" aria-labelledby="resume-title" tabIndex={-1}>
      <SectionLabel number="06">Resume</SectionLabel>
      <div className="section-heading" data-reveal>
        <div>
          <h2 id="resume-title">Resume.</h2>
          <p className="section-description">
            Experience, education, skills, and achievements in one place.
          </p>
        </div>
        {resumeDocument.url && (
          <div className="resume-section-actions">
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
        )}
      </div>
      <div className="resume-layout">
        <aside className="resume-sidebar">
          <p className="resume-sidebar-label">On this résumé</p>
          <nav aria-label="Resume contents">
            {contents.map(([id, label]) => (
              <a href={`#resume-${id}`} key={id}>
                {label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="resume-facts">
            <p>
              <MapPin size={16} aria-hidden="true" />
              {profile.location}
            </p>
            <p>
              <BriefcaseBusiness size={16} aria-hidden="true" />
              Software development
            </p>
            <p>
              <GraduationCap size={16} aria-hidden="true" />
              Expected graduation 2028
            </p>
          </div>
          {!resumeDocument.url && (
            <p className="resume-unavailable">
              {resumeDocument.status === 'needs-update'
                ? 'The downloadable CV is being updated. Read the current web résumé below.'
                : 'The complete web résumé is below. The downloadable PDF will be added when available.'}
            </p>
          )}
        </aside>
        <div className="resume-sheet">
          <div className="resume-sheet-header">
            <span className="eyebrow">Curriculum vitae</span>
            <p className="resume-name">{profile.name}</p>
            <p>
              {profile.role} · {profile.study}
            </p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <section
            id="resume-summary"
            className="resume-part"
            aria-labelledby="resume-summary-title"
            tabIndex={-1}
          >
            <h3 id="resume-summary-title">Professional summary</h3>
            <p>{professionalSummary}</p>
          </section>
          <section
            id="resume-experience"
            className="resume-part"
            aria-labelledby="resume-experience-title"
            tabIndex={-1}
          >
            <h3 id="resume-experience-title">Professional experience</h3>
            {professionalExperience.map((entry) => (
              <CareerEntry entry={entry} compact key={entry.id} />
            ))}
            {pendingExperience.map((entry) => (
              <p className="pending-record" key={entry.organization}>
                <strong>{entry.organization}</strong> — {entry.missing}
              </p>
            ))}
          </section>
          <section
            id="resume-education"
            className="resume-part"
            aria-labelledby="resume-education-title"
            tabIndex={-1}
          >
            <h3 id="resume-education-title">Education</h3>
            {education.map((entry) => (
              <CareerEntry entry={entry} compact key={entry.id} />
            ))}
          </section>
          <section
            id="resume-skills"
            className="resume-part"
            aria-labelledby="resume-skills-title"
            tabIndex={-1}
          >
            <h3 id="resume-skills-title">Technical skills</h3>
            <dl className="resume-skill-list">
              {skills.map((category) => (
                <div key={category.id}>
                  <dt>{category.title}</dt>
                  <dd>
                    {category.items
                      .map((item) => `${item.name}${item.qualifier ? ` (${item.qualifier})` : ''}`)
                      .join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="resume-languages">
              <strong>Languages</strong>
              {spokenLanguages.join(' / ')}
            </p>
          </section>
          <section
            id="resume-leadership"
            className="resume-part"
            aria-labelledby="resume-leadership-title"
            tabIndex={-1}
          >
            <h3 id="resume-leadership-title">Leadership & achievements</h3>
            {leadershipExperience.map((entry) => (
              <CareerEntry entry={entry} compact key={entry.id} />
            ))}
            <ul className="achievement-list">
              {achievements.map((achievement) => (
                <li key={achievement.id}>
                  <span>{achievement.date.slice(0, 4)}</span>
                  <div>
                    <h4>{achievement.title}</h4>
                    <p>{achievement.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          {resumeDocument.url && (
            <div className="resume-sheet-footer">
              <span>Prefer a copy to keep?</span>
              <ResumeDownload />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
