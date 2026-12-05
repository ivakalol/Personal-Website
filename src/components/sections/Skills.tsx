import { skills } from '../../data/skills';
import { SectionHeader } from '../ui/SectionHeader';

export function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="container">
        <SectionHeader
          index="04"
          label="Technical skills"
          note="Six categories"
          aside={
            <p>
              Grouped by where I use them. Foundational experience is marked{' '}
              <span className="qualifier">basics</span>, university study{' '}
              <span className="qualifier">coursework</span>.
            </p>
          }
        >
          <h2 id="skills-title">
            Tools I work with, <span className="soft">grouped for clarity.</span>
          </h2>
        </SectionHeader>
        <div className="skill-grid">
          {skills.map((category, index) => (
            <article
              key={category.id}
              className="skill-group"
              aria-labelledby={`skill-${category.id}`}
            >
              <p className="skill-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 id={`skill-${category.id}`}>{category.title}</h3>
              <p className="skill-description">{category.description}</p>
              <ul>
                {category.items.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    {item.qualifier && <span className="qualifier">{item.qualifier}</span>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
