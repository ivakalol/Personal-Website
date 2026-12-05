import { professionalExperience, leadershipExperience } from '../../data/experience';
import { education } from '../../data/education';
import { SectionHeader } from '../ui/SectionHeader';
import { CareerEntry } from '../ui/CareerEntry';
import { ArrowLink } from '../ui/ArrowLink';
import type { TimelineEntry } from '../../data/types';

const groups: { id: string; title: string; kind: string; entries: TimelineEntry[] }[] = [
  {
    id: 'work',
    title: 'Professional experience',
    kind: 'experience',
    entries: professionalExperience,
  },
  { id: 'education', title: 'Education', kind: 'education', entries: education },
  {
    id: 'community',
    title: 'Leadership & community',
    kind: 'community',
    entries: leadershipExperience,
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-title"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeader
          index="03"
          label="Experience & education"
          note="Work · study · community"
          aside={<ArrowLink href="#resume">Read the full resume</ArrowLink>}
        >
          <h2 id="experience-title">
            Where I work, <span className="soft">study and contribute.</span>
          </h2>
        </SectionHeader>
        <div className="ledger">
          {groups.map((group) => (
            <div className={`ledger-group ledger-group--${group.kind}`} key={group.id}>
              <h3 className="ledger-title">
                <span className="ledger-key" aria-hidden="true" />
                {group.title}
                <span className="ledger-count">{group.entries.length}</span>
              </h3>
              <div className="ledger-entries">
                {group.entries.map((entry) => (
                  <CareerEntry entry={entry} key={entry.id} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
