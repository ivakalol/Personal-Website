import type { TimelineEntry } from '../../data/types';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { formatRange } from '../../lib/dates';

export function CareerEntry({
  entry,
  compact = false,
}: {
  entry: TimelineEntry;
  compact?: boolean;
}) {
  const dates = formatRange(entry);
  const meta = [entry.team, entry.employmentType, entry.location].filter(Boolean);
  return (
    <article
      className={`career-entry career-entry--${entry.kind.toLowerCase()}${compact ? ' career-entry--compact' : ''}`}
    >
      <div className="career-when">
        {dates && <p className="career-dates">{dates}</p>}
        {entry.current && <span className="career-current">Current</span>}
      </div>
      <div className="career-body">
        <div className="career-identity">
          {entry.logo && (
            <img src={entry.logo.src} alt={entry.logo.alt} width="40" height="40" loading="lazy" />
          )}
          <div>
            <h4>{entry.organization}</h4>
            <p className="career-role">{entry.title}</p>
          </div>
        </div>
        {meta.length > 0 && <p className="career-meta">{meta.join(' · ')}</p>}
        {entry.previousRoles?.map((role) => (
          <p className="career-previous" key={role.title}>
            Previously <strong>{role.title}</strong>, {formatRange(role)}
          </p>
        ))}
        {entry.description && <p className="career-description">{entry.description}</p>}
        {!compact && entry.responsibilities.length > 0 && (
          <ul className="career-bullets">
            {entry.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {entry.accomplishments && entry.accomplishments.length > 0 && (
          <div className="career-accomplishments">
            <h5>Accomplishments</h5>
            <ul className="career-bullets">
              {entry.accomplishments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {entry.technologies && entry.technologies.length > 0 && (
          <ul className="tags" aria-label={`${entry.organization} technologies and tools`}>
            {entry.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
        {!compact && entry.coursework && (
          <details className="coursework" onToggle={() => ScrollTrigger.refresh()}>
            <summary>
              Relevant coursework <span>{entry.coursework.length} courses</span>
            </summary>
            <ul>
              {entry.coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </article>
  );
}
