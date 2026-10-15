import { Code2, LayoutTemplate, Server, Database, Wrench, PenTool } from 'lucide-react';
import { skills } from '../../data/skills';
import { SectionLabel } from '../ui/SectionLabel';

const icons = [Code2, LayoutTemplate, Server, Database, Wrench, PenTool];
export function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title" tabIndex={-1}>
      <SectionLabel number="05">Technical skills</SectionLabel>
      <div className="section-heading" data-reveal>
        <h2 id="skills-title">
          Tools I work with.
          <br />
          <span className="muted">Grouped for clarity.</span>
        </h2>
        <p>Skills from my CV and project work. Foundational experience is labeled as basics.</p>
      </div>
      <div className="technical-grid">
        {skills.map((category, index) => {
          const Icon = icons[index] ?? Code2;
          return (
            <article key={category.id} className="technical-category" data-reveal>
              <div className="technical-category-heading">
                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                <h3>{category.title}</h3>
              </div>
              <p>{category.description}</p>
              <ul aria-label={category.title}>
                {category.items.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    {item.qualifier && <span className="skill-qualifier">{item.qualifier}</span>}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <p className="skill-source">
        Drawn from coursework, internships, club work, and personal projects.
      </p>
    </section>
  );
}
