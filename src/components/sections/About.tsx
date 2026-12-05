import { SectionHeader } from '../ui/SectionHeader';
import { ArrowLink } from '../ui/ArrowLink';
import { profile } from '../../data/profile';

const disciplines = [
  {
    title: 'Engineering',
    text: 'Web applications, Linux, SQL, and the data warehouse work I do at Datamax.',
  },
  {
    title: 'Business',
    text: 'Business Administration as a second major, built on a background in mathematics and analytics.',
  },
  {
    title: 'Design',
    text: 'Event graphics and interfaces, now as Head of Design at The Hub AUBG.',
  },
  {
    title: 'Making',
    text: '3D printing, self-hosted tools, and small experiments that leave the screen.',
  },
];

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <SectionHeader index="02" label="About" note={profile.location}>
          <h2 id="about-title">
            Software, design <span className="soft">and a business perspective.</span>
          </h2>
        </SectionHeader>
        <div className="about-layout">
          <div className="about-copy" data-reveal>
            <p className="lead">
              I’m Ivaylo, a software developer studying Computer Science and Business Administration
              at the American University in Bulgaria.
            </p>
            <p>
              I work as a junior developer in the Data Warehouse department at Datamax. Before that
              I interned at Cerillion Technologies, working with enterprise Linux servers and SQL,
              and built websites as a freelance frontend developer.
            </p>
            <p>
              Outside work I build my own web apps, including Instant Paste and Spendime, lead
              design at The Hub AUBG, and spend time on 3D printing, running, and fitness.
            </p>
            <ArrowLink href="#experience">Experience & education</ArrowLink>
          </div>
          <ol className="disciplines" aria-label="Areas of work" data-reveal>
            {disciplines.map((item, index) => (
              <li key={item.title}>
                <span className="discipline-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
