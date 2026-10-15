import type { TimelineEntry } from '../../data/types';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function formatDate(value: string) {
  if (/^\d{4}$/.test(value)) return value;
  const date = new Date(`${value.length === 7 ? `${value}-01` : value}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
        date,
      );
}

export function CareerEntry({
  entry,
  compact = false,
}: {
  entry: TimelineEntry;
  compact?: boolean;
}) {
  const dates = entry.startDate
    ? `${formatDate(entry.startDate)}${entry.expectedEnd && entry.endDate ? ` — ${formatDate(entry.endDate)} (expected)` : entry.current ? ' — Present' : entry.endDate ? ` — ${formatDate(entry.endDate)}` : ''}`
    : undefined;
  return (
    <article
      className={`career-entry career-entry--${entry.kind.toLowerCase()}${compact ? ' career-entry--compact' : ''}`}
    >
      <div className="career-entry-top">
        <div className="career-identity">
          {entry.logo && (
            <img src={entry.logo.src} alt={entry.logo.alt} width="40" height="40" loading="lazy" />
          )}
          <div>
            <h4>{entry.organization}</h4>
            <p className="career-role">{entry.title}</p>
          </div>
        </div>
        {dates && <p className="career-dates">{dates}</p>}
      </div>
      {(entry.employmentType || entry.location) && (
        <p className="career-meta">
          {[entry.employmentType, entry.location].filter(Boolean).join(' · ')}
        </p>
      )}
      <p className="career-description">{entry.description}</p>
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
        <ul className="technology-list" aria-label="Technologies and tools">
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
    </article>
  );
}
