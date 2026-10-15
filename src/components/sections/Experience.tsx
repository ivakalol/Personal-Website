import {
  professionalExperience,
  leadershipExperience,
  pendingExperience,
} from '../../data/experience';
import { education } from '../../data/education';
import { SectionLabel } from '../ui/SectionLabel';
import { CareerEntry } from '../ui/CareerEntry';
import { ArrowLink } from '../ui/ArrowLink';

export function Experience() {
  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-title"
      tabIndex={-1}
    >
      <SectionLabel number="04">Experience & education</SectionLabel>
      <div className="section-heading" data-reveal>
        <h2 id="experience-title">
          Experience &<br />
          <span className="muted">education.</span>
        </h2>
        <div>
          <p className="section-description">
            Professional work, university study, and the teams I contribute to.
          </p>
          <ArrowLink href="#resume">Read the full resume</ArrowLink>
        </div>
      </div>
      <div className="experience-grid">
        <div className="career-column">
          <h3 className="career-group-title">
            <span>01</span>Professional experience
          </h3>
          {professionalExperience.map((entry) => (
            <div key={entry.id} data-reveal>
              <CareerEntry entry={entry} />
            </div>
          ))}
          {pendingExperience.map((entry) => (
            <p className="pending-record" key={entry.organization}>
              <strong>{entry.organization}</strong>
              <span>{entry.missing}</span>
            </p>
          ))}
        </div>
        <div className="career-column education-column">
          <h3 className="career-group-title">
            <span>02</span>Education
          </h3>
          {education.map((entry) => (
            <div key={entry.id} data-reveal>
              <CareerEntry entry={entry} />
            </div>
          ))}
        </div>
      </div>
      <div className="leadership-block" data-reveal>
        <h3 className="career-group-title">
          <span>03</span>Leadership & community
        </h3>
        {leadershipExperience.map((entry) => (
          <CareerEntry entry={entry} key={entry.id} />
        ))}
      </div>
    </section>
  );
}
